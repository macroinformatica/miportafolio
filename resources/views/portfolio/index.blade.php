@extends('layouts.app')

@php
    $profile = $p['profile'];
    $systems = collect($p['systems'])->values()->map(fn ($s, $i) => [
        'id'          => $i,
        'name'        => $s['name'],
        'client'      => $s['client'] ?? '',
        'type'        => $s['type'],
        'category'    => $s['category'],
        'description' => $s['description'] ?? '',
        'tags'        => $s['tags'] ?? '',
        'accent'      => $s['accent'] ?? '#FF2D20',
        'images'      => collect($s['images'] ?? [])->map(fn ($img) => asset($img))->values()->all(),
    ]);
    $cvExists = is_file(public_path($profile['cv']));
    $usedCats = $systems->pluck('category')->unique()->all();
    $filters  = collect($p['system_filters'])->filter(fn ($label, $key) => $key === 'todos' || in_array($key, $usedCats, true));
    $showTools = $systems->count() >= 3;
@endphp

@section('title', $profile['name'] . ' · Backend e IA')
@section('description', $profile['role'].' · '.strip_tags($profile['headline']))

@section('content')
<div class="bg-glow" aria-hidden="true"></div>
<canvas id="particles" aria-hidden="true"></canvas>

{{-- ============ HEADER ============ --}}
<header class="site-header">
    <div class="header-row">
        <div style="display:flex;align-items:center;gap:10px">
            <button class="menu-btn" type="button" id="menuBtn" aria-label="Abrir menú" aria-expanded="false" aria-controls="sideMenu">@include('partials.icon', ['n' => 'menu', 's' => 20])</button>
            <a href="#intro" class="brand">
                <span class="brand-mark">{{ $profile['initials'] }}</span>
                <span class="brand-name">{{ $profile['name'] }}</span>
                <span class="brand-pill">Portafolio</span>
            </a>
        </div>
        <button class="search-btn" type="button" id="searchBtn" aria-label="Buscar en el portafolio" aria-haspopup="dialog">
            @include('partials.icon', ['n' => 'search'])
            <span>Buscar en el portafolio…</span>
            <span class="kbd">Ctrl K</span>
        </button>
        <button class="search-ic-btn" type="button" id="searchBtnMobile" aria-label="Buscar en el portafolio" aria-haspopup="dialog">@include('partials.icon', ['n' => 'search', 's' => 18])</button>
        <nav class="header-links" aria-label="Enlaces">
            <a href="{{ $p['social']['GitHub'] }}" target="_blank" rel="noopener">GitHub</a>
            <a href="{{ $p['social']['LinkedIn'] }}" target="_blank" rel="noopener">LinkedIn</a>
            <a href="#contacto" class="btn-red btn-shine">Contactar @include('partials.icon', ['n' => 'arrow', 's' => 14, 'w' => 2.4])</a>
        </nav>
    </div>
    <nav class="tabs" aria-label="Secciones">
        <a href="#intro" data-spy="intro">Portafolio</a>
        <a href="#sistemas" data-open-panel>Sistemas</a>
        <a href="#experiencia" data-spy="experiencia">Experiencia</a>
        <a href="#contacto" data-spy="contacto">Contacto</a>
    </nav>
</header>

<div class="layout">

    {{-- ============ MENÚ IZQUIERDO ============ --}}
    <aside class="side-l" id="sideMenu" aria-label="Secciones del portafolio">
        <div class="side-group">
            <p class="side-title">Sobre mí</p>
            <a href="#intro" data-spy="intro"><span class="side-ic">@include('partials.icon', ['n' => 'user', 's' => 17, 'w' => 1.8])</span>Introducción</a>
            <a href="#metodologias" data-spy="metodologias"><span class="side-ic">@include('partials.icon', ['n' => 'loop', 's' => 17, 'w' => 1.8])</span>Metodologías</a>
            <a href="#stack" data-spy="stack"><span class="side-ic">@include('partials.icon', ['n' => 'code', 's' => 17, 'w' => 1.8])</span>Stack técnico</a>
        </div>
        <div class="side-group">
            <p class="side-title">Trayectoria</p>
            <a href="#experiencia" data-spy="experiencia"><span class="side-ic">@include('partials.icon', ['n' => 'briefcase', 's' => 17, 'w' => 1.8])</span>Experiencia laboral</a>
            <a href="#sistemas" data-open-panel><span class="side-ic">@include('partials.icon', ['n' => 'grid', 's' => 17, 'w' => 1.8])</span>Sistemas a medida<span class="side-badge">{{ $systems->count() }}</span></a>
        </div>
        <div class="side-group">
            <p class="side-title">Contacto</p>
            <a href="#contacto" data-spy="contacto"><span class="side-ic">@include('partials.icon', ['n' => 'mail', 's' => 17, 'w' => 1.8])</span>Escríbeme</a>
            <a href="{{ $whatsappUrl }}" target="_blank" rel="noopener"><span class="side-ic">@include('partials.icon', ['n' => 'chat', 's' => 17, 'w' => 1.8])</span>WhatsApp<span class="side-ext">@include('partials.icon', ['n' => 'external', 's' => 13])</span></a>
        </div>
    </aside>

    {{-- ============ CONTENIDO ============ --}}
    <main class="main" id="main">
        <article class="article">

            {{-- Introducción --}}
            <section id="intro" data-section>
                <p class="eyebrow fx-up">Sobre mí</p>
                <div class="h1-wrap">
                    <h1 class="h1 fx-up d1">Hola, soy {{ $profile['full_name'] }}</h1>
                    <div class="sticker" aria-hidden="true">
                        <div class="sticker-bg"></div>
                        <p class="sticker-txt"><small>Backend</small><b>+ IA</b></p>
                    </div>
                </div>
                <p class="role fx-up d2">
                    <span class="role-t">{{ $profile['role'] }}</span>
                    <span class="role-sep" aria-hidden="true">|</span>
                    <span class="role-exp">{{ $profile['experience_badge'] }}</span>
                </p>
                <p class="lead fx-up d2">{{ $profile['headline'] }}</p>

                <div class="px-stage fx-up d4" id="pxStage">
                    {{-- Capas decorativas: se mueven a distinta velocidad (parallax) --}}
                    <span class="px-deco px-blob" data-depth="0.9" aria-hidden="true"></span>
                    <span class="px-deco px-dots" data-depth="0.35" aria-hidden="true"></span>
                    <span class="px-deco px-ring" data-depth="0.7" aria-hidden="true"></span>
                    <span class="px-deco px-tag" data-depth="1.3" aria-hidden="true">&lt;/&gt;</span>
                    <span class="px-deco px-spark" data-depth="1.1" aria-hidden="true"></span>

                    <div class="px-float">
                        <div class="window" id="pxCard">
                            <span class="px-glow" aria-hidden="true"></span>
                            <span class="px-glare" aria-hidden="true"></span>
                            <div class="window-bar">
                                <span class="dot r"></span><span class="dot y"></span><span class="dot g"></span>
                            </div>
                            <div class="window-body">
                                <div class="px-layer" style="--z:36px">
                                    <p class="label-up">Lenguajes y tecnologías</p>
                                    <ul class="chips">
                                        @foreach ($p['skills'] as [$name, $abbr, $fg, $bg, $logo])
                                            <li style="--c:{{ $fg }}"><img src="{{ asset($logo) }}" alt="" width="18" height="18">{{ $name }}</li>
                                        @endforeach
                                    </ul>
                                </div>
                                <div class="px-layer" style="--z:64px">
                                    <p class="label-up">Sígueme en redes</p>
                                    <div class="socials">
                                        @foreach ($p['social_cards'] as $sc)
                                            <a class="soc" href="{{ $sc['url'] }}" target="_blank" rel="noopener" style="--brand:{{ $sc['color'] }};--brand-soft:{{ $sc['soft'] }}" aria-label="{{ $sc['name'] }}: {{ $sc['handle'] }} (se abre en otra pestaña)">
                                                <span class="soc-ic"><img src="{{ asset($sc['logo']) }}" alt="" width="24" height="24"></span>
                                                <span class="soc-txt"><b>{{ $sc['name'] }}</b><small>{{ $sc['handle'] }}</small></span>
                                                <span class="soc-go" aria-hidden="true">@include('partials.icon', ['n' => 'external', 's' => 14])</span>
                                            </a>
                                        @endforeach
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <hr class="divider">

            {{-- Metodologías --}}
            <section id="metodologias" data-section>
                <h2 class="h2 reveal">Metodologías</h2>
                <p class="p reveal">Cómo organizo cada proyecto, desde el análisis hasta la entrega.</p>
                <ul class="methods reveal">
                    @foreach ($p['methods'] as $m)
                        <li class="method">
                            <div class="method-logo{{ $m['wide'] ? ' is-wide' : '' }}">
                                @if ($m['logo'])
                                    <img src="{{ asset($m['logo']) }}" alt="{{ $m['logo_alt'] }}" loading="lazy">
                                @else
                                    <span class="method-word" aria-hidden="true">{{ $m['logo_alt'] }}</span>
                                @endif
                            </div>
                            <div class="method-names"><b>{{ $m['name'] }}</b><small>{{ $m['full'] }}</small></div>
                            <p class="method-text">{{ $m['text'] }}</p>
                            <span class="method-tags">@foreach ($m['tags'] as $t)<i>{{ $t }}</i>@endforeach</span>
                        </li>
                    @endforeach
                </ul>
            </section>

            <hr class="divider">

            {{-- Stack --}}
            <section id="stack" data-section>
                <h2 class="h2 reveal">Stack técnico</h2>
                <p class="p reveal">Las herramientas con las que construyo a diario:</p>
                <h3 class="label-up reveal" style="margin-top:28px;font-size:13px">Lenguajes y tecnologías</h3>
                <ul class="tgrid reveal">
                    @foreach ($p['skills'] as [$name, $abbr, $fg, $bg, $logo])
                        <li class="tech" style="--brand:{{ $fg }};--brand-soft:{{ $bg }}"><span class="tech-ic" aria-hidden="true"><img src="{{ asset($logo) }}" alt="" width="24" height="24" loading="lazy"></span><span class="tech-n">{{ $name }}</span></li>
                    @endforeach
                </ul>
                <div class="terminal reveal">
                    <div class="terminal-bar"><span>terminal</span><button class="copy-btn" type="button" id="copyStack" aria-label="Copiar stack">@include('partials.icon', ['n' => 'copy'])</button></div>
<pre id="stackText"><span class="pr">$</span> whoami
<span class="out">raul-evangelista — backend &amp; ia</span>
<span class="pr">$</span> cat stack.txt
@foreach ($p['terminal'] as $line)<span class="out">{{ $line }}</span>
@endforeach<span class="pr">$</span> <span class="caret"></span></pre>
                </div>
                <div class="note reveal" role="note">
                    <span style="color:var(--red);flex:0 0 20px;margin-top:2px">@include('partials.icon', ['n' => 'info', 's' => 20])</span>
                    <p>¿Necesitas automatizar un proceso con IA o n8n? <a href="#contacto">Escríbeme</a> y lo revisamos juntos.</p>
                </div>
            </section>

            <hr class="divider">

            {{-- Experiencia --}}
            <section id="experiencia" data-section>
                <h2 class="h2 reveal">Experiencia</h2>
                <p class="p reveal">Más de {{ $profile['years'] }} años desarrollando software para empresas en Perú y México.</p>
                <ol class="tl">
                    @foreach ($p['experience'] as $job)
                        <li class="tl-item reveal" id="exp-{{ $loop->index }}">
                            <div class="tl-date"><p class="tl-year">{{ $job['year'] }}</p><p class="tl-dur">{{ $job['duration'] }}</p></div>
                            <div class="tl-rail"><span class="tl-dot {{ $job['current'] ? 'current' : '' }}"></span></div>
                            <article class="tl-card">
                                <div class="tl-head">
                                    <div>
                                        <h3 class="tl-role">{{ $job['role'] }}</h3>
                                        <p class="tl-company">{{ $job['company'] }}</p>
                                    </div>
                                    @if ($job['badge'])
                                        <span class="badge {{ $job['badge'] === 'Actual' ? 'dark' : '' }}">{{ $job['badge'] }}</span>
                                    @endif
                                </div>
                                <div class="tl-meta">
                                    <span>@include('partials.icon', ['n' => 'calendar', 's' => 14]){{ $job['period'] }}</span>
                                    <span>@include('partials.icon', ['n' => 'pin', 's' => 14]){{ $job['location'] }}</span>
                                </div>
                                <p class="label-up">Funciones</p>
                                <ul class="tl-fn">
                                    @foreach ($job['functions'] as $fn)
                                        <li>{!! $fn !!}</li>
                                    @endforeach
                                </ul>
                                <div class="tags">
                                    @foreach ($job['tags'] as $tag)<span>{{ $tag }}</span>@endforeach
                                </div>
                            </article>
                        </li>
                    @endforeach
                </ol>
            </section>

            <hr class="divider">

            {{-- Contacto --}}
            <section id="contacto" data-section>
                <h2 class="h2 reveal">Contacto</h2>
                <p class="p reveal">¿Tienes un proyecto o una oferta laboral? Escríbeme y te respondo lo antes posible.</p>

                <div class="contact-grid">
                    <div class="contact-info reveal">
                        @php($mapsUrl = 'https://www.google.com/maps/search/?api=1&query=' . urlencode($profile['location']))
                        @foreach ([
                            ['Correo', $profile['email'], 'mailto:' . $profile['email'], 'gmail', '#EA4335', '#FEF2F2', 'Escríbeme un correo ↗', 'Clic para escribir', false],
                            ['WhatsApp', $profile['phone'], $whatsappUrl, 'whatsapp', '#1FAF5A', '#EAFBF1', 'Chatea conmigo ↗', 'Clic para chatear', true],
                            ['LinkedIn', '/in/yhampiher', $p['social']['LinkedIn'], 'linkedin', '#0A66C2', '#EFF6FF', 'Ver mi LinkedIn ↗', 'Clic para visitar', true],
                            ['Ubicación', $profile['location'] . ' · Remoto o presencial', $mapsUrl, 'google-maps', '#1A73E8', '#E8F0FE', 'Ver en Google Maps ↗', 'Clic para ver el mapa', true],
                        ] as [$cName, $cValue, $cUrl, $cLogo, $cColor, $cSoft, $cToast, $cHint, $cBlank])
                            <a class="soc cinfo" href="{{ $cUrl }}" @if ($cBlank) target="_blank" rel="noopener" @endif style="--brand:{{ $cColor }};--brand-soft:{{ $cSoft }}" data-toast="{{ $cToast }}" data-hint="{{ $cHint }}" aria-label="{{ $cName }}: {{ $cValue }}">
                                <span class="soc-ic"><img src="{{ asset('img/redes/' . $cLogo . '.svg') }}" alt="" width="24" height="24"></span>
                                <span class="soc-txt"><b>{{ $cName }}</b><small>{!! str_replace('@', '<wbr>@', e($cValue)) !!}</small></span>
                                <span class="soc-go" aria-hidden="true">@include('partials.icon', ['n' => 'external', 's' => 14])</span>
                            </a>
                        @endforeach
                    </div>

                    <form class="form-card reveal" id="contactForm" method="POST" action="{{ route('portfolio.contact') }}" novalidate>
                        @csrf
                        <div class="form-alert ok {{ session('contact_ok') ? 'show' : '' }}" id="formOk" role="status" aria-live="polite">{{ session('contact_ok') }}</div>
                        <div class="form-alert err {{ $errors->any() ? 'show' : '' }}" id="formErr" role="alert">@if ($errors->any()) Revisa los campos marcados. @endif</div>

                        <div class="form-row">
                            <div class="field @error('name') has-error @enderror">
                                <label for="f-name">Nombre</label>
                                <input id="f-name" name="name" type="text" autocomplete="name" maxlength="120" required value="{{ old('name') }}">
                                <span class="field-error" data-error-for="name">@error('name'){{ $message }}@enderror</span>
                            </div>
                            <div class="field @error('email') has-error @enderror">
                                <label for="f-email">Correo</label>
                                <input id="f-email" name="email" type="email" autocomplete="email" maxlength="160" required value="{{ old('email') }}">
                                <span class="field-error" data-error-for="email">@error('email'){{ $message }}@enderror</span>
                            </div>
                        </div>
                        <div class="form-row">
                            <div class="field @error('phone') has-error @enderror">
                                <label for="f-phone">Teléfono <em>(opcional)</em></label>
                                <input id="f-phone" name="phone" type="tel" autocomplete="tel" maxlength="40" value="{{ old('phone') }}">
                                <span class="field-error" data-error-for="phone">@error('phone'){{ $message }}@enderror</span>
                            </div>
                            <div class="field @error('topic') has-error @enderror">
                                <label for="f-topic">Motivo</label>
                                <select id="f-topic" name="topic">
                                    @foreach ($p['contact']['topics'] as $topic)
                                        <option value="{{ $topic }}" @selected(old('topic') === $topic)>{{ $topic }}</option>
                                    @endforeach
                                </select>
                                <span class="field-error" data-error-for="topic">@error('topic'){{ $message }}@enderror</span>
                            </div>
                        </div>
                        <div class="field @error('message') has-error @enderror">
                            <label for="f-message">Mensaje</label>
                            <textarea id="f-message" name="message" maxlength="3000" required placeholder="Cuéntame brevemente qué necesitas…">{{ old('message') }}</textarea>
                            <span class="field-error" data-error-for="message">@error('message'){{ $message }}@enderror</span>
                        </div>
                        <div class="hp" aria-hidden="true">
                            <label for="f-website">No llenar este campo</label>
                            <input id="f-website" name="website" type="text" tabindex="-1" autocomplete="off">
                        </div>
                        <div class="form-foot">
                            <small>Tus datos solo se usan para responderte.</small>
                            <button class="btn-send btn-shine" type="submit" id="sendBtn"><span class="spin" aria-hidden="true"></span><span class="txt">Enviar mensaje</span> @include('partials.icon', ['n' => 'send', 's' => 16])</button>
                        </div>
                    </form>
                </div>

                {{-- Calificación --}}
                <div class="rating reveal" id="rating" data-voted="{{ $rating['hasVoted'] ? '1' : '0' }}" data-mine="{{ $rating['myStars'] ?? 0 }}">
                    <p>¿Te gustó este portafolio?
                        <small id="ratingSummary">@if ($rating['total'] > 0){{ number_format($rating['average'], 1) }} de 5 · {{ $rating['total'] }} {{ $rating['total'] === 1 ? 'voto' : 'votos' }}@else Sé el primero en calificar @endif</small>
                    </p>
                    <div class="stars {{ $rating['hasVoted'] ? 'locked' : '' }}" role="group" aria-label="Calificación">
                        @for ($i = 1; $i <= 5; $i++)
                            <button class="star {{ $rating['hasVoted'] && $i <= $rating['myStars'] ? 'on' : '' }}" type="button" data-star="{{ $i }}" aria-label="{{ $i }} {{ $i === 1 ? 'estrella' : 'estrellas' }}">
                                <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9z"/></svg>
                            </button>
                        @endfor
                    </div>
                    <p class="rating-msg" id="ratingMsg" role="status" aria-live="polite">@if ($rating['hasVoted'])¡Gracias por tu calificación!@endif</p>
                </div>

                <footer class="foot">
                    <nav aria-label="Redes sociales">
                        @foreach ($p['social'] as $label => $url)
                            <a href="{{ $url }}" target="_blank" rel="noopener">{{ $label }}</a>
                        @endforeach
                    </nav>
                    <p>© {{ date('Y') }} {{ $profile['name'] }} · Hecho con Laravel</p>
                </footer>
            </section>
        </article>
    </main>

    {{-- ============ COLUMNA DERECHA: SISTEMAS ============ --}}
    <aside class="side-r" id="sistemas" data-section aria-label="Sistemas a medida para clientes">
        <div>
            <p class="sys-title">@include('partials.icon', ['n' => 'grid'])Sistemas a medida para clientes</p>
            <p class="sys-sub">Proyectos independientes que diseñé y desarrollé de principio a fin. Haz clic para ver las capturas.</p>
        </div>
        <div class="sys-tools" @unless ($showTools) hidden @endunless>
            <label for="sysSearch" class="sr-only">Buscar sistema</label>
            <div class="sq-wrap">
                <span style="color:var(--muted-2)">@include('partials.icon', ['n' => 'search'])</span>
                <input id="sysSearch" class="sq" type="search" placeholder="Buscar sistema…" autocomplete="off">
            </div>
            <div class="fchips" role="group" aria-label="Filtrar por tipo">
                @foreach ($filters as $key => $label)
                    <button class="fchip {{ $key === 'todos' ? 'is-on' : '' }}" type="button" data-filter="{{ $key }}" aria-pressed="{{ $key === 'todos' ? 'true' : 'false' }}">{{ $label }}</button>
                @endforeach
            </div>
            <p class="sys-count" id="sysCount" aria-live="polite">{{ $systems->count() }} {{ $systems->count() === 1 ? 'sistema' : 'sistemas' }}</p>
        </div>
        <div class="sys-empty" id="sysEmpty">No hay sistemas con ese filtro.<br><button type="button" id="sysReset">Ver todos</button></div>

        <div class="minis" id="sysList">
            @foreach ($systems as $s)
                <button class="shot" type="button" data-sys="{{ $s['id'] }}" data-cat="{{ $s['category'] }}" data-search="{{ \Illuminate\Support\Str::lower(\Illuminate\Support\Str::ascii($s['name'] . ' ' . $s['client'] . ' ' . $s['type'] . ' ' . $s['tags'])) }}" style="--accent:{{ $s['accent'] }}" aria-label="Ver capturas: {{ $s['name'] }} ({{ $s['type'] }})">
                    <span class="shot-frame">
                        @if (count($s['images']))
                            <img src="{{ $s['images'][0] }}" alt="" loading="lazy">
                        @else
                            <span class="mock-bar" aria-hidden="true"><i style="background:#F87171"></i><i style="background:#FBBF24"></i><i style="background:#34D399"></i></span>
                            <span class="mock" aria-hidden="true">
                                <span class="mock-side"><i></i><i></i><i></i></span>
                                <span class="mock-main"><span class="mock-h"></span><span class="mock-chart"><i style="height:40%"></i><i style="height:70%"></i><i style="height:55%"></i><i style="height:88%"></i></span></span>
                            </span>
                        @endif
                        <span class="shot-zoom">@include('partials.icon', ['n' => 'expand', 's' => 11, 'w' => 2.2])Ver</span>
                    </span>
                    <span class="shot-body">
                        <span class="shot-type">{{ $s['type'] }}</span>
                        <span class="shot-name">{{ $s['name'] }}</span>
                        @if ($s['client'])<span class="shot-client">{{ $s['client'] }}</span>@endif
                        @if (count($s['images']) > 1)<span class="shot-count">{{ count($s['images']) }} capturas</span>@endif
                    </span>
                </button>
            @endforeach
        </div>

        <div class="cta-box">
            <p>¿Tienes un proyecto?</p>
            <p>Backend, IA o automatización.</p>
            <a href="#contacto">Escríbeme</a>
        </div>
    </aside>
</div>

{{-- ============ GALERÍA ============ --}}
<div class="lb" id="lightbox" role="dialog" aria-modal="true" aria-labelledby="lbName" hidden>
    <div class="lb-box" id="lbBox">
        <div class="lb-head">
            <div style="min-width:0"><span class="lb-type" id="lbType"></span><span class="lb-name" id="lbName"></span><span class="lb-client" id="lbClient"></span></div>
            <div class="lb-tools"><span id="lbCounter"></span><button class="lb-close" type="button" id="lbClose" aria-label="Cerrar galería">@include('partials.icon', ['n' => 'close', 's' => 18, 'w' => 2.2])</button></div>
        </div>
        <div class="lb-stage" id="lbStage">
            <button class="lb-nav prev" type="button" id="lbPrev" aria-label="Captura anterior">@include('partials.icon', ['n' => 'left', 's' => 20, 'w' => 2.4])</button>
            <button class="lb-nav next" type="button" id="lbNext" aria-label="Captura siguiente">@include('partials.icon', ['n' => 'right', 's' => 20, 'w' => 2.4])</button>
        </div>
        <div class="lb-foot">
            <div style="min-width:0"><span class="lb-desc" id="lbDesc"></span><span class="lb-tags" id="lbTags"></span></div>
            <div class="lb-dots" id="lbDots"></div>
        </div>
    </div>
</div>

{{-- ============ WHATSAPP FLOTANTE ============ --}}
<div class="wa-float">
    <div class="wa-tip" id="waTip" role="status">
        <button class="wa-tip-close" type="button" id="waTipClose" aria-label="Cerrar aviso">×</button>
        <b>¿Hablamos por WhatsApp?</b>Respondo rápido a tus consultas.
    </div>
    <a class="wa-btn" href="{{ $whatsappUrl }}" target="_blank" rel="noopener" aria-label="Escribir por WhatsApp al {{ $profile['phone'] }}">
        @include('partials.icon', ['n' => 'chat', 's' => 30, 'w' => 1.8])
    </a>
</div>

{{-- ============ PANEL DE SISTEMAS ============ --}}
<div class="ov sysp" id="sysPanel" hidden role="dialog" aria-modal="true" aria-labelledby="syspTitle">
    <div class="ov-box sysp-box">
        <div class="sysp-head">
            <div>
                <p class="eyebrow">Sistemas</p>
                <h2 class="h2" id="syspTitle">Sistemas a medida para clientes</h2>
                <p class="sysp-sub">Proyectos independientes que diseñé y desarrollé de principio a fin. Elige uno para ver sus capturas.</p>
            </div>
            <button class="ov-close" type="button" id="syspClose" aria-label="Cerrar">@include('partials.icon', ['n' => 'close', 's' => 18])</button>
        </div>
        <div class="sysp-grid">
            @foreach ($systems as $s)
                <button type="button" class="sp-card" data-sys="{{ $s['id'] }}" style="--accent:{{ $s['accent'] }}" aria-label="Ver capturas: {{ $s['name'] }}">
                    <span class="sp-img">
                        @if (count($s['images']))<img src="{{ $s['images'][0] }}" alt="" loading="lazy">@endif
                        <span class="shot-zoom">@include('partials.icon', ['n' => 'expand', 's' => 11, 'w' => 2.2])Ver capturas</span>
                    </span>
                    <span class="sp-body">
                        <span class="shot-type">{{ $s['type'] }}</span>
                        <b>{{ $s['name'] }}</b>
                        <small>{{ $s['client'] }}</small>
                        @if ($s['description'])<span class="sp-desc">{{ $s['description'] }}</span>@endif
                        <span class="sp-count">{{ count($s['images']) }} {{ count($s['images']) === 1 ? 'captura' : 'capturas' }}</span>
                    </span>
                </button>
            @endforeach
        </div>
    </div>
</div>

{{-- ============ BUSCADOR GENERAL (Ctrl + K) ============ --}}
<div class="ov cmdk" id="cmdk" hidden role="dialog" aria-modal="true" aria-label="Buscar en el portafolio">
    <div class="ov-box cmdk-box">
        <label class="cmdk-input">
            @include('partials.icon', ['n' => 'search', 's' => 18])
            <input id="cmdkInput" type="text" placeholder="Busca sistemas, empresas, tecnologías…" autocomplete="off" spellcheck="false" role="combobox" aria-expanded="true" aria-controls="cmdkList" aria-autocomplete="list">
            <kbd>Esc</kbd>
        </label>
        <div class="cmdk-list" id="cmdkList" role="listbox" aria-label="Resultados"></div>
        <div class="cmdk-foot"><span><kbd>↑</kbd><kbd>↓</kbd> navegar</span><span><kbd>Enter</kbd> abrir</span><span><kbd>Esc</kbd> cerrar</span></div>
    </div>
</div>

<script type="application/json" id="systemsData">@json($systems)</script>
<script>window.PORTFOLIO = { rateUrl: @json(route('portfolio.rate')) };</script>
@endsection
