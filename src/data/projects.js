// Project data — source of truth for cards and detail pages
// Images use Unsplash direct URLs (real, valid)

export const projects = [
  {
    id: 'pokedex-react',
    slug: 'pokedex-react',
    category: { es: 'Desarrollo Frontend', ca: 'Desenvolupament Frontend', en: 'Frontend Development' },
    year: '2024',
    image: '/projects/Pokedex/pokedex-kanto-1.png',
    title: { es: 'Pokédex React', ca: 'Pokédex React', en: 'React Pokédex' },
    tagline: {
      es: 'SPA con PokéAPI, diseño de sistema desde cero.',
      ca: 'SPA amb PokéAPI, sistema de disseny des de zero.',
      en: 'SPA with PokéAPI, design system built from scratch.'
    },
    context: {
      es: 'Proyecto de fin de bootcamp en Ironhack. El brief pedía consumir una API pública y mostrar datos de forma usable. Elegí la PokéAPI por la riqueza de datos y porque el reto real era diseñar un sistema visual coherente sobre datos caóticos.',
      ca: 'Projecte de fi de bootcamp a Ironhack. El brief demanava consumir una API pública i mostrar dades de forma usable. Vaig triar la PokéAPI per la riquesa de dades i perquè el repte real era dissenyar un sistema visual coherent sobre dades caòtiques.',
      en: 'End-of-bootcamp project at Ironhack. The brief asked for a public API integration with usable data presentation. I chose PokéAPI for its data richness — and because the real challenge was designing a coherent visual system on top of chaotic raw data.'
    },
    challenge: {
      es: 'La API devuelve tipos de pokémon con colores inconsistentes y estructuras anidadas complejas. El reto de diseño era crear un sistema de color dinámico que funcionara con cualquier combinación de tipos sin perder legibilidad ni accesibilidad.',
      ca: "L'API retorna tipus de pokémon amb colors inconsistents i estructures aniuades complexes. El repte de disseny era crear un sistema de color dinàmic que funcionés amb qualsevol combinació de tipus sense perdre llegibilitat ni accessibilitat.",
      en: 'The API returns Pokémon types with inconsistent colours and complex nested structures. The design challenge was building a dynamic colour system that worked with any type combination without sacrificing readability or accessibility.'
    },
    decisions: {
      es: 'Diseñé una paleta semántica de 18 tipos con ratios de contraste verificados. Implementé React Query para caché de llamadas y paginación. La arquitectura de componentes prioriza el "container/presentational" pattern para separar lógica de rendering.',
      ca: 'Vaig dissenyar una paleta semàntica de 18 tipus amb ràtios de contrast verificats. Vaig implementar React Query per a caché de crides i paginació. L\'arquitectura de components prioritza el patró "container/presentational" per separar lògica de renderitzat.',
      en: 'I designed an 18-type semantic palette with verified contrast ratios. React Query handles API caching and pagination. Component architecture follows the container/presentational pattern to cleanly separate data logic from rendering.'
    },
    process: {
      es: 'Empecé con un audit de la API para mapear la estructura real de datos. Luego wireframes en papel para el flujo de búsqueda y filtrado. Tres iteraciones sobre la tarjeta de pokémon hasta encontrar la jerarquía correcta: nombre, tipos, stats básicos.',
      ca: "Vaig començar amb un audit de l'API per mapejar l'estructura real de dades. Després wireframes en paper per al flux de cerca i filtratge. Tres iteracions sobre la targeta de pokémon fins a trobar la jerarquia correcta: nom, tipus, stats bàsics.",
      en: "Started with an API audit to map the real data structure. Paper wireframes for search and filter flows. Three iterations on the Pokémon card until the hierarchy felt right: name, types, core stats."
    },
    result: {
      es: 'Aplicación funcional con búsqueda en tiempo real, filtros por tipo, vista de detalle y diseño responsive. El sistema de color dinámico funciona correctamente en los 18 tipos. Sin métricas de producción — es un proyecto de aprendizaje, pero sirve como demostración del criterio de diseño aplicado a un contexto técnico.',
      ca: "Aplicació funcional amb cerca en temps real, filtres per tipus, vista de detall i disseny responsive. El sistema de color dinàmic funciona correctament en els 18 tipus. Sense mètriques de producció — és un projecte d'aprenentatge, però serveix com a demostració del criteri de disseny aplicat a un context tècnic.",
      en: 'Functional app with real-time search, type filters, detail view, and responsive layout. The dynamic colour system works correctly across all 18 types. No production metrics — this is a learning project, but it demonstrates design judgement applied to a technical context.'
    },
    stack: ['React', 'React Query', 'PokéAPI', 'CSS Modules', 'Vite'],
    repo: 'https://github.com/RoigOriol/pokedex-react',
    demo: null,
    type: 'web',
    filterType: 'frontend'
  },
  {
    id: 'genebre',
    slug: 'genebre',
    category: { es: 'Web · WordPress', ca: 'Web · WordPress', en: 'Web · WordPress' },
    year: '2023',
    image: 'public/projects/Web/Genebre_web_mockup.png',
    title: { es: 'Genebre — Web corporativa', ca: 'Genebre — Web corporativa', en: 'Genebre — Corporate site' },
    tagline: {
      es: 'Diseño y construcción de sitio WordPress para estudio creativo.',
      ca: 'Disseny i construcció de lloc WordPress per a estudi creatiu.',
      en: 'Design and build of WordPress site for a creative studio.'
    },
    context: {
      es: 'Genebre es el estudio donde trabajo. El sitio anterior tenía deuda técnica importante y el diseño no representaba el nivel del trabajo. El proyecto era diseñar y construir desde cero un sitio que hablara con el mismo criterio que el trabajo que muestra.',
      ca: "Genebre és l'estudi on treballo. El lloc anterior tenia deute tècnic important i el disseny no representava el nivell del treball. El projecte era dissenyar i construir des de zero un lloc que parlés amb el mateix criteri que el treball que mostra.",
      en: "Genebre is the studio where I work. The previous site carried significant technical debt and the design didn't reflect the quality of the work. The project: design and build from scratch a site that spoke with the same rigour as the work it showcases."
    },
    challenge: {
      es: 'Divi es un constructor potente pero con tendencia a generar HTML verboso y estilos en línea difíciles de mantener. El reto era conseguir un resultado de calidad sin perder la capacidad de que el cliente lo gestionara de forma autónoma.',
      ca: "Divi és un constructor potent però amb tendència a generar HTML verbós i estils en línia difícils de mantenir. El repte era aconseguir un resultat de qualitat sense perdre la capacitat que el client el gestionés de forma autònoma.",
      en: "Divi is a powerful builder but tends towards verbose HTML and hard-to-maintain inline styles. The challenge: achieve a quality result without sacrificing the client's ability to manage it independently."
    },
    decisions: {
      es: 'Creé un sistema de módulos Divi personalizados con CSS limpio. Diseñé primero en alta fidelidad para tener las decisiones tipográficas y de color resueltas antes de tocar el constructor. Esto redujo el tiempo de construcción y las iteraciones.',
      ca: 'Vaig crear un sistema de mòduls Divi personalitzats amb CSS net. Vaig dissenyar primer en alta fidelitat per tenir les decisions tipogràfiques i de color resoltes abans de tocar el constructor. Això va reduir el temps de construcció i les iteracions.',
      en: 'Built a system of custom Divi modules with clean CSS. Designed high-fidelity first — typography and colour decisions fully resolved before touching the builder. This reduced build time and iterations significantly.'
    },
    process: {
      es: 'Audit del contenido existente, card sorting con el equipo, wireframes de la estructura de navegación, diseño en alta fidelidad, construcción en Divi con CSS personalizado, QA en dispositivos reales.',
      ca: "Audit del contingut existent, card sorting amb l'equip, wireframes de l'estructura de navegació, disseny en alta fidelitat, construcció en Divi amb CSS personalitzat, QA en dispositius reals.",
      en: 'Existing content audit, card sorting with the team, navigation wireframes, high-fidelity design, Divi build with custom CSS, QA on real devices.'
    },
    result: {
      es: 'Sitio en producción. Tiempo de carga mejorado respecto a la versión anterior. El equipo gestiona el contenido de forma autónoma sin romper el diseño. La estructura de navegación redujo la profundidad de clicks para llegar a los casos de estudio.',
      ca: "Lloc en producció. Temps de càrrega millorat respecte a la versió anterior. L'equip gestiona el contingut de forma autònoma sense trencar el disseny. L'estructura de navegació va reduir la profunditat de clics per arribar als casos d'estudi.",
      en: 'Site in production. Load time improved over the previous version. The team manages content independently without breaking the design. Navigation restructure reduced the click depth to reach case studies.'
    },
    stack: ['WordPress', 'Divi', 'Custom CSS', 'PHP'],
    repo: null,
    demo: 'https://Genebre.com',
    type: 'web',
    filterType: 'frontend'
  },
  {
    id: 'mern-app',
    slug: 'mern-app',
    category: { es: 'Fullstack · MERN', ca: 'Fullstack · MERN', en: 'Fullstack · MERN' },
    year: '2024',
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=1200&q=80',
    title: { es: 'Proyecto MERN — Bootcamp', ca: 'Projecte MERN — Bootcamp', en: 'MERN Project — Bootcamp' },
    tagline: {
      es: 'Aplicación fullstack con autenticación, API REST y diseño de producto.',
      ca: "Aplicació fullstack amb autenticació, API REST i disseny de producte.",
      en: 'Fullstack app with authentication, REST API and product design.'
    },
    context: {
      es: 'Proyecto final del bootcamp MERN de Ironhack. Tres semanas para diseñar, construir y desplegar una aplicación fullstack completa. El brief era abierto: el reto era definir un producto con sentido, no solo demostrar las tecnologías.',
      ca: "Projecte final del bootcamp MERN d'Ironhack. Tres setmanes per dissenyar, construir i desplegar una aplicació fullstack completa. El brief era obert: el repte era definir un producte amb sentit, no només demostrar les tecnologies.",
      en: "Ironhack's MERN bootcamp final project. Three weeks to design, build and deploy a complete fullstack application. Open brief — the challenge was defining a product that made sense, not just demonstrating the technologies."
    },
    challenge: {
      es: 'El reto real no era técnico sino de producto: con tiempo limitado, qué alcance definir para que el resultado sea demostrable y honesto, sin prometer features que no se pueden terminar.',
      ca: "El repte real no era tècnic sinó de producte: amb temps limitat, quin abast definir per a que el resultat sigui demostrable i honest, sense prometre features que no es poden acabar.",
      en: 'The real challenge was product, not technical: with limited time, how to scope the project so the result is demonstrable and honest — without promising features that can\'t be finished.'
    },
    decisions: {
      es: 'MoSCoW para priorización de features. JWT para autenticación sin estado. MongoDB por flexibilidad de esquema en fase de prototipo. Express con middleware de validación antes de tocar la base de datos.',
      ca: "MoSCoW per a priorització de features. JWT per a autenticació sense estat. MongoDB per flexibilitat d'esquema en fase de prototip. Express amb middleware de validació abans de tocar la base de dades.",
      en: 'MoSCoW for feature prioritisation. JWT for stateless auth. MongoDB for schema flexibility in prototype phase. Express with validation middleware before hitting the database.'
    },
    process: {
      es: 'Product brief en día 1, wireframes en día 2, schema de datos en día 3, desarrollo paralelo de frontend y backend desde día 4. Daily reviews para ajustar el alcance en función del progreso real.',
      ca: "Product brief el dia 1, wireframes el dia 2, schema de dades el dia 3, desenvolupament paral·lel de frontend i backend des del dia 4. Daily reviews per ajustar l'abast en funció del progrés real.",
      en: 'Product brief on day 1, wireframes on day 2, data schema on day 3, parallel frontend/backend development from day 4. Daily reviews to adjust scope based on actual progress.'
    },
    result: {
      es: 'Aplicación desplegada y funcional. Autenticación completa, CRUD de contenido, diseño responsive. Lo más valioso del proyecto fue aprender a tomar decisiones de producto bajo presión de tiempo real.',
      ca: "Aplicació desplegada i funcional. Autenticació completa, CRUD de contingut, disseny responsive. El més valuós del projecte va ser aprendre a prendre decisions de producte sota pressió de temps real.",
      en: 'Deployed, functional application. Full authentication, content CRUD, responsive design. The most valuable outcome: learning to make product decisions under real time pressure.'
    },
    stack: ['MongoDB', 'Express', 'React', 'Node.js', 'JWT', 'Cloudinary'],
    repo: 'https://github.com/RoigOriol/mern-project',
    demo: null,
    type: 'web',
    filterType: 'frontend'
  },
  {
    id: 'editorial-catalogo',
    slug: null,
    category: { es: 'Diseño Editorial', ca: 'Disseny Editorial', en: 'Editorial Design' },
    year: '2018',
    image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=1200&q=80',
    title: { es: 'Catálogo institucional', ca: 'Catàleg institucional', en: 'Institutional catalogue' },
    tagline: {
      es: 'Sistema tipográfico, maquetación y supervisión de imprenta para entidad cultural.',
      ca: "Sistema tipogràfic, maquetació i supervisió d'impremta per a entitat cultural.",
      en: 'Type system, layout and print supervision for a cultural institution.'
    },
    stack: ['InDesign', 'Illustrator', 'Tipografía', 'Supervisión imprenta'],
    filterType: 'editorial'
  },
  {
    id: 'editorial-revista',
    slug: null,
    category: { es: 'Diseño Editorial', ca: 'Disseny Editorial', en: 'Editorial Design' },
    year: '2015',
    image: 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=1200&q=80',
    title: { es: 'Revista corporativa', ca: 'Revista corporativa', en: 'Corporate magazine' },
    tagline: {
      es: 'Dirección de arte y sistema modular reproducible para publicación periódica.',
      ca: "Direcció d'art i sistema modular reproduïble per a publicació periòdica.",
      en: 'Art direction and modular system for a periodical publication.'
    },
    stack: ['InDesign', 'Photoshop', 'Dirección de arte', 'Sistema modular'],
    filterType: 'editorial'
  },
  {
    id: 'editorial-libro',
    slug: null,
    category: { es: 'Diseño Editorial', ca: 'Disseny Editorial', en: 'Editorial Design' },
    year: '2012',
    image: 'public/projects/Editorial/ChatGPT Image 17 may 2026, 11_02_08.png',
    title: { es: 'Identidad editorial + libro', ca: 'Identitat editorial + llibre', en: 'Editorial identity + book' },
    tagline: {
      es: 'Identidad tipográfica y diseño de libro para editorial independiente.',
      ca: "Identitat tipogràfica i disseny de llibre per a editorial independent.",
      en: 'Typographic identity and book design for an independent publisher.'
    },
    stack: ['InDesign', 'Illustrator', 'Identidad tipográfica', 'Pre-impresión'],
    filterType: 'editorial'
  }
];

// Editorial projects appended to main list for unified filtering
export const editorialProjects = [
  {
    id: 'editorial-1',
    year: '2018',
    title: { es: 'Catálogo institucional', ca: 'Catàleg institucional', en: 'Institutional catalogue' },
    description: {
      es: 'Diseño editorial para entidad cultural. Sistema tipográfico, maquetación y supervisión de imprenta.',
      ca: "Disseny editorial per a entitat cultural. Sistema tipogràfic, maquetació i supervisió d'impremta.",
      en: 'Editorial design for a cultural institution. Type system, layout and print supervision.'
    },
    image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=800&q=80'
  },
  {
    id: 'editorial-2',
    year: '2015',
    title: { es: 'Revista corporativa', ca: 'Revista corporativa', en: 'Corporate magazine' },
    description: {
      es: 'Diseño y dirección de arte de publicación periódica. Sistema modular reproducible por el equipo interno.',
      ca: "Disseny i direcció d'art de publicació periòdica. Sistema modular reproduïble per l'equip intern.",
      en: 'Design and art direction of a periodical publication. Modular system reproducible by the internal team.'
    },
    image: 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=800&q=80'
  },
  {
    id: 'editorial-3',
    year: '2012',
    title: { es: 'Identidad editorial + libro', ca: 'Identitat editorial + llibre', en: 'Editorial identity + book' },
    description: {
      es: 'Identidad tipográfica y diseño de libro para editorial independiente. Desde el concepto hasta la entrega a imprenta.',
      ca: "Identitat tipogràfica i disseny de llibre per a editorial independent. Des del concepte fins a l'entrega a impremta.",
      en: 'Typographic identity and book design for an independent publisher. From concept to print delivery.'
    },
    image: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=800&q=80'
  }
];

export const timeline = [
  {
    year: '2023–',
    role: { es: 'Diseñador Frontend', ca: 'Dissenyador Frontend', en: 'Frontend Designer' },
    company: 'Genebre',
    description: {
      es: 'Diseño y desarrollo web con WordPress, Divi y React.',
      ca: 'Disseny i desenvolupament web amb WordPress, Divi i React.',
      en: 'Web design and development with WordPress, Divi and React.'
    }
  },
  {
    year: '2024',
    role: { es: 'Bootcamp MERN', ca: 'Bootcamp MERN', en: 'MERN Bootcamp' },
    company: 'Ironhack',
    description: {
      es: 'Formación intensiva en desarrollo fullstack: React, Node, MongoDB, Express.',
      ca: 'Formació intensiva en desenvolupament fullstack: React, Node, MongoDB, Express.',
      en: 'Intensive fullstack development training: React, Node, MongoDB, Express.'
    }
  },
  {
    year: '2003–2023',
    role: { es: 'Diseñador Editorial', ca: 'Dissenyador Editorial', en: 'Editorial Designer' },
    company: { es: 'Freelance + estudios', ca: 'Freelance + estudis', en: 'Freelance + studios' },
    description: {
      es: '20 años de trabajo editorial: libros, revistas, identidades, supervisión de imprenta.',
      ca: "20 anys de treball editorial: llibres, revistes, identitats, supervisió d'impremta.",
      en: '20 years of editorial work: books, magazines, identities, print supervision.'
    }
  }
];

export const skills = {
  design: ['Dirección de arte', 'Tipografía', 'Sistemas de diseño', 'UX/UI', 'Figma', 'Adobe CC'],
  frontend: ['React', 'JavaScript (ES6+)', 'HTML5 / CSS3', 'TailwindCSS', 'Node.js', 'REST APIs'],
  tools: ['WordPress', 'Divi', 'Git / GitHub', 'Vite', 'MongoDB', 'Responsive design']
};