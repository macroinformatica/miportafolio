<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class ContactRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    protected function prepareForValidation(): void
    {
        $this->merge([
            'name'    => trim((string) $this->input('name')),
            'email'   => trim((string) $this->input('email')),
            'phone'   => trim((string) $this->input('phone')) ?: null,
            'message' => trim((string) $this->input('message')),
        ]);
    }

    public function rules(): array
    {
        return [
            'name'    => ['required', 'string', 'min:2', 'max:120'],
            'email'   => ['required', 'email:rfc', 'max:160'],
            'phone'   => ['nullable', 'string', 'max:40', 'regex:/^[0-9+\-\s()]{6,40}$/'],
            'topic'   => ['nullable', 'string', Rule::in(config('portfolio.contact.topics', []))],
            'message' => ['required', 'string', 'min:10', 'max:3000'],
            // Campo trampa: los humanos no lo ven; los bots suelen llenarlo.
            'website' => ['nullable', 'max:0'],
        ];
    }

    public function messages(): array
    {
        return [
            'name.required'    => 'Escribe tu nombre.',
            'name.min'         => 'Tu nombre es muy corto.',
            'email.required'   => 'Escribe tu correo.',
            'email.email'      => 'Ese correo no parece válido.',
            'phone.regex'      => 'Escribe un teléfono válido (solo números, +, espacios o guiones).',
            'topic.in'         => 'Elige un motivo de la lista.',
            'message.required' => 'Cuéntame en qué te puedo ayudar.',
            'message.min'      => 'El mensaje debe tener al menos 10 caracteres.',
            'message.max'      => 'El mensaje es demasiado largo (máximo 3000 caracteres).',
            'website.max'      => 'No se pudo enviar el mensaje.',
        ];
    }
}
