export const DEMO_CATALOG = [
  {
    id: 'radiance-sand',
    category: 'graphics',
    accent: 'ochre',
    url: 'https://andres-dlt.github.io/radiance-sand/',
    repoUrl: 'https://github.com/Andres-DLT/radiance-sand',
    preview: 'assets/preview-radiance-sand.png',
    tech: 'WebGL2 · GLSL · Radiance Cascades'
  },
  {
    id: 'raft-chaos-lab',
    category: 'systems',
    accent: 'vermilion',
    url: 'https://andres-dlt.github.io/raft-chaos-lab/',
    repoUrl: 'https://github.com/Andres-DLT/raft-chaos-lab',
    preview: 'assets/preview-raft-chaos-lab.png',
    tech: 'Raft · Consenso · Simulación'
  },
  {
    id: 'vector-atlas-3d',
    category: 'ai',
    accent: 'cobalt',
    url: 'https://andres-dlt.github.io/vector-atlas-3d/',
    repoUrl: 'https://github.com/Andres-DLT/vector-atlas-3d',
    preview: 'assets/preview-vector-atlas-3d.png',
    tech: 'HNSW · Three.js · Búsqueda vectorial'
  },
  {
    id: 'micro-gpt-cristal',
    category: 'ai',
    accent: 'teal',
    url: 'https://andres-dlt.github.io/micro-gpt-cristal/',
    repoUrl: 'https://github.com/Andres-DLT/micro-gpt-cristal',
    preview: 'assets/preview-micro-gpt-cristal.png',
    tech: 'GPT · Python ↔ JS · Logit Lens'
  },
  {
    id: 'repo-metropolis',
    category: 'systems',
    accent: 'cobalt',
    url: 'https://andres-dlt.github.io/repo-metropolis/',
    repoUrl: 'https://github.com/Andres-DLT/repo-metropolis',
    preview: 'assets/preview-repo-metropolis.png',
    tech: 'Three.js · GitHub API · Ciudad 3D'
  },
  {
    id: 'criaturas-evolutivas',
    category: 'graphics',
    accent: 'teal',
    url: 'https://andres-dlt.github.io/criaturas-evolutivas/',
    repoUrl: 'https://github.com/Andres-DLT/criaturas-evolutivas',
    preview: 'assets/preview-criaturas-evolutivas.png',
    tech: 'Neuroevolución · Física · 2D/3D'
  }
];

export const I18N = {
  es: {
    pageTitle: 'Andres-DLT · Laboratorio de Explicaciones Explorables',
    skipLink: 'Saltar al catálogo de demos',
    eyebrow: 'Andres-DLT · Portafolio Interactivo',
    heroTitle: 'Seis sistemas complejos, explicados en 30 segundos',
    heroLead: 'Demos interactivas construidas desde cero para entender cómo funcionan la inteligencia artificial, el consenso distribuido, la iluminación global y la evolución — tocando los experimentos en vivo.',
    themeLight: 'Claro',
    themeDark: 'Oscuro',
    themeLabel: 'Cambiar tema visual',
    langLabel: 'Cambiar idioma',
    githubProfile: 'Perfil en GitHub',
    filterAria: 'Filtrar demos por tema',
    filterAll: 'Todas (6)',
    filterAi: 'IA y Vectores',
    filterSystems: 'Sistemas y Código',
    filterGraphics: 'Gráficos y Vida Artificial',
    card30sLabel: 'Qué verás en 30 s',
    cardWhyLabel: 'Por qué importa',
    cardTryLabel: 'Pruébalo ya',
    openDemo: 'Abrir demo',
    viewSource: 'Código',
    tech_raft: 'Raft · Consenso · Red P2P',
    tech_vector: 'HNSW · Three.js · Búsqueda vectorial',
    tech_microgpt: 'GPT · Python ↔ JS · Logit Lens',
    tech_metropolis: 'Three.js · GitHub API · Ciudad 3D',
    tech_radiance: 'WebGL2 · GLSL · Radiance Cascades',
    tech_criaturas: 'Neuroevolución · Física · 2D/3D',
    demos: {
      'radiance-sand': {
        title: 'Radiance Sand',
        subtitle: 'Física de píxeles e iluminación global 2D',
        see30s: 'Pinta fuego, agua, vidrio y pinceles de luz de color; desliza la cortina en pantalla partida para comparar el mundo sin luz global frente a Radiance Cascades en tiempo real.',
        why: 'La iluminación global calcula cómo rebota la luz por toda una escena — la misma idea detrás de videojuegos modernos y motores de render.',
        tryFirst: 'Abrir en escena de vitral',
        tryParams: '?view=guided&lang=es',
        alt: 'Vista previa de Radiance Sand mostrando partículas iluminadas en WebGL2'
      },
      'raft-chaos-lab': {
        title: 'Raft Chaos Lab',
        subtitle: 'Consenso distribuido bajo cortes de red',
        see30s: 'Corta la red entre 5 servidores, observa cómo se forman zonas de Mayoría (3/5) y Minoría (2/5), y supera desafíos en vivo recuperando un líder en menos de 10 segundos.',
        why: 'Así evitan perder tus datos bases de datos distribuidas como etcd, CockroachDB o TiKV cuando se cae un servidor.',
        tryFirst: 'Abrir en modo guiado',
        tryParams: '?view=guided&lang=es',
        alt: 'Vista previa de Raft Chaos Lab con cinco nodos y partición de red'
      },
      'vector-atlas-3d': {
        title: 'Vector Atlas 3D',
        subtitle: 'Índice HNSW multicapa vs. fuerza bruta',
        see30s: 'Lanza una carrera en vivo entre recorrer todos los puntos uno a uno y saltar por autopistas, avenidas y calles 3D, mientras ves la curva de precisión frente a velocidad.',
        why: 'Es el motor que permite a buscadores semánticos y sistemas RAG encontrar información parecida entre millones de vectores en milisegundos.',
        tryFirst: 'Explorar autopistas 3D',
        tryParams: '?view=guided&lang=es',
        alt: 'Vista previa de Vector Atlas 3D con capas jerárquicas y búsqueda de vecinos'
      },
      'micro-gpt-cristal': {
        title: 'Micro-GPT Caja de Cristal',
        subtitle: 'Transformer GPT transparente desde cero',
        see30s: 'Escribe tu propio texto, observa qué letras miran a cuáles en cada capa, apaga una cabeza de atención en vivo para ver cómo cambia la predicción y resuelve el cuestionario relámpago.',
        why: 'Abre la caja negra de los modelos de lenguaje grandes mostrando sus matemáticas exactas con paridad verificada entre Python y JavaScript.',
        tryFirst: 'Inspeccionar atención en vivo',
        tryParams: '?view=guided&lang=es',
        alt: 'Vista previa de Micro-GPT Caja de Cristal con arcos de atención y probabilidades'
      },
      'repo-metropolis': {
        title: 'Repo Metropolis',
        subtitle: 'Repositorios de GitHub como ciudades 3D',
        see30s: 'Convierte cualquier repositorio público (sin necesidad de token) en edificios cuya altura refleja líneas de código, con puentes de dependencias y recorridos guiados.',
        why: 'Permite detectar módulos gigantes, cuellos de botella y la evolución histórica de un proyecto de software de un solo vistazo.',
        tryFirst: 'Recorrer la ciudad 3D',
        tryParams: '?view=guided&lang=es',
        alt: 'Vista previa de Repo Metropolis mostrando una ciudad 3D generada desde código'
      },
      'criaturas-evolutivas': {
        title: 'Criaturas Evolutivas',
        subtitle: 'Neuroevolución y vida artificial 2D/3D',
        see30s: 'Observa cómo criaturas blandas con redes neuronales diminutas aprenden a caminar sin programación manual — generación tras generación mediante selección natural.',
        why: 'Ilustra cómo el aprendizaje evolutivo y la optimización sin gradientes descubren estrategias físicas sorprendentes por prueba y error.',
        tryFirst: 'Ver evolución en acción',
        tryParams: '?view=guided&lang=es',
        alt: 'Vista previa de Criaturas Evolutivas mostrando organismos evolucionando en física blanda'
      }
    },
    methodTitle: 'Diseñadas para aprender tocando',
    methodLead: 'Cada proyecto sigue el mismo estándar editorial e interactivo para que tanto un visitante curioso como un ingeniero saquen provecho desde el primer segundo.',
    pillar1Title: 'Guiado vs. Laboratorio',
    pillar1Desc: 'Empieza con una vista enfocada y sin ruido; abre la telemetría completa y los controles expertos con un clic.',
    pillar2Title: 'Micro-experimentos en 1 clic',
    pillar2Desc: 'Cada lección configura un escenario vivo, explica qué mirar y te invita a romperlo con fichas desplegables.',
    pillar3Title: 'Cero magia oculta',
    pillar3Desc: 'Código cliente transparente en ES/EN, enlaces compartibles por URL, accesible por teclado y verificado con pruebas automáticas.',
    footerCopy: 'Construido por Andres-DLT · Todas las demos se ejecutan localmente en tu navegador.',
    footerRepo: 'Ver repositorios en GitHub'
  },
  en: {
    pageTitle: 'Andres-DLT · Explorable Explanations Lab',
    skipLink: 'Skip to demo catalog',
    eyebrow: 'Andres-DLT · Interactive Portfolio',
    heroTitle: 'Six complex systems, explained in 30 seconds',
    heroLead: 'Interactive demos built from scratch to show how artificial intelligence, distributed consensus, global illumination, and evolution actually work — by touching live experiments.',
    themeLight: 'Light',
    themeDark: 'Dark',
    themeLabel: 'Toggle color theme',
    langLabel: 'Switch language',
    githubProfile: 'GitHub Profile',
    filterAria: 'Filter demos by topic',
    filterAll: 'All (6)',
    filterAi: 'AI & Vectors',
    filterSystems: 'Systems & Code',
    filterGraphics: 'Graphics & Artificial Life',
    card30sLabel: 'What you see in 30 s',
    cardWhyLabel: 'Why it matters',
    cardTryLabel: 'Try first',
    openDemo: 'Open demo',
    viewSource: 'Source',
    tech_raft: 'Raft · Consensus · P2P Network',
    tech_vector: 'HNSW · Three.js · Vector Search',
    tech_microgpt: 'GPT · Python ↔ JS · Logit Lens',
    tech_metropolis: 'Three.js · GitHub API · 3D City',
    tech_radiance: 'WebGL2 · GLSL · Radiance Cascades',
    tech_criaturas: 'Neuroevolution · Physics · 2D/3D',
    demos: {
      'radiance-sand': {
        title: 'Radiance Sand',
        subtitle: '2D falling-sand physics & global illumination',
        see30s: 'Paint fire, water, glass, and colored light brushes; drag the split-screen curtain to compare flat particles against real-time Radiance Cascades global lighting.',
        why: 'Global illumination computes how light bounces across a whole scene — the core idea behind modern game engines and physically based rendering.',
        tryFirst: 'Open starter scenes',
        tryParams: '?view=guided&lang=en',
        alt: 'Preview of Radiance Sand showing real-time WebGL2 illuminated particles'
      },
      'raft-chaos-lab': {
        title: 'Raft Chaos Lab',
        subtitle: 'Distributed consensus under network splits',
        see30s: 'Partition a 5-node cluster, watch Majority (3/5) and Minority (2/5) quorum zones form live, and beat timed recovery challenges when the leader crashes.',
        why: 'This is how distributed databases like etcd, CockroachDB, and TiKV avoid losing confirmed writes when machines or networks fail.',
        tryFirst: 'Start in guided mode',
        tryParams: '?view=guided&lang=en',
        alt: 'Preview of Raft Chaos Lab with five nodes and a live network partition'
      },
      'vector-atlas-3d': {
        title: 'Vector Atlas 3D',
        subtitle: 'Multi-layer HNSW index vs. brute force',
        see30s: 'Race an exhaustive scan against multi-layer 3D highways, avenues, and streets while plotting recall versus speed as you tune HNSW parameters.',
        why: 'This algorithm lets semantic search engines and RAG pipelines retrieve nearest neighbors from millions of embeddings in milliseconds.',
        tryFirst: 'Explore 3D highways',
        tryParams: '?view=guided&lang=en',
        alt: 'Preview of Vector Atlas 3D showing hierarchical layers and neighbor search'
      },
      'micro-gpt-cristal': {
        title: 'Micro-GPT Glass Box',
        subtitle: 'Transparent GPT transformer from scratch',
        see30s: 'Type your own text, trace which characters attend to which in every layer, ablate an attention head live to see predictions shift, and take the 3-question quiz.',
        why: 'Opens the black box of large language models by exposing the exact math with verified numerical parity between Python and JavaScript.',
        tryFirst: 'Inspect live attention',
        tryParams: '?view=guided&lang=en',
        alt: 'Preview of Micro-GPT Glass Box showing attention arcs and next-token probabilities'
      },
      'repo-metropolis': {
        title: 'Repo Metropolis',
        subtitle: 'GitHub repositories as explorable 3D cities',
        see30s: 'Turn any public GitHub repository (no token required) into buildings sized by lines of code, connected by import bridges and guided camera tours.',
        why: 'Reveals oversized files, coupling hotspots, and how a software codebase grew over time at a single glance.',
        tryFirst: 'Tour the 3D city',
        tryParams: '?view=guided&lang=en',
        alt: 'Preview of Repo Metropolis displaying a 3D city built from repository source files'
      },
      'criaturas-evolutivas': {
        title: 'Evolutionary Creatures',
        subtitle: '2D/3D neuroevolution & artificial life',
        see30s: 'Watch soft-body creatures driven by tiny neural networks learn to walk without hand-coded rules — evolving generation by generation through natural selection.',
        why: 'Demonstrates how evolutionary search and gradient-free optimization discover surprising locomotion strategies through trial and error.',
        tryFirst: 'Watch evolution live',
        tryParams: '?view=guided&lang=en',
        alt: 'Preview of Evolutionary Creatures showing soft-body organisms evolving locomotion'
      }
    },
    methodTitle: 'Designed to learn by touching',
    methodLead: 'Every project follows the same editorial, interactive standard so both first-time visitors and engineers get immediate insight without hiding technical depth.',
    pillar1Title: 'Guided vs. Lab',
    pillar1Desc: 'Start in a focused, uncluttered view; reveal full telemetry and expert controls in one click.',
    pillar2Title: 'One-click micro-experiments',
    pillar2Desc: 'Each lesson stages a live scenario, explains what to watch, and lets you break it with inline help drawers.',
    pillar3Title: 'No hidden magic',
    pillar3Desc: 'Transparent client-side code in ES/EN, shareable URL state, keyboard-accessible UI, and automated tests.',
    footerCopy: 'Built by Andres-DLT · Every demo runs directly in your browser.',
    footerRepo: 'Browse repositories on GitHub'
  }
};
