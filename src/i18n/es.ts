export const es = {
  nav: {
    about: "Sobre mí",
    exp: "Experiencia",
    skills: "Habilidades",
    lang: "English", // Texto del botón para cambiar idioma
  },
  hero: {
    tagline: "Agentes IA · LLMs · Automatización",
    role: "Consultor GenAI & Automatización",
    bio_p1: "<span class='text-accent font-bold'>Integro agentes de IA y LLMs en empresas que quieren dejar de pagar por horas humanas.</span> Diseño chatbots, asistentes inteligentes, sistemas RAG y automatizaciones a medida que reducen costes operativos y liberan a tu equipo de las tareas repetitivas.",
    bio_p2: "Senior Data Scientist en <strong class='text-white'>CoverWallet (Aon)</strong>, ex-Lead en proyectos para <strong class='text-white'>Banco Santander</strong> y formador en <strong class='text-white'>Ironhack</strong>. Trabajo <span class='text-accent'>asíncrono, por objetivos y en sprints quincenales</span>: tú marcas el resultado, yo lo entrego sin reuniones interminables.",
    btn_primary: "Reserva llamada 20 min →",
    btn_secondary: "Cuéntame tu proyecto"
  },
  experience: {
    title: "Trayectoria Profesional",
    jobs: [
      {
        date: "Presente",
        title: "Senior Data Scientist",
        company: "CoverWallet (Aon)",
        description: "Liderando iniciativas de Data Science, aprovechando el análisis de datos a gran escala, aplicaciones basadas en LLM y aprendizaje automático para mejorar la toma de decisiones y la automatización en entornos complejos.",
        tags: ["Python", "LLMs", "InsurTech", "Automation"],
        current: true,
      },
      {
        date: "Presente",
        title: "Consultor Data Science & AI",
        company: "Freelance",
        description: "Desarrollo de soluciones a medida para clientes internacionales, enfocadas en automatización, modelos predictivos y estrategias de IA Generativa.",
        tags: ["Consultoría", "GenAI Solutions", "Full Stack Data"],
        current: true,
      },
      {
        date: "Presente", 
        title: "AI Teacher",
        company: "Ironhack",
        description: "Formación de la próxima generación de Data Scientists, impartiendo conocimientos sobre Inteligencia Artificial, Machine Learning y Python.",
        tags: ["Mentoring", "Education", "AI"],
      },
      {
        date: "Sept 2023 - 2025", 
        title: "Lead Data Scientist",
        company: "ThetaRay",
        description: "Liderazgo de un equipo cross-funcional de 10 profesionales. Desarrollo de modelos no supervisados para la detección de crímenes financieros (AML) para bancos globales como Santander. Mejora de tasas de detección en porcentajes de dos dígitos.",
        tags: ["Team Lead", "PySpark", "AirFlow", "AML", "Python"],
      },
      {
        date: "Sept 2022 - Aug 2023",
        title: "Data Scientist",
        company: "InsudPharma",
        description: "Diseño de pipelines de recolección de datos usando Selenium y BeautifulSoup. Desarrollo de aplicaciones web internas para seguimiento de KPIs, evolución de precios y análisis de nuevas oportunidades de negocio.",
        tags: ["Selenium", "Power BI", "Market Intelligence"],
      },
      {
        date: "Sept 2021 - Aug 2022",
        title: "Data Scientist",
        company: "Management Solutions",
        description: "Desarrollo de metodologías para medir emisiones financiadas y riesgos climáticos. Validación de modelos para IFRS9 y proyecciones de riesgo (PD, LGD, EAD) para el test de estrés climático del BCE 2022.",
        tags: ["Risk Modeling", "R", "Python", "Climate Risk"],
      },
    ]
  },
  skills: {
    title: "Core Expertise",
    groups: [
      {
        category: "Machine Learning & GenAI",
        skills: ["Python", "Pandas", "NumPy", "Scikit-learn", "TensorFlow", "PyTorch", "OpenAI API", "Claude", "Gemini", "Llama", "LangChain", "HuggingFace", "MLFlow", "AirFlow"]
      },
      {
        category: "Big Data & Cloud",
        skills: ["PySpark", "Distributed Computing", "ETL Pipelines", "AWS", "GCP", "Azure", "BigQuery", "SnowFlake"]
      },
      {
        category: "Programming Languages",
        skills: ["Python", "JavaScript", "TypeScript", "SQL", "R"]
      },
      {
        category: "Data Visualization",
        skills: ["SQL", "Power BI","Looker", "Seaborn", "Matplotlib"]
      }
    ]
  },
  services: {
    meta_title: "Servicios | Jiale Cheng — Agentes IA y Automatización para Empresas",
    meta_desc: "Paquetes freelance de IA generativa, agentes y automatización para PYMEs y scale-ups. Asíncrono, por objetivos, sprints quincenales.",
    hero: {
      eyebrow: "Servicios",
      title: "Tres maneras de trabajar conmigo",
      subtitle: "Desde una sesión estratégica de 90 minutos hasta liderar tu apuesta IA durante meses. Tú eliges el nivel de compromiso.",
      modality: "Asíncrono · Por objetivos · Sprints quincenales · Remoto",
    },
    packages: [
      {
        tier: "01",
        name: "Sesión Estratégica IA",
        tagline: "Diagnóstico y roadmap en 90 minutos",
        duration: "90 min · Online",
        price: "250€",
        price_note: "(deducible del primer proyecto)",
        description: "Una llamada profunda en la que diagnosticamos en qué procesos de tu empresa la IA tiene impacto real, qué automatizaciones tienen ROI inmediato y qué orden seguir. Sales con un plan claro, no con humo.",
        features: [
          "Auditoría exprés de procesos manuales con potencial de automatización",
          "Identificación de 2-3 quick wins implementables en menos de un mes",
          "Roadmap priorizado por impacto/esfuerzo",
          "Recomendaciones de stack (LLMs, herramientas, costes estimados)",
          "Documento PDF resumen con próximos pasos",
          "Si decides contratar implementación, descuento del 100% sobre este importe",
        ],
        ideal_for: "Fundadores y directores que quieren entender qué hacer con IA antes de invertir.",
        cta_label: "Reservar sesión →",
        cta_href: "https://cal.com/jiale-cheng-fgvthq",
        accent: "cyan",
      },
      {
        tier: "02",
        name: "Implementación a Medida",
        tagline: "Agentes IA, chatbots y automatización end-to-end",
        duration: "3 a 8 semanas",
        price: "desde 6.500€",
        price_note: "Precio cerrado por entregable · estimación de payback en la propuesta",
        description: "Diseño y construyo la solución completa: agente IA, asistente conversacional, sistema RAG sobre tus documentos, integración con tus herramientas o automatización de un proceso concreto. Anticipo 50%, entregas quincenales, demo al final de cada sprint.",
        features: [
          "Discovery + arquitectura técnica documentada",
          "Desarrollo en sprints de 2 semanas con demo cada viernes",
          "Integraciones con tu stack (CRM, ERP, WhatsApp, Slack, Notion, etc.)",
          "Stack moderno: OpenAI, Claude, LangChain, vector DBs, Python/TypeScript",
          "Despliegue, monitorización y documentación incluidos",
          "30 días de soporte post-entrega sin coste",
        ],
        ideal_for: "Empresas con un proceso concreto que sangra horas o un caso de uso IA validado.",
        cta_label: "Cuéntame tu proyecto →",
        cta_href: "https://cal.com/jiale-cheng-fgvthq",
        accent: "purple",
        featured: true,
      },
      {
        tier: "03",
        name: "Soporte & Evolución",
        tagline: "Tu equipo IA fraccional, sin contratar senior",
        duration: "Mensual recurrente",
        price: "desde 900€/mes",
        price_note: "Alcance acordado · sin bolsa de horas",
        description: "Una vez en producción, la IA no se mantiene sola. Te acompaño cada mes con mejoras, ajustes de prompts, monitorización de costes, nuevas features y soporte rápido cuando algo se rompe. Cancelas cuando quieras.",
        features: [
          "Alcance mensual acordado (ampliable)",
          "Mejoras continuas de modelos y prompts",
          "Monitorización de costes API y rendimiento",
          "Nuevas integraciones y features priorizadas contigo",
          "Slack/WhatsApp directo conmigo para urgencias",
          "Sin permanencia · cancela cuando quieras",
        ],
        ideal_for: "Empresas con un sistema IA ya en producción que necesita evolucionar.",
        cta_label: "Hablemos del retainer →",
        cta_href: "https://cal.com/jiale-cheng-fgvthq",
        accent: "emerald",
      },
    ],
    process: {
      title: "Cómo trabajo",
      subtitle: "Sin reuniones eternas. Sin email-tag. Sin sorpresas en factura.",
      steps: [
        {
          n: "01",
          title: "Llamada de descubrimiento (20-90 min)",
          body: "Entendemos tu negocio, tu problema y si la IA encaja de verdad o no. Si no encaja, te lo digo. No vendo proyectos que no aportan.",
        },
        {
          n: "02",
          title: "Propuesta cerrada en 48h",
          body: "Recibes alcance, entregables, plazos, precio fijo por objetivos y condiciones por escrito. Sin letra pequeña.",
        },
        {
          n: "03",
          title: "Sprints de 2 semanas",
          body: "Anticipo 50%, kickoff, demo cada viernes con avance real. Comunicación por Slack/Loom: cero reuniones de status innecesarias.",
        },
        {
          n: "04",
          title: "Entrega + handover",
          body: "Código, documentación, despliegue y formación a tu equipo. 30 días de soporte post-entrega incluidos.",
        },
      ],
    },
    faq: {
      title: "Preguntas frecuentes",
      items: [
        {
          q: "¿Trabajas con empresas fuera de España?",
          a: "Sí. Trabajo en remoto y de forma asíncrona con clientes en toda la UE, UK y LATAM. Factura intracomunitaria si aplica.",
        },
        {
          q: "¿Por qué precios cerrados y no por horas?",
          a: "Cobrarte por horas me incentiva a tardar más. Cobrarte por resultado nos alinea: terminamos antes, ambos ganamos. Es mejor para ti y mejor para mí.",
        },
        {
          q: "¿Puedo contratarte solo para el mantenimiento?",
          a: "Sí. El paquete 03 cubre el mantenimiento y la evolución de lo que ya tienes en producción, con un alcance mensual acordado. Si crece, lo ajustamos.",
        },
        {
          q: "¿Qué pasa si no estoy contento con el resultado?",
          a: "Si al cierre del primer sprint no ves valor claro, te devuelvo el anticipo y cerramos. Sin drama.",
        },
        {
          q: "¿Firmas NDA?",
          a: "Sí, sin problema. Manejo datos sensibles habitualmente (banca regulada: Santander vía ThetaRay) y conozco bien los protocolos de seguridad y GDPR.",
        },
        {
          q: "¿Compatibilidad con tu trabajo en CoverWallet?",
          a: "Mi trabajo freelance es totalmente compatible y conocido por mi empresa. Dedicación claramente acotada a noches y fines de semana, con plazos realistas pactados contigo.",
        },
      ],
    },
    cta: {
      title: "¿Cuál de los tres encaja?",
      subtitle: "Si tienes dudas entre paquetes, la sesión estratégica las despeja en 90 minutos. Si lo tienes claro, agenda llamada y arrancamos.",
      btn_primary: "Reserva llamada 20 min →",
      btn_secondary: "Escríbeme un email",
    },
  },
  projects: {
    title: "Trabajo que mueve métricas",
    list: [
      {
        title: "Plataforma de Detección AML",
        company: "ThetaRay × Santander",
        period: "2023-2025",
        description: "Lideré la implementación end-to-end de plataforma de detección de blanqueo de capitales basada en IA en 4 geografías internacionales para Banco Santander.",
        impact: [
          "Mejora de tasas de detección en porcentajes de dos dígitos",
          "Reducción del tiempo de procesamiento en 40% (miles de millones de transacciones diarias)",
          "Desplegado en Uruguay, Portugal, Polonia y México"
        ],
        technologies: ["Python", "PySpark", "AirFlow", "MLFlow", "ML No Supervisado"],
        category: "Detección AML",
        project_type: "corporate",
        icon: "🛡️",
        metric: { value: "4", label: "Países desplegados" }
      },
      {
        title: "Reingeniería de Pipelines ETL",
        company: "ThetaRay",
        period: "2023-2024",
        description: "Rearquitectura de pipelines de cálculo de features para procesar miles de millones de transacciones diarias con orquestación avanzada y computación distribuida.",
        impact: [
          "40% de reducción en tiempo de procesamiento",
          "Escalable a miles de millones de transacciones diarias",
          "Capacidades mejoradas de feature engineering"
        ],
        technologies: ["PySpark", "AirFlow", "SQL", "Feature Engineering"],
        category: "Data Engineering",
        project_type: "corporate",
        icon: "⚙️",
        metric: { value: "40%", label: "Más rápido" }
      },
      {
        title: "Suite de Inteligencia de Mercado",
        company: "InsudPharma",
        period: "2022-2023",
        description: "Construcción de plataforma integral de inteligencia de mercado integrando análisis de competencia, seguimiento de precios y monitoreo de expiración de patentes para la industria farmacéutica.",
        impact: [
          "Recolección automatizada de más de 50 fuentes",
          "Dashboard de seguimiento de KPIs en tiempo real",
          "Herramienta de decisión estratégica para ejecutivos C-level"
        ],
        technologies: ["Python", "Selenium", "BeautifulSoup", "Power BI", "Power Apps"],
        category: "Business Intelligence",
        project_type: "corporate",
        icon: "📊",
        metric: { value: "50+", label: "Fuentes automatizadas" }
      },
      {
        title: "Modelos de Riesgo Climático",
        company: "Management Solutions",
        period: "2021-2022",
        description: "Desarrollo de metodologías para medir emisiones financiadas y riesgos relacionados con el clima para instituciones financieras, contribuyendo al test de estrés del BCE.",
        impact: [
          "Contribución al test de estrés climático del BCE 2022",
          "Validación de modelos IFRS9 y cumplimiento normativo",
          "Modelos de proyección de riesgo en series temporales (PD, LGD, EAD)"
        ],
        technologies: ["Python", "R", "Scikit-Learn", "Análisis de Series Temporales"],
        category: "Riesgo Climático",
        project_type: "corporate",
        icon: "🌍",
        metric: { value: "BCE", label: "Stress test 2022" }
      },
      {
        title: "Modelos ML No Supervisados",
        company: "ThetaRay",
        period: "2023-2025",
        description: "Diseño y despliegue de modelos de machine learning no supervisados para detectar patrones de lavado de dinero, tráfico de personas y financiación del terrorismo.",
        impact: [
          "Detección de patrones sin datos etiquetados",
          "Reducción significativa de falsos positivos",
          "Evaluaciones de escenarios de riesgo geográficos específicos"
        ],
        technologies: ["Python", "Unsupervised Learning", "Anomaly Detection", "MLFlow"],
        category: "Machine Learning",
        project_type: "corporate",
        icon: "🤖",
        metric: { value: "10+", label: "Profs. liderados" }
      },
      {
        title: "Web Scraping & Automatización",
        company: "InsudPharma",
        period: "2022-2023",
        description: "Desarrollo de pipelines automatizados de recolección de datos para análisis de mercado usando web scraping, parsing de PDFs y herramientas de extracción de datos.",
        impact: [
          "Recolección automatizada de bases de datos regulatorias",
          "Seguimiento de evolución de precios de competidores",
          "Sistema de monitoreo de expiración de patentes"
        ],
        technologies: ["Selenium", "BeautifulSoup", "PDFPlumber", "Power Automate"],
        category: "Automatización",
        project_type: "corporate",
        icon: "🕷️",
        metric: { value: "100%", label: "Procesos manuales eliminados" }
      }
    ]
  },
  faq_teaser: {
    items: [
      {
        q: "¿Cuánto cuesta empezar?",
        a: "La sesión estratégica cuesta 250€ (deducibles si contratas después). Una implementación estándar arranca en 6.500€ con precio cerrado por entregable — sin sorpresas."
      },
      {
        q: "¿Cuánto tardas en entregar?",
        a: "La sesión estratégica son 90 minutos con un PDF resumen en 48h. Las implementaciones se entregan en sprints quincenales, típicamente 3–8 semanas según alcance."
      },
      {
        q: "¿Trabajas con clientes fuera de España?",
        a: "Sí, en remoto y de forma asíncrona con clientes en toda la UE, UK y LATAM. Factura intracomunitaria si aplica."
      },
      {
        q: "¿Y si no estoy contento con el resultado?",
        a: "Si al cierre del primer sprint no ves valor claro, devuelvo el anticipo y cerramos. Sin drama."
      },
    ]
  }
};