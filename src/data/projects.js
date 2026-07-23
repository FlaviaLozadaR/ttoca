export const projects = [
  {
    id: 'verdex',
    title: 'Verdex',
    subtitle: 'Reciclaje que sí conviene',
    category: 'Startup · Sostenibilidad',
    description:
      'Plataforma que convierte el reciclaje en recompensas reales: mapa de puntos de acopio, registro por QR y canje de puntos con aliados locales.',
    longDescription:
      'Verdex nace para resolver un problema simple: reciclar no suele convenir. La plataforma gamifica la economía circular con un sistema de puntos por material entregado, un mapa interactivo de puntos de acopio cercanos y un marketplace de recompensas (cafés, descuentos, vales) con negocios aliados. Incluye landing de producto orientada a inversión/impacto y una app con flujo de escaneo QR para registrar entregas.',
    image: '/verdex.png',
    accent: 'from-emerald-500 to-gold-500',
    demoUrl: 'https://verdex-henna.vercel.app',
    tags: ['React', 'Vite', 'React Leaflet', 'jsQR', 'React Router'],
    features: [
      'Mapa interactivo de puntos de reciclaje cercanos',
      'Registro de entregas por escaneo de código QR',
      'Sistema de puntos y niveles según material reciclado',
      'Marketplace de recompensas con aliados locales',
    ],
  },
  {
    id: 'forecast365',
    title: 'Forecast365',
    subtitle: 'Planificación de demanda con IA',
    category: 'Feria de emprendimiento · IA',
    description:
      'Plataforma de forecasting para pymes: proyecta demanda, visualiza tendencias con gráficos interactivos y exporta reportes a Excel.',
    longDescription:
      'Forecast365 fue desarrollado para una feria de emprendimiento como una herramienta de planificación de demanda asistida por IA, pensada para pequeñas y medianas empresas que hoy pronostican "a ojo". Combina dashboards con gráficos interactivos, importación/exportación de datos en Excel para integrarse a flujos de trabajo existentes, y una interfaz animada y responsiva pensada para presentarse frente a usuarios no técnicos.',
    image: '/forecast.png',
    accent: 'from-sky-500 to-gold-500',
    demoUrl: 'https://forecast-365.netlify.app',
    tags: ['React', 'Vite', 'Tailwind CSS', 'Framer Motion', 'Recharts', 'XLSX'],
    features: [
      'Dashboards de pronóstico con gráficos interactivos',
      'Importación y exportación de datos en Excel',
      'Animaciones fluidas con Framer Motion',
      'Diseño responsivo pensado para uso empresarial',
    ],
  },
  {
    id: 'legacy-bo',
    title: 'Legacy',
    subtitle: 'El conocimiento de toda una vida no debería jubilarse',
    category: 'HRTech · Inclusión laboral',
    description:
      'Conecta profesionales senior que se jubilan con sus sucesores junior mediante un acompañamiento estructurado de 6 meses, convirtiendo la salida de un líder en un activo para la organización.',
    longDescription:
      'Legacy es una plataforma de inclusión laboral que conecta profesionales senior con las empresas y sucesores que necesitan su criterio. En lugar de que el conocimiento organizacional se pierda con cada jubilación, Legacy lo convierte en un programa estructurado de transferencia con 4 roles diferenciados (senior, junior, empresa y RRHH), bitácoras auditables para reporte ESG y un marketplace verificado de mentores por sector. El resultado: una jubilación se transforma en un activo para la empresa y en el próximo capítulo de la carrera del profesional senior.',
    image: '/legacy.png',
    accent: 'from-violet-500 to-gold-500',
    demoUrl: 'https://legacy-bo.netlify.app',
    tags: ['React'],
    features: [
      'Programas estructurados de transferencia de conocimiento, no improvisación',
      '4 roles diferenciados: senior, junior, empresa y RRHH',
      'Bitácoras y entregables auditables para reporte ESG',
      'Marketplace verificado de mentores senior por sector',
      'Pipeline de jubilaciones y cobertura de sucesión, con ROI medible (~7× vs. costo de rotación)',
    ],
  },
  {
    id: 'ttoca',
    title: 'TTOCA',
    subtitle: 'Sistema de Gestión de Turnos',
    category: 'SaaS · Gestión',
    description:
      'Plataforma completa para gestión de turnos virtuales con tecnología QR, colas en tiempo real y panel administrativo.',
    longDescription:
      'TTOCA revoluciona la gestión de turnos mediante una solución completa que combina tecnología QR con actualizaciones en tiempo real.',
    image: '/ttoca.png',
    accent: 'from-gold-400 to-gold-600',
    demoUrl: 'https://ttoca.online',
    tags: ['React', 'WebSockets', 'QR Generation', 'Real-time'],
    features: [
      'Generación dinámica de QR',
      'Colas en tiempo real',
      'Panel administrativo completo',
      'Monitor de sala interactivo',
    ],
  },
  {
    id: 'upsame',
    title: 'UpsaMe',
    subtitle: 'Plataforma Web Universitaria (UPSA)',
    category: 'Plataforma universitaria',
    description:
      'Plataforma colaborativa para estudiantes con roles, publicaciones, filtros por materia, directorio y favoritos.',
    longDescription:
      'UpsaMe es una plataforma web para estudiantes de la UPSA, creada para fomentar la colaboración entre alumnos. Fue desarrollada con Flutter en el frontend y .NET 9 en el backend, usando Azure SQL Database y una integración con Calendly. Permite crear publicaciones según rol, comentar, guardar favoritos, buscar por materia, explorar un directorio por facultad/carrera y administrar un perfil personal.',
    image: '/upsame.png',
    accent: 'from-indigo-500 to-gold-500',
    demoUrl: 'https://upsamepro.netlify.app',
    tags: ['Flutter', '.NET 9', 'REST APIs', 'Azure SQL', 'Calendly'],
    features: [
      'Roles: estudiante y ayudante',
      'Publicaciones, comentarios y favoritos',
      'Filtros por materia en el home',
      'Directorio de usuarios por facultad y carrera',
      'Perfil con datos y publicaciones',
      'Integración con Calendly',
    ],
  },
  {
    id: 'derivabot',
    title: 'Derivabot',
    subtitle: 'Asistente Matemático Inteligente',
    category: 'Educación · Visión artificial',
    description:
      'Herramienta educativa que usa visión artificial y álgebra simbólica para resolver problemas matemáticos paso a paso.',
    longDescription:
      'Derivabot representa la convergencia entre educación y tecnología avanzada con algoritmos de visión artificial.',
    image: '/derivabot.png',
    accent: 'from-rose-500 to-gold-500',
    demoUrl: 'https://deribot.onrender.com',
    tags: ['Python', 'Computer Vision', 'SymPy', 'OCR'],
    features: [
      'Reconocimiento de imágenes matemáticas',
      'Resolución paso a paso',
      'Motor simbólico avanzado',
      'Interfaz educativa intuitiva',
    ],
  },
]
