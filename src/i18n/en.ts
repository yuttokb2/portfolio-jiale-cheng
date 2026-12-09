export const en = {
  nav: {
    about: "About",
    exp: "Experience",
    skills: "Skills",
    lang: "Español", // Texto del botón para cambiar idioma
  },
  hero: {
    tagline: "AI Agents · LLMs · Automation",
    role: "GenAI & Automation Consultant",
    bio_p1: "<span class='text-accent font-bold'>I build AI agents and LLM integrations for companies that want to stop paying for human hours.</span> Chatbots, smart assistants, RAG systems, and custom automations that cut operational costs and free your team from repetitive work.",
    bio_p2: "Senior Data Scientist at <strong class='text-white'>CoverWallet (Aon)</strong>, former Lead on <strong class='text-white'>Banco Santander</strong> projects, instructor at <strong class='text-white'>Ironhack</strong>. I work <span class='text-accent'>async, by objectives, in two-week sprints</span>: you set the outcome, I deliver without endless meetings.",
    btn_primary: "Book a 20-min call →",
    btn_secondary: "Tell me about your project"
  },
  experience: {
    title: "Professional Experience",
    jobs: [
      {
        date: "Present",
        title: "Senior Data Scientist",
        company: "CoverWallet (Aon)",
        description: "Leveraging large-scale data analysis, LLM-based applications, and machine learning to enhance decision-making and automation in complex environments.",
        tags: ["Python", "LLMs", "MLFlow", "LangChain", "AWS", "GCP", "Airflow", "Gemini"],
        current: true,
      },
      {
        date: "Present",
        title: "Data Science & AI Consultant",
        company: "Freelance",
        description: "Developing custom solutions for international clients, focusing on automation, predictive models, and Generative AI strategies.",
        tags: ["Consulting", "GenAI Solutions", "Full Stack Data"],
        current: true,
      },
      {
        date: "Present", 
        title: "AI Teacher",
        company: "Ironhack",
        description: "Mentoring the next generation of Data Scientists, teaching Artificial Intelligence, Machine Learning, and Python.",
        tags: ["Mentoring", "Education", "AI"],
      },
      {
        date: "Sept 2023 - 2025", 
        title: "Lead Data Scientist",
        company: "ThetaRay",
        description: "Led a cross-functional team of 10 professionals. Spearheaded the development of unsupervised ML models to detect financial crimes (AML) for global banks like Santander. Improved detection rates by double-digit percentages.",
        tags: ["Team Lead", "PySpark", "AirFlow", "AML", "Python"],
      },
      {
        date: "Sept 2022 - Aug 2023",
        title: "Data Scientist",
        company: "InsudPharma",
        description: "Designed and implemented data-collection pipelines using Selenium and BeautifulSoup. Developed internal web applications for tracking KPIs, price evolution, and analyzing new business opportunities.",
        tags: ["Selenium", "Power BI", "Market Intelligence"],
      },
      {
        date: "Sept 2021 - Aug 2022",
        title: "Data Scientist",
        company: "Management Solutions",
        description: "Developed methodologies to measure financed emissions and climate-related risks. Validated models for IFRS9 and risk projections (PD, LGD, EAD) for the 2022 ECB climate stress test.",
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
    meta_title: "Services | Jiale Cheng — AI Agents & Automation for Companies",
    meta_desc: "Freelance packages for generative AI, agents, and automation for SMBs and scale-ups. Async, by objectives, two-week sprints.",
    hero: {
      eyebrow: "Services",
      title: "Three ways to work with me",
      subtitle: "From a 90-minute strategy session to leading your AI bet for months. You pick the level of commitment.",
      modality: "Async · By objectives · Two-week sprints · Remote",
    },
    packages: [
      {
        tier: "01",
        name: "AI Strategy Session",
        tagline: "Diagnosis and roadmap in 90 minutes",
        duration: "90 min · Online",
        price: "€250",
        price_note: "(deducted from your first project)",
        description: "A focused call where we diagnose where AI actually moves the needle in your business, which automations have immediate ROI, and in what order to build them. You leave with a clear plan, not hype.",
        features: [
          "Quick audit of manual processes ripe for automation",
          "Identification of 2-3 quick wins shippable in under a month",
          "Roadmap prioritized by impact/effort",
          "Stack recommendations (LLMs, tooling, estimated costs)",
          "PDF summary doc with next steps",
          "If you hire implementation, 100% discount on this amount",
        ],
        ideal_for: "Founders and directors who want to understand what to do with AI before investing.",
        cta_label: "Book a session →",
        cta_href: "https://cal.com/jiale-cheng-fgvthq",
        accent: "cyan",
      },
      {
        tier: "02",
        name: "Custom Implementation",
        tagline: "AI agents, chatbots, end-to-end automation",
        duration: "3 to 8 weeks",
        price: "from €6,500",
        price_note: "Fixed price by deliverable · payback estimate in the proposal",
        description: "I design and build the full solution: AI agent, conversational assistant, RAG system on your docs, integration with your tools, or end-to-end automation of a specific process. 50% upfront, biweekly deliveries, demo at the end of each sprint.",
        features: [
          "Discovery + documented technical architecture",
          "Two-week sprints with Friday demos",
          "Integrations with your stack (CRM, ERP, WhatsApp, Slack, Notion, etc.)",
          "Modern stack: OpenAI, Claude, LangChain, vector DBs, Python/TypeScript",
          "Deployment, monitoring, and documentation included",
          "30 days of post-delivery support at no cost",
        ],
        ideal_for: "Companies with a specific process bleeding hours or a validated AI use case.",
        cta_label: "Tell me about your project →",
        cta_href: "https://cal.com/jiale-cheng-fgvthq",
        accent: "purple",
        featured: true,
      },
      {
        tier: "03",
        name: "Support & Evolution",
        tagline: "Your fractional AI team, without hiring a senior",
        duration: "Monthly recurring",
        price: "from €900/month",
        price_note: "Agreed scope · no hour bank",
        description: "Once in production, AI doesn't maintain itself. I support you monthly with improvements, prompt tuning, cost monitoring, new features, and rapid support when something breaks. Cancel any time.",
        features: [
          "Agreed monthly scope (expandable)",
          "Continuous model and prompt improvements",
          "API cost and performance monitoring",
          "New integrations and features prioritized with you",
          "Direct Slack/WhatsApp line for urgencies",
          "No lock-in · cancel any time",
        ],
        ideal_for: "Companies with an AI system already in production that needs to evolve.",
        cta_label: "Let's talk retainer →",
        cta_href: "https://cal.com/jiale-cheng-fgvthq",
        accent: "emerald",
      },
    ],
    process: {
      title: "How I work",
      subtitle: "No endless meetings. No email-tag. No surprises on the invoice.",
      steps: [
        {
          n: "01",
          title: "Discovery call (20-90 min)",
          body: "We understand your business, your problem, and whether AI actually fits. If it doesn't, I'll tell you. I don't sell projects that don't add value.",
        },
        {
          n: "02",
          title: "Sealed proposal in 48h",
          body: "You receive scope, deliverables, timeline, fixed price by deliverable, and terms in writing. No fine print.",
        },
        {
          n: "03",
          title: "Two-week sprints",
          body: "50% upfront, kickoff, Friday demo with real progress. Communication via Slack/Loom: zero unnecessary status meetings.",
        },
        {
          n: "04",
          title: "Delivery + handover",
          body: "Code, documentation, deployment, and team training. 30 days of post-delivery support included.",
        },
      ],
    },
    faq: {
      title: "Frequently asked",
      items: [
        {
          q: "Do you work with clients outside Spain?",
          a: "Yes. I work remotely and asynchronously with clients across the EU, UK, and LATAM. Intra-EU invoicing if applicable.",
        },
        {
          q: "Why fixed prices and not hourly?",
          a: "Charging by the hour incentivizes me to take longer. Charging by deliverable aligns us: we finish sooner, we both win. Better for you and better for me.",
        },
        {
          q: "Can I hire you just for maintenance?",
          a: "Yes. Package 03 covers maintaining and evolving what you already have in production, with an agreed monthly scope. If it grows, we adjust it.",
        },
        {
          q: "What if I'm not happy with the result?",
          a: "If at the close of the first sprint you don't see clear value, I refund the upfront and we wrap up. No drama.",
        },
        {
          q: "Do you sign NDAs?",
          a: "Yes, no problem. I routinely handle sensitive data (regulated banking: Santander via ThetaRay) and know security and GDPR protocols well.",
        },
        {
          q: "Compatible with your job at CoverWallet?",
          a: "My freelance work is fully compatible and disclosed to my employer. Dedication is clearly scoped to evenings and weekends, with realistic timelines agreed with you.",
        },
      ],
    },
    cta: {
      title: "Which of the three fits?",
      subtitle: "If you're unsure between packages, the strategy session clears it up in 90 minutes. If it's clear, book a call and we kick off.",
      btn_primary: "Book a 20-min call →",
      btn_secondary: "Send me an email",
    },
  },
  projects: {
    title: "Work that moves metrics",
    list: [
      {
        title: "AML Detection Platform",
        company: "ThetaRay × Santander",
        period: "2023-2025",
        description: "Led end-to-end implementation of AI-driven Anti-Money Laundering detection platform across 4 international geographies for Banco Santander.",
        impact: [
          "Improved detection rates by double-digit percentages",
          "Reduced processing time by 40% (billions of daily transactions)",
          "Deployed across Uruguay, Portugal, Poland, and Mexico"
        ],
        technologies: ["Python", "PySpark", "AirFlow", "MLFlow", "Unsupervised ML"],
        category: "AML Detection",
        project_type: "corporate",
        icon: "🛡️",
        metric: { value: "4", label: "Countries shipped" }
      },
      {
        title: "ETL Pipeline Re-engineering",
        company: "ThetaRay",
        period: "2023-2024",
        description: "Re-architected feature calculation pipelines to handle billions of transactions daily with advanced orchestration and distributed computing.",
        impact: [
          "40% reduction in processing time",
          "Scalable to billions of daily transactions",
          "Enhanced model feature engineering capabilities"
        ],
        technologies: ["PySpark", "AirFlow", "SQL", "Feature Engineering"],
        category: "Data Engineering",
        project_type: "corporate",
        icon: "⚙️",
        metric: { value: "40%", label: "Faster" }
      },
      {
        title: "Market Intelligence Suite",
        company: "InsudPharma",
        period: "2022-2023",
        description: "Built comprehensive market intelligence platform integrating competitor analysis, price tracking, and patent expiration monitoring for pharmaceutical industry.",
        impact: [
          "Automated data collection from 50+ sources",
          "Real-time KPI tracking dashboard",
          "Strategic decision-making tool for C-level executives"
        ],
        technologies: ["Python", "Selenium", "BeautifulSoup", "Power BI", "Power Apps"],
        category: "Business Intelligence",
        project_type: "corporate",
        icon: "📊",
        metric: { value: "50+", label: "Sources automated" }
      },
      {
        title: "Climate Risk Models",
        company: "Management Solutions",
        period: "2021-2022",
        description: "Developed methodologies to measure financed emissions and climate-related risks for financial institutions, contributing to ECB stress testing.",
        impact: [
          "Contributed to 2022 ECB climate stress test",
          "IFRS9 model validation and compliance",
          "Time-series risk projection models (PD, LGD, EAD)"
        ],
        technologies: ["Python", "R", "Scikit-Learn", "Time-Series Analysis"],
        category: "Climate Risk",
        project_type: "corporate",
        icon: "🌍",
        metric: { value: "ECB", label: "Stress test 2022" }
      },
      {
        title: "Unsupervised ML Models",
        company: "ThetaRay",
        period: "2023-2025",
        description: "Designed and deployed unsupervised machine learning models to detect money laundering, human trafficking, and terrorism financing patterns.",
        impact: [
          "Pattern detection without labeled data",
          "Reduced false positives significantly",
          "Geographic-specific risk scenario evaluations"
        ],
        technologies: ["Python", "Unsupervised Learning", "Anomaly Detection", "MLFlow"],
        category: "Machine Learning",
        project_type: "corporate",
        icon: "🤖",
        metric: { value: "10+", label: "People led" }
      },
      {
        title: "Web Scraping & Automation",
        company: "InsudPharma",
        period: "2022-2023",
        description: "Developed automated data collection pipelines for market analysis using web scraping, PDF parsing, and data extraction tools.",
        impact: [
          "Automated collection from regulatory databases",
          "Price evolution tracking across competitors",
          "Patent expiration monitoring system"
        ],
        technologies: ["Selenium", "BeautifulSoup", "PDFPlumber", "Power Automate"],
        category: "Automation",
        project_type: "corporate",
        icon: "🕷️",
        metric: { value: "100%", label: "Manual work eliminated" }
      }
    ]
  },
  faq_teaser: {
    items: [
      {
        q: "How much does it cost to start?",
        a: "The strategy session is €250 (deducted from your first project). A standard implementation starts at €6,500 with a fixed price by deliverable — no surprises."
      },
      {
        q: "How fast do you deliver?",
        a: "The strategy session is 90 minutes with a PDF summary within 48h. Implementations ship in two-week sprints, typically 3–8 weeks depending on scope."
      },
      {
        q: "Do you work with clients outside Spain?",
        a: "Yes — remote and async with clients across the EU, UK, and LATAM. Intra-EU invoicing if applicable."
      },
      {
        q: "What if I'm not happy with the result?",
        a: "If at the end of sprint 1 you don't see clear value, I refund the upfront and we part as friends."
      },
    ]
  }
};