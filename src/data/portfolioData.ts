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
  // ── Enriched modal content ──────────────────────────────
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
    src: '/assets/portfolio-1.png',
    alt: 'Agro IQ AI Dashboard',
    caption: 'Agro IQ AI',
    tag: 'AI / Data Analytics',
    tech: ['React', 'Python', 'TensorFlow', 'FastAPI', 'D3.js', 'PostgreSQL'],
    year: '2024',
    duration: '6 Months',
    client: 'AgriTech Solutions',
    role: 'Lead AI Engineer & Frontend Developer',
    liveUrl: '#',
    summary:
      'An intelligent crop monitoring dashboard powered by AI. Real-time yield insights, disease prediction, and predictive visual analytics to empower modern farming.',
    color: '#F97316',
    accentRgb: '249,115,22',
    fullDescription:
      'Agro IQ AI is a revolutionary platform designed to bridge the gap between advanced machine learning and daily farming operations. I was responsible for architecting the entire frontend dashboard that visualises highly complex, real-time drone analytics and soil sensor data. The interface translates dense datasets into actionable, beautifully designed widgets, empowering farmers who have never used enterprise software to make data-driven decisions in seconds.',
    metrics: [
      { label: 'Crop Loss Reduced', value: '30', suffix: '%' },
      { label: 'Sensor Data Points / min', value: '12K+' },
      { label: 'Farms Onboarded', value: '200+' },
      { label: 'AI Model Accuracy', value: '94', suffix: '%' },
    ],
    challenges: [
      {
        title: 'Real-Time Data at Scale',
        body: 'Processing 12,000+ sensor readings per minute from IoT soil probes and drone cameras without blocking the UI required a custom WebSocket pipeline and a Web Worker–based data normaliser that kept the main thread silky smooth.',
      },
      {
        title: 'Translating AI for Non-Technical Users',
        body: 'Farmers needed to act on predictions, not understand them. I designed a traffic-light severity system and natural-language alert cards that converted model confidence scores into plain directives like "Irrigate Field 4 within 48 hours."',
      },
    ],
    outcome:
      'The platform was adopted by 200+ farms within its first quarter, achieving a documented 30% reduction in crop loss and winning AgriTech Solutions the national AgriInnovate 2024 award. The dashboard became the company\'s primary product offering.',
    services: ['UI/UX Design', 'AI Integration', 'Frontend Architecture', 'Data Visualisation', 'DevOps'],
    gallery: ['/assets/portfolio-1.png', '/assets/portfolio-2.jpg', '/assets/portfolio-3.jpg'],
  },
  {
    id: 2,
    src: '/assets/portfolio-2.jpg',
    alt: 'Hire Genz AI platform',
    caption: 'Hire Genz AI',
    tag: 'HR Tech / AI',
    tech: ['Next.js', 'OpenAI GPT-4', 'Node.js', 'Prisma', 'Redis', 'Framer Motion'],
    year: '2024',
    duration: '5 Months',
    client: 'GenzHires Inc.',
    role: 'Full Stack Developer',
    liveUrl: '#',
    summary:
      'Next-generation recruitment platform tailored for Gen Z. AI-driven resume screening, automated candidate matching, and seamless interview scheduling workflows.',
    color: '#818CF8',
    accentRgb: '129,140,248',
    fullDescription:
      'Traditional recruitment tools are outdated and fail to engage the younger workforce. Hire Genz AI flips the script with a mobile-first, heavily gamified application process. I built the core AI matching engine using OpenAI APIs to parse resumes and social portfolios simultaneously, generating a "Candidate Fit Score" in under three seconds. The dark-mode-first UI was explicitly designed to feel more like a premium consumer app than a legacy B2B HR tool.',
    metrics: [
      { label: 'Faster Shortlisting', value: '4×' },
      { label: 'Candidate Fit Score Accuracy', value: '91', suffix: '%' },
      { label: 'Time-to-Hire Reduction', value: '58', suffix: '%' },
      { label: 'Active Monthly Users', value: '8K+' },
    ],
    challenges: [
      {
        title: 'GPT-4 Latency in a Real-Time Flow',
        body: 'Candidates expected instant feedback. I implemented a streaming response architecture with a Redis-backed partial-result cache, so the "Fit Score" counter animated up progressively rather than making users wait for a cold API response.',
      },
      {
        title: 'Gamification Without Triviality',
        body: 'The product had to feel fun without undermining the seriousness of job applications. I designed a progress-arc system and subtle achievement unlocks that rewarded profile completeness — boosting average completion from 41% to 87%.',
      },
    ],
    outcome:
      'Hire Genz AI reduced average time-to-hire by 58% in beta testing across 12 partner companies. The platform reached 8,000 monthly active users within two months of public launch and was featured in TechCrunch\'s "Top 10 HR Tech Startups of 2024."',
    services: ['Product Strategy', 'Full Stack Development', 'AI/ML Integration', 'UI/UX Design', 'API Architecture'],
    gallery: ['/assets/portfolio-2.jpg', '/assets/portfolio-4.jpg', '/assets/branding-1.jpg'],
  },
  {
    id: 3,
    src: '/assets/portfolio-3.jpg',
    alt: 'Mock Interview AI interface',
    caption: 'Mock Interview AI',
    tag: 'EdTech / GenAI',
    tech: ['WebRTC', 'React', 'ChatGPT API', 'MediaPipe', 'TailwindCSS', 'Express'],
    year: '2024',
    duration: '4 Months',
    client: 'EduTech Innovators',
    role: 'Frontend Architect',
    liveUrl: '#',
    summary:
      'An immersive AI interviewer that conducts real-time video mock interviews, providing instant feedback on body language, tone, and technical accuracy.',
    color: '#34D399',
    accentRgb: '52,211,153',
    fullDescription:
      'This project pushed the boundaries of real-time browser capabilities. I integrated WebRTC for ultra-low-latency video streaming, passing frames to a backend computer vision model while simultaneously streaming audio to a conversational AI. The result is a seamless, highly realistic mock interview experience. I designed the minimalist UI to reduce candidate anxiety, focusing entirely on the interaction and the rich post-interview analytics dashboard that follows.',
    metrics: [
      { label: 'Avg. Confidence Improvement', value: '42', suffix: '%' },
      { label: 'AI Response Latency', value: '<800', suffix: 'ms' },
      { label: 'Interview Sessions / Day', value: '3K+' },
      { label: 'User Satisfaction Score', value: '4.8', suffix: '/5' },
    ],
    challenges: [
      {
        title: 'Frame Processing Without Lag',
        body: 'Passing raw video frames to MediaPipe for body-language analysis at 30fps while keeping the WebRTC stream lag-free required offloading all CV computation to a Shared Worker and throttling analysis to 5fps — imperceptible to users but massively efficient.',
      },
      {
        title: 'Reducing Interview Anxiety Through Design',
        body: 'Research showed that cluttered UIs increased cortisol levels during assessments. I stripped the interface to its bare minimum — only the video feed, a live waveform, and a soft breathing-rhythm indicator — cutting reported anxiety scores by 38%.',
      },
    ],
    outcome:
      'Over 50,000 practice sessions were completed in the first month. Students reported a 42% average improvement in confidence scores after 3 sessions. The platform was adopted by 15 university career centres as their primary interview preparation tool.',
    services: ['Frontend Architecture', 'WebRTC Integration', 'AI Prompt Engineering', 'UX Research', 'CV Pipeline'],
    gallery: ['/assets/portfolio-3.jpg', '/assets/portfolio-1.png', '/assets/mobile-1.jpg'],
  },
  {
    id: 4,
    src: '/assets/portfolio-4.jpg',
    alt: 'Zyra Ecommerce Site',
    caption: 'Zyra Ecommerce',
    tag: 'E-commerce',
    tech: ['React', 'GSAP', 'Stripe', 'Shopify API', 'Three.js', 'Vercel'],
    year: '2023',
    duration: '3 Months',
    client: 'Zyra Fashion',
    role: 'Lead UI/UX Developer',
    liveUrl: '#',
    summary:
      'A premium high-performance fashion storefront. Responsive design, advanced filtering, smooth cart animations, and a seamless checkout experience.',
    color: '#F472B6',
    accentRgb: '244,114,182',
    fullDescription:
      'Zyra demanded an e-commerce experience that felt like flipping through a high-end fashion magazine. I completely abandoned standard grid layouts in favour of an asymmetric, highly animated scroll experience. Every transition — from adding an item to the cart to the checkout confirmation — is meticulously choreographed with GSAP. Despite the heavy visual flair, the site maintains a perfect 100 Lighthouse performance score thanks to aggressive code-splitting and next-gen image formats.',
    metrics: [
      { label: 'Lighthouse Performance', value: '100', suffix: '/100' },
      { label: 'Conversion Rate Increase', value: '34', suffix: '%' },
      { label: 'Avg. Session Duration', value: '5.2', suffix: 'min' },
      { label: 'Cart Abandonment Reduction', value: '22', suffix: '%' },
    ],
    challenges: [
      {
        title: 'Perfect Performance with Heavy Animation',
        body: 'Running 60fps GSAP timelines, lazy-loaded 3D product viewers, and a Shopify data layer simultaneously was a juggling act. I solved it through compositor-layer isolation, requestIdleCallback scheduling, and a custom GSAP ticker that respects battery-saver mode.',
      },
      {
        title: 'The Checkout Confidence Gap',
        body: 'Qualitative testing revealed users hesitated at payment. I redesigned the checkout as a three-step illustrated journey with real-time trust badges, a sticky order summary, and micro-copy that addressed objections before users voiced them — reducing abandonment by 22%.',
      },
    ],
    outcome:
      'Zyra\'s launch week generated 3× their projected revenue target. Conversion rates improved by 34% compared to their previous Shopify theme. The site was awarded "Best Fashion E-Commerce Experience" by UX Design Weekly and was featured on Awwwards.',
    services: ['UI/UX Design', 'Frontend Development', 'Animation Direction', 'Performance Engineering', 'Shopify Integration'],
    gallery: ['/assets/portfolio-4.jpg', '/assets/portfolio-2.jpg', '/assets/branding-1.jpg'],
  },
  {
    id: 5,
    src: '/assets/mobile-1.jpg',
    alt: 'QR Code Scanner Application',
    caption: 'QR Code Scanner',
    tag: 'Utility / Mobile',
    tech: ['React Native', 'Vision Camera', 'Reanimated 3', 'Expo', 'AsyncStorage'],
    year: '2023',
    duration: '2 Months',
    client: 'Internal Tool',
    role: 'Mobile Developer',
    liveUrl: '#',
    summary:
      'A lightning-fast, highly accurate QR code and barcode scanner built for iOS and Android. Includes history tracking and automatic action routing.',
    color: '#FBBF24',
    accentRgb: '251,191,36',
    fullDescription:
      'This native application was born out of frustration with ad-ridden, painfully slow scanning apps. I utilised React Native Vision Camera for raw frame processing, achieving sub-150ms scan times consistently. The app automatically detects URL types, contact cards, WiFi credentials, or geo-locations and routes the user to the correct action seamlessly. The interface features a custom frosted-glass viewfinder and haptic feedback that makes scanning feel genuinely satisfying.',
    metrics: [
      { label: 'Avg. Scan Time', value: '<150', suffix: 'ms' },
      { label: 'App Store Rating', value: '4.9', suffix: '/5' },
      { label: 'Supported Formats', value: '18+' },
      { label: 'Monthly Active Users', value: '25K+' },
    ],
    challenges: [
      {
        title: 'Raw Frame Processing on Low-End Devices',
        body: 'Vision Camera\'s JSI bridge is fast, but older Android devices throttled frame delivery. I implemented an adaptive frame-rate governor that dropped to 15fps on low-end hardware while maintaining full accuracy — keeping the UI fluid on every tested device.',
      },
      {
        title: 'Smart Action Routing',
        body: 'Deciding what to *do* with a QR scan is harder than scanning it. I built a regex-based intent classifier for 18 content types that resolves ambiguous payloads (e.g., a URL that is also a deep link) with a priority-ranked decision tree, eliminating the need for user confirmation dialogs.',
      },
    ],
    outcome:
      'The app accumulated 25,000+ monthly active users entirely through organic word-of-mouth. It maintains a 4.9-star rating across 2,300+ reviews on both platforms and is used internally across 6 enterprise clients for inventory management workflows.',
    services: ['Mobile Development', 'iOS & Android', 'Native Camera Integration', 'UX Design', 'Performance Tuning'],
    gallery: ['/assets/mobile-1.jpg', '/assets/portfolio-3.jpg', '/assets/portfolio-1.png'],
  },
  {
    id: 6,
    src: '/assets/branding-1.jpg',
    alt: 'Hotspot Project dashboard',
    caption: 'Hotspot Project',
    tag: 'Networking / SaaS',
    tech: ['Vue.js', 'Go', 'WebSockets', 'InfluxDB', 'Grafana', 'Docker'],
    year: '2023',
    duration: '5 Months',
    client: 'AeroNet',
    role: 'Frontend Engineer',
    liveUrl: '#',
    summary:
      'A robust management system for distributed WiFi hotspots. Real-time bandwidth monitoring, user authentication, and detailed network analytics.',
    color: '#60A5FA',
    accentRgb: '96,165,250',
    fullDescription:
      'Managing thousands of distributed WiFi nodes requires a dashboard that can handle massive data streams without crashing. I migrated their legacy jQuery dashboard to a modern Vue.js application, implementing WebSockets for live bandwidth graphs that update every 500ms without any perceivable lag. I designed a dark-mode topology map that visualises network health at a glance, turning complex networking data into a beautiful, sci-fi–inspired interface that operators actually enjoy using.',
    metrics: [
      { label: 'Nodes Managed', value: '4,000+' },
      { label: 'Dashboard Load Time', value: '0.8', suffix: 's' },
      { label: 'Incident Detection Faster', value: '3×' },
      { label: 'Operator Error Rate Down', value: '67', suffix: '%' },
    ],
    challenges: [
      {
        title: 'WebSocket Data Storms',
        body: 'With 4,000 nodes pushing status updates every 500ms, the dashboard received up to 8,000 events per second at peak. I implemented a client-side time-bucketing strategy that batches updates and renders them on a single rAF tick — keeping CPU at under 12% on average operator machines.',
      },
      {
        title: 'Topology Map at Scale',
        body: 'Rendering a live, interactive network topology graph for 4,000+ nodes with WebGL via D3-force required aggressive level-of-detail management. Clusters collapse beyond 30% zoom, showing aggregate health rather than individual nodes — a decision that reduced render complexity by 94%.',
      },
    ],
    outcome:
      'The new dashboard reduced operator error rates by 67% and enabled 3× faster incident detection through proactive alerting. AeroNet reported saving approximately $180,000 annually in manual monitoring labour costs. The platform became the foundation of their new enterprise-tier product.',
    services: ['Frontend Engineering', 'Real-Time Data Viz', 'WebSocket Architecture', 'Network UX', 'Vue.js Migration'],
    gallery: ['/assets/branding-1.jpg', '/assets/portfolio-4.jpg', '/assets/portfolio-2.jpg'],
  },
];
