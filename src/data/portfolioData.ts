export interface ProjectMetric {
  label: string;
  value: string;
  suffix?: string;
}

export interface ProjectChallenge {
  title: string;
  body: string;
}

export interface PortfolioItem {
  id: number;
  src: string;
  alt: string;
  caption: string;
  tag: string;
  tech: string[];
  year: string;
  summary: string;
  color: string;
  accentRgb: string;
  client: string;
  role: string;
  fullDescription: string;
  gallery: string[];
  duration?: string;
  liveUrl?: string;
  metrics?: ProjectMetric[];
  challenges?: ProjectChallenge[];
  outcome?: string;
  services?: string[];
}

export const portfolioItems: PortfolioItem[] = [
  {
    id: 1,
    src: '/assets/portfolio-2.jpg',
    alt: 'Botzy AI — AI Business Research Agent',
    caption: 'Botzy AI',
    tag: 'AI Agents / LLM',
    tech: ['Python', 'React.js', 'MySQL', 'Redis', 'Playwright', 'Local LLMs (Ollama)', 'WebSockets', 'OCR'],
    year: '2025',
    duration: 'Hackathon & R&D',
    client: 'OCTS Hackathon · 1st Runner-Up',
    role: 'AI / ML Engineer',
    liveUrl: 'https://github.com/KRISH-FSD',
    summary:
      'AI business research agent that takes any local service query (e.g., "Dentists in Austin") and scrapes, deduplicates, and verifies data from 17+ web sources in real time.',
    color: '#FF6B00',
    accentRgb: '255,107,0',
    fullDescription:
      'Botzy AI is an autonomous business research platform built to turn a simple natural-language service query into structured, cross-verified local business intelligence. Using Playwright browser automation, OCR extraction, Redis caching, WebSockets, and local LLMs via Ollama, the pipeline discovers, scrapes, deduplicates, and verifies business records across 17+ live web sources.',
    metrics: [
      { label: 'Web Sources Aggregated', value: '17', suffix: '+' },
      { label: 'Hackathon Recognition', value: '2nd', suffix: ' Place' },
      { label: 'Inference Stack', value: 'Local LLM' },
      { label: 'Pipeline Mode', value: 'Real-Time' },
    ],
    challenges: [
      {
        title: 'Multi-Source Extraction & Deduplication',
        body: 'Different directories format business names, addresses, and phone numbers inconsistently. I built automated extraction, normalization, and cross-source verification logic backed by MySQL and Redis to merge duplicates and improve data consistency.',
      },
      {
        title: 'Automated Browser & OCR Processing',
        body: 'Dynamic pages and image-embedded contact details blocked standard HTTP scrapers. Integrating Playwright browser automation, OCR, and local Ollama LLMs allowed intelligent parsing and structured enrichment in real time via WebSockets.',
      },
    ],
    outcome:
      'Awarded 1st Runner-Up (Most Impactful Solution) at the OCTS Hackathon for delivering real-time, cross-source verified business discovery powered by local LLMs.',
    services: ['AI Agent Pipeline', 'Web Scraping & OCR', 'Local LLM Integration', 'Real-Time WebSockets', 'Full-Stack UI'],
    gallery: ['/assets/portfolio-2.jpg', '/assets/portfolio-1.png', '/assets/portfolio-3.jpg'],
  },
  {
    id: 2,
    src: '/assets/portfolio-3.jpg',
    alt: 'HIRE IQ — AI Resume Analyzer & Mock Interview Platform',
    caption: 'HIRE IQ',
    tag: 'NLP / Computer Vision',
    tech: ['Python', 'MySQL', 'React.js', 'Vite', 'JWT', 'WebSockets', 'spaCy', 'Whisper', 'OpenCV', 'MediaPipe', 'OpenAI API'],
    year: '2025',
    duration: 'End-to-End Build',
    client: 'AI Career Platform',
    role: 'AI / ML & Full-Stack Engineer',
    liveUrl: 'https://github.com/KRISH-FSD',
    summary:
      'AI-powered ATS Resume Analyzer and Mock Interview system combining spaCy NLP keyword matching, Whisper speech analysis, and OpenCV/MediaPipe eye-contact and posture evaluation.',
    color: '#818CF8',
    accentRgb: '129,140,248',
    fullDescription:
      'HIRE IQ unifies two AI workflows for job readiness: an ATS Resume Analyzer that parses uploaded resumes, extracts keywords via spaCy NLP, and scores skill gaps against target job descriptions using OpenAI APIs, paired with a multimodal AI Mock Interviewer that evaluates spoken answers (Whisper), eye contact, and posture (OpenCV + MediaPipe) over WebSockets.',
    metrics: [
      { label: 'Modalities Analyzed', value: '3', suffix: ' (Text·Audio·Video)' },
      { label: 'CV Tracking', value: 'OpenCV' },
      { label: 'Speech Engine', value: 'Whisper' },
      { label: 'NLP Pipeline', value: 'spaCy' },
    ],
    challenges: [
      {
        title: 'Accurate ATS Parsing & Skill-Gap Analysis',
        body: 'Resumes arrive in varied layouts. Combining structured document parsing with spaCy NLP entity/keyword extraction and OpenAI semantic comparison enabled actionable job-match diagnostics and tailored improvement suggestions.',
      },
      {
        title: 'Multimodal Interview Evaluation',
        body: 'Synchronizing speech transcription (Whisper), facial/eye-contact cues (OpenCV + MediaPipe), and conversational scoring over JWT-authenticated WebSockets required modular async Python pipelines and a responsive React + Vite interface.',
      },
    ],
    outcome:
      'Delivered a unified ATS resume scoring and multimodal mock interview platform providing end-to-end feedback on technical fit, speech clarity, eye contact, and posture.',
    services: ['NLP & ATS Parsing', 'Computer Vision', 'Speech-to-Text', 'OpenAI Integration', 'WebSockets & Auth'],
    gallery: ['/assets/portfolio-3.jpg', '/assets/portfolio-2.jpg', '/assets/portfolio-4.jpg'],
  },
  {
    id: 3,
    src: '/assets/portfolio-4.jpg',
    alt: 'CREDITSHIELD AI — Sale Bad Debt Risk Prediction',
    caption: 'CREDITSHIELD AI',
    tag: 'Machine Learning / FinTech',
    tech: ['LightGBM', 'XGBoost', 'CatBoost', 'Scikit-learn', 'Pandas', 'NumPy', 'FastAPI', 'React', 'Vite', 'Docker'],
    year: '2025',
    duration: 'ML Pipeline & Deployment',
    client: 'Credit Risk Screening',
    role: 'Machine Learning Engineer',
    liveUrl: 'https://github.com/KRISH-FSD',
    summary:
      'End-to-end credit risk ML pipeline using domain feature engineering and calibrated LightGBM (RandomizedSearchCV + Sigmoid Calibration) with real-time ID scoring and batch dataset uploads.',
    color: '#34D399',
    accentRgb: '52,211,153',
    fullDescription:
      'CREDITSHIELD AI screens high-risk customers prior to sale approval through an end-to-end tabular machine learning pipeline. Benchmarked across LightGBM, XGBoost, and CatBoost using Scikit-learn RandomizedSearchCV and Sigmoid probability calibration, the containerized FastAPI + React system supports both instant Customer ID risk lookups and batch scoring (.csv, .csv.gz, .xlsx) with downloadable risk reports.',
    metrics: [
      { label: 'Models Benchmarked', value: '3', suffix: ' Boosters' },
      { label: 'Tuning Method', value: 'RandomSearch' },
      { label: 'Probability Output', value: 'Calibrated' },
      { label: 'Batch Formats', value: '3', suffix: ' (.csv/.gz/.xlsx)' },
    ],
    challenges: [
      {
        title: 'Calibrated Risk Probabilities',
        body: 'Tree-based ensembles often output uncalibrated raw scores. Applying Scikit-learn Sigmoid Calibration after RandomizedSearchCV hyperparameter tuning ensured risk probabilities reflect true default likelihood for sale-approval thresholds.',
      },
      {
        title: 'Real-Time & Batch Inference Architecture',
        body: 'Operations teams needed both single-customer lookups and bulk dataset screening. I exposed unified FastAPI inference endpoints packaged in Docker, paired with a React + Vite interface supporting .csv, .csv.gz, and .xlsx uploads and downloadable reports.',
      },
    ],
    outcome:
      'Shipped a containerized credit-risk screening platform delivering calibrated risk probabilities in real time and across batch uploads for pre-sale bad-debt prevention.',
    services: ['Feature Engineering', 'Gradient Boosting (LGBM/XGB/CatBoost)', 'Probability Calibration', 'FastAPI Inference', 'Docker Deployment'],
    gallery: ['/assets/portfolio-4.jpg', '/assets/portfolio-1.png', '/assets/portfolio-2.jpg'],
  },
  {
    id: 4,
    src: '/assets/portfolio-1.png',
    alt: 'Agro IQ AI — SASTRA Tech Fest 1st Prize Project',
    caption: 'Agro IQ AI',
    tag: 'Computer Vision / AI',
    tech: ['Python', 'TensorFlow', 'Keras', 'OpenCV', 'CNNs', 'React', 'FastAPI'],
    year: '2025',
    duration: 'SASTRA Tech Fest 2025',
    client: 'SASTRA TECH FEST · 1st Prize',
    role: 'AI / ML Engineer',
    liveUrl: 'https://github.com/KRISH-FSD',
    summary:
      'Award-winning AI crop intelligence project combining CNN-based plant/disease analytics with an interactive React dashboard — Winner of 1st Prize at SASTRA TECH FEST 2025.',
    color: '#F97316',
    accentRgb: '249,115,22',
    fullDescription:
      'Agro IQ AI applies deep learning and computer vision to agricultural diagnostics and crop monitoring. Built with Python, TensorFlow/Keras CNNs, OpenCV preprocessing, and a clear interactive interface, the project translates model predictions into actionable crop health insights and won 1st Prize at SASTRA TECH FEST 2025.',
    metrics: [
      { label: 'Tech Fest Result', value: '1st', suffix: ' Prize' },
      { label: 'Year Awarded', value: '2025' },
      { label: 'Core Vision', value: 'CNNs' },
      { label: 'Framework', value: 'TensorFlow' },
    ],
    challenges: [
      {
        title: 'Visual Preprocessing & Model Generalization',
        body: 'Field imagery varies in lighting and background noise. Using OpenCV preprocessing and transfer-learning CNN pipelines in TensorFlow/Keras improved robustness on real-world crop samples.',
      },
      {
        title: 'Actionable Insights Interface',
        body: 'Presenting confidence scores and crop health recommendations clearly in a fast React dashboard ensured non-technical users could interpret model outputs immediately.',
      },
    ],
    outcome:
      'Awarded 1st Prize at SASTRA TECH FEST 2025 for practical application of Deep Learning and Computer Vision to smart agriculture.',
    services: ['Deep Learning (CNNs)', 'OpenCV Preprocessing', 'TensorFlow / Keras', 'Data Visualization', 'Full-Stack Prototype'],
    gallery: ['/assets/portfolio-1.png', '/assets/portfolio-2.jpg', '/assets/portfolio-3.jpg'],
  },
];
