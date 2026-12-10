<?php

namespace App\Http\Controllers;

use App\Http\Requests\ContactRequest;
use App\Mail\ContactMessageReceived;
use App\Models\ContactMessage;
use App\Models\Rating;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Facades\Validator;
use Throwable;

class PortfolioController extends Controller
{
    /** Identificador anónimo del visitante: un voto por persona. */
    private function voterHash(Request $request): string
    {
        return hash('sha256', $request->ip() . '|' . $request->userAgent());
    }

    private function ratingSummary(Request $request): array
    {
        $total   = Rating::count();
        $average = $total ? round((float) Rating::avg('stars'), 1) : 0;
        $mine    = Rating::where('voter_hash', $this->voterHash($request))->value('stars');

        return [
            'average'  => $average,
            'total'    => $total,
            'hasVoted' => $mine !== null,
            'myStars'  => $mine,
        ];
    }

    public function index(Request $request)
    {
        $portfolio = config('portfolio');

        try {
            $rating = $this->ratingSummary($request);
        } catch (Throwable $e) {
            // Si la tabla aún no existe (falta migrar), el portafolio igual se muestra.
            $rating = ['average' => 0, 'total' => 0, 'hasVoted' => false, 'myStars' => null];
        }

        $whatsappUrl = 'https://wa.me/' . preg_replace('/\D+/', '', $portfolio['whatsapp']['number'])
            . '?text=' . rawurlencode($portfolio['whatsapp']['message']);

        return view('portfolio.index', [
            'p'           => $portfolio,
            'rating'      => $rating,
            'whatsappUrl' => $whatsappUrl,
        ]);
    }

    public function rate(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'stars' => ['required', 'integer', 'between:1,5'],
        ], [
            'stars.required' => 'Elige una calificación.',
            'stars.between'  => 'La calificación debe ser de 1 a 5 estrellas.',
        ]);

        if ($validator->fails()) {
            return response()->json(['message' => $validator->errors()->first()], 422);
        }

        $hash = $this->voterHash($request);

        if (Rating::where('voter_hash', $hash)->exists()) {
            return response()->json([
                'message' => 'Ya calificaste este portafolio. ¡Gracias!',
                'summary' => $this->ratingSummary($request),
            ], 409);
        }

        Rating::create([
            'stars'      => (int) $request->input('stars'),
            'voter_hash' => $hash,
        ]);

        return response()->json([
            'message' => '¡Gracias por tu calificación!',
            'summary' => $this->ratingSummary($request),
        ]);
    }

    public function contact(ContactRequest $request)
    {
        $data = $request->validated();

        $contact = ContactMessage::create([
            'name'       => $data['name'],
            'email'      => $data['email'],
            'phone'      => $data['phone'] ?? null,
            'topic'      => $data['topic'] ?? null,
            'message'    => $data['message'],
            'ip'         => $request->ip(),
            'user_agent' => substr((string) $request->userAgent(), 0, 255),
        ]);

        try {
            Mail::to(config('portfolio.contact.mail_to'))->send(new ContactMessageReceived($contact));
            $contact->update(['mail_sent' => true]);
        } catch (Throwable $e) {
            // El mensaje ya quedó guardado en la base de datos aunque el correo falle.
            Log::error('No se pudo enviar el correo de contacto', [
                'contact_id' => $contact->id,
                'error'      => $e->getMessage(),
            ]);
        }

        $ok = '¡Gracias, ' . strtok($contact->name, ' ') . '! Recibí tu mensaje y te responderé pronto.';

        if ($request->expectsJson()) {
            return response()->json(['message' => $ok]);
        }

        return redirect()->to(url('/') . '#contacto')->with('contact_ok', $ok);
    }
}
