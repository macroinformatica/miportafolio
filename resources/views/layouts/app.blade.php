<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="csrf-token" content="{{ csrf_token() }}">
<title>@yield('title', 'Portafolio')</title>
<meta name="description" content="@yield('description')">
<meta property="og:type" content="website">
<meta property="og:title" content="@yield('title', 'Portafolio')">
<meta property="og:description" content="@yield('description')">
<meta property="og:url" content="{{ url('/') }}">
<meta name="theme-color" content="#D42A02">
<link rel="icon" href="{{ asset('favicon.ico') }}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&family=Poppins:wght@600;700;800&display=swap" rel="stylesheet">
<link rel="stylesheet" href="{{ asset('css/portfolio.css') }}?v={{ filemtime(public_path('css/portfolio.css')) }}">
<script>document.documentElement.classList.add('js');</script>
</head>
<body>
@yield('content')
<script src="{{ asset('js/portfolio.js') }}?v={{ filemtime(public_path('js/portfolio.js')) }}" defer></script>
</body>
</html>
