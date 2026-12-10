<?php

/*
|--------------------------------------------------------------------------
| Contenido del portafolio
|--------------------------------------------------------------------------
| Todo el texto del portafolio vive aquí. Edita este archivo para cambiar
| tu información sin tocar las vistas.
*/

return [

    'profile' => [
        'name'      => 'Raúl Evangelista',
        'full_name' => 'Raúl Yhampiher Evangelista Sifuentes',
        'initials'  => 'RE',
        'role'      => 'Backend Developer & AI Solutions Engineer',
        'experience_badge' => '+4 años de experiencia',
        'headline'  => 'Bachiller en Ingeniería de Sistemas especializado en construir sistemas escalables y automatizar procesos críticos. Diseño arquitecturas robustas con Python, Node.js (NestJS) y PHP (Laravel/CodeIgniter), integrando APIs RESTful, webhooks, pasarelas de pago y bases de datos PostgreSQL y MySQL. Implemento soluciones de IA generativa con LangChain, RAG y agentes autónomos para maximizar la eficiencia operativa.',
        'summary'   => 'Desarrollador de software con experiencia en <strong>sistemas a medida</strong>, integración de APIs y automatización de procesos. Actualmente me enfoco en soluciones con <strong>Inteligencia Artificial</strong>.',
        'location'  => 'Lima, Perú',
        'email'     => env('PORTFOLIO_EMAIL', 'macroinformaticaedu@gmail.com'),
        'phone'     => '+51 989 855 739',
        'cv'        => 'cv/CV_Raul_Evangelista_Sifuentes.pdf',
        'years'     => 4,   // "4+ años"
        'companies' => 6,   // "06 empresas"
    ],

    'social' => [
        'LinkedIn' => 'https://www.linkedin.com/in/yhampiher/',
        'GitHub'   => 'https://github.com/macroinformatica',
        'YouTube'  => 'https://www.youtube.com/@macroinformaticaedu',
        'TikTok'   => 'https://www.tiktok.com/@macro_informaticaedu',
        'Facebook' => 'https://www.facebook.com/Macroinformaticaedu/',
    ],

    // Redes que se muestran en la ventana de perfil (inicio).
    'social_cards' => [
        ['name' => 'YouTube',  'handle' => '@macroinformaticaedu',  'url' => 'https://www.youtube.com/@macroinformaticaedu',  'icon' => 'video',  'color' => '#DC2626', 'soft' => '#FEF2F2', 'logo' => 'img/redes/youtube.svg'],
        ['name' => 'TikTok',   'handle' => '@macro_informaticaedu', 'url' => 'https://www.tiktok.com/@macro_informaticaedu', 'icon' => 'music',  'color' => '#111827', 'soft' => '#F3F4F6', 'logo' => 'img/redes/tiktok.svg'],
        ['name' => 'Facebook', 'handle' => '/Macroinformaticaedu',  'url' => 'https://www.facebook.com/Macroinformaticaedu/', 'icon' => 'people', 'color' => '#1D4ED8', 'soft' => '#EFF6FF', 'logo' => 'img/redes/facebook.svg'],
    ],

    // Número de WhatsApp en formato internacional, solo dígitos.
    'whatsapp' => [
        'number'  => env('WHATSAPP_NUMBER', '51989855739'),
        'message' => 'Hola Raúl, vi tu portafolio y me gustaría conversar sobre un proyecto.',
    ],

    // Correo que recibe los mensajes del formulario de contacto.
    'contact' => [
        'mail_to' => env('CONTACT_MAIL_TO', env('PORTFOLIO_EMAIL', 'macroinformaticaedu@gmail.com')),
        'topics'  => [
            'Sistema web a medida',
            'Solución con Inteligencia Artificial',
            'Automatización de procesos',
            'Integración de APIs / pagos',
            'Oferta laboral',
            'Otro',
        ],
    ],

    // Lenguajes y tecnologías: [nombre, iniciales, color de texto, color de fondo]
    'skills' => [
        ['Python',     'Py',  '#1D4ED8', '#EFF6FF', 'img/stack/python.svg'],
        ['PHP',        'PHP', '#4338CA', '#EEF2FF', 'img/stack/php.svg'],
        ['TypeScript', 'TS',  '#1E5FA8', '#EFF6FF', 'img/stack/typescript.svg'],
        ['Laravel',    'Lv',  '#FF2D20', '#FFF1F0', 'img/stack/laravel.svg'],
        ['React',      'Re',  '#0E7490', '#ECFEFF', 'img/stack/react.svg'],
        ['Node.js',    'Nd',  '#15803D', '#F0FDF4', 'img/stack/nodejs.svg'],
        ['MySQL',      'SQL', '#0E7490', '#F0F9FF', 'img/stack/mysql.svg'],
        ['LangChain',  'LC',  '#0F766E', '#F0FDFA', 'img/stack/langchain.svg'],
        ['n8n',        'n8n', '#BE123C', '#FFF1F2', 'img/stack/n8n.svg'],
    ],

    'terminal' => [
        'python  php  typescript  sql',
        'laravel  livewire  react  node.js',
        'mysql  postgresql  pinecone  weaviate  chroma',
        'langchain  rag  n8n  selenium  power-bi  git',
    ],

    'steps' => [
        ['Levantamiento de requerimientos', 'Entiendo el proceso del negocio antes de escribir una línea de código.'],
        ['Arquitectura y base de datos', 'Modelo MySQL/PostgreSQL y, si hay IA, la base vectorial adecuada.'],
        ['Desarrollo e integraciones', 'Laravel o Python, APIs, webhooks, pasarelas de pago y automatización.'],
        ['Despliegue con rendimiento y seguridad', 'Cuido cada capa hasta que el sistema está en producción.'],
    ],

    // Metodologías de trabajo. 'logo' => archivo en public/img/metodologias (null = se muestra el nombre como logotipo).
    'methods' => [
        ['name' => 'Scrum', 'full' => 'Marco de trabajo ágil', 'logo' => 'img/metodologias/scrum-alliance.svg', 'logo_alt' => 'Scrum Alliance', 'wide' => true,
         'text' => 'Organizo el trabajo en sprints cortos con entregas funcionales, seguimiento diario y revisión con el cliente al cierre de cada ciclo.',
         'tags' => ['Sprints', 'Daily', 'Review', 'Retrospectiva']],
        ['name' => 'XP', 'full' => 'Extreme Programming', 'logo' => null, 'logo_alt' => 'XP', 'wide' => false,
         'text' => 'Código limpio y probado: pruebas automatizadas, refactorización continua, integración frecuente y entregas pequeñas.',
         'tags' => ['TDD', 'Refactorización', 'Integración continua']],
        ['name' => 'Metodología Ágil', 'full' => 'Manifiesto Ágil', 'logo' => 'img/metodologias/agile.svg', 'logo_alt' => 'Ágil', 'wide' => false,
         'text' => 'Colaboración cercana con el cliente, respuesta rápida al cambio y software funcionando desde las primeras semanas.',
         'tags' => ['Iterativo', 'Incremental', 'Feedback']],
        ['name' => 'UWE', 'full' => 'UML-based Web Engineering', 'logo' => 'img/metodologias/uml.svg', 'logo_alt' => 'UML', 'wide' => false,
         'text' => 'Modelo los sistemas web con UML antes de programar: requisitos, contenido, navegación y presentación.',
         'tags' => ['Casos de uso', 'Navegación', 'Presentación']],
    ],

    // Experiencia laboral (tomada del CV). 'current' => true marca el trabajo actual.
    'experience' => [
        [
            'year' => '2026', 'duration' => '11 meses', 'current' => true, 'badge' => 'Actual',
            'role' => 'Analista Programador', 'company' => 'INTERMET S.A.C. – EXPOCOBRE',
            'short' => 'INTERMET – EXPOCOBRE',
            'period' => 'Enero 2026 – Actualidad', 'location' => 'Santiago de Surco, Lima',
            'functions' => [
                'Diseñé e integré APIs RESTful y microservicios con Mercado Pago, GoHighLevel CRM y WhatsApp Business (AiSensy) para automatizar transacciones, gestión de leads y campañas masivas con alta disponibilidad.',
                'Automaticé de principio a fin el flujo de lead, pago y credencial, con notificaciones por WhatsApp vía webhooks, eliminando tareas manuales del equipo comercial y operativo.',
                'Desarrollé un sistema de credencialización y control de acceso con Python, LangChain y RAG, reduciendo significativamente los tiempos de procesamiento y validación de usuarios.',
                'Coordiné con las áreas comercial y operativa para levantar requerimientos y convertirlos en soluciones técnicas.',
            ],
            'tags' => ['Python', 'LangChain', 'APIs REST', 'Webhooks'],
        ],
        [
            'year' => '2026', 'duration' => '9 meses', 'current' => true, 'badge' => 'Medio tiempo',
            'role' => 'Desarrollador Backend', 'company' => 'Consultores Internacionales en Minería y Proyectos',
            'short' => 'Minería y Proyectos',
            'period' => 'Marzo 2026 – Actualidad', 'location' => 'Santiago de Surco, Lima',
            'functions' => [
                'Desarrollé sistemas de gestión de eventos e integración de contactos con Python y CodeIgniter 4, con control de asistencia por QR, impresión térmica Brother y algoritmos de deduplicación.',
                'Construí un escáner de tarjetas de presentación con Gemini AI para extracción automatizada de datos, validación y exportación masiva a Excel.',
                'Gestioné la persistencia en bases de datos relacionales (MySQL, PostgreSQL) y vectoriales (Pinecone, Weaviate), optimizando los tiempos de respuesta en búsquedas semánticas.',
            ],
            'tags' => ['Python', 'CodeIgniter 4', 'Gemini AI', 'PostgreSQL'],
        ],
        [
            'year' => '2025', 'duration' => '6 meses', 'current' => false, 'badge' => null,
            'role' => 'Web Scraping y Automatización de Datos', 'company' => 'Grupo Éxitos E.I.R.L.',
            'short' => 'Grupo Éxitos',
            'period' => 'Julio 2025 – Diciembre 2025', 'location' => 'San Isidro, Lima',
            'functions' => [
                'Diseñé pipelines de extracción y procesamiento de datos web con Python (Requests, BeautifulSoup, Selenium) en Google Colab.',
                'Limpié, normalicé y deduplicé datos con Pandas, almacenándolos en MySQL, PostgreSQL y Google Sheets y conectándolos a tableros de Power BI para el monitoreo de KPIs.',
                'Documenté los flujos de extracción y transformación para facilitar su mantenimiento y reutilización.',
            ],
            'tags' => ['Python', 'Selenium', 'Pandas', 'Power BI'],
        ],
        [
            'year' => '2025', 'duration' => '5 meses', 'current' => false, 'badge' => 'Remoto',
            'role' => 'Desarrollador de Software', 'company' => 'Préstamos Relámpago',
            'short' => 'Préstamos Relámpago',
            'period' => 'Enero 2025 – Mayo 2025', 'location' => 'Saltillo, México',
            'functions' => [
                'Desarrollé de principio a fin un sistema web de gestión financiera en Laravel para el cobro de cuotas diarias, semanales y quincenales, incrementando en <strong>70%</strong> el control interno de cobranzas.',
                'Diseñé la base de datos en MySQL para préstamos, cuotas, intereses y mora, e implementé módulos de clientes, préstamos, pagos y estados de cuenta con roles y permisos por usuario.',
                'Automaticé la generación de contratos, cronogramas y reportes PDF, reduciendo en <strong>40%</strong> los tiempos de atención.',
                'Desarrollé reportes de cobranza por cobrador, ruta y periodo para el seguimiento de pagos pendientes, desplegando mejoras de forma iterativa con el equipo de cobranza.',
            ],
            'tags' => ['Laravel', 'MySQL'],
        ],
        [
            'year' => '2024', 'duration' => '7 meses', 'current' => false, 'badge' => 'Remoto',
            'role' => 'Desarrollador de Software', 'company' => 'Servicios Financieros Súmate S.A.C.',
            'short' => 'Súmate S.A.C.',
            'period' => 'Mayo 2024 – Noviembre 2024', 'location' => 'Sechura, Piura',
            'functions' => [
                'Construí módulos de administración crediticia (backend y frontend) con Laravel, Livewire, WireUI, Tailwind CSS y Bootstrap, con parametrización dinámica de montos, tasas, plazos y asignación de asesores.',
                'Desarrollé interfaces reactivas que agilizaron el registro y seguimiento de créditos sin recargas de página.',
                'Modelé la base de datos en PostgreSQL e implementé roles y permisos (administrador, asesor, cajero).',
            ],
            'tags' => ['Laravel', 'Livewire', 'Tailwind CSS', 'PostgreSQL'],
        ],
        [
            'year' => '2022', 'duration' => '2 años 3 meses', 'current' => false, 'badge' => null,
            'role' => 'Desarrollador de Software', 'company' => 'Estudio Jurídico Chumbes Muñoz',
            'short' => 'Estudio Chumbes Muñoz',
            'period' => 'Enero 2022 – Marzo 2024', 'location' => 'Huacho, Lima',
            'functions' => [
                'Diseñé y construí de principio a fin una plataforma web legal en PHP y MySQL que centraliza expedientes y la trazabilidad de procesos judiciales, con acceso desde laptops y tablets.',
                'Desarrollé módulos de seguimiento, alertas automatizadas y generación de documentos legales, reduciendo en <strong>30%</strong> los errores administrativos y los tiempos de redacción.',
            ],
            'tags' => ['PHP', 'MySQL'],
        ],
    ],

    /*
    | Sistemas a medida para clientes (proyectos independientes).
    | 'category': web | ia | auto | datos | api
    | 'images'  : rutas dentro de public/ (por ejemplo 'img/sistemas/inventario-1.jpg').
    |             Si se deja vacío, se muestra una vista de ejemplo.
    | TODO: reemplaza estos ejemplos por tus sistemas reales.
    */
    'systems' => [
        [
            'name'        => 'InnovaTicket · Venta de Entradas',
            'client'      => 'Plataforma propia · Tingo María y todo el Perú',
            'type'        => 'Plataforma de ticketing',
            'category'    => 'web',
            'description' => 'Plataforma de venta de entradas hecha en Perú para que cualquier organizador venda online, cobre y controle el ingreso a su evento: compra en 3 pasos desde el celular, pago con Yape/Plin por QR, entradas con código QR al correo, registro gratuito para eventos libres, cupones, cortesías y venta en boletería, promotores con enlace propio, control de acceso escaneando el QR (avisa si la entrada ya fue usada), panel del organizador con ventas, registros y liquidaciones, CRM de asistentes y libro de reclamaciones. Reserva las entradas mientras la persona paga, calcula comisiones con IGV y evita vender más que el aforo.',
            'tags'        => 'Laravel · PHP',
            'accent'      => '#4F46E5',
            'images'      => [
                'img/sistemas/innovaticket-1.webp', // Portada con próximos eventos
                'img/sistemas/innovaticket-2.webp', // Página del evento
                'img/sistemas/innovaticket-3.webp', // Compra en 3 pasos
                'img/sistemas/innovaticket-4.webp', // Dashboard del organizador
                'img/sistemas/innovaticket-5.webp', // Ventas
                'img/sistemas/innovaticket-6.webp', // CRM de asistentes
                'img/sistemas/innovaticket-7.webp', // Control de puerta (escaneo QR)
            ],
        ],
        [
            'name'        => 'Plataforma de Cursos Digitales InterMet',
            'client'      => 'InterMet · Metalurgia y minería',
            'type'        => 'E-commerce de cursos',
            'category'    => 'web',
            'description' => 'Plataforma de comercialización de cursos y congresos de metalurgia y minería que digitaliza toda la venta, desde que el cliente elige un curso hasta que recibe su acceso: catálogo de más de 180 cursos con buscador, filtros y paginación; pago con Niubiz mediante enlaces por curso; registro de pagos con validación automática de constancias por OCR (monto, número de operación, comercio y fecha) y detección de constancias duplicadas o editadas; cuentas de clientes con historial de pedidos; y panel administrativo por roles para verificar pagos, enviar accesos, ver reportes y actualizar el catálogo desde Google Sheets o Excel.',
            'tags'        => 'Laravel 13 · PHP 8.3 · MySQL · JavaScript · Vite · Bootstrap 5 · Tesseract.js (OCR)',
            'accent'      => '#1D4ED8',
            'images'      => [
                'img/sistemas/intermet-1.webp', // Programas de alta especialización
                'img/sistemas/intermet-2.webp', // Catálogo de programas
                'img/sistemas/intermet-3.webp', // Carrusel de programas
                'img/sistemas/intermet-4.webp', // Detalle del programa
                'img/sistemas/intermet-5.webp', // Cursos y congresos digitales
            ],
        ],
        [
            'name'        => 'Sistema de Préstamos y Cobranzas',
            'client'      => 'PILAR ODRA S.A.C. · Nasca',
            'type'        => 'Sistema web',
            'category'    => 'web',
            'description' => 'Préstamos diarios, semanales, quincenales y mensuales, cobranza del día con filtros, pagos manuales, cajas y reportes en PDF y Excel.',
            'tags'        => 'Laravel · MySQL · PDF · Excel',
            'accent'      => '#1A5CDB',
            'images'      => [
                'img/sistemas/prestamos-1.webp', // Lista de préstamos y reportes
                'img/sistemas/prestamos-2.webp', // Lista por cobrar del día
                'img/sistemas/prestamos-3.webp', // Nuevo préstamo y tipos de plazo
                'img/sistemas/prestamos-4.webp', // Confirmar pago manual
                'img/sistemas/prestamos-5.webp', // Movimientos de caja
                'img/sistemas/prestamos-6.webp', // Ingreso a caja
                'img/sistemas/prestamos-7.webp', // Reporte PDF de cartera
            ],
        ],
        [
            'name'        => 'Sistema para Bares y Discotecas',
            'client'      => 'Inversiones Aventura',
            'type'        => 'Punto de venta',
            'category'    => 'web',
            'description' => 'Sistema POS para bares, discotecas y night clubs: los mozos toman pedidos desde la tablet o el celular (con o sin anfitriona y su recargo), la barra los recibe en vivo con sonido y los marca como listos, y el flujo sigue hasta el cobro. Incluye caja con apertura, Corte X y cierre por efectivo, tarjeta y Yape/Plin, gastos y devoluciones de la noche, comisiones de anfitrionas por día y semana, control de inventario y facturación electrónica (boletas SUNAT).',
            'tags'        => 'POS · Caja · Inventario · Facturación electrónica',
            'accent'      => '#DB2777',
            'images'      => [
                'img/sistemas/bar-1.webp', // Mozo: tomar pedido
                'img/sistemas/bar-2.webp', // Pedidos y cobros en vivo
                'img/sistemas/bar-3.webp', // Barman: pedidos por preparar
                'img/sistemas/bar-4.webp', // Caja
                'img/sistemas/bar-5.webp', // Comisiones de anfitrionas
            ],
        ],
        [
            'name'        => 'Sistema de Gestión Hotelera',
            'client'      => 'Hotel Los Ciruelos · Zúñiga, Cañete',
            'type'        => 'Sistema web',
            'category'    => 'web',
            'description' => 'Automatiza el hotel de punta a punta: recepción, alquiler por horas o por noche, check-in y salida, caja por turnos, minibar, comprobantes, reportes y reservas web con adelanto por Yape o Plin.',
            'tags'        => 'Laravel · MySQL',
            'accent'      => '#0F766E',
            'images'      => [
                'img/sistemas/hotel-5.webp', // Web: portada del hotel (portada del sistema)
                'img/sistemas/hotel-1.webp', // Recepción: alquiler rápido
                'img/sistemas/hotel-2.webp', // Configuración: tipos de habitación
                'img/sistemas/hotel-3.webp', // Web: reserva en línea con pago del 50 %
                'img/sistemas/hotel-4.webp', // Web: habitaciones y precios
            ],
        ],
        [
            'name'        => 'CRM para el Sector Minero',
            'client'      => 'Consultores Internacionales en Minería y Proyectos',
            'type'        => 'CRM',
            'category'    => 'datos',
            'description' => 'Centraliza empresas, profesionales y decisores clave de la minería (contacto, cargo, sector, país y unidad de negocio) con carga CSV, búsqueda, detección de duplicados, segmentación por reglas, exportación a CSV/Excel y envío de correos.',
            'tags'        => 'CodeIgniter 4 · PHP · Mailgun',
            'accent'      => '#A16207',
            'images'      => [
                'img/sistemas/crm-1.webp', // Panel de contactos
                'img/sistemas/crm-2.webp', // Segmentación por reglas
                'img/sistemas/crm-3.webp', // Agregar contacto
                'img/sistemas/crm-4.webp', // Inicio de sesión
            ],
        ],
        [
            'name'        => 'Sistema POS Multiempresa',
            'client'      => 'Multiempresa · varias sucursales',
            'type'        => 'Punto de venta',
            'category'    => 'web',
            'description' => 'Automatiza y controla de manera eficiente los procesos de compra, venta, stock y traslado de productos entre todas tus sucursales.',
            'tags'        => 'Compras · Ventas · Stock · Traslados',
            'accent'      => '#7C3AED',
            'images'      => [
                'img/sistemas/pos-1.webp', // Tablero
            ],
        ],
        [
            'name'        => 'Sistema de Inventario',
            'client'      => 'Laravel 12 + Livewire',
            'type'        => 'Sistema web',
            'category'    => 'web',
            'description' => 'Solución web moderna para gestionar de forma eficiente, segura y centralizada los productos, almacenes y movimientos de stock de una organización. Gracias a Livewire, todo responde en tiempo real y sin recargar la página.',
            'tags'        => 'Laravel 12 · Livewire',
            'accent'      => '#0369A1',
            'images'      => [
                'img/sistemas/inventario-1.webp', // Dashboard
            ],
        ],
        [
            'name'        => 'Sistema de Gestión para Gimnasios',
            'client'      => 'Gimnasios, academias y centros fitness',
            'type'        => 'Sistema web',
            'category'    => 'web',
            'description' => 'Plataforma moderna e intuitiva que optimiza la administración operativa y financiera de gimnasios, academias de entrenamiento y centros fitness, mejorando la experiencia del administrador y de los clientes.',
            'tags'        => 'Laravel 12',
            'accent'      => '#047857',
            'images'      => [
                'img/sistemas/gym-1.webp', // Nueva membresía
            ],
        ],
        [
            'name'        => 'Plataforma de Simulacros de Examen',
            'client'      => 'Evalúa · Profe López',
            'type'        => 'Plataforma web',
            'category'    => 'web',
            'description' => 'Simulacros de ascenso y nombramiento docente iguales al examen real: preguntas de años anteriores por especialidad, cronómetro en tiempo real, navegador de preguntas, notas y marcadores, resultado inmediato por competencia con la explicación de cada respuesta, descarga en PDF y planes de suscripción.',
            'tags'        => '',
            'accent'      => '#1D4ED8',
            'images'      => [
                'img/sistemas/simulacros-1.webp', // Portada
                'img/sistemas/simulacros-2.webp', // Cómo funciona
                'img/sistemas/simulacros-3.webp', // Panel del docente
                'img/sistemas/simulacros-4.webp', // Resolviendo un simulacro
                'img/sistemas/simulacros-5.webp', // Resultado
            ],
        ],
        [
            'name'        => 'Aula Virtual con Gestión Académica',
            'client'      => 'Centro de Idiomas',
            'type'        => 'Plataforma de cursos en línea',
            'category'    => 'web',
            'description' => 'Plataforma de cursos en línea con paneles para administrador, docente y estudiante: grupos y horarios, módulos con lecciones, tareas, material y exámenes, asistencia y notas, además de cobranza, cierre de caja y pagos de los alumnos.',
            'tags'        => '',
            'accent'      => '#15803D',
            'images'      => [
                'img/sistemas/aula-1.webp', // Inicio de sesión
                'img/sistemas/aula-2.webp', // Grupos (administrador)
                'img/sistemas/aula-3.webp', // Panel del docente
                'img/sistemas/aula-4.webp', // Lecciones y tareas
                'img/sistemas/aula-5.webp', // Mis cursos (estudiante)
            ],
        ],
        // Agrega aquí tus próximos sistemas con la misma estructura.
    ],

    'system_filters' => [
        'todos' => 'Todos',
        'web'   => 'Web',
        'ia'    => 'IA',
        'auto'  => 'Automatización',
        'datos' => 'Datos',
        'api'   => 'APIs',
    ],
];
