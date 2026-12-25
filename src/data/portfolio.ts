export type SectionId =
  | "about"
  | "originals"
  | "skills"
  | "journey"
  | "achievements"
  | "resume";

export interface SeriesPalette {
  from: string;
  via: string;
  to: string;
  accent: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  category: string;
  tag: string;
  shortDescription: string;
  problemStatement: string;
  implemented: string[];
  architecture: string[];
  techStack: string[];
  visualType:
    | "rag"
    | "gis"
    | "maternal"
    | "seo"
    | "agent"
    | "nlp"
    | "mlops"
    | "vision";
  palette: SeriesPalette;
  githubUrl: string | null;
  liveDemoUrl: string | null;
  featured: boolean;
  metaBadge?: string;
}

export interface ExperienceItem {
  id: string;
  organization: string;
  role: string;
  period: string;
  modeOrLocation: string;
  responsibilities: string[];
  palette: SeriesPalette;
}

export interface SeasonItem {
  number: number;
  label: string;
  title: string;
  period: string;
  synopsis: string;
  highlights: string[];
  palette: SeriesPalette;
}

export interface TechCategory {
  id: string;
  name: string;
  shortLabel: string;
  color: string;
  description: string;
  items: {
    name: string;
    mono: string;
  }[];
}

export interface AchievementItem {
  id: string;
  title: string;
  organization: string;
  periodOrScope: string;
  detail: string;
  laurel: string;
}

export interface CertificationItem {
  id: string;
  issuer: string;
  title: string;
  detail: string;
}

const PALETTE_WINE: SeriesPalette = {
  from: "#14080c",
  via: "#35131f",
  to: "#090909",
  accent: "#C5A47E",
};

const PALETTE_BURGUNDY: SeriesPalette = {
  from: "#190a0f",
  via: "#531f31",
  to: "#090909",
  accent: "#C5A47E",
};

const PALETTE_ROSE: SeriesPalette = {
  from: "#130b0d",
  via: "#47202b",
  to: "#090909",
  accent: "#A66A74",
};

const PALETTE_OBSIDIAN: SeriesPalette = {
  from: "#110d0a",
  via: "#2b2017",
  to: "#090909",
  accent: "#C5A47E",
};

export const PORTFOLIO_DATA = {
  identity: {
    fullName: "Kumari Vrishti",
    upperName: "KUMARI VRISHTI",
    title: "AI DEVELOPER | PYTHON | MACHINE LEARNING",
    secondaryTitle: "AI Developer & Creative Technologist",
    heroStatementTop: "Building intelligent systems.",
    heroStatementBottom: "Designing meaningful digital experiences.",
    heroSupporting:
      "I explore Artificial Intelligence, Machine Learning, Generative AI, LLMs and full-stack engineering to build practical intelligent applications.",
    location: "Ghaziabad, Uttar Pradesh, India",
    studioLabel: "VRISHTI ORIGINALS",
    seriesTag: "AI DEVELOPER SERIES",
    photos: {
      hero: "/images/vrishti-hero.png",
      closeup: "/images/vrishti-closeup.png",
      closeupAlt: "/images/vrishti-closeup-alt.png",
      laptop: "/images/vrishti-laptop.png",
      standingFull: "/images/vrishti-standing-full.png",
      standingHalf: "/images/vrishti-standing-half.png",
    },
    interests: [
      "Artificial Intelligence",
      "Machine Learning",
      "Generative AI",
      "Large Language Models",
      "Retrieval-Augmented Generation",
      "AI Agents",
      "Python Backend Development",
      "Full-Stack AI Applications",
      "Intelligent Automation",
    ],
  },

  education: {
    degree: "B.Tech in Computer Science and Engineering",
    college: "Vishveshwarya Group of Institutions (VGI), Greater Noida",
    university: "Dr. A.P.J. Abdul Kalam Technical University (AKTU)",
    period: "2023–2027",
  },

  sectionOrder: [
    "about",
    "originals",
    "skills",
    "journey",
    "achievements",
    "resume",
  ] as SectionId[],

  sectionMeta: {
    about: {
      nav: "About",
      cardTitle: "About",
      description: "Engineering at the intersection of intelligence and craft.",
      palette: PALETTE_WINE,
      glyph: "01",
    },
    originals: {
      nav: "Originals",
      cardTitle: "Selected Originals",
      description: "AI, RAG, full-stack, and ML systems from resume & GitHub.",
      palette: PALETTE_BURGUNDY,
      glyph: "13",
    },
    skills: {
      nav: "Skills",
      cardTitle: "Technical Skills",
      description: "Programming, ML, Generative AI, APIs, Databases & Tools.",
      palette: PALETTE_OBSIDIAN,
      glyph: "{ }",
    },
    journey: {
      nav: "Journey",
      cardTitle: "Seasons & Experience",
      description: "4 factual chapters & verified internship experience.",
      palette: PALETTE_ROSE,
      glyph: "S1–S4",
    },
    achievements: {
      nav: "Achievements",
      cardTitle: "Leadership & Certifications",
      description: "Leadership roles, hackathon milestones & verified certs.",
      palette: PALETTE_WINE,
      glyph: "★",
    },
    resume: {
      nav: "Resume",
      cardTitle: "Resume",
      description: "Resume overview & PDF viewer.",
      palette: PALETTE_OBSIDIAN,
      glyph: "CV",
    },
  } satisfies Record<
    SectionId,
    {
      nav: string;
      cardTitle: string;
      description: string;
      palette: SeriesPalette;
      glyph: string;
    }
  >,

  about: {
    kicker: "01 — ABOUT",
    heading: "Engineering at the intersection of intelligence and craft.",
    paragraphs: [
      "I am Kumari Vrishti, an AI Developer and Computer Science student focused on building intelligent applications using Python, Machine Learning, Generative AI and modern backend technologies.",
      "I enjoy developing practical AI systems, exploring LLM architectures, designing retrieval-based applications and connecting intelligent backends with useful interfaces.",
    ],
  },

  seasons: [
    {
      number: 1,
      label: "SEASON 01",
      title: "FOUNDATIONS",
      period: "2023–2025",
      synopsis:
        "Computer Science education, programming foundations and early projects.",
      highlights: [
        "B.Tech in Computer Science and Engineering at Vishveshwarya Group of Institutions (VGI), Greater Noida (AKTU).",
        "Core programming in C, C++, Python, SQL, and foundational software concepts.",
        "Open-source engagement and competitive hackathons.",
      ],
      palette: PALETTE_OBSIDIAN,
    },
    {
      number: 2,
      label: "SEASON 02",
      title: "EXPLORATION",
      period: "2025",
      synopsis:
        "Python development, Machine Learning, AI applications and community involvement.",
      highlights: [
        "Community Lead at Nerds Room (June 2025 – Present) and President of Entrepreneurship Cell, VGI (August 2025 – Present).",
        "National Entrepreneurship Challenge 2025 (AIR 108 among 1000+ teams) and HackIndia 2025 (Top 87 among 3000+ teams).",
        "EduTech Suvidha 60-hour AI/ML Training (87.69% final exam score) and early ML/NLP applications.",
      ],
      palette: PALETTE_ROSE,
    },
    {
      number: 3,
      label: "SEASON 03",
      title: "ENGINEERING",
      period: "2025–2026",
      synopsis:
        "Internships, backend development, RAG applications, AI integration and leadership.",
      highlights: [
        "AI/ML Intern at Labmentix (December 2025 – June 2026, Remote) & Python Developer Intern at The Developers Arena (December 2025 – June 2026, Remote).",
        "Web Development Intern at DigiCaptain Technologies Pvt. Ltd. (13 July 2026 – 13 October 2026, Noida).",
        "Built KnowVault AI, SentinalX (SIH26001 Team Leader), MaaHive, RankScope AI Enterprise, RankPulse SEO Analyzer, and Google ADK agent certifications.",
      ],
      palette: PALETTE_BURGUNDY,
    },
    {
      number: 4,
      label: "SEASON 04",
      title: "WHAT'S NEXT",
      period: "2026–2027",
      synopsis:
        "Advanced AI development, intelligent systems, portfolio projects and professional growth.",
      highlights: [
        "Completing B.Tech CSE (2023–2027) while advancing LLM, RAG, AI Agent, and MLOps engineering.",
        "Open to AI Developer, Python Backend, and Generative AI engineering opportunities.",
      ],
      palette: PALETTE_WINE,
    },
  ] satisfies SeasonItem[],

  experience: [
    {
      id: "labmentix",
      organization: "Labmentix",
      role: "AI/ML Intern",
      period: "December 2025 – June 2026",
      modeOrLocation: "Remote",
      responsibilities: [
        "Machine learning workflows",
        "Data preprocessing",
        "Exploratory data analysis",
        "Feature engineering",
        "Model development",
        "Predictive modelling and evaluation",
        "Python, Pandas, NumPy and Scikit-learn",
      ],
      palette: PALETTE_WINE,
    },
    {
      id: "developers-arena",
      organization: "The Developers Arena",
      role: "Python Developer Intern",
      period: "December 2025 – June 2026",
      modeOrLocation: "Remote",
      responsibilities: [
        "Python application development",
        "Backend functionality",
        "API integration",
        "Automation workflows",
        "Modular programming",
        "Debugging and testing",
      ],
      palette: PALETTE_ROSE,
    },
    {
      id: "digicaptain",
      organization: "DigiCaptain Technologies Pvt. Ltd.",
      role: "Web Development Intern",
      period: "13 July 2026 – 13 October 2026",
      modeOrLocation: "Noida, India",
      responsibilities: [
        "Backend functionality",
        "REST API integration",
        "Application logic",
        "Data workflows",
        "SEO analytics",
        "Custom SERP APIs",
        "CRM workflows",
        "AI-integrated SaaS applications",
      ],
      palette: PALETTE_BURGUNDY,
    },
  ] satisfies ExperienceItem[],

  projects: [
    {
      id: "knowvault-ai",
      index: "01",
      title: "KnowVault AI",
      category: "LLM & RAG",
      tag: "RAG Platform",
      shortDescription:
        "AI-powered knowledge management application supporting PDF, DOCX and TXT uploads, document ingestion, text chunking, embeddings, semantic search and source-grounded question answering.",
      problemStatement:
        "Static documents across PDF, DOCX, and TXT formats require semantic retrieval and source-grounded answers rather than unverified generic LLM text.",
      implemented: [
        "Document upload and ingestion support for PDF, DOCX, and TXT files.",
        "Text chunking, Sentence Transformers embeddings, and ChromaDB semantic search.",
        "Source-grounded question answering powered by Gemini and FastAPI.",
      ],
      architecture: [
        "PDF/DOCX/TXT Upload → Text Chunking → Sentence Transformers Embeddings → ChromaDB Semantic Search → FastAPI + Gemini Grounded Q&A",
      ],
      techStack: [
        "Python",
        "FastAPI",
        "ChromaDB",
        "Sentence Transformers",
        "Gemini",
      ],
      visualType: "rag",
      palette: PALETTE_WINE,
      githubUrl: "https://github.com/Vrishti-vibes/KnowVault-AI",
      liveDemoUrl: null,
      featured: true,
    },
    {
      id: "sentinalx",
      index: "02",
      title: "SentinalX",
      category: "AI Systems / Smart India Hackathon 2026",
      tag: "SIH26001 · Team Leader",
      shortDescription:
        "AI-assisted landslide risk monitoring and early-warning platform featuring environmental risk monitoring, GIS-based hazard visualization, citizen reporting and disaster response workflows.",
      problemStatement:
        "Landslide-prone regions require unified environmental monitoring, GIS hazard visibility, and structured citizen-to-response workflows.",
      implemented: [
        "Led the team (SIH26001) building an AI-assisted landslide risk monitoring and early-warning platform.",
        "Combined GIS-based hazard visualization with environmental risk monitoring.",
        "Built citizen reporting and disaster response workflows with Next.js, TypeScript, and Python AI/ML.",
      ],
      architecture: [
        "Environmental Signals & Citizen Reports → Python AI/ML Risk Layer → GIS Hazard Visualization & Response UI (Next.js / TypeScript)",
      ],
      techStack: ["Python", "AI/ML", "Next.js", "TypeScript", "GIS"],
      visualType: "gis",
      palette: PALETTE_BURGUNDY,
      githubUrl: "https://github.com/Vrishti-vibes/SentinalX",
      liveDemoUrl: null,
      featured: true,
      metaBadge: "Team Leader · SIH26001",
    },
    {
      id: "maahive",
      index: "03",
      title: "MaaHive",
      category: "Generative AI / Full-Stack",
      tag: "Maternal Care AI",
      shortDescription:
        "AI-powered maternal care and nutrition platform supporting intelligent nutrition-related assistance.",
      problemStatement:
        "Maternal care and nutrition guidance benefit from accessible, conversational AI support tailored to everyday questions.",
      implemented: [
        "Built an AI-powered maternal care and nutrition platform using Next.js and Firebase.",
        "Integrated Google Gemini API to deliver nutrition-related assistance.",
      ],
      architecture: [
        "Next.js Interface → Firebase Data & Auth → Google Gemini API Assistance",
      ],
      techStack: ["Next.js", "Firebase", "Google Gemini API"],
      visualType: "maternal",
      palette: PALETTE_ROSE,
      githubUrl: "https://github.com/Vrishti-vibes/Maa-ive",
      liveDemoUrl: null,
      featured: true,
    },
    {
      id: "rankscope-ai-enterprise",
      index: "04",
      title: "RankScope AI Enterprise",
      category: "AI Integration / Full-Stack Development",
      tag: "SEO Intelligence",
      shortDescription:
        "SEO intelligence platform featuring keyword rank tracking, SERP analysis, competitor benchmarking and AI-powered recommendations.",
      problemStatement:
        "Teams need unified SERP monitoring, keyword rank tracking, and competitor benchmarking paired with actionable AI recommendations.",
      implemented: [
        "Built an enterprise SEO intelligence platform with React, TypeScript, and Express.",
        "Integrated SerpApi for live SERP analysis and Google Gemini for AI-powered SEO recommendations.",
      ],
      architecture: [
        "React + TypeScript UI → Express API → SerpApi SERP Data + Google Gemini Recommendations",
      ],
      techStack: ["Express", "React", "TypeScript", "SerpApi", "Google Gemini"],
      visualType: "seo",
      palette: PALETTE_OBSIDIAN,
      githubUrl: "https://github.com/Vrishti-vibes/RankScope-AI-Enterprise",
      liveDemoUrl: null,
      featured: true,
    },
    {
      id: "rankpulse-seo-analyzer",
      index: "05",
      title: "RankPulse SEO Analyzer",
      category: "Backend Development",
      tag: "Live Web App",
      shortDescription:
        "Website SEO analysis application generating technical SEO, metadata, content quality and indexability reports.",
      problemStatement:
        "Auditing technical SEO, metadata structure, content quality, and indexability across websites requires automated inspection.",
      implemented: [
        "Developed a FastAPI backend for inspecting webpage metadata, content quality, and indexability.",
        "Connected a custom frontend to present structured technical SEO reports.",
      ],
      architecture: [
        "Target URL → Python FastAPI Crawler & Auditor → Technical SEO Report UI",
      ],
      techStack: ["Python", "FastAPI", "Custom Frontend"],
      visualType: "seo",
      palette: PALETTE_WINE,
      githubUrl: "https://github.com/Vrishti-vibes/rankpulse-seo-analyzer",
      liveDemoUrl: "https://rankpulse-seo-analyzer.vercel.app",
      featured: true,
    },
    {
      id: "researchmate-ai",
      index: "06",
      title: "ResearchMate AI",
      category: "AI Agents / Generative AI",
      tag: "Research Assistant",
      shortDescription:
        "AI research assistant supporting LLM-based interactions and intelligent information processing.",
      problemStatement:
        "Research workflows involve iterative synthesis and rapid querying across dense topic material.",
      implemented: [
        "Built an AI research assistant combining Python and LangChain orchestration.",
        "Connected Groq inference for responsive LLM-based interactions.",
      ],
      architecture: [
        "User Query → LangChain Workflow → Groq LLM Processing → Structured Synthesis",
      ],
      techStack: ["Python", "LangChain", "Groq"],
      visualType: "agent",
      palette: PALETTE_BURGUNDY,
      githubUrl: null,
      liveDemoUrl: null,
      featured: true,
    },
    {
      id: "sentiment-analyzer",
      index: "07",
      title: "Sentiment Analyzer",
      category: "NLP / Machine Learning",
      tag: "NLP App",
      shortDescription:
        "Interactive sentiment analysis application for processing text and identifying sentiment patterns.",
      problemStatement:
        "Extracting consistent sentiment polarity from unstructured user text requires interactive NLP preprocessing and classification.",
      implemented: [
        "Created an interactive Streamlit interface in Python for text sentiment analysis.",
        "Implemented NLP processing to classify and visualize sentiment patterns.",
      ],
      architecture: [
        "Text Input → Python NLP Pipeline → Sentiment Classification → Streamlit UI",
      ],
      techStack: ["Python", "Streamlit", "NLP"],
      visualType: "nlp",
      palette: PALETTE_ROSE,
      githubUrl: "https://github.com/Vrishti-vibes/sentiment-analyzer-app",
      liveDemoUrl: null,
      featured: true,
    },
    {
      id: "helm-x-ai",
      index: "08",
      title: "HELM-X-AI",
      category: "AI Systems / Computer Vision",
      tag: "Research System",
      shortDescription:
        "AI-Powered Traffic Surveillance & Helmet Compliance Research System.",
      problemStatement:
        "Automated road-safety monitoring requires computer-vision detection of helmet compliance in traffic footage.",
      implemented: [
        "Developed a Python AI research prototype for traffic surveillance and helmet compliance detection.",
      ],
      architecture: [
        "Traffic Visual Input → Python Vision Inference → Helmet Compliance Detection",
      ],
      techStack: ["Python", "AI/ML", "Computer Vision"],
      visualType: "vision",
      palette: PALETTE_OBSIDIAN,
      githubUrl: "https://github.com/Vrishti-vibes/HELM-X-AI",
      liveDemoUrl: null,
      featured: false,
    },
    {
      id: "ultron",
      index: "09",
      title: "ULTRON",
      category: "Interactive 3D / AI Interface",
      tag: "3D + MediaPipe",
      shortDescription:
        "Interactive holographic AI assistant interface built with Next.js, Three.js and MediaPipe.",
      problemStatement:
        "Exploring spatial, gesture-aware AI assistant interfaces directly in the browser.",
      implemented: [
        "Built an interactive 3D assistant interface combining Next.js, TypeScript, Three.js, and MediaPipe.",
      ],
      architecture: [
        "MediaPipe Tracking → Next.js + TypeScript State → Three.js Interactive Viewport",
      ],
      techStack: ["Next.js", "TypeScript", "Three.js", "MediaPipe"],
      visualType: "agent",
      palette: PALETTE_WINE,
      githubUrl: "https://github.com/Vrishti-vibes/ULTRON",
      liveDemoUrl: null,
      featured: false,
    },
    {
      id: "smarturl-ai",
      index: "10",
      title: "SmartURL-AI",
      category: "Backend / AI Analytics",
      tag: "FastAPI Service",
      shortDescription:
        "AI-Powered URL Shortener built with FastAPI and Python, featuring click analytics, automated security checks, and AI-driven URL performance analysis.",
      problemStatement:
        "Standard URL shorteners lack automated security screening and AI-assisted link performance insights.",
      implemented: [
        "Built a FastAPI + Python backend for short link generation and click analytics.",
        "Added automated security checks and AI-driven URL performance analysis.",
      ],
      architecture: [
        "URL Request → FastAPI Backend → Security & Click Telemetry → AI Analysis",
      ],
      techStack: ["Python", "FastAPI", "REST APIs"],
      visualType: "seo",
      palette: PALETTE_ROSE,
      githubUrl: "https://github.com/Vrishti-vibes/SmartURL-AI",
      liveDemoUrl: null,
      featured: false,
    },
    {
      id: "voyage-analytics-mlops",
      index: "11",
      title: "Voyage Analytics MLOps",
      category: "MLOps / Machine Learning",
      tag: "MLOps Pipeline",
      shortDescription:
        "AI-powered Travel Intelligence Platform with Flight Price Prediction, Hotel Recommendation, FastAPI, Streamlit, MLflow Tracking, Model Registry and Dockerized Deployment.",
      problemStatement:
        "Serving travel price predictions and recommendations reliably requires experiment tracking, model registry, and containerized APIs.",
      implemented: [
        "Built flight price prediction and hotel recommendation models in Python.",
        "Integrated MLflow tracking, model registry, FastAPI serving, Streamlit UI, and Dockerized deployment.",
      ],
      architecture: [
        "MLflow Tracking & Registry → FastAPI Prediction Service → Streamlit UI (Dockerized)",
      ],
      techStack: ["Python", "FastAPI", "Streamlit", "MLflow", "Docker"],
      visualType: "mlops",
      palette: PALETTE_BURGUNDY,
      githubUrl: "https://github.com/Vrishti-vibes/voyage-analytics-mlops",
      liveDemoUrl: null,
      featured: false,
    },
    {
      id: "deepcsat",
      index: "12",
      title: "DeepCSAT",
      category: "Machine Learning / EDA",
      tag: "Classification",
      shortDescription:
        "Machine learning project that predicts customer satisfaction (CSAT) using e-commerce customer support interaction data with EDA, feature engineering, and classification models.",
      problemStatement:
        "Understanding drivers of customer satisfaction from e-commerce support interactions.",
      implemented: [
        "Performed exploratory data analysis and feature engineering on customer support interaction data.",
        "Trained and evaluated classification models for CSAT prediction.",
      ],
      architecture: [
        "Support Interaction Dataset → EDA & Feature Engineering → Classification Evaluation",
      ],
      techStack: ["Python", "Pandas", "Scikit-learn", "EDA", "Jupyter Notebook"],
      visualType: "mlops",
      palette: PALETTE_OBSIDIAN,
      githubUrl:
        "https://github.com/Vrishti-vibes/DeepCSAT-Customer-Satisfaction-Prediction",
      liveDemoUrl: null,
      featured: false,
    },
    {
      id: "tourism-experience-analytics",
      index: "13",
      title: "Tourism Experience Analytics",
      category: "Machine Learning",
      tag: "Prediction & Recs",
      shortDescription:
        "End-to-end ML system for tourism rating prediction, visit classification & recommendation.",
      problemStatement:
        "Modeling traveler ratings, visit patterns, and personalized destination recommendations in one ML workflow.",
      implemented: [
        "Developed an end-to-end Python ML workflow covering rating prediction, visit classification, and recommendation.",
      ],
      architecture: [
        "Tourism Data → Feature Engineering → Prediction, Classification & Recommendation",
      ],
      techStack: ["Python", "Machine Learning", "Scikit-learn", "Pandas"],
      visualType: "mlops",
      palette: PALETTE_WINE,
      githubUrl:
        "https://github.com/Vrishti-vibes/Tourism-Experience-Analytics",
      liveDemoUrl: null,
      featured: false,
    },
  ] satisfies ProjectItem[],

  topPickIds: ["knowvault-ai", "sentinalx", "rankscope-ai-enterprise"] as const,

  techCategories: [
    {
      id: "programming",
      name: "Programming",
      shortLabel: "Core Languages",
      color: "#C5A47E",
      description: "Languages used across AI systems, backend APIs, and web applications.",
      items: [
        { name: "Python", mono: "Py" },
        { name: "SQL", mono: "Sq" },
        { name: "JavaScript", mono: "Js" },
        { name: "TypeScript", mono: "Ts" },
        { name: "C++", mono: "C+" },
        { name: "C", mono: "C" },
      ],
    },
    {
      id: "machine-learning",
      name: "Machine Learning",
      shortLabel: "Modelling & Data",
      color: "#A66A74",
      description: "End-to-end statistical analysis, preprocessing, training, and evaluation.",
      items: [
        { name: "Machine Learning", mono: "ML" },
        { name: "Model Development", mono: "MD" },
        { name: "Model Training", mono: "MT" },
        { name: "Model Evaluation", mono: "ME" },
        { name: "Data Preprocessing", mono: "DP" },
        { name: "Feature Engineering", mono: "FE" },
        { name: "Predictive Modelling", mono: "PM" },
        { name: "EDA", mono: "ED" },
      ],
    },
    {
      id: "python-libraries",
      name: "Python Libraries",
      shortLabel: "Scientific & Embeddings",
      color: "#C5A47E",
      description: "Data manipulation, classical ML, and transformer embedding ecosystems.",
      items: [
        { name: "NumPy", mono: "Np" },
        { name: "Pandas", mono: "Pd" },
        { name: "Scikit-learn", mono: "Sk" },
        { name: "Hugging Face", mono: "Hf" },
        { name: "Sentence Transformers", mono: "St" },
      ],
    },
    {
      id: "genai-nlp",
      name: "Generative AI and NLP",
      shortLabel: "LLMs, RAG & Agents",
      color: "#762D43",
      description: "Retrieval-augmented architectures, semantic search, and agentic systems.",
      items: [
        { name: "LLMs", mono: "Lm" },
        { name: "RAG", mono: "Rg" },
        { name: "LangChain", mono: "Lc" },
        { name: "NLP", mono: "Nl" },
        { name: "AI Agents", mono: "Ag" },
        { name: "Prompt Engineering", mono: "Pr" },
        { name: "Embeddings", mono: "Em" },
        { name: "Semantic Search", mono: "Ss" },
        { name: "Vector Search", mono: "Vs" },
        { name: "LLM Integration", mono: "Li" },
      ],
    },
    {
      id: "apis-frameworks",
      name: "AI APIs and Frameworks",
      shortLabel: "Services & Web",
      color: "#A66A74",
      description: "Generative AI SDKs, Python backend frameworks, and interactive interfaces.",
      items: [
        { name: "Google Gemini API", mono: "Gm" },
        { name: "OpenAI API", mono: "Oa" },
        { name: "FastAPI", mono: "Fa" },
        { name: "Flask", mono: "Fl" },
        { name: "Streamlit", mono: "Sr" },
        { name: "REST APIs", mono: "Ap" },
      ],
    },
    {
      id: "databases",
      name: "Databases",
      shortLabel: "Vector, SQL & Cloud",
      color: "#C5A47E",
      description: "Vector stores, relational engines, and NoSQL/cloud persistence.",
      items: [
        { name: "ChromaDB", mono: "Ch" },
        { name: "MongoDB", mono: "Mg" },
        { name: "MySQL", mono: "My" },
        { name: "PostgreSQL", mono: "Pg" },
        { name: "SQLite", mono: "Sl" },
        { name: "Firebase", mono: "Fb" },
      ],
    },
    {
      id: "tools",
      name: "Development Tools",
      shortLabel: "Workflow & Hosting",
      color: "#96908D",
      description: "Version control, API testing, notebooks, and cloud deployment.",
      items: [
        { name: "Git", mono: "Gt" },
        { name: "GitHub", mono: "Gh" },
        { name: "Postman", mono: "Pm" },
        { name: "VS Code", mono: "Vs" },
        { name: "Jupyter Notebook", mono: "Jn" },
        { name: "Render", mono: "Rn" },
        { name: "Vercel", mono: "Vc" },
      ],
    },
  ] satisfies TechCategory[],

  skillUsage: {
    Python: [
      "KnowVault AI",
      "SentinalX",
      "RankPulse SEO Analyzer",
      "ResearchMate AI",
      "Sentiment Analyzer",
      "Voyage Analytics MLOps",
    ],
    TypeScript: ["SentinalX", "RankScope AI Enterprise", "ULTRON"],
    FastAPI: ["KnowVault AI", "RankPulse SEO Analyzer", "SmartURL-AI", "Voyage Analytics MLOps"],
    ChromaDB: ["KnowVault AI"],
    "Sentence Transformers": ["KnowVault AI"],
    "Google Gemini API": ["KnowVault AI", "MaaHive", "RankScope AI Enterprise"],
    RAG: ["KnowVault AI"],
    LangChain: ["ResearchMate AI"],
    Streamlit: ["Sentiment Analyzer", "Voyage Analytics MLOps"],
    NLP: ["Sentiment Analyzer"],
    Firebase: ["MaaHive"],
    Pandas: ["Labmentix Internship", "DeepCSAT", "Tourism Experience Analytics"],
    NumPy: ["Labmentix Internship"],
    "Scikit-learn": ["Labmentix Internship", "DeepCSAT", "Tourism Experience Analytics"],
    EDA: ["Labmentix Internship", "DeepCSAT"],
    "Predictive Modelling": ["Labmentix Internship", "Voyage Analytics MLOps"],
    "REST APIs": ["DigiCaptain Internship", "The Developers Arena Internship", "SmartURL-AI"],
    "Jupyter Notebook": ["DeepCSAT"],
    Vercel: ["RankPulse SEO Analyzer"],
  } as Record<string, string[]>,

  achievements: [
    {
      id: "ecell-president",
      title: "President",
      organization: "Entrepreneurship Cell, VGI",
      periodOrScope: "August 2025 – Present",
      detail:
        "Leading student teams, entrepreneurship initiatives, technical events, hackathons and collaborative activities.",
      laurel: "Campus Leadership",
    },
    {
      id: "nerds-room",
      title: "Community Lead",
      organization: "Nerds Room",
      periodOrScope: "June 2025 – Present",
      detail: "Developer engagement, hackathons and buildathons.",
      laurel: "Developer Community",
    },
    {
      id: "ai-day-noida",
      title: "Hosted AI Day Noida Buildathon",
      organization: "Noida Buildathon",
      periodOrScope: "Verified Event Role",
      detail: "Hosted AI Day Noida Buildathon.",
      laurel: "Event Hosting",
    },
    {
      id: "nec-2025",
      title: "AIR 108",
      organization: "National Entrepreneurship Challenge 2025",
      periodOrScope: "Among 1000+ Teams",
      detail: "Achieved All India Rank 108 among 1000+ participating teams.",
      laurel: "National Ranking",
    },
    {
      id: "hackindia-2025",
      title: "Top 87",
      organization: "HackIndia 2025",
      periodOrScope: "Among 3000+ Teams",
      detail: "Placed in the Top 87 among 3000+ participating teams.",
      laurel: "Hackathon Milestone",
    },
    {
      id: "sih-2026",
      title: "Team Leader · SIH26001",
      organization: "Smart India Hackathon 2026",
      periodOrScope: "SentinalX",
      detail:
        "Led Team SentinalX (SIH26001) building an AI-assisted landslide risk monitoring and early-warning platform.",
      laurel: "SIH 2026",
    },
    {
      id: "oss-mentoring",
      title: "Open-Source Mentoring",
      organization: "GSSoC & SWoC",
      periodOrScope: "GirlScript Summer of Code & Social Winter of Code",
      detail:
        "Open-source mentoring and contributions through GirlScript Summer of Code and Social Winter of Code.",
      laurel: "Open Source",
    },
  ] satisfies AchievementItem[],

  certifications: [
    {
      id: "google-adk-build",
      issuer: "Google",
      title: "Build Your First Agent with Agent Development Kit (ADK)",
      detail: "2026",
    },
    {
      id: "google-adk-engineer",
      issuer: "Google",
      title: "Engineer AI Agents with Agent Development Kit (ADK)",
      detail: "2026",
    },
    {
      id: "google-gemini-enterprise",
      issuer: "Google",
      title: "Create Your First Gemini Enterprise Application",
      detail: "2026",
    },
    {
      id: "edutech-suvidha-aiml",
      issuer: "EduTech Suvidha",
      title: "AI/ML Training (60 Hours)",
      detail: "Final Exam Score: 87.69%",
    },
    {
      id: "google-coursera-python",
      issuer: "Google / Coursera",
      title: "Crash Course on Python",
      detail: "Python Programming",
    },
    {
      id: "iitb-c",
      issuer: "Spoken Tutorial, IIT Bombay",
      title: "Programming in C",
      detail: "IIT Bombay",
    },
    {
      id: "iitb-cpp",
      issuer: "Spoken Tutorial, IIT Bombay",
      title: "Programming in C++",
      detail: "IIT Bombay",
    },
  ] satisfies CertificationItem[],

  introSlides: [
    {
      kicker: "Developer Studio",
      title: "KUMARI VRISHTI",
      lines: [
        "AI DEVELOPER | PYTHON | MACHINE LEARNING",
        "B.Tech CSE · VGI Greater Noida (AKTU) · 2023–2027",
      ],
      chips: ["Generative AI", "LLMs", "RAG", "AI Agents"],
    },
    {
      kicker: "Experience",
      title: "Three Internships",
      lines: [
        "Labmentix — AI/ML Intern (Dec 2025 – Jun 2026)",
        "The Developers Arena — Python Developer Intern (Dec 2025 – Jun 2026)",
        "DigiCaptain Technologies Pvt. Ltd. — Web Development Intern (Jul – Oct 2026)",
      ],
    },
    {
      kicker: "Selected Originals",
      title: "AI & Full-Stack",
      lines: [
        "KnowVault AI · SentinalX (SIH26001) · MaaHive",
        "RankScope AI Enterprise · RankPulse SEO Analyzer · ResearchMate AI · Sentiment Analyzer",
      ],
    },
    {
      kicker: "Leadership & Recognition",
      title: "Community & Hackathons",
      lines: [
        "President — Entrepreneurship Cell, VGI · Community Lead — Nerds Room",
        "NEC 2025 AIR 108 (1000+ teams) · HackIndia 2025 Top 87 (3000+ teams)",
      ],
    },
  ],

  contact: {
    heading: "LET'S BUILD SOMETHING MEANINGFUL.",
    email: "vrishtikumari80@gmail.com",
    github: "https://github.com/Vrishti-vibes",
    linkedin: "https://www.linkedin.com/in/vrishti-kumari-3755a5299/",
    resumePdf: "/Kumari_Vrishti_AI_Developer_Resume_tex.pdf",
    interests: [
      "AI Developer Opportunities",
      "Python Backend Development",
      "LLM & RAG Engineering",
      "Generative AI",
      "Full-Stack AI Applications",
      "Technical Collaborations",
    ],
  },
} as const;
