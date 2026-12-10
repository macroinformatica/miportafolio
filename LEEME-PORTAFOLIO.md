# Portafolio — instalación y configuración

## 1. Copia los archivos
Copia el contenido de este zip encima de tu proyecto `raul` (no borra tu `.env` ni la carpeta `vendor`).

## 2. Crea las tablas
```bash
php artisan migrate
```
Esto crea `ratings` (calificaciones) y `contact_messages` (mensajes del formulario).

## 3. Configura el correo (para que el formulario te llegue)
Abre tu `.env` y cambia la parte de correo. Ejemplo con Gmail:

```env
MAIL_MAILER=smtp
MAIL_SCHEME=null
MAIL_HOST=smtp.gmail.com
MAIL_PORT=587
MAIL_USERNAME=macroinformaticaedu@gmail.com
MAIL_PASSWORD="tu-contraseña-de-aplicación"
MAIL_FROM_ADDRESS="macroinformaticaedu@gmail.com"
MAIL_FROM_NAME="Portafolio Raúl Evangelista"

# Correo que recibe los mensajes del formulario
CONTACT_MAIL_TO=macroinformaticaedu@gmail.com
# Correo que se muestra en el portafolio
PORTFOLIO_EMAIL=macroinformaticaedu@gmail.com
# WhatsApp (solo números, con código de país)
WHATSAPP_NUMBER=51989855739
```

**Contraseña de aplicación de Gmail:** no es tu contraseña normal. Actívala en
Cuenta de Google → Seguridad → Verificación en 2 pasos → Contraseñas de aplicaciones.

Después de editar el `.env`:
```bash
php artisan config:clear
```

> Aunque el correo falle, **cada mensaje queda guardado** en la tabla `contact_messages`
> y el error se registra en `storage/logs/laravel.log`.

## 4. Agrega tus sistemas
1. Guarda las capturas en `public/img/sistemas/` (recomendado 1600×900 px).
2. Edita `config/portfolio.php`, sección `'systems'`:
```php
['name' => 'Sistema de Inventario', 'type' => 'Sistema web', 'category' => 'web',
 'description' => 'Control de stock, compras y ventas en tiempo real.',
 'tags' => 'Laravel · MySQL', 'accent' => '#D42A02',
 'images' => ['img/sistemas/inventario-1.jpg', 'img/sistemas/inventario-2.jpg']],
```
Categorías válidas: `web`, `ia`, `auto`, `datos`, `api`.

## 5. Todo el texto está en un solo archivo
`config/portfolio.php` → perfil, tecnologías, experiencia, sistemas, redes y WhatsApp.

## Archivos nuevos o cambiados
- `routes/web.php`
- `app/Http/Controllers/PortfolioController.php`
- `app/Http/Requests/ContactRequest.php`
- `app/Mail/ContactMessageReceived.php`
- `app/Models/Rating.php`, `app/Models/ContactMessage.php`
- `config/portfolio.php`
- `database/migrations/2026_12_10_000001_create_ratings_table.php`
- `database/migrations/2026_12_10_000002_create_contact_messages_table.php`
- `resources/views/layouts/app.blade.php`
- `resources/views/portfolio/index.blade.php`
- `resources/views/partials/icon.blade.php`
- `resources/views/emails/contact.blade.php`
- `public/css/portfolio.css`, `public/js/portfolio.js`
- `public/cv/CV_Raul_Evangelista_Sifuentes.pdf`
- `public/img/sistemas/` (aquí van tus capturas)
