-- =============================================
-- PROJECTS: Extended schema + 4 new projects
-- =============================================
-- Run ONCE in Supabase Dashboard → SQL Editor → New query → paste → Run.
-- Idempotent: safe to re-run if interrupted.

-- 1) Schema extensions ─────────────────────────
ALTER TABLE portfolio.projects ADD COLUMN IF NOT EXISTS slug TEXT;
ALTER TABLE portfolio.projects ADD COLUMN IF NOT EXISTS project_type TEXT DEFAULT 'corporate';
ALTER TABLE portfolio.projects ADD COLUMN IF NOT EXISTS featured BOOLEAN NOT NULL DEFAULT false;
ALTER TABLE portfolio.projects ADD COLUMN IF NOT EXISTS content TEXT;
ALTER TABLE portfolio.projects ADD COLUMN IF NOT EXISTS tags TEXT[] NOT NULL DEFAULT '{}';

-- Not partial: Postgres cannot use a partial index as an ON CONFLICT arbiter,
-- and NULL slugs are already distinct under a plain unique index.
CREATE UNIQUE INDEX IF NOT EXISTS projects_slug_unique
  ON portfolio.projects (slug);
CREATE INDEX IF NOT EXISTS projects_type_idx     ON portfolio.projects (project_type);
CREATE INDEX IF NOT EXISTS projects_featured_idx ON portfolio.projects (featured) WHERE featured = true;

-- 2) Backfill existing 6 projects ──────────────
UPDATE portfolio.projects SET slug = 'aml-detection-santander'    WHERE title = 'AML Detection Platform'      AND slug IS NULL;
UPDATE portfolio.projects SET slug = 'etl-pipeline-reengineering' WHERE title = 'ETL Pipeline Re-engineering' AND slug IS NULL;
UPDATE portfolio.projects SET slug = 'market-intelligence-suite'  WHERE title = 'Market Intelligence Suite'   AND slug IS NULL;
UPDATE portfolio.projects SET slug = 'climate-risk-models'        WHERE title = 'Climate Risk Models'         AND slug IS NULL;
UPDATE portfolio.projects SET slug = 'unsupervised-ml-models'     WHERE title = 'Unsupervised ML Models'      AND slug IS NULL;
UPDATE portfolio.projects SET slug = 'web-scraping-automation'    WHERE title = 'Web Scraping & Automation'   AND slug IS NULL;

UPDATE portfolio.projects SET project_type = 'corporate'
  WHERE project_type IS NULL OR project_type = '';

-- Tags describe the engineering, not the sector: the freelance offer is internal
-- process work, so sector labels invite the wrong kind of enquiry.
UPDATE portfolio.projects SET tags = ARRAY['Anomaly Detection','PySpark','ML']   WHERE slug = 'aml-detection-santander';
UPDATE portfolio.projects SET tags = ARRAY['Data Engineering','Spark','Airflow'] WHERE slug = 'etl-pipeline-reengineering';
UPDATE portfolio.projects SET tags = ARRAY['BI','Scraping','Automation']         WHERE slug = 'market-intelligence-suite';
UPDATE portfolio.projects SET tags = ARRAY['Modelling','Python','Validation']    WHERE slug = 'climate-risk-models';
UPDATE portfolio.projects SET tags = ARRAY['Anomaly Detection','Unsupervised','ML'] WHERE slug = 'unsupervised-ml-models';
UPDATE portfolio.projects SET tags = ARRAY['Scraping','Automation','Pharma']     WHERE slug = 'web-scraping-automation';

-- Front page shows the work closest to what is actually for sale: pipelines,
-- internal tooling and automation — not the regulated-sector engagements.
UPDATE portfolio.projects SET featured = true
  WHERE slug IN ('etl-pipeline-reengineering', 'market-intelligence-suite', 'web-scraping-automation');

-- 3) Insert 4 new projects (CoverWallet, Portfolio, Ironhack, Physics) ──
INSERT INTO portfolio.projects (slug, title, company, period, description, impact, technologies, category, icon, project_type, featured, tags, display_order, content)
VALUES
  -- CoverWallet (Aon) — current work
  ('coverwallet-aon-llm', 'LLM Applications for InsurTech', 'CoverWallet (Aon)', '2025 - Present',
   'Designing and deploying LLM-based applications and ML systems to enhance decision-making and automation across complex insurance workflows.',
   ARRAY['LLM-powered automation across multiple business units','Cost-efficient model selection and prompt optimization','Reduced manual review work in operational pipelines'],
   ARRAY['Python','LLMs','LangChain','MLFlow','AWS','GCP','Gemini'],
   'GenAI / Applied ML','🤖','corporate',true,
   ARRAY['LLMs','InsurTech','Automation','GenAI'],
   0,
   E'## Context\n\nAs Senior Data Scientist at CoverWallet (an Aon company), I lead initiatives to integrate generative AI and large language models into the insurance value chain.\n\n## What I do\n\n- Design and deploy LLM-based applications across business units (claims, underwriting, customer service automation).\n- Architect retrieval-augmented systems over internal knowledge bases.\n- Optimize cost/latency trade-offs in production with model routing and caching.\n- Mentor data engineers and analysts on applied ML and LLM ops.\n\n## Stack\n\nPython, LangChain, Gemini, OpenAI, MLFlow, Airflow, AWS, GCP, BigQuery.\n'),

  -- This portfolio (side project)
  ('jialecheng-portfolio', 'jialecheng.es — Portfolio & Blog Platform', 'Side Project', '2026',
   'Full-stack portfolio and blog with admin panel, multi-language SSR, Supabase auth and content management, deployed on Docker.',
   ARRAY['Bilingual (ES/EN) with hreflang and full SEO stack','Admin panel: projects, posts, profile, experience editor','Astro 5 SSR + React 19 islands + Supabase SSR auth'],
   ARRAY['Astro','React','TypeScript','Tailwind','Supabase','PostgreSQL','Docker'],
   'Web / Full-stack','🌐','side-project',true,
   ARRAY['Open Source','Full-stack','SSR','Astro'],
   1,
   E'## What is this\n\nThis site you''re reading. Built from scratch as a showcase of how I work outside of pure data science — end-to-end product, design, copy, deployment, SEO.\n\n## Why I built it\n\n- Move beyond Notion/template portfolios.\n- Practice modern SSR (Astro 5 + React islands).\n- Test Supabase as full backend (auth, RLS, schema design).\n- Own my SEO and OG tags instead of renting on Substack/Medium.\n\n## Highlights\n\n- **Bilingual** site with hreflang, structured data (Person, ProfessionalService, Service, FAQPage, Article).\n- **Admin panel** at /admin for editing projects, posts, experience, profile — no redeploy needed.\n- **Blog** with Markdown + syntax highlighting via highlight.js.\n- **Dockerized** for portable self-hosting.\n\n## Stack\n\nAstro 5 SSR · React 19 · TypeScript · Tailwind 4 · Supabase (Postgres + Auth + RLS) · Marked + highlight.js · Framer Motion · Docker + nginx.\n'),

  -- Ironhack teaching
  ('ironhack-ai-instructor', 'AI & Data Science Instructor', 'Ironhack', '2024 - Present',
   'Training future data scientists and AI engineers through intensive bootcamps and workshops covering Python, ML, deep learning, and applied generative AI.',
   ARRAY['Designed curriculum modules for ML and Generative AI tracks','Mentored 100+ students through capstone projects','Lectured on LLM fundamentals, prompt engineering, RAG systems'],
   ARRAY['Python','Scikit-learn','PyTorch','TensorFlow','OpenAI API','LangChain'],
   'Teaching / Mentoring','🎓','teaching',false,
   ARRAY['Teaching','Mentoring','Education'],
   2,
   E'## Role\n\nI teach AI and Data Science at Ironhack — Spain''s reference tech bootcamp — across both online and in-person formats.\n\n## What I cover\n\n- Python foundations for data work.\n- Classical machine learning (supervised, unsupervised, evaluation).\n- Deep learning (CNNs, RNNs, transformers).\n- Applied generative AI: LLM APIs, prompt engineering, RAG, agents.\n- Capstone mentoring — guiding students from idea to working demo.\n\n## Impact\n\n- 100+ students mentored across cohorts.\n- Curriculum contributions adopted in newer bootcamp editions.\n- Several alumni now working as Data Scientists / ML Engineers across the EU.\n'),

  -- Physics M.Sc. research
  ('hadronic-physics-genai', 'Generative AI for Hadronic Particle Simulation', 'M.Sc. Computational Physics', '2020 - 2021',
   'Research thesis applying state-of-the-art generative models (diffusion models, normalizing flows, invertible neural networks) to simulate hadronic particle interactions in high-energy physics.',
   ARRAY['First applications of diffusion-based generative models in hadronic physics','Reduced Monte Carlo simulation cost by orders of magnitude','Published research output and conference contributions'],
   ARRAY['Python','PyTorch','Diffusion Models','Normalizing Flows','INNs','CERN data'],
   'Research / Physics','⚛️','research',false,
   ARRAY['Research','Physics','Generative Models','Diffusion'],
   3,
   E'## Background\n\nMy M.Sc. thesis in Computational Physics tackled a fundamental bottleneck in high-energy physics: traditional Monte Carlo simulation of hadronic particle interactions is prohibitively expensive.\n\n## What I did\n\n- Surveyed and implemented generative model families (VAEs, GANs, normalizing flows, INNs, diffusion).\n- Trained models on CERN-style detector data.\n- Benchmarked sample quality, training stability, and computational cost vs. classical simulators.\n- Showed diffusion models could match physics-aware metrics with orders-of-magnitude speedups.\n\n## Why it matters today\n\nDiffusion models I studied in 2020-2021 are now the backbone of every generative AI breakthrough — image synthesis, video, protein folding. This research directly fueled my move into industrial GenAI.\n'),

  ('physics-publications', 'Publications & Research Output', 'Academic', '2021 - 2022',
   'Peer-reviewed contributions and conference talks on the application of generative AI methods to particle physics and detector simulation.',
   ARRAY['Co-author on conference papers in computational physics','Talks at internal CERN-affiliated working groups','Bridged ML/physics communities through cross-disciplinary work'],
   ARRAY['LaTeX','Python','Matplotlib','Research Writing'],
   'Research / Physics','📄','research',false,
   ARRAY['Research','Publications','Physics'],
   4,
   E'## Output\n\nFollow-up to my thesis: published and presented research applying modern generative AI to high-energy physics problems.\n\n## What this represents\n\n- Rigor: real peer review, real reproducibility.\n- Communication: explaining complex methods to multi-disciplinary audiences.\n- Bridge skill: I can talk to PhDs and to PYME owners — same person, two languages.\n')
ON CONFLICT (slug) DO NOTHING;

-- 4) Reorder display_order ───────────────────
UPDATE portfolio.projects SET display_order = 0  WHERE slug = 'coverwallet-aon-llm';
UPDATE portfolio.projects SET display_order = 1  WHERE slug = 'aml-detection-santander';
UPDATE portfolio.projects SET display_order = 2  WHERE slug = 'jialecheng-portfolio';
UPDATE portfolio.projects SET display_order = 3  WHERE slug = 'etl-pipeline-reengineering';
UPDATE portfolio.projects SET display_order = 4  WHERE slug = 'market-intelligence-suite';
UPDATE portfolio.projects SET display_order = 5  WHERE slug = 'unsupervised-ml-models';
UPDATE portfolio.projects SET display_order = 6  WHERE slug = 'climate-risk-models';
UPDATE portfolio.projects SET display_order = 7  WHERE slug = 'web-scraping-automation';
UPDATE portfolio.projects SET display_order = 8  WHERE slug = 'ironhack-ai-instructor';
UPDATE portfolio.projects SET display_order = 9  WHERE slug = 'hadronic-physics-genai';
UPDATE portfolio.projects SET display_order = 10 WHERE slug = 'physics-publications';

-- Featured stays as: 3 original + CoverWallet + Portfolio = 5 in bento
UPDATE portfolio.projects SET featured = true WHERE slug IN ('coverwallet-aon-llm', 'jialecheng-portfolio');
