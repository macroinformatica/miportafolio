/* Portafolio — Raúl Evangelista */
(function () {
    'use strict';

    var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var csrf = (document.querySelector('meta[name="csrf-token"]') || {}).content || '';
    var $ = function (sel, ctx) { return (ctx || document).querySelector(sel); };
    var $$ = function (sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); };

    /* ---------------- Partículas (estilo particles.js) ---------------- */
    (function particles() {
        var cv = $('#particles');
        if (!cv || !cv.getContext) return;
        var ctx = cv.getContext('2d');
        var P = [], W = 0, H = 0, raf = null;
        var mouse = { x: -9999, y: -9999 };
        var RGB = '255,45,32', LINK = 130, GRAB = 190;

        function mk() {
            return { x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - .5) * .4, vy: (Math.random() - .5) * .4, r: Math.random() * 1.6 + 1.1, accent: Math.random() < .25 };
        }
        function resize() {
            var r = cv.getBoundingClientRect();
            var dpr = Math.min(window.devicePixelRatio || 1, 2);
            W = r.width; H = r.height;
            cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            var n = Math.max(12, Math.min(140, Math.round(W * H / 15000)));
            if (W < 700) n = Math.round(n * .6);
            while (P.length < n) P.push(mk());
            P.length = n;
            if (reduceMotion) draw();
        }
        function draw() {
            ctx.clearRect(0, 0, W, H);
            var i, j, a, b, d;
            for (i = 0; i < P.length; i++) {
                a = P[i];
                if (!reduceMotion) {
                    a.x += a.vx; a.y += a.vy;
                    if (a.x < 0 || a.x > W) a.vx *= -1;
                    if (a.y < 0 || a.y > H) a.vy *= -1;
                    var dx = a.x - mouse.x, dy = a.y - mouse.y, dm = Math.sqrt(dx * dx + dy * dy);
                    if (dm < 90 && dm > .1) { a.x += dx / dm * .6; a.y += dy / dm * .6; }
                }
            }
            ctx.lineWidth = 1;
            for (i = 0; i < P.length; i++) {
                a = P[i];
                for (j = i + 1; j < P.length; j++) {
                    b = P[j];
                    d = Math.sqrt((a.x - b.x) * (a.x - b.x) + (a.y - b.y) * (a.y - b.y));
                    if (d < LINK) {
                        ctx.strokeStyle = 'rgba(148,163,184,' + ((1 - d / LINK) * .38).toFixed(3) + ')';
                        ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
                    }
                }
                d = Math.sqrt((a.x - mouse.x) * (a.x - mouse.x) + (a.y - mouse.y) * (a.y - mouse.y));
                if (d < GRAB) {
                    ctx.strokeStyle = 'rgba(' + RGB + ',' + ((1 - d / GRAB) * .65).toFixed(3) + ')';
                    ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke();
                }
            }
            for (i = 0; i < P.length; i++) {
                a = P[i];
                ctx.fillStyle = a.accent ? 'rgba(' + RGB + ',.85)' : 'rgba(148,163,184,.9)';
                ctx.beginPath(); ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2); ctx.fill();
            }
            if (!reduceMotion) raf = requestAnimationFrame(draw);
        }
        window.addEventListener('resize', resize);
        window.addEventListener('mousemove', function (e) {
            var r = cv.getBoundingClientRect();
            mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top;
            if (reduceMotion) draw();
        }, { passive: true });
        document.addEventListener('mouseleave', function () { mouse.x = -9999; mouse.y = -9999; });
        // Pausa la animación cuando la pestaña no está visible.
        document.addEventListener('visibilitychange', function () {
            if (document.hidden) { if (raf) cancelAnimationFrame(raf); raf = null; }
            else if (!reduceMotion && !raf) draw();
        });
        resize();
        draw();
    })();

    /* ---------------- Contadores ---------------- */
    $$('[data-count]').forEach(function (el) {
        var out = el.querySelector('b') || el;
        var target = parseInt(el.getAttribute('data-count'), 10) || 0;
        var suffix = el.getAttribute('data-suffix') || '';
        var pad = parseInt(el.getAttribute('data-pad') || '0', 10);
        var fmt = function (n) { var s = String(n); while (s.length < pad) s = '0' + s; return s + suffix; };
        if (reduceMotion) { out.textContent = fmt(target); return; }
        out.textContent = fmt(0);
        var start = performance.now() + 600, dur = 1600;
        (function tick(now) {
            var p = Math.max(0, Math.min(1, (now - start) / dur));
            out.textContent = fmt(Math.round(target * (1 - Math.pow(1 - p, 3))));
            if (p < 1) requestAnimationFrame(tick);
        })(performance.now());
    });

    /* ---------------- Ventana de perfil: parallax 3D ---------------- */
    (function parallax() {
        var stage = $('#pxStage'), card = $('#pxCard');
        if (!stage || !card || reduceMotion) return;
        var decos = $$('.px-deco', stage);
        var finePointer = window.matchMedia && window.matchMedia('(pointer: fine)').matches;
        var t = { rx: 0, ry: 0, mx: 0, my: 0 };   // objetivo
        var c = { rx: 0, ry: 0, mx: 0, my: 0 };   // valor actual (suavizado)
        var gx = 50, gy = 0, running = false, lastScroll = 0;

        function kick() { if (!running) { running = true; requestAnimationFrame(frame); } }

        if (finePointer) {
            stage.addEventListener('pointermove', function (e) {
                var r = card.getBoundingClientRect();
                var px = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width));
                var py = Math.max(0, Math.min(1, (e.clientY - r.top) / r.height));
                t.rx = (py - .5) * -10;
                t.ry = (px - .5) * 14;
                t.mx = px - .5; t.my = py - .5;
                gx = px * 100; gy = py * 100;
                card.classList.add('is-hover');
                kick();
            });
            stage.addEventListener('pointerleave', function () {
                t.rx = 0; t.ry = 0; t.mx = 0; t.my = 0;
                card.classList.remove('is-hover');
                kick();
            });
        }
        window.addEventListener('scroll', function () { lastScroll = performance.now(); kick(); }, { passive: true });
        window.addEventListener('resize', kick);

        function frame(now) {
            var r = stage.getBoundingClientRect();
            var vh = window.innerHeight || 1;
            // -1 cuando está abajo de la pantalla, 0 al centro, +1 arriba.
            var sp = Math.max(-1.2, Math.min(1.2, (vh / 2 - (r.top + r.height / 2)) / vh));
            var k = .1;
            c.rx += (t.rx - c.rx) * k; c.ry += (t.ry - c.ry) * k;
            c.mx += (t.mx - c.mx) * .08; c.my += (t.my - c.my) * .08;

            card.style.setProperty('--rx', (c.rx + sp * 6).toFixed(2) + 'deg');
            card.style.setProperty('--ry', c.ry.toFixed(2) + 'deg');
            card.style.setProperty('--sy', (sp * -18).toFixed(1) + 'px');
            card.style.setProperty('--gx', gx.toFixed(1) + '%');
            card.style.setProperty('--gy', gy.toFixed(1) + '%');
            var amp = window.innerWidth < 860 ? 24 : 110; // en celular el movimiento es más suave para no tapar el texto
            for (var i = 0; i < decos.length; i++) {
                var d = parseFloat(decos[i].getAttribute('data-depth')) || .5;
                decos[i].style.setProperty('--dx', (c.mx * -46 * d).toFixed(1) + 'px');
                decos[i].style.setProperty('--dy', (sp * amp * d + c.my * -46 * d).toFixed(1) + 'px');
            }
            var moving = Math.abs(t.rx - c.rx) > .02 || Math.abs(t.ry - c.ry) > .02 || Math.abs(t.mx - c.mx) > .002 || Math.abs(t.my - c.my) > .002;
            if (moving || now - lastScroll < 200) requestAnimationFrame(frame);
            else running = false;
        }
        kick();
    })();

    /* ---------------- Aparición al hacer scroll ---------------- */
    var reveals = $$('.reveal');
    if ('IntersectionObserver' in window && !reduceMotion) {
        var ro = new IntersectionObserver(function (entries) {
            entries.forEach(function (en) {
                if (en.isIntersecting) { en.target.classList.add('is-visible'); ro.unobserve(en.target); }
            });
        }, { threshold: .12, rootMargin: '0px 0px -40px 0px' });
        reveals.forEach(function (el) { ro.observe(el); });
    } else {
        reveals.forEach(function (el) { el.classList.add('is-visible'); });
    }

    /* ---------------- Menú activo según la sección ---------------- */
    var spyLinks = $$('[data-spy]');
    if ('IntersectionObserver' in window) {
        var so = new IntersectionObserver(function (entries) {
            entries.forEach(function (en) {
                if (!en.isIntersecting) return;
                var id = en.target.id;
                spyLinks.forEach(function (a) { a.classList.toggle('is-active', a.getAttribute('data-spy') === id); });
            });
        }, { rootMargin: '-40% 0px -55% 0px' });
        $$('[data-section]').forEach(function (s) { if (s.id !== 'sistemas') so.observe(s); });
    }

    /* ---------------- Menú móvil ---------------- */
    var menuBtn = $('#menuBtn');
    if (menuBtn) {
        var setMenu = function (open) {
            document.body.classList.toggle('menu-open', open);
            menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
        };
        menuBtn.addEventListener('click', function () { setMenu(!document.body.classList.contains('menu-open')); });
        $$('#sideMenu a').forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
    }

    /* ---------------- Copiar stack ---------------- */
    var copyBtn = $('#copyStack');
    if (copyBtn && navigator.clipboard) {
        copyBtn.addEventListener('click', function () {
            navigator.clipboard.writeText($('#stackText').innerText).then(function () {
                copyBtn.setAttribute('aria-label', 'Copiado');
                copyBtn.style.color = '#34D399';
                setTimeout(function () { copyBtn.style.color = ''; copyBtn.setAttribute('aria-label', 'Copiar stack'); }, 1500);
            });
        });
    }

    /* ---------------- Sistemas: búsqueda y filtros ---------------- */
    var shots = $$('.shot');
    var sysSearch = $('#sysSearch');
    var currentCat = 'todos';
    var norm = function (t) { return (t || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''); };

    function applyFilters() {
        var q = norm(sysSearch ? sysSearch.value.trim() : '');
        var visible = 0;
        shots.forEach(function (el) {
            var okCat = currentCat === 'todos' || el.getAttribute('data-cat') === currentCat;
            var okQ = !q || (el.getAttribute('data-search') || '').indexOf(q) !== -1;
            var show = okCat && okQ;
            if (show && el.hidden) { el.hidden = false; el.classList.remove('pop'); void el.offsetWidth; el.classList.add('pop'); }
            if (!show) el.hidden = true;
            if (show) visible++;
        });
        $('#sysCount').textContent = visible === 1 ? '1 sistema' : visible + ' sistemas';
        $('#sysEmpty').classList.toggle('show', visible === 0);
    }
    function setCat(cat) {
        currentCat = cat;
        $$('.fchip').forEach(function (b) {
            var on = b.getAttribute('data-filter') === cat;
            b.classList.toggle('is-on', on);
            b.setAttribute('aria-pressed', on ? 'true' : 'false');
        });
        applyFilters();
    }
    $$('.fchip').forEach(function (b) { b.addEventListener('click', function () { setCat(b.getAttribute('data-filter')); }); });
    if (sysSearch) sysSearch.addEventListener('input', applyFilters);
    var resetBtn = $('#sysReset');
    if (resetBtn) resetBtn.addEventListener('click', function () { if (sysSearch) sysSearch.value = ''; setCat('todos'); });
    $$('[data-filter-link]').forEach(function (a) {
        a.addEventListener('click', function () { setCat(a.getAttribute('data-filter-link')); });
    });

    /* ---------------- Galería con zoom desde la miniatura ---------------- */
    var systems = [];
    try { systems = JSON.parse($('#systemsData').textContent || '[]'); } catch (err) { systems = []; }
    var lb = $('#lightbox'), lbBox = $('#lbBox'), stage = $('#lbStage');
    var current = null, slide = 0, lastTrigger = null, closeTimer = null;
    var BARS = [['40%', '70%', '55%', '88%', '62%'], ['65%', '45%', '80%', '72%', '38%'], ['30%', '58%', '76%', '90%', '50%']];

    function slidesOf(sys) { return sys.images && sys.images.length ? sys.images.length : 3; }

    function renderSlide() {
        if (!current) return;
        var old = $('.lb-slide', stage) || $('img', stage);
        if (old) old.remove();
        var total = slidesOf(current);
        var node;
        if (current.images && current.images.length) {
            node = document.createElement('img');
            node.className = 'lb-slide';
            node.src = current.images[slide];
            node.alt = current.name + ' — captura ' + (slide + 1) + ' de ' + total;
            node.style.objectFit = 'contain';
            node.style.width = '100%';
            node.style.height = '100%';
        } else {
            var b = BARS[slide % BARS.length];
            node = document.createElement('div');
            node.className = 'lb-slide';
            node.setAttribute('aria-hidden', 'true');
            node.innerHTML =
                '<span class="mock" style="--accent:' + current.accent + '">' +
                '<span class="mock-side"><i></i><i></i><i></i><i></i><i></i></span>' +
                '<span class="mock-main"><span class="mock-h"></span><span class="mock-kpis"><i></i><i></i><i></i></span>' +
                '<span class="mock-chart"><i style="height:' + b[0] + '"></i><i style="height:' + b[1] + '"></i><i style="height:' + b[2] + '"></i><i style="height:' + b[3] + '"></i><i style="height:' + b[4] + '"></i></span></span></span>' +
                '<span class="mock-label">Aquí va tu captura ' + (slide + 1) + '</span>';
        }
        stage.insertBefore(node, stage.firstChild);
        $('#lbCounter').textContent = 'Captura ' + (slide + 1) + ' de ' + total;
        var dots = $('#lbDots');
        dots.innerHTML = '';
        for (var k = 0; k < total; k++) {
            var btn = document.createElement('button');
            btn.type = 'button';
            btn.setAttribute('aria-label', 'Ir a la captura ' + (k + 1));
            if (k === slide) btn.className = 'is-on';
            btn.innerHTML = '<i></i>';
            (function (n) { btn.addEventListener('click', function () { slide = n; renderSlide(); }); })(k);
            dots.appendChild(btn);
        }
        var multi = total > 1;
        $('#lbPrev').hidden = !multi;
        $('#lbNext').hidden = !multi;
    }

    function openLightbox(sys, trigger) {
        if (closeTimer) { clearTimeout(closeTimer); closeTimer = null; }
        current = sys; slide = 0; lastTrigger = trigger;
        lbBox.style.setProperty('--accent', sys.accent);
        $('#lbType').textContent = sys.type;
        $('#lbName').textContent = sys.name;
        $('#lbClient').textContent = sys.client || '';
        $('#lbDesc').textContent = sys.description || '';
        $('#lbTags').textContent = sys.tags || '';
        // Calcula desde dónde "sale" la imagen (posición de la miniatura).
        var r = trigger.getBoundingClientRect();
        var vw = window.innerWidth, vh = window.innerHeight;
        var fw = Math.min(960, vw - 48);
        lbBox.style.setProperty('--dx', Math.round(r.left + r.width / 2 - vw / 2) + 'px');
        lbBox.style.setProperty('--dy', Math.round(r.top + r.height / 2 - vh / 2) + 'px');
        lbBox.style.setProperty('--s', String(Math.max(.12, Math.min(1, r.width / fw))));
        renderSlide();
        lb.hidden = false;
        lb.classList.remove('closing');
        void lb.offsetWidth;
        lb.classList.add('open');
        document.body.style.overflow = 'hidden';
        setTimeout(function () { $('#lbClose').focus({ preventScroll: true }); }, 60);
    }

    function closeLightbox() {
        if (!lb.classList.contains('open') || lb.classList.contains('closing')) return;
        // Recalcula la posición por si la página se movió.
        if (lastTrigger && !lastTrigger.hidden) {
            var r = lastTrigger.getBoundingClientRect();
            var vw = window.innerWidth, vh = window.innerHeight;
            lbBox.style.setProperty('--dx', Math.round(r.left + r.width / 2 - vw / 2) + 'px');
            lbBox.style.setProperty('--dy', Math.round(r.top + r.height / 2 - vh / 2) + 'px');
        }
        lb.classList.add('closing');
        closeTimer = setTimeout(function () {
            lb.classList.remove('open', 'closing');
            lb.hidden = true;
            document.body.style.overflow = document.querySelector('.ov.open') ? 'hidden' : '';
            if (lastTrigger && document.contains(lastTrigger)) lastTrigger.focus({ preventScroll: true });
            closeTimer = null;
        }, reduceMotion ? 0 : 330);
    }

    shots.forEach(function (el) {
        el.addEventListener('click', function () {
            var sys = systems[parseInt(el.getAttribute('data-sys'), 10)];
            if (sys) openLightbox(sys, el);
        });
    });
    // Enlaces del menú izquierdo que abren directamente la galería de un sistema.
    $$('[data-open-sys]').forEach(function (a) {
        a.addEventListener('click', function (e) {
            e.preventDefault();
            var id = a.getAttribute('data-open-sys');
            var trigger = $('.shot[data-sys="' + id + '"]');
            var sys = systems[parseInt(id, 10)];
            if (sys && trigger) openLightbox(sys, trigger);
        });
    });

    if (lb) {
        $('#lbClose').addEventListener('click', closeLightbox);
        lb.addEventListener('click', function (e) { if (e.target === lb) closeLightbox(); });
        $('#lbPrev').addEventListener('click', function () { var t = slidesOf(current); slide = (slide - 1 + t) % t; renderSlide(); });
        $('#lbNext').addEventListener('click', function () { var t = slidesOf(current); slide = (slide + 1) % t; renderSlide(); });
        document.addEventListener('keydown', function (e) {
            if (lb.hidden) return;
            if (e.key === 'Escape') closeLightbox();
            if (e.key === 'ArrowRight') $('#lbNext').click();
            if (e.key === 'ArrowLeft') $('#lbPrev').click();
            if (e.key === 'Tab') {
                var f = $$('button:not([hidden])', lbBox);
                if (!f.length) return;
                var first = f[0], last = f[f.length - 1];
                if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
                else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
            }
        });
    }

    /* ---------------- Formulario de contacto ---------------- */
    var form = $('#contactForm');
    if (form && window.fetch && window.FormData) {
        var okBox = $('#formOk'), errBox = $('#formErr'), sendBtn = $('#sendBtn');

        var clearErrors = function () {
            $$('.field', form).forEach(function (f) { f.classList.remove('has-error'); });
            $$('[data-error-for]', form).forEach(function (s) { s.textContent = ''; });
            errBox.classList.remove('show'); errBox.textContent = '';
        };
        var showErrors = function (errors) {
            var firstField = null;
            Object.keys(errors || {}).forEach(function (name) {
                var slot = $('[data-error-for="' + name + '"]', form);
                if (slot) {
                    slot.textContent = errors[name][0];
                    slot.closest('.field').classList.add('has-error');
                    if (!firstField) firstField = form.elements[name];
                }
            });
            errBox.textContent = 'Revisa los campos marcados.';
            errBox.classList.add('show');
            if (firstField && firstField.focus) firstField.focus();
        };

        form.addEventListener('submit', function (e) {
            e.preventDefault();
            clearErrors();
            okBox.classList.remove('show');
            sendBtn.disabled = true;
            sendBtn.classList.add('is-loading');
            $('.txt', sendBtn).textContent = 'Enviando…';

            fetch(form.action, {
                method: 'POST',
                headers: { 'Accept': 'application/json', 'X-CSRF-TOKEN': csrf, 'X-Requested-With': 'XMLHttpRequest' },
                body: new FormData(form),
                credentials: 'same-origin'
            }).then(function (res) {
                return res.json().catch(function () { return {}; }).then(function (data) { return { status: res.status, data: data }; });
            }).then(function (r) {
                if (r.status >= 200 && r.status < 300) {
                    okBox.textContent = r.data.message || '¡Mensaje enviado!';
                    okBox.classList.add('show');
                    form.reset();
                    okBox.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' });
                } else if (r.status === 422) {
                    showErrors(r.data.errors);
                } else if (r.status === 429) {
                    errBox.textContent = 'Enviaste varios mensajes seguidos. Espera un minuto e inténtalo de nuevo.';
                    errBox.classList.add('show');
                } else if (r.status === 419) {
                    errBox.textContent = 'La página caducó. Recárgala e inténtalo de nuevo.';
                    errBox.classList.add('show');
                } else {
                    errBox.textContent = 'No se pudo enviar el mensaje. Escríbeme por WhatsApp o al correo.';
                    errBox.classList.add('show');
                }
            }).catch(function () {
                errBox.textContent = 'Sin conexión. Revisa tu internet e inténtalo de nuevo.';
                errBox.classList.add('show');
            }).then(function () {
                sendBtn.disabled = false;
                sendBtn.classList.remove('is-loading');
                $('.txt', sendBtn).textContent = 'Enviar mensaje';
            });
        });
    }

    /* ---------------- Calificación ---------------- */
    var ratingBox = $('#rating');
    if (ratingBox && window.fetch) {
        var starsWrap = $('.stars', ratingBox);
        var stars = $$('.star', ratingBox);
        var paint = function (n, cls) { stars.forEach(function (s, i) { s.classList.toggle(cls, i < n); }); };
        stars.forEach(function (s, idx) {
            s.addEventListener('mouseenter', function () { if (!starsWrap.classList.contains('locked')) paint(idx + 1, 'hover'); });
            s.addEventListener('mouseleave', function () { paint(0, 'hover'); });
            s.addEventListener('click', function () {
                if (starsWrap.classList.contains('locked')) return;
                var n = idx + 1;
                starsWrap.classList.add('locked');
                paint(0, 'hover'); paint(n, 'on');
                fetch(window.PORTFOLIO.rateUrl, {
                    method: 'POST',
                    headers: { 'Accept': 'application/json', 'Content-Type': 'application/json', 'X-CSRF-TOKEN': csrf },
                    body: JSON.stringify({ stars: n }),
                    credentials: 'same-origin'
                }).then(function (res) { return res.json().then(function (d) { return { status: res.status, data: d }; }); })
                .then(function (r) {
                    $('#ratingMsg').textContent = r.data.message || '¡Gracias!';
                    var s = r.data.summary;
                    if (s && s.total) {
                        $('#ratingSummary').textContent = Number(s.average).toFixed(1) + ' de 5 · ' + s.total + (s.total === 1 ? ' voto' : ' votos');
                        if (s.myStars) paint(s.myStars, 'on');
                    }
                    if (r.status >= 400 && r.status !== 409) { starsWrap.classList.remove('locked'); paint(0, 'on'); }
                }).catch(function () {
                    $('#ratingMsg').textContent = 'No se pudo guardar tu calificación. Inténtalo de nuevo.';
                    starsWrap.classList.remove('locked'); paint(0, 'on');
                });
            });
        });
    }

    /* ---------------- WhatsApp flotante ---------------- */
    var tip = $('#waTip');
    if (tip) {
        var seen = false;
        try { seen = sessionStorage.getItem('waTipSeen') === '1'; } catch (err) {}
        if (!seen) {
            setTimeout(function () { tip.classList.add('show'); }, 4000);
            setTimeout(function () { tip.classList.remove('show'); }, 12000);
        }
        $('#waTipClose').addEventListener('click', function () {
            tip.classList.remove('show');
            try { sessionStorage.setItem('waTipSeen', '1'); } catch (err) {}
        });
    }

    /* ---------- Redes sociales: efecto al hacer clic y luego abrir el enlace ---------- */
    (function () {
        var cards = document.querySelectorAll('.soc, .tech');
        if (!cards.length) return;
        var layer = null;
        setTimeout(function () { getLayer(); }, 0); // se crea antes del primer clic para evitar parpadeos
        function getLayer() {
            if (!layer) { layer = document.createElement('div'); layer.className = 'fx-layer'; layer.setAttribute('aria-hidden', 'true'); document.body.appendChild(layer); }
            return layer;
        }
        function openLink(url) {
            if (/^(mailto|tel):/.test(url)) { window.location.href = url; return; }
            var w = window.open(url, '_blank');
            if (w) { try { w.opener = null; } catch (err) {} } else { window.location.href = url; }
        }
        var cv = null, ctx = null, parts = [], rings = [], running = false, last = 0;
        function setupCanvas() {
            var L = getLayer();
            if (!cv) { cv = document.createElement('canvas'); cv.className = 'fx-canvas'; L.appendChild(cv); ctx = cv.getContext('2d'); }
            var dpr = Math.min(window.devicePixelRatio || 1, 2);
            cv.width = innerWidth * dpr; cv.height = innerHeight * dpr;
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        }
        function tick(now) {
            var dt = Math.min(40, now - (last || now)); last = now;
            ctx.clearRect(0, 0, innerWidth, innerHeight);
            rings = rings.filter(function (r) {
                r.t += dt; if (r.t < 0) return true;
                var k = Math.min(1, r.t / r.dur), e = 1 - Math.pow(1 - k, 3);
                ctx.globalAlpha = 1 - k; ctx.strokeStyle = r.c; ctx.lineWidth = 4 * (1 - k) + 1;
                ctx.beginPath(); ctx.arc(r.x, r.y, 10 + e * r.max, 0, Math.PI * 2); ctx.stroke();
                return k < 1;
            });
            parts = parts.filter(function (q) {
                q.t += dt; var k = q.t / q.life; if (k >= 1) return false;
                var f = Math.pow(.9, dt / 16);
                q.vx *= f; q.vy = q.vy * f + .018 * dt; q.x += q.vx * dt / 16; q.y += q.vy * dt / 16; q.r += q.vr * dt / 16;
                var sc = k < .15 ? .3 + k / .15 * .7 : 1 - (k - .15) * .7;
                ctx.globalAlpha = k > .6 ? 1 - (k - .6) / .4 : 1;
                ctx.save(); ctx.translate(q.x, q.y); ctx.rotate(q.r); ctx.scale(sc, sc);
                if (q.shape === 1) { ctx.fillStyle = q.c; ctx.fillRect(-q.s / 2, -q.s / 2, q.s, q.s * .6); }
                else if (q.shape === 2) { ctx.fillStyle = '#FFF'; ctx.strokeStyle = q.c; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(0, 0, q.s / 2, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); }
                else { ctx.fillStyle = q.c; ctx.beginPath(); ctx.arc(0, 0, q.s / 2, 0, Math.PI * 2); ctx.fill(); }
                ctx.restore();
                return true;
            });
            ctx.globalAlpha = 1;
            if (parts.length || rings.length) requestAnimationFrame(tick);
            else { running = false; ctx.clearRect(0, 0, innerWidth, innerHeight); }
        }
        function burst(x, y, brand) {
            if (!running) setupCanvas();
            rings.push({ x: x, y: y, t: 0, dur: 700, max: 70, c: brand }, { x: x, y: y, t: -130, dur: 800, max: 110, c: brand });
            var n = 30;
            for (var k = 0; k < n; k++) {
                var ang = (Math.PI * 2 * k) / n + (Math.random() - .5) * .45;
                var sp = 6 + Math.random() * 7;
                parts.push({ x: x, y: y, vx: Math.cos(ang) * sp, vy: Math.sin(ang) * sp - 1.5, s: 6 + Math.random() * 7, shape: k % 3,
                    r: Math.random() * 6, vr: (Math.random() - .5) * .4, t: 0, life: 850 + Math.random() * 400, c: brand });
            }
            if (!running) { running = true; last = 0; requestAnimationFrame(tick); }
        }
        function toast(card, text, brand) {
            var rc = card.getBoundingClientRect();
            var t = document.createElement('span'); t.className = 'fx-toast'; t.textContent = text;
            t.style.setProperty('--brand', brand);
            t.style.left = (rc.left + rc.width / 2) + 'px'; t.style.top = (rc.top - 46) + 'px';
            getLayer().appendChild(t);
            t.animate([
                { transform: 'translate(-50%, 14px) scale(.8)', opacity: 0 },
                { transform: 'translate(-50%, 0) scale(1)', opacity: 1 }
            ], { duration: 320, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'both' });
            return t;
        }
        function hideToast(t) {
            if (!t) return;
            var a = t.animate([{ opacity: 1, transform: 'translate(-50%, 0) scale(1)' }, { opacity: 0, transform: 'translate(-50%, -8px) scale(.95)' }],
                { duration: 220, easing: 'ease-in', fill: 'forwards' });
            a.onfinish = function () { t.remove(); };
        }
        function info(card) {
            var small = card.querySelector('.soc-txt small');
            if (small && !card._handle) card._handle = small.textContent;
            return {
                brand: getComputedStyle(card).getPropertyValue('--brand').trim() || '#111827',
                name: (card.querySelector('.soc-txt b, .tech-n') || {}).textContent || '',
                small: small, ic: card.querySelector('.soc-ic, .tech-ic'), rc: card.getBoundingClientRect(), link: card.tagName === 'A'
            };
        }
        function getFill(card) {
            if (!card._fill) { card._fill = document.createElement('span'); card._fill.className = 'soc-fill'; card.insertBefore(card._fill, card.firstChild); }
            return card._fill;
        }
        function placeFill(fill, rc, x, y) {
            var fx = Math.max(0, Math.min(rc.width, x - rc.left)), fy = Math.max(0, Math.min(rc.height, y - rc.top));
            fill.style.setProperty('--fx', (fx / rc.width * 100) + '%');
            fill.style.setProperty('--fy', (fy / rc.height * 100) + '%');
            return Math.hypot(Math.max(fx, rc.width - fx), Math.max(fy, rc.height - fy)) / 5 + 2;
        }
        function spinIcon(ic, big) {
            if (!ic) return;
            ic.animate([{ transform: 'rotate(0) scale(1)' }, { transform: 'rotate(-14deg) scale(.85)', offset: .2 }, { transform: 'rotate(360deg) scale(' + (big ? 1.22 : 1.15) + ')', offset: .7 }, { transform: 'rotate(360deg) scale(1)' }],
                { duration: 760, easing: 'cubic-bezier(.3,.6,.2,1)' });
        }
        function burstFrom(ic, x, y, brand) {
            if (ic) { var ri = ic.getBoundingClientRect(); burst(ri.left + ri.width / 2, ri.top + ri.height / 2, brand); }
            else burst(x, y, brand);
        }

        /* Mouse: el efecto aparece al pasar por encima */
        function enter(card, e) {
            var d = info(card), fill = getFill(card);
            card._hot = true;
            var reach = placeFill(fill, d.rc, e.clientX, e.clientY);
            if (card._fillAnim) card._fillAnim.cancel();
            card._fillAnim = fill.animate([{ transform: 'scale(0)' }, { transform: 'scale(' + reach + ')' }], { duration: 480, easing: 'cubic-bezier(.3,.7,.2,1)', fill: 'forwards' });
            card.classList.add('is-launch');
            if (d.small) d.small.textContent = card.getAttribute('data-hint') || 'Clic para visitar';
            spinIcon(d.ic, false);
            var now = Date.now();
            if (!card._lastBurst || now - card._lastBurst > 900) { card._lastBurst = now; burstFrom(d.ic, e.clientX, e.clientY, d.brand); }
            hideToast(card._toast);
            if (d.link) card._toast = toast(card, card.getAttribute('data-toast') || ('Visitar mi ' + d.name + ' ↗'), d.brand);
        }
        function leave(card, e) {
            if (!card._hot) return;
            card._hot = false;
            var d = info(card), fill = getFill(card);
            var reach = placeFill(fill, d.rc, e.clientX, e.clientY);
            if (card._fillAnim) card._fillAnim.cancel();
            card._fillAnim = fill.animate([{ transform: 'scale(' + reach + ')' }, { transform: 'scale(0)' }], { duration: 380, easing: 'cubic-bezier(.5,0,.75,0)', fill: 'forwards' });
            card.classList.remove('is-launch');
            if (d.small) d.small.textContent = card._handle;
            hideToast(card._toast); card._toast = null;
        }

        /* Táctil (sin hover): efecto completo al tocar y luego abre */
        function launch(card, e) {
            var d = info(card), fill = getFill(card), url = card.href;
            var reach = placeFill(fill, d.rc, e.clientX || d.rc.left + d.rc.width / 2, e.clientY || d.rc.top + d.rc.height / 2);
            var bar = document.createElement('span'); bar.className = 'soc-bar'; card.appendChild(bar);
            card.classList.add('is-launch');
            if (d.small) d.small.textContent = 'Abriendo…';
            if (card._fillAnim) card._fillAnim.cancel();
            card._fillAnim = fill.animate([{ transform: 'scale(0)' }, { transform: 'scale(' + reach + ')' }], { duration: 520, easing: 'cubic-bezier(.3,.7,.2,1)', fill: 'forwards' });
            bar.animate([{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }], { duration: 680, delay: 80, easing: 'cubic-bezier(.6,0,.3,1)', fill: 'forwards' });
            card.animate([{ scale: '1' }, { scale: '.94', offset: .18 }, { scale: '1.05', offset: .55 }, { scale: '1' }], { duration: 650, easing: 'ease-out' });
            spinIcon(d.ic, true);
            burstFrom(d.ic, e.clientX, e.clientY, d.brand);
            var t = toast(card, card.getAttribute('data-toast') || ('Abriendo ' + d.name + ' ↗'), d.brand);
            setTimeout(function () { openLink(url); }, 720);
            setTimeout(function () {
                hideToast(t);
                card._fillAnim = fill.animate([{ opacity: 1, transform: 'scale(' + reach + ')' }, { opacity: 0, transform: 'scale(' + reach + ')' }], { duration: 350, fill: 'forwards' });
                card._fillAnim.onfinish = function () { if (card._fillAnim) card._fillAnim.cancel(); };
                bar.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 300, fill: 'forwards' }).onfinish = function () { bar.remove(); };
                card.classList.remove('is-launch');
                if (d.small) d.small.textContent = card._handle;
            }, 1250);
        }

        window.addEventListener('scroll', function () {
            cards.forEach(function (c) { if (c._toast) { hideToast(c._toast); c._toast = null; } });
        }, { passive: true });
        cards.forEach(function (card) {
            if (reduceMotion || !card.animate) return; // sin animaciones: enlace normal
            card.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') enter(card, e); });
            card.addEventListener('pointerleave', function (e) { if (e.pointerType === 'mouse') leave(card, e); });
            if (card.tagName !== 'A') {
                card.addEventListener('pointerdown', function (e) {
                    if (e.pointerType === 'mouse') return;
                    enter(card, e);
                    clearTimeout(card._tapT);
                    card._tapT = setTimeout(function () { leave(card, e); }, 900);
                });
                return;
            }
            card.addEventListener('click', function (e) {
                if (e.ctrlKey || e.metaKey || e.shiftKey || e.button !== 0) return;
                if (card._hot) {
                    // con mouse el efecto ya se vio: pequeño "pulso" y se abre al instante
                    card.animate([{ scale: '1' }, { scale: '.95', offset: .35 }, { scale: '1' }], { duration: 280, easing: 'ease-out' });
                    var d = info(card); burstFrom(d.ic, e.clientX, e.clientY, d.brand);
                    return; // el enlace abre normal en otra pestaña
                }
                e.preventDefault();
                if (card.classList.contains('is-launch')) return;
                launch(card, e);
            });
        });
    })();

    /* ================= Panel de sistemas y buscador general ================= */
    (function () {
        var panel = $('#sysPanel'), cmdk = $('#cmdk');
        if (!panel || !cmdk) return;
        var lastFocus = null;

        function openOv(ov, focusEl) {
            lastFocus = document.activeElement;
            ov.hidden = false; void ov.offsetWidth; ov.classList.add('open');
            document.body.style.overflow = 'hidden';
            setTimeout(function () { if (focusEl) focusEl.focus({ preventScroll: true }); }, 30);
        }
        function closeOv(ov, keepFocus) {
            if (ov.hidden) return;
            ov.classList.remove('open');
            setTimeout(function () {
                ov.hidden = true;
                if (!document.querySelector('.ov.open') && (!lb || lb.hidden)) document.body.style.overflow = '';
            }, reduceMotion ? 0 : 220);
            if (!keepFocus && lastFocus && document.contains(lastFocus)) lastFocus.focus({ preventScroll: true });
        }
        function lbOpen() { return lb && !lb.hidden; }

        /* ---- Panel "Sistemas" ---- */
        function openPanel() { closeOv(cmdk, true); openOv(panel, $('.sp-card', panel) || $('#syspClose')); }
        $$('[data-open-panel]').forEach(function (a) { a.addEventListener('click', function (e) { e.preventDefault(); openPanel(); }); });
        $('#syspClose').addEventListener('click', function () { closeOv(panel); });
        panel.addEventListener('click', function (e) { if (e.target === panel) closeOv(panel); });
        $$('.sp-card', panel).forEach(function (c) {
            c.addEventListener('click', function () {
                var sys = systems[parseInt(c.getAttribute('data-sys'), 10)];
                if (sys) openLightbox(sys, c);
            });
        });

        /* ---- Índice para el buscador ---- */
        var items = [];
        function add(group, title, sub, keywords, run) {
            items.push({ group: group, title: title, sub: sub || '', key: norm(title + ' ' + (sub || '') + ' ' + (keywords || '')), run: run });
        }
        function goTo(sel, flashSel) {
            var el = $(sel); if (!el) return;
            // Muestra ya los bloques animados para medir su posición final.
            $$('.reveal', el).concat(el.classList.contains('reveal') ? [el] : []).forEach(function (r) { r.style.transition = 'none'; r.classList.add('is-visible'); void r.offsetWidth; r.style.transition = ''; });
            var hd = $('.site-header'), off = (hd ? hd.getBoundingClientRect().height : 0) + 20;
            window.scrollTo({ top: Math.max(0, el.getBoundingClientRect().top + window.scrollY - off), behavior: reduceMotion ? 'auto' : 'smooth' });
            var f = flashSel ? $(flashSel) : el;
            if (f) { f.classList.remove('hl-flash'); void f.offsetWidth; f.classList.add('hl-flash'); setTimeout(function () { f.classList.remove('hl-flash'); }, 1900); }
        }
        // Sistemas
        systems.forEach(function (sys, i) {
            add('Sistemas', sys.name, sys.client, sys.type + ' ' + sys.tags + ' ' + sys.description, function () {
                var t = $('.shot[data-sys="' + i + '"]');
                var r = t ? t.getBoundingClientRect() : null;
                if (!t || r.bottom < 0 || r.top > innerHeight || r.width === 0) {
                    openOv(panel); t = $('.sp-card[data-sys="' + i + '"]', panel);
                }
                setTimeout(function () { openLightbox(sys, t); }, 60);
            });
        });
        // Experiencia
        $$('.tl-item').forEach(function (it) {
            var role = ($('.tl-role', it) || {}).textContent || '';
            var co = ($('.tl-company', it) || {}).textContent || '';
            var year = ($('.tl-year', it) || {}).textContent || '';
            add('Experiencia', role.trim(), co.trim() + (year ? ' · ' + year.trim() : ''), it.textContent, function () { goTo('#' + it.id, '#' + it.id + ' .tl-card'); });
        });
        // Tecnologías
        $$('.tgrid .tech').forEach(function (t, i) {
            var n = ($('.tech-n', t) || {}).textContent || '';
            add('Tecnologías', n.trim(), 'Stack técnico', '', function () { goTo('#stack', '.tgrid .tech:nth-child(' + (i + 1) + ')'); });
        });
        // Metodologías
        $$('.method').forEach(function (m, i) {
            var n = ($('.method-names b', m) || {}).textContent || '';
            var f = ($('.method-names small', m) || {}).textContent || '';
            add('Metodologías', n.trim(), f.trim(), m.textContent, function () { goTo('#metodologias', '.method:nth-child(' + (i + 1) + ')'); });
        });
        // Contacto
        $$('.cinfo').forEach(function (c) {
            var n = ($('.soc-txt b', c) || {}).textContent || '';
            add('Contacto', n.trim(), (c.getAttribute('aria-label') || '').replace(/^[^:]*:\s*/, ''), 'contacto escribir', function () {
                var url = c.href;
                if (/^(mailto|tel):/.test(url)) window.location.href = url; else window.open(url, '_blank', 'noopener');
            });
        });
        // Redes
        $$('.socials .soc').forEach(function (c) {
            var n = ($('.soc-txt b', c) || {}).textContent || '';
            add('Redes sociales', n.trim(), (($('.soc-txt small', c) || {}).textContent || '').trim(), 'redes social', function () { window.open(c.href, '_blank', 'noopener'); });
        });
        // Secciones
        [['Introducción', '#intro', 'inicio sobre mi perfil'], ['Metodologías', '#metodologias', 'scrum xp agil uwe'], ['Stack técnico', '#stack', 'lenguajes tecnologias'],
         ['Experiencia laboral', '#experiencia', 'trabajo empresas'], ['Contacto', '#contacto', 'formulario mensaje']].forEach(function (x) {
            add('Secciones', x[0], 'Ir a la sección', x[2], function () { goTo(x[1]); });
        });
        add('Secciones', 'Sistemas a medida', 'Ver todos los sistemas', 'proyectos clientes', openPanel);

        /* ---- Buscador (Ctrl + K) ---- */
        var input = $('#cmdkInput'), list = $('#cmdkList'), results = [], active = 0;
        function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
        function mark(text, q) {
            if (!q) return esc(text);
            var n = norm(text), i = n.indexOf(q);
            if (i < 0) return esc(text);
            return esc(text.slice(0, i)) + '<mark>' + esc(text.slice(i, i + q.length)) + '</mark>' + esc(text.slice(i + q.length));
        }
        var ICON = { 'Sistemas': '▦', 'Experiencia': '◷', 'Tecnologías': '⌘', 'Metodologías': '↻', 'Contacto': '✉', 'Redes sociales': '★', 'Secciones': '#' };
        function render() {
            var q = norm(input.value.trim());
            var words = q.split(/\s+/).filter(Boolean);
            if (!q) {
                results = items.filter(function (it) { return it.group === 'Secciones' || it.group === 'Sistemas'; });
            } else {
                results = items.filter(function (it) { return words.every(function (w) { return it.key.indexOf(w) !== -1; }); })
                    .sort(function (a, b) { return (norm(b.title).indexOf(q) === 0) - (norm(a.title).indexOf(q) === 0); });
            }
            active = 0;
            if (!results.length) {
                list.innerHTML = '<p class="cmdk-empty">Sin resultados para «' + esc(input.value.trim()) + '». Prueba con <b>Laravel</b>, <b>hotel</b> o <b>Python</b>.</p>';
                return;
            }
            var html = '', lastGroup = '';
            results.forEach(function (it, i) {
                if (it.group !== lastGroup) { html += '<p class="cmdk-group">' + it.group + '</p>'; lastGroup = it.group; }
                html += '<button type="button" class="cmdk-item' + (i === 0 ? ' is-active' : '') + '" role="option" data-i="' + i + '">' +
                    '<span class="cmdk-ic" aria-hidden="true">' + (ICON[it.group] || '•') + '</span>' +
                    '<span class="cmdk-txt"><b>' + mark(it.title, words[0] || '') + '</b>' + (it.sub ? '<small>' + mark(it.sub, words[0] || '') + '</small>' : '') + '</span>' +
                    '<span class="cmdk-go" aria-hidden="true">↵</span></button>';
            });
            list.innerHTML = html;
        }
        function setActive(i) {
            var btns = $$('.cmdk-item', list); if (!btns.length) return;
            active = (i + btns.length) % btns.length;
            btns.forEach(function (b, k) { b.classList.toggle('is-active', k === active); });
            btns[active].scrollIntoView({ block: 'nearest' });
        }
        function runAt(i) {
            var it = results[i]; if (!it) return;
            closeOv(cmdk, true);
            setTimeout(it.run, reduceMotion ? 0 : 120);
        }
        function openCmdk() { if (lbOpen()) return; closeOv(panel, true); input.value = ''; render(); openOv(cmdk, input); }
        input.addEventListener('input', render);
        input.addEventListener('keydown', function (e) {
            if (e.key === 'ArrowDown') { e.preventDefault(); setActive(active + 1); }
            else if (e.key === 'ArrowUp') { e.preventDefault(); setActive(active - 1); }
            else if (e.key === 'Enter') { e.preventDefault(); runAt(active); }
        });
        list.addEventListener('click', function (e) { var b = e.target.closest('.cmdk-item'); if (b) runAt(parseInt(b.getAttribute('data-i'), 10)); });
        list.addEventListener('mousemove', function (e) { var b = e.target.closest('.cmdk-item'); if (b) setActive(parseInt(b.getAttribute('data-i'), 10)); });
        cmdk.addEventListener('click', function (e) { if (e.target === cmdk) closeOv(cmdk); });
        ['#searchBtn', '#searchBtnMobile'].forEach(function (sel) { var b = $(sel); if (b) b.addEventListener('click', openCmdk); });

        document.addEventListener('keydown', function (e) {
            if ((e.ctrlKey || e.metaKey) && (e.key === 'k' || e.key === 'K')) { e.preventDefault(); if (cmdk.hidden) openCmdk(); else closeOv(cmdk); return; }
            if (e.key === 'Escape' && !lbOpen()) {
                if (!cmdk.hidden) closeOv(cmdk); else if (!panel.hidden) closeOv(panel);
            }
            if (e.key === 'Tab' && !lbOpen()) {
                var ov = !cmdk.hidden ? cmdk : (!panel.hidden ? panel : null);
                if (!ov) return;
                var f = $$('button, input, a[href]', ov).filter(function (x) { return x.offsetParent !== null; });
                if (!f.length) return;
                if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
                else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
            }
        });
    })();
})();
