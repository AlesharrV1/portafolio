export const profile = {
  name: 'Luis German Quintela Barrientos',
  role: { es: 'Desarrollador de software y soluciones ERP', en: 'Software developer & ERP solutions' },
  summary: {
    es: 'Desarrollador de software y estudiante de Ingeniería de Sistemas (UDI), enfocado en sistemas ERP, aplicaciones web y móviles, y automatización con IA. He llevado a producción sistemas de gestión, puntos de venta y agentes conversacionales para empresas reales. Resuelvo problemas, aprendo rápido por mi cuenta y acompaño los proyectos desde el análisis de requisitos hasta el despliegue.',
    en: 'Software developer and Systems Engineering student (UDI), focused on ERP systems, web and mobile apps, and AI automation. I have taken management systems, point-of-sale systems and conversational agents to production for real companies. I solve problems, learn fast on my own, and follow projects from requirements analysis to deployment.',
  },
  location: 'Santa Cruz de la Sierra, Bolivia',
  phone: '70035982',
  email: 'quintelabarrientoscristian@gmail.com',
  linkedin: 'https://www.linkedin.com/in/luis-german-quintela-barrientos-37970a248/',
  github: 'https://github.com/AlesharrDev',
  photo: '/img/me.webp',
};

const t = (name: string, icon: string, mono = false) => ({ name, icon: `/img/tech/${icon}.svg`, mono });

export const skills = [
  { group: { es: 'Backend', en: 'Backend' }, items: [t('NestJS', 'nestjs'), t('Node.js', 'nodejs'), t('Express', 'express', true), t('Laravel', 'laravel'), t('PHP', 'php'), t('Go', 'go'), t('Python', 'python')] },
  { group: { es: 'Frontend', en: 'Frontend' }, items: [t('React', 'react'), t('Next.js', 'nextjs', true), t('Astro', 'astro'), t('Angular', 'angular')] },
  { group: { es: 'Móvil', en: 'Mobile' }, items: [t('Expo / React Native', 'expo', true), t('Ionic', 'ionic')] },
  { group: { es: 'Bases de datos', en: 'Databases' }, items: [t('PostgreSQL', 'postgresql'), t('MySQL', 'mysql'), t('SQL Server', 'sqlserver'), t('MariaDB', 'mariadb'), t('MongoDB', 'mongodb'), t('Supabase', 'supabase')] },
  { group: { es: 'Inteligencia artificial', en: 'Artificial intelligence' }, items: [t('Claude', 'claude'), t('Claude Code', 'claude'), t('MCP', 'mcp'), t('Agentes IA · WhatsApp', 'whatsapp')] },
  { group: { es: 'Herramientas', en: 'Tools' }, items: [t('Git', 'git'), t('Dokploy', 'dokploy', true), t('cPanel', 'cpanel'), t('Figma', 'figma'), t('Photoshop', 'photoshop'), t('Illustrator', 'illustrator'), t('Premiere Pro', 'premiere'), t('Blender', 'blender'), t('WordPress', 'wordpress', true), t('WooCommerce', 'woocommerce')] },
];

export const experience = [
  {
    role: { es: 'Diseñador de videojuegos', en: 'Game designer' },
    company: 'Quasarbo',
    logo: '/img/logos/quasarbo.jpg',
    meta: { es: 'Temporal · Remoto · Santa Cruz, Bolivia', en: 'Temporary · Remote · Santa Cruz, Bolivia' },
    period: { es: 'dic. 2026 – actualidad', en: 'Dec 2026 – present' },
    points: [
      { es: 'Modelado, texturizado y renderizado 3D con Blender para proyectos de videojuegos.', en: '3D modeling, texturing and rendering with Blender for game projects.' },
    ],
  },
  {
    role: { es: 'Ingeniero de Software', en: 'Software Engineer' },
    company: 'Adokreto',
    logo: '/img/logos/adokreto.jpg',
    meta: { es: 'Prácticas (abr–ago) e ingeniero (sept–nov) · Remoto', en: 'Internship (Apr–Aug) then engineer (Sep–Nov) · Remote' },
    period: { es: 'abr. 2026 – nov. 2026', en: 'Apr 2026 – Nov 2026' },
    points: [
      { es: 'Desarrollo e integración del ERP de la empresa con NestJS y Angular, en producción desde julio de 2026, reemplazando la gestión en Google Sheets.', en: "Built and integrated the company's ERP with NestJS and Angular, in production since July 2026, replacing Google Sheets management." },
      { es: 'Módulo de producción como MVP escalable dentro del ERP.', en: 'Production module as a scalable MVP inside the ERP.' },
      { es: 'Agente conversacional con IA para WhatsApp que atiende y clasifica prospectos; sitio web corporativo adokreto.com.', en: 'AI conversational agent for WhatsApp that handles and qualifies leads; corporate website adokreto.com.' },
    ],
  },
  {
    role: { es: 'Software a medida colaborativo', en: 'Collaborative custom software' },
    company: 'Quasarbo Teams',
    logo: '/img/logos/quasarbo.jpg',
    meta: { es: 'quasarbo.com', en: 'quasarbo.com' },
    period: { es: 'jun. 2026 – ago. 2026', en: 'Jun 2026 – Aug 2026' },
    points: [
      { es: 'Sistema POS Quasarbo para la cafetería Eggstra: ventas rápidas, control de inventario y cajas; en producción.', en: 'Quasarbo POS system for the Eggstra café: fast sales, inventory and cash register control; in production.' },
      { es: 'Página web de la cafetería Eggstra para presentar su propuesta y productos.', en: "Website for the Eggstra café showcasing its offering and products." },
    ],
  },
  {
    role: { es: 'Pasante de Desarrollo Web', en: 'Web Development Intern' },
    company: 'Growists S.R.L.',
    logo: '/img/logos/growists.jpg',
    meta: { es: 'Jornada completa · Presencial', en: 'Full-time · On-site' },
    period: { es: 'ago. 2025 – abr. 2026', en: 'Aug 2025 – Apr 2026' },
    points: [
      { es: 'Panel administrativo con PHP, Laravel, Filament y MySQL para cargar y sincronizar productos con un ecommerce en WooCommerce.', en: 'Admin panel with PHP, Laravel, Filament and MySQL to upload and sync products with a WooCommerce store.' },
      { es: 'Diseño web ecommerce para la tienda couromodabolivia.com.', en: 'Ecommerce web design for couromodabolivia.com.' },
      { es: 'Web app de registro de citas y promociones de negocios con React y Supabase (100citas.com).', en: 'Appointment and business-promotion web app with React and Supabase (100citas.com).' },
    ],
  },
];

export const projects = [
  { name: 'BlokeERP', image: '/img/projects/blokeerp.webp', year: '2026', url: 'https://quasarbo.com/proyectos/bloke-erp/', stack: ['ERP'], desc: { es: 'ERP para una fábrica de prefabricados de concreto: inventario, compras, ventas, despachos y más.', en: 'ERP for a precast concrete factory: inventory, purchasing, sales, dispatch and more.' } },
  { name: 'POS Quasarbo · Eggstra', image: '/img/projects/eggstra.webp', year: '2026', url: 'https://quasarbo.com/producto-pos', stack: ['POS', 'Inventario'], desc: { es: 'Punto de venta para cafetería: ventas rápidas, inventario y control de cajas.', en: 'Café point-of-sale: fast sales, inventory and cash register control.' } },
  { name: 'Agente IA para WhatsApp', year: '2026', stack: ['IA', 'WhatsApp'], desc: { es: 'Agente conversacional que atiende y clasifica prospectos automáticamente.', en: 'Conversational agent that handles and qualifies leads automatically.' } },
  { name: 'ilucommerce', year: { es: 'En desarrollo', en: 'In progress' }, stack: ['Go', 'Next.js', 'PostgreSQL', 'Dokploy'], desc: { es: 'Ecommerce retail multisucursal desplegado con Dokploy en VPS.', en: 'Multi-branch retail ecommerce deployed with Dokploy on a VPS.' } },
  { name: '100 Citas', image: '/img/projects/100citas.webp', year: '2025', url: 'https://100citas.com', stack: ['React', 'Supabase'], desc: { es: 'Web app para agendar citas y planes en pareja, con promociones de negocios y reservas en tiempo real.', en: 'Web app for scheduling dates and couple plans, with business promotions and real-time booking.' } },
  { name: 'Bicentenario POLI-APP', image: '/img/projects/turistApp.webp', year: '2025', stack: ['Expo', 'NestJS', 'PostgreSQL'], desc: { es: 'App móvil con mapa de puntos históricos y turísticos, línea de tiempo de Santa Cruz y alertas de cercanía.', en: 'Mobile app with a map of historic and tourist spots, a Santa Cruz timeline and proximity alerts.' } },
  { name: 'Panel de sincronización de productos', image: '/img/projects/sync.webp', year: '2025', stack: ['Laravel', 'Filament', 'WooCommerce'], desc: { es: 'Panel que automatiza la sincronización de productos entre sistemas internos y el ecommerce.', en: 'Panel that automates product sync between internal systems and the ecommerce platform.' } },
  { name: 'Tasks Web', image: '/img/projects/taskWeb.webp', year: '', stack: ['React', 'Node.js', 'Express', 'MongoDB'], desc: { es: 'Gestión de proyectos con tareas en estados pendiente, en progreso y completado.', en: 'Project management with tasks in pending, in progress and completed states.' } },
  { name: 'Mood Tracker App', image: '/img/projects/catState.webp', year: '', stack: ['React Native', 'Expo'], desc: { es: 'App para registrar y entender tu bienestar emocional a lo largo del tiempo.', en: 'App to log and understand your emotional well-being over time.' } },
  { name: 'Prototipo Web de Panadería', image: '/img/projects/bakery.webp', year: '', stack: ['Figma', 'UI/UX'], desc: { es: 'Prototipo completo de sitio para una panadería: landing, catálogo y pedidos.', en: 'Full bakery website prototype: landing page, catalog and ordering.' } },
  { name: 'Smart Home', image: '/img/projects/home.jpeg', year: '', stack: ['Arduino', 'Ethernet'], desc: { es: 'Domótica con Arduino Uno y shield Ethernet para controlar luces y puertas desde el móvil.', en: 'Home automation with Arduino Uno and Ethernet shield to control lights and doors from a phone.' } },
];

export const education = [
  { title: { es: 'Ingeniería de Sistemas', en: 'Systems Engineering' }, place: 'Universidad para el Desarrollo y la Innovación (UDI)', logo: '/img/logos/udi.jpg', period: { es: '2023 – actualmente', en: '2023 – present' } },
  { title: { es: 'Técnico en reparación y mantenimiento de computadoras', en: 'Computer repair & maintenance technician' }, place: 'Instituto Técnico Domingo Savio', logo: '/img/logos/itds.jpg', period: '' },
  { title: { es: 'Bachiller', en: 'High school diploma' }, place: 'UEP Caritas II', logo: '/img/logos/caritas.jpg', period: '' },
];

export const certifications = [
  { name: 'Claude Code in Action', issuer: 'Anthropic', date: '2026-12', logo: '/img/logos/anthropic.svg', image: '/img/certs/claude-code-in-action.jpg' },
  { name: 'Claude Code 101', issuer: 'Anthropic', date: '2026-12', logo: '/img/logos/anthropic.svg', image: '/img/certs/claude-code-101.jpg' },
  { name: 'Claude 101', issuer: 'Anthropic', date: '2026-12', logo: '/img/logos/anthropic.svg', image: '/img/certs/claude-101.jpg' },
  { name: 'Linux Essentials', issuer: 'Cisco', date: '2026-12', logo: '/img/logos/cisco.svg', image: '/img/certs/linux-essentials.png', fit: 'contain' },
  { name: 'Python Essentials 1', issuer: 'Cisco', date: '2026-06', logo: '/img/logos/cisco.svg', image: '/img/certs/python-essentials-1.png', fit: 'contain' },
  { name: 'Creating Compelling Reports', issuer: 'Cisco', date: '2026-06', logo: '/img/logos/cisco.svg', image: '/img/certs/compelling-reports.png', fit: 'contain' },
  { name: 'Introduction to Cybersecurity', issuer: 'Cisco', date: '2025-03', logo: '/img/logos/cisco.svg', image: '/img/certs/cybersecurity.png', fit: 'contain' },
  { name: 'CCNA: Introduction to Networks', issuer: 'Cisco', date: '2024-02', logo: '/img/logos/cisco.svg', image: '/img/certs/ccna-itn.png', fit: 'contain' },
  { name: 'IT Essentials', issuer: 'Cisco', date: '2023-08', logo: '/img/logos/cisco.svg', image: '/img/certs/it-essentials.png', fit: 'contain' },
  { name: 'React Native con Expo', issuer: 'Udemy', logo: '/img/logos/udemy.svg', image: '/img/logos/react.svg', fit: 'contain' },
  { name: 'Texturizado estilizado para videojuegos con Blender', issuer: 'Udemy', date: '2022-11', logo: '/img/logos/blender.svg', image: '/img/certs/blender-texturizado.jpg', url: 'https://www.udemy.com/certificate/UC-ee56ccc7-6da1-41b9-ac02-a1d563215851/' },
  { name: 'Creación de personaje estilizado en Blender', issuer: 'Udemy', date: '2022-11', logo: '/img/logos/blender.svg', image: '/img/certs/blender-personaje.jpg', url: 'https://www.udemy.com/certificate/UC-a57eb23f-0fde-4adc-b9ce-024cf99b714f/' },
  { name: 'Liderando con Inteligencia Artificial · Santa Cruz 2026', issuer: 'Vital Dignity Academy', date: '2026-11', image: '/img/certs/liderando-ia.jpg' },
  { name: 'Auxiliar Tributario Contable', issuer: 'CFB', date: '2026-09', image: '/img/certs/cfb-tributario.jpg' },
  { name: 'Especialización en creación de sistemas POS · Mod. II', issuer: 'Formación Xpertos', date: '2026-05', image: '/img/certs/pos-mod2.jpg' },
  { name: 'Especialista en creación de sistemas POS · Mod. I', issuer: 'Formación Xpertos', date: '2026-04', image: '/img/certs/pos-mod1.jpg' },
  { name: 'APIs para cobros y validaciones de transacciones', issuer: 'Academia Tecnológica Genesis', date: '2026-04', logo: '/img/logos/genesis.jpg', image: '/img/certs/genesis-apis.jpg' },
  { name: 'Diseño Gráfico y Producción Audiovisual', issuer: 'UAGRM', date: '2023-05', logo: '/img/logos/uagrm.jpg', image: '/img/certs/diseno-grafico.jpg' },
];

export const softSkills = [
  { es: 'Trabajo en equipo y colaboración', en: 'Teamwork & collaboration' },
  { es: 'Aprendizaje autodidacta', en: 'Self-directed learning' },
  { es: 'Creatividad e innovación', en: 'Creativity & innovation' },
  { es: 'Adaptabilidad al cambio', en: 'Adaptability' },
  { es: 'Pensamiento crítico y resolución de problemas', en: 'Critical thinking & problem solving' },
];

export const languages = [
  { es: 'Español (nativo)', en: 'Spanish (native)' },
  { es: 'Inglés (básico)', en: 'English (basic)' },
];

export const quasarbo = {
  url: 'https://quasarbo.com',
  profile: 'https://quasarbo.com/sobre-nosotros/luis-german/',
  role: { es: 'Desarrollo full stack · Hosting', en: 'Full-stack development · Hosting' },
  blurb: {
    es: 'Quasarbo es un equipo de desarrollo en Santa Cruz que crea páginas web, software a medida y un sistema POS propio para negocios. Yo me encargo de la parte visual y la lógica de las aplicaciones, y de publicar los proyectos con Dokploy y cPanel.',
    en: 'Quasarbo is a development team in Santa Cruz building websites, custom software and its own POS system for businesses. I handle both the visual side and the logic of the apps, and deploy projects with Dokploy and cPanel.',
  },
  areas: [
    { es: 'Aplicaciones completas: pantallas y servicios conectados a los datos.', en: 'Complete applications: screens and the services connecting them to data.' },
    { es: 'Publicación y hosting en Dokploy y cPanel.', en: 'Deployment and hosting on Dokploy and cPanel.' },
    { es: 'Visión de proyecto: acompaño la parte comercial y técnica.', en: 'Project vision: supporting the business and technical side.' },
  ],
  work: [
    { name: 'Eggstra', url: 'https://quasarbo.com/proyectos/eggstra/', desc: { es: 'Página de la cafetería y su propuesta (desarrollo conjunto).', en: "Café website presenting its offering (joint development)." } },
    { name: 'BlokeERP', url: 'https://quasarbo.com/proyectos/bloke-erp/', desc: { es: 'ERP para fábrica de prefabricados de concreto (el mismo sistema que desarrollé en Adokreto).', en: 'ERP for a precast concrete factory (the same system I built at Adokreto).' } },
    { name: 'Sistema POS Quasarbo', url: 'https://quasarbo.com/producto-pos', desc: { es: 'Punto de venta propio, en producción en Eggstra.', en: 'In-house POS, in production at Eggstra.' } },
  ],
  team: [
    { name: 'Miguel Angel', role: { es: 'Desarrollo full stack · Ventas · VPS', en: 'Full stack · Sales · VPS' }, url: 'https://quasarbo.com/sobre-nosotros/miguel-angel/' },
    { name: 'Naomi Andrea', role: { es: 'Scrum Master · Frontend y backend', en: 'Scrum Master · Frontend & backend' }, url: 'https://quasarbo.com/sobre-nosotros/naomi-andrea/' },
    { name: 'Daniel', role: { es: 'Datos · Bases de datos · Backend', en: 'Data · Databases · Backend' }, url: 'https://quasarbo.com/sobre-nosotros/daniel-jimenez/' },
  ],
};
