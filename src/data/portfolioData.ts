export interface Project {
  id: string
  title: string
  year: string
  category: 'Edge AI & Vision' | 'Quant & Time-Series' | 'LLM & NLP' | 'Full-Stack & Web'
  tagline: string
  description: string
  techStack: string[]
  githubUrl?: string
  liveUrl?: string
  highlights: string[]
  architectureNotes?: string
  badge?: string
}

export interface Experience {
  id: string
  role: string
  company: string
  location: string
  period: string
  summary: string
  bullets: string[]
  technologies: string[]
  lorMention?: string
}

export interface Education {
  degree: string
  institution: string
  location: string
  period: string
  specialization: string
  coursework: string[]
}

export interface Certification {
  name: string
  issuer: string
  year: string
  credentialType: string
  description: string
  link?: string
}

export interface Principle {
  id: string
  number: string
  title: string
  subtitle: string
  quote: string
  deepDive: string
  realWorldEvidence: string
  tags: string[]
}

export const PERSONAL_INFO = {
  name: "Sahil Agarwal",
  role: "AI & Machine Learning Systems Engineer",
  subRole: "Edge Computer Vision • Quantitative Systems • Adaptive ML Microservices",
  location: "",
  email: "sahilagarwal1691@gmail.com",
  phone: "+91 9123918729",
  github: "https://github.com/Sahil2518",
  githubUsername: "Sahil2518",
  linkedin: "https://linkedin.com/in/sahil-agarwal-733347273",
  resumePath: "/Sahil_Agarwal_AI_Engineer_Resume.pdf",
  bio: "Final-year B.Tech Computer Science student specializing in AI & Machine Learning at VIT-AP ('27). Proven track record delivering production computer vision pipelines (96.20% F1-score, edge-quantized to ONNX/TFLite with official LOR commendation), institutional quantitative terminal architectures, and adaptive testing engines backed by Item Response Theory and Thompson Sampling Bandits.",
  availability: "Available for Summer / Fall 2026 AI/ML Engineering Internships & High-Impact Projects",
  statusBadge: "Active Builder & Researcher",
  stats: [
    { label: "YOLOv8s F1-Score", value: "96.20%", detail: "Edge poultry mortality CV pipeline" },
    { label: "P95 API Latency", value: "<45ms", detail: "FastAPI quant terminal endpoints" },
    { label: "Production Commendation", value: "Official LOR", detail: "Trebirth Executive Directors" },
    { label: "Public Repositories", value: "18+", detail: "Real implementations on GitHub" }
  ]
}

export const WORK_ETHICS_PRINCIPLES: Principle[] = [
  {
    id: "pipeline-first",
    number: "01",
    title: "The Model Is Only 20% — The Data Pipeline Is Everything",
    subtitle: "Real ML starts in messy, uncooperative environments",
    quote: "In tutorial notebooks, datasets are pristinely balanced. In real agricultural and industrial deployments, camera lenses get smudged, dust scatters light, and angles change constantly.",
    deepDive: "When spearheading DeadChickDetector at Trebirth, the bottleneck wasn't model selection—it was making YOLOv8s robust against harsh poultry shed lighting and camera vibration. By curating 400+ custom samples with Mosaic and HSV color space augmentations via Roboflow, we attained invariance across bird postures and fluctuating farm daylight before running 110 fine-tuning epochs.",
    realWorldEvidence: "Resulted in 95.76% Precision, 96.65% Recall, and 96.20% F1-score deployed on resource-constrained hardware.",
    tags: ["Roboflow", "YOLOv8s", "HSV Augmentation", "Data Integrity"]
  },
  {
    id: "statistical-rigor",
    number: "02",
    title: "Theoretical Foundations Over Blind Prompt Engineering",
    subtitle: "Grounding systems in psychometrics and bandit optimization",
    quote: "Generative models and black boxes shouldn't be blindly plugged into mission-critical decisions. Mathematical rigor provides predictable bounds.",
    deepDive: "At Meetmux, instead of using naive heuristics or throwing raw LLM prompts at student assessment, we formulated question difficulty selection through Item Response Theory (2PL IRT) and Contextual Thompson Sampling Bandits. When an AI Tutor was introduced, it was isolated behind structured prompt routing with graceful fallback to cached pedagogical explanations.",
    realWorldEvidence: "Benchmarked XGBoost, LightGBM, and CatBoost estimators to achieve reliable next-question correctness prediction.",
    tags: ["Thompson Sampling", "2PL IRT", "FastAPI", "PostgreSQL", "Alembic"]
  },
  {
    id: "edge-efficiency",
    number: "03",
    title: "If It Cannot Run on the Edge or Under 50ms, It Isn't Production",
    subtitle: "Hardware constraints and inference economics dictate design",
    quote: "A model that requires an expensive cloud GPU instance to inspect a single frame or run a portfolio balance is rarely economically viable.",
    deepDive: "I approach model development with deployment constraints in mind from day one. In DeadChickDetector, PyTorch weights were exported and quantized to INT8 ONNX Runtime and TensorFlow Lite (TFLite) for low-latency single-board computer (SBC) inference. In Northgate AI, financial forecast endpoints were architected asynchronously on FastAPI with multi-tenancy SQLite caching to serve predictions in under 45ms.",
    realWorldEvidence: "Quantized weights achieved zero functional recall degradation while slashing runtime memory footprints by >60%.",
    tags: ["ONNX Runtime", "TFLite", "INT8 Quantization", "Sub-45ms Latency"]
  },
  {
    id: "clean-systems",
    number: "04",
    title: "Engineering Cleanliness and Replay-Resilient Systems",
    subtitle: "Shipping fast without building future technical debt",
    quote: "Machine learning code without transactional guarantees, migrations, and replay safety is a ticking failure mode.",
    deepDive: "Building practical systems requires full-stack maturity. Across my projects, whether implementing proctoring verification microservices with replay protection, Alembic schema migrations on Neon PostgreSQL, or 3-tier cascade intent classifiers (Rule-based -> TF-IDF/ML -> Deep Embeddings -> Fallback), I architect codebases that are auditable, typed, and resilient to edge failures.",
    realWorldEvidence: "18+ public GitHub repositories featuring automated tests, modular architectures, and clean API boundaries.",
    tags: ["Neon PostgreSQL", "SQLAlchemy", "FastAPI", "Docker", "Pytest"]
  }
]

export const EXPERIENCES: Experience[] = [
  {
    id: "trebirth",
    company: "Trebirth Pvt. Ltd",
    role: "Computer Vision / AI Intern",
    location: "Remote",
    period: "Jan. 2026 – Mar. 2026",
    summary: "Spearheaded an industrial edge computer vision pipeline for automated poultry farm monitoring, earning an official Letter of Recommendation from executive leadership.",
    bullets: [
      "Spearheaded DeadChickDetector, an industrial computer vision pipeline using YOLOv8s to automate poultry mortality detection and counting from surveillance feeds.",
      "Built a preprocessing pipeline for 400+ samples via Roboflow (Mosaic and HSV color space augmentations), ensuring detection invariance across volatile lighting and bird postures.",
      "Fine-tuned model over 110 epochs using AdamW optimizer with cosine learning rate decay, attaining 95.76% Precision, 96.65% Recall, and an F1-score of 96.20%.",
      "Exported and quantized model weights to ONNX Runtime and TensorFlow Lite (TFLite) for low-latency edge deployment on constrained hardware.",
      "Awarded formal Letter of Recommendation (LOR) by Executive Directors Mukund Choudhary & Maitree Dedhia for exceptional technical execution and production delivery."
    ],
    technologies: ["Python", "YOLOv8s", "Roboflow", "ONNX Runtime", "TensorFlow Lite", "OpenCV", "AdamW Optimizer"],
    lorMention: "Commended by Executive Directors Mukund Choudhary & Maitree Dedhia (March 2026)"
  },
  {
    id: "meetmux",
    company: "Meetmux",
    role: "AI Intern – Intelligent Exam Portal",
    location: "Remote",
    period: "June 2025 – Sept. 2025",
    summary: "Architected core machine learning engines and async microservices for an adaptive testing platform serving dynamic student evaluations.",
    bullets: [
      "Architected core ML engines for an adaptive testing platform, implementing Contextual Thompson Sampling Bandits and Item Response Theory (2PL IRT) for dynamic question difficulty selection.",
      "Benchmarked multi-model student performance estimators using XGBoost, LightGBM, and CatBoost, improving next-question correctness prediction accuracy over baseline heuristics.",
      "Engineered asynchronous FastAPI microservices backed by PostgreSQL (Neon / Alembic) with idempotent attempt persistence and replay-protected proctoring verification.",
      "Integrated an AI Tutor module leveraging LLMs with structured prompt routing and graceful fallback to cached pedagogical explanations."
    ],
    technologies: ["FastAPI", "Python 3.11", "PostgreSQL (Neon)", "Alembic", "Thompson Sampling", "2PL IRT", "XGBoost", "LightGBM", "CatBoost", "LLM Routing"]
  }
]

export const PROJECTS: Project[] = [
  {
    id: "northgate-quant",
    title: "Northgate AI Quantitative Terminal & Equity Predictor",
    year: "2026",
    category: "Quant & Time-Series",
    badge: "Institutional Architecture",
    tagline: "8-model time-series benchmarking suite & Markowitz Modern Portfolio Theory optimization platform with FinBERT sentiment ablation.",
    description: "An institutional-grade equity forecasting terminal combining PyTorch deep sequential architectures (LSTM, GRU) with gradient boosted trees (XGBoost) and financial news sentiment streaming.",
    techStack: ["PyTorch", "XGBoost", "FinBERT", "FastAPI", "SQLite", "Python 3.11", "Pandas", "NumPy"],
    githubUrl: "https://github.com/Sahil2518/Northgate-AI-Stock-Predictor",
    highlights: [
      "8-model time-series benchmarking suite comparing PyTorch LSTM, GRU, and XGBoost predictors",
      "Integrated FinBERT sentiment ablation analysis over streaming news feeds to dynamically rebalance portfolio asset allocations",
      "Markowitz Modern Portfolio Theory (MPT) optimization for risk-adjusted Sharpe ratio maximization",
      "Asynchronous FastAPI backend with JWT authentication and SQLite multi-tenancy serving predictions under 45ms"
    ],
    architectureNotes: "Streaming News Ingestion -> FinBERT Sentiment Scorer -> 8-Model Time-Series Benchmark -> Markowitz MPT Optimizer -> Async FastAPI (<45ms)"
  },
  {
    id: "dead-chick-detector",
    title: "DeadChickDetector — Industrial Edge CV Pipeline",
    year: "2026",
    category: "Edge AI & Vision",
    badge: "Production Deployed & LOR Commended",
    tagline: "YOLOv8s computer vision pipeline automated mortality detection and counting on edge single-board computers.",
    description: "Automated poultry surveillance system engineered for farm camera environments with dust, occlusion, and severe lighting variation. Built and deployed during Trebirth internship.",
    techStack: ["Python", "YOLOv8s", "Roboflow", "ONNX Runtime", "TFLite", "OpenCV", "AdamW"],
    githubUrl: "https://github.com/Sahil2518/DeadChickDetector",
    highlights: [
      "Attained 95.76% Precision, 96.65% Recall, and 96.20% F1-score across 110 training epochs",
      "Mosaic and HSV color space augmentations across 400+ samples to counter ambient sunlight swings",
      "Quantized to INT8 ONNX and TensorFlow Lite (TFLite) for low-power edge SBC deployment without GPUs",
      "Formally commended via Executive Director Letter of Recommendation (LOR) for production impact"
    ],
    architectureNotes: "Surveillance RTSP -> Roboflow HSV Preprocessing -> Quantized INT8 YOLOv8s ONNX -> Edge Inference & Mortality Count Alert"
  },
  {
    id: "placemux-matching",
    title: "PlaceMux 7-Layer AI Candidate Matching Engine",
    year: "2026",
    category: "LLM & NLP",
    badge: "Semantic Graph Matching",
    tagline: "7-layer semantic candidate-job matching engine rejecting naive keyword scoring via ESCO Skill Taxonomy.",
    description: "Solves false-positive and false-negative ATS rejections through multi-layer semantic alignment against the European Standard Classification of Occupations (ESCO) ontology.",
    techStack: ["Python", "Gemini API", "ESCO Ontology", "Scikit-learn", "TF-IDF", "FastAPI"],
    githubUrl: "https://github.com/Sahil2518/ResumeMatcher_FULL_TRANSFER",
    highlights: [
      "7-layer semantic matching engine evaluating resume-job description pairs without naive regex matching",
      "Generates explainable fit scores and actionable skill gap analyses for hiring drives",
      "LLM entity extraction standardized to ESCO Skill Ontology with automated semantic fallback",
      "Eliminates bias against differing job nomenclature through ontology normalization"
    ],
    architectureNotes: "Raw Resume/JD -> LLM Entity Extraction -> ESCO Taxonomy Graph Alignment -> 7-Layer Vector Scoring -> Explainable Gap Matrix"
  },
  {
    id: "crochet-stories",
    title: "Crochet Stories — Handmade E-Commerce Store & PWA",
    year: "2026",
    category: "Full-Stack & Web",
    badge: "Full-Stack Commerce & PWA",
    tagline: "Full-stack Next.js 16 handmade e-commerce storefront and Progressive Web App with Prisma PostgreSQL, Razorpay checkout, and role-gated Admin CRM.",
    description: "End-to-end handcrafted crochet storefront supporting global product search, 6 artisan categories, customizable orders, wishlists, 1-5 star verified reviews, multi-address user profiles, Razorpay UPI/COD checkout, and PWA installability.",
    techStack: ["Next.js 16", "React 19", "Prisma ORM", "PostgreSQL", "Razorpay", "JWT & bcryptjs", "next-pwa"],
    githubUrl: "https://github.com/Sahil2518/crochet-stories",
    liveUrl: "https://app-iota-navy-88.vercel.app/",
    highlights: [
      "Designed a 10-model Prisma PostgreSQL schema (Admin, User, Address, Category, Product, Order, Review, Wishlist, SiteSettings, ContactMessage)",
      "Integrated Razorpay payment order creation (/api/payments/create-order) alongside Cash-on-Delivery and dynamic free-shipping thresholds",
      "Built role-authenticated Admin portal (/admin) with bcryptjs current-password verification, product/category CRUD, and order fulfillment workflows",
      "Configured next-pwa Web App Manifest, Service Worker offline precaching, and Android Trusted Web Activity (TWA) readiness"
    ],
    architectureNotes: "Next.js 16 Storefront -> Prisma PostgreSQL ORM -> Auth/Wishlist/Reviews APIs -> Razorpay Checkout Engine -> Admin Fulfillment Panel"
  },
  {
    id: "hybrid-assistant",
    title: "Hybrid Context-Aware AI Conversational Agent",
    year: "2025",
    category: "LLM & NLP",
    tagline: "3-tier intent classification cascade with persistent memory and grounded Gemini API fallback.",
    description: "Robust conversational system that avoids hallucinations and excessive API overhead by hierarchically evaluating queries through rule deterministic logic, statistical ML, and deep embeddings.",
    techStack: ["Python", "PyTorch", "NLTK", "TF-IDF", "Gemini LLM API", "SQLite"],
    githubUrl: "https://github.com/Sahil2518/AI-Assistant",
    highlights: [
      "3-tier intent classification cascade (Rule-based -> TF-IDF + Ensemble ML -> Deep Learning embeddings)",
      "Persistent SQLite conversation memory and session state management",
      "Grounded Gemini LLM fallback with prompt guardrails and deterministic escape routes",
      "Low token burn rate by resolving >70% common domain queries at layer 1 and 2"
    ],
    architectureNotes: "User Query -> Tier 1 (Rules) -> Tier 2 (TF-IDF Ensemble) -> Tier 3 (PyTorch Embeddings) -> Grounded Gemini API Fallback"
  },
  {
    id: "travel-portal",
    title: "WanderLust — Travelling Destinations & Stays Platform",
    year: "2025",
    category: "Full-Stack & Web",
    badge: "Live Full-Stack MVC",
    tagline: "Humanised travel destinations and vacation rental platform built with Express 5, MongoDB Mongoose, EJS templates, and live booking/review flows.",
    description: "Server-rendered full-stack travel and curated stays platform supporting destination listings, guest bookings, verified user reviews, flash session messaging, and automated Node test coverage.",
    techStack: ["Express 5", "MongoDB", "Mongoose", "EJS / ejs-mate", "express-session", "Node.js"],
    githubUrl: "https://github.com/Sahil2518/Travelling-destinations-website",
    liveUrl: "https://travelling-destinations-website.vercel.app/",
    highlights: [
      "Architected MVC routes and schemas covering Listing, Booking, and Review MongoDB collections",
      "Built server-rendered EJS / ejs-mate views with REST method-override, express-session state, and connect-flash notifications",
      "Included automated integration test suite (tests/app.test.js) and Vercel deployment configuration"
    ],
    architectureNotes: "Browser Client -> Express 5 Routes (listings, bookings, reviews, pages) -> Mongoose ODM -> MongoDB Atlas"
  },
  {
    id: "netflix-architecture",
    title: "Streaming Platform UI & Media Catalog Engine",
    year: "2025",
    category: "Full-Stack & Web",
    tagline: "Netflix-inspired streaming interface with interactive movie rows and asynchronous DOM rendering.",
    description: "High-fidelity frontend engineering replica of modern streaming platform layouts, featuring smooth horizontal scroll carousels and dynamic banners.",
    techStack: ["HTML5", "CSS3", "JavaScript", "DOM API"],
    githubUrl: "https://github.com/Sahil2518/netflix-clone",
    liveUrl: "https://netflix-clone-theta-ten-59.vercel.app",
    highlights: [
      "Responsive hero banner with dynamic backdrop swapping",
      "Touch-friendly and mouse-wheel horizontal carousel mechanics",
      "Clean CSS layout architecture without heavyweight framework dependencies"
    ]
  }
]

export const SKILL_CATEGORIES = [
  {
    category: "AI & Machine Learning",
    description: "Deep learning, statistical modeling, and computer vision architectures",
    skills: [
      { name: "PyTorch", level: "Advanced", verifiedIn: "Northgate AI & Hybrid Agent", type: "Framework" },
      { name: "YOLOv8s", level: "Advanced", verifiedIn: "DeadChickDetector (Trebirth)", type: "Vision" },
      { name: "XGBoost / LightGBM / CatBoost", level: "Advanced", verifiedIn: "Meetmux & Northgate", type: "Ensemble ML" },
      { name: "Scikit-learn", level: "Advanced", verifiedIn: "PlaceMux & IRT modeling", type: "Core ML" },
      { name: "OpenCV", level: "Proficient", verifiedIn: "Camera-classifier & Edge CV", type: "Vision" },
      { name: "FinBERT & NLP", level: "Proficient", verifiedIn: "News sentiment stream ablation", type: "NLP" },
      { name: "Thompson Sampling (Bandits)", level: "Proficient", verifiedIn: "Meetmux adaptive engine", type: "Math / ML" },
      { name: "2PL Item Response Theory (IRT)", level: "Proficient", verifiedIn: "Adaptive test difficulty", type: "Psychometrics" }
    ]
  },
  {
    category: "Generative AI & LLM Systems",
    description: "Structured routing, ontology integration, and grounded LLM pipelines",
    skills: [
      { name: "Gemini API & LLM Routing", level: "Advanced", verifiedIn: "PlaceMux & AI-Assistant", type: "LLM" },
      { name: "RAG & Semantic Retrieval", level: "Proficient", verifiedIn: "Ontology search & Tutor module", type: "RAG" },
      { name: "ESCO Skill Ontology", level: "Specialized", verifiedIn: "PlaceMux 7-layer matching", type: "Knowledge Graph" },
      { name: "3-Tier Intent Classification", level: "Advanced", verifiedIn: "Hybrid conversational agent", type: "System Architecture" },
      { name: "Structured Prompt Engineering", level: "Proficient", verifiedIn: "Meetmux AI Tutor", type: "GenAI" }
    ]
  },
  {
    category: "Edge Deployment & Optimization",
    description: "Model quantization, low-latency runtimes, and hardware inference",
    skills: [
      { name: "ONNX Runtime", level: "Advanced", verifiedIn: "Trebirth edge deployment", type: "Runtime" },
      { name: "TensorFlow Lite (TFLite)", level: "Advanced", verifiedIn: "DeadChickDetector edge build", type: "Edge ML" },
      { name: "INT8 / FP16 Model Quantization", level: "Proficient", verifiedIn: "Trebirth edge delivery", type: "Optimization" },
      { name: "Edge AI on SBCs", level: "Proficient", verifiedIn: "Automated poultry surveillance", type: "Hardware" },
      { name: "Docker", level: "Working", verifiedIn: "Microservice containerization", type: "DevOps" }
    ]
  },
  {
    category: "Backend & Systems Engineering",
    description: "High-concurrency microservices, databases, and API development",
    skills: [
      { name: "FastAPI (Async)", level: "Advanced", verifiedIn: "Meetmux & Northgate (<45ms)", type: "Backend" },
      { name: "Python 3.11", level: "Advanced", verifiedIn: "Core language for ML & APIs", type: "Language" },
      { name: "PostgreSQL (Neon)", level: "Proficient", verifiedIn: "Meetmux transactional state", type: "Database" },
      { name: "SQLAlchemy & Alembic", level: "Proficient", verifiedIn: "Database schema migrations", type: "ORM / Migrations" },
      { name: "SQLite Multi-Tenancy", level: "Proficient", verifiedIn: "Northgate & local caches", type: "Database" },
      { name: "REST APIs & JWT Auth", level: "Advanced", verifiedIn: "Meetmux & Northgate terminals", type: "Architecture" },
      { name: "Next.js 16 & React 19", level: "Proficient", verifiedIn: "Crochet Stories e-commerce PWA", type: "Full-Stack" },
      { name: "Prisma ORM", level: "Proficient", verifiedIn: "Crochet Stories 10-model schema", type: "ORM / Database" },
      { name: "Razorpay Payment Gateway", level: "Proficient", verifiedIn: "Crochet Stories UPI & COD flow", type: "Payments" },
      { name: "Node.js & Express.js", level: "Proficient", verifiedIn: "WanderLust travel platform (Express 5)", type: "Backend" },
      { name: "MongoDB & Mongoose", level: "Proficient", verifiedIn: "WanderLust listings, bookings & reviews", type: "Database" }
    ]
  },
  {
    category: "Languages & Core Tools",
    description: "Programming languages, cloud certifications, and engineering toolsets",
    skills: [
      { name: "Python", level: "Expert", verifiedIn: "All AI & ML codebases", type: "Language" },
      { name: "Java", level: "Proficient", verifiedIn: "Core CS & Algorithms coursework", type: "Language" },
      { name: "SQL", level: "Proficient", verifiedIn: "PostgreSQL & analytical queries", type: "Query" },
      { name: "JavaScript / TypeScript", level: "Proficient", verifiedIn: "Frontend & full-stack applications", type: "Language" },
      { name: "HTML5 & CSS3 / Tailwind", level: "Proficient", verifiedIn: "Responsive web interfaces", type: "Frontend" },
      { name: "Git & GitHub", level: "Advanced", verifiedIn: "18+ repositories & team workflows", type: "VCS" },
      { name: "Linux / Bash", level: "Proficient", verifiedIn: "Edge deployment & remote servers", type: "OS" },
      { name: "Roboflow", level: "Advanced", verifiedIn: "400+ dataset augmentation pipeline", type: "Data Tool" }
    ]
  }
]

export const HONORS_AND_CERTIFICATIONS: Certification[] = [
  {
    name: "Oracle Cloud Infrastructure 2025 Certified Generative AI Professional",
    issuer: "Oracle Cloud Infrastructure (OCI)",
    year: "Issued 2025",
    credentialType: "Official Professional Certification",
    description: "Demonstrated expertise in OCI Generative AI services, large language model architectures, vector embeddings, fine-tuning methodologies, and enterprise AI orchestration.",
    link: "https://github.com/Sahil2518"
  },
  {
    name: "Letter of Recommendation (LOR) for Engineering Impact",
    issuer: "Trebirth Pvt. Ltd",
    year: "Issued March 2026",
    credentialType: "Executive Commendation",
    description: "Formally commended by Executive Directors Mukund Choudhary & Maitree Dedhia for exceptional technical execution, 96.20% F1-score delivery on DeadChickDetector, and edge ONNX/TFLite quantization.",
    link: "/Sahil_Agarwal_AI_Engineer_Resume.pdf"
  }
]

export const EDUCATION_DATA: Education = {
  degree: "Bachelor of Technology in Computer Science and Engineering",
  specialization: "Specialization in Artificial Intelligence and Machine Learning",
  institution: "Vellore Institute of Technology (VIT-AP)",
  location: "Amaravati, Andhra Pradesh, India",
  period: "Sept. 2023 – June 2027",
  coursework: [
    "Design and Analysis of Algorithms",
    "Data Structures & OOP in Java",
    "Machine Learning & Neural Networks",
    "Database Management Systems (DBMS)",
    "Operating Systems & Computer Networks",
    "Probability, Statistics & Linear Algebra"
  ]
}

export const INTERACTIVE_TERMINAL_COMMANDS: Record<string, string> = {
  help: "Available commands:\n  • whoami       : Brief summary of Sahil Agarwal\n  • skills       : Top machine learning and backend skills\n  • ethics       : 4 core engineering principles\n  • trebirth     : Deep dive into Trebirth CV internship & LOR\n  • meetmux      : Meetmux adaptive testing ML engine breakdown\n  • northgate    : Northgate AI Quant Terminal features\n  • deadchick    : DeadChickDetector metrics & edge pipeline\n  • placemux     : PlaceMux 7-layer ESCO candidate matcher\n  • lor          : Details on the Executive Director Letter of Recommendation\n  • contact      : Direct email, phone, and social handles\n  • resume       : Download verified PDF resume\n  • clear        : Clear this terminal window",
  whoami: "Sahil Agarwal — AI & Machine Learning Systems Engineer.\nB.Tech (CSE - AI & ML) at VIT-AP ('27). Focus: Edge CV (YOLOv8s, ONNX, TFLite), Quantitative Trading Terminals (PyTorch LSTM, XGBoost, FinBERT), and Adaptive Testing Engines (Thompson Sampling, 2PL IRT).",
  skills: "Core AI: PyTorch, YOLOv8s, XGBoost, LightGBM, CatBoost, Scikit-learn, OpenCV, FinBERT\nDeployment: ONNX Runtime, TFLite, INT8 Quantization, Edge SBCs, Docker\nBackend: FastAPI (Async, <45ms), Python 3.11, PostgreSQL (Neon/Alembic), SQLite Multi-Tenancy\nGenAI: Gemini API, ESCO Skill Ontology, 3-Tier Intent Cascades, Prompt Routing",
  ethics: "1. The Model is Only 20% — The Data Pipeline is Everything (Roboflow HSV augmentations)\n2. Theoretical Foundations Over Blind Prompting (Thompson Sampling, 2PL IRT)\n3. If It Can't Run on the Edge or Under 50ms, It Isn't Production (ONNX/TFLite)\n4. Engineering Cleanliness & Replay-Resilient Systems (FastAPI, Alembic, Neon)",
  trebirth: "Trebirth Pvt. Ltd (Jan - Mar 2026, Remote):\n• Spearheaded DeadChickDetector using YOLOv8s on 400+ Roboflow samples\n• Metrics: 95.76% Precision, 96.65% Recall, 96.20% F1-score across 110 epochs (AdamW)\n• Quantized to ONNX and TFLite for edge single-board computer deployment\n• Commended with formal Letter of Recommendation (LOR) by Executive Directors Mukund Choudhary & Maitree Dedhia",
  meetmux: "Meetmux (June - Sept 2025, Remote):\n• Core ML engines: Contextual Thompson Sampling Bandits & 2PL Item Response Theory for adaptive difficulty\n• Multi-model benchmarking: XGBoost, LightGBM, CatBoost\n• Microservices: Asynchronous FastAPI + PostgreSQL (Neon/Alembic) with idempotent persistence and replay protection\n• AI Tutor: Structured LLM prompt routing with cached pedagogical fallbacks",
  northgate: "Northgate AI Quantitative Terminal (2026):\n• 8-model time-series benchmarking suite (PyTorch LSTM, GRU, XGBoost)\n• Markowitz Modern Portfolio Theory (MPT) optimization for Sharpe ratio maximization\n• Streaming FinBERT sentiment ablation over news feeds\n• Asynchronous FastAPI backend with JWT & SQLite multi-tenancy serving <45ms",
  deadchick: "DeadChickDetector:\n• Tech: YOLOv8s, Roboflow, ONNX Runtime, TFLite, OpenCV, AdamW\n• Solves poultry mortality detection under harsh lighting, manure dust, and camera vibration\n• Precision: 95.76% | Recall: 96.65% | F1: 96.20%\n• Edge deployed without cloud GPU overhead",
  placemux: "PlaceMux:\n• 7-layer semantic candidate matching engine avoiding naive keyword rejection\n• Extracts LLM entities standardized against European ESCO Skill Taxonomy\n• Produces explainable gap matrix for hiring drives",
  lor: "Letter of Recommendation (LOR) for Engineering Impact:\n• Issued: March 2026 by Trebirth Pvt. Ltd\n• Commended by Executive Directors Mukund Choudhary & Maitree Dedhia\n• Recognized for exceptional technical execution, high model accuracy (96.20% F1), and robust edge deployment.",
  contact: "Email: sahilagarwal1691@gmail.com\nPhone: +91 9123918729\nLinkedIn: https://linkedin.com/in/sahil-agarwal-733347273\nGitHub: https://github.com/Sahil2518",
  resume: "Resume download available directly at /Sahil_Agarwal_AI_Engineer_Resume.pdf"
}
