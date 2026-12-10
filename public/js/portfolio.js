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
        var RGB = '212,42,2', LINK = 130, GRAB = 190;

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
            for (var i = 0; i < decos.length; i++) {
                var d = parseFloat(decos[i].getAttribute('data-depth')) || .5;
                decos[i].style.setProperty('--dx', (c.mx * -46 * d).toFixed(1) + 'px');
                decos[i].style.setProperty('--dy', (sp * 110 * d + c.my * -46 * d).toFixed(1) + 'px');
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

    // Ctrl/Cmd + K o el botón "Buscar" enfocan el buscador de sistemas.
    function focusSearch() {
        var aside = $('#sistemas');
        if (aside) aside.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
        setTimeout(function () { if (sysSearch) sysSearch.focus({ preventScroll: true }); }, reduceMotion ? 0 : 350);
    }
    var searchBtn = $('#searchBtn');
    if (searchBtn) searchBtn.addEventListener('click', focusSearch);
    document.addEventListener('keydown', function (e) {
        if ((e.ctrlKey || e.metaKey) && (e.key === 'k' || e.key === 'K')) { e.preventDefault(); focusSearch(); }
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
            document.body.style.overflow = '';
            if (lastTrigger) lastTrigger.focus({ preventScroll: true });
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
})();
