<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="utf-8">
<title>Nuevo mensaje del portafolio</title>
</head>
<body style="margin:0;padding:24px;background:#F3F4F6;font-family:'Segoe UI',-apple-system,Helvetica,Arial,sans-serif;color:#111827">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;margin:0 auto;background:#FFFFFF;border-radius:12px;overflow:hidden;border:1px solid #E5E7EB">
<tr>
<td style="padding:20px 24px;background:#111827;color:#FFFFFF">
<p style="margin:0;font-size:12px;letter-spacing:.1em;text-transform:uppercase;color:#FCA58A">Portafolio · Contacto</p>
<h1 style="margin:6px 0 0;font-size:20px">Nuevo mensaje de {{ $contact->name }}</h1>
</td>
</tr>
<tr>
<td style="padding:24px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="font-size:14px">
<tr><td style="padding:6px 0;color:#6B7280;width:110px">Nombre</td><td style="padding:6px 0;font-weight:bold">{{ $contact->name }}</td></tr>
<tr><td style="padding:6px 0;color:#6B7280">Correo</td><td style="padding:6px 0"><a href="mailto:{{ $contact->email }}" style="color:#FF2D20">{{ $contact->email }}</a></td></tr>
@if ($contact->phone)
<tr><td style="padding:6px 0;color:#6B7280">Teléfono</td><td style="padding:6px 0">{{ $contact->phone }}</td></tr>
@endif
@if ($contact->topic)
<tr><td style="padding:6px 0;color:#6B7280">Motivo</td><td style="padding:6px 0">{{ $contact->topic }}</td></tr>
@endif
<tr><td style="padding:6px 0;color:#6B7280">Fecha</td><td style="padding:6px 0">{{ $contact->created_at->timezone('America/Lima')->format('d/m/Y H:i') }}</td></tr>
</table>
<div style="margin-top:18px;padding:16px;border-radius:10px;background:#F9FAFB;border:1px solid #E5E7EB;font-size:15px;line-height:1.6;white-space:pre-line">{{ $contact->message }}</div>
<p style="margin:20px 0 0;font-size:13px;color:#6B7280">Responde directamente a este correo para contestarle a {{ $contact->name }}.</p>
</td>
</tr>
</table>
</body>
</html>
