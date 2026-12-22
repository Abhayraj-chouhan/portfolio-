/**
 * Centralized Portfolio Content Configuration
 * ---------------------------------------------------------------------------
 * All text, links, experience, projects, skills, and achievements live here.
 * Update URLs marked with TODO comments when you're ready to link live profiles
 * or attach a downloadable PDF resume at `/public/resume.pdf`.
 */

export const personalInfo = {
  name: 'Abhay Raj Singh Chouhan',
  shortName: 'Abhay Chouhan',
  brandMark: 'AC',
  brandLabel: 'abhay.dev',
  badge: 'Available for SDE & SWE Intern Roles',
  headlineLines: [
    'Engineering scalable',
    'backends & intelligent',
    'AI systems.',
  ],
  roleLine: 'B.Tech IT @ SGSITS, Indore · Full-Stack & Generative AI',
  summary:
    'I design REST APIs, real-time WebSocket voice pipelines, and database-backed web applications with Python, FastAPI, Node.js, React, and PostgreSQL — paired with fault-tolerant LLM workflows.',
  email: 'abhayrajsinghchouhan2003@gmail.com',
  phone: '+91 9302569958',
  location: 'Indore, India',
  institution: 'SGSITS, Indore (RGPV)',
  degree: 'B.Tech in Information Technology',
  graduation: '2023 – 2027',
  cgpa: '7.60 / 10',

  resumeUrl: '/Abhay_Raj_Singh_Chouhan_Resume.pdf',
  resumeFileName: 'Abhay_Raj_Singh_Chouhan_Resume.pdf',

  socials: [
    {
      id: 'github',
      label: 'GitHub',
      href: 'https://github.com/Abhayraj-chouhan',
      handle: '@Abhayraj-chouhan',
      isPlaceholder: false,
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/abhay-raj-singh-chouhan-b58aa0289/',
      handle: 'LinkedIn',
      isPlaceholder: false,
    },
    {
      id: 'leetcode',
      label: 'LeetCode',
      href: 'https://leetcode.com/u/abhaysinh123/',
      handle: '@abhaysinh123',
      isPlaceholder: false,
    },
    {
      id: 'email',
      label: 'Email',
      href: 'mailto:abhayrajsinghchouhan2003@gmail.com',
      handle: 'abhayrajsinghchouhan2003@gmail.com',
      isPlaceholder: false,
    },
  ],
};

export const navLinks = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'experience', label: 'Experience', href: '#experience' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export const aboutData = {
  eyebrow: '01 / About',
  title: 'Built around systems thinking,',
  titleAccent: 'precision, and AI craft.',
  paragraphs: [
    'I am a B.Tech Information Technology undergraduate at SGSITS, Indore with strong foundations in Backend Engineering, Full-Stack Development, and Data Structures & Algorithms.',
    'My work centers on architecting reliable APIs, real-time WebSocket services, and database-backed web apps using Python, FastAPI, Node.js, Express.js, React, PostgreSQL, and MongoDB.',
    'Alongside full-stack engineering, I build hands-on Generative AI systems — including fault-tolerant LLM voice agents with function calling and provider failover — strengthened by applied Machine Learning experience.',
  ],
  cards: [
    {
      id: 'education',
      label: 'Education',
      value: 'SGSITS, Indore',
      detail: 'B.Tech IT (2023–2027) · CGPA 7.60 / 10',
      subDetail: 'Class 12th: 82.40% · Divya Convent (2023)',
      icon: 'GraduationCap',
      accent: 'indigo',
    },
    {
      id: 'backend',
      label: 'Core Focus',
      value: 'Backend & Full-Stack',
      detail: 'FastAPI, Node.js, React, PostgreSQL & WebSockets',
      subDetail: 'Concurrency-safe schemas & RLS security',
      icon: 'Layers',
      accent: 'sky',
    },
    {
      id: 'ai',
      label: 'AI Engineering',
      value: 'Generative AI & ML',
      detail: 'Voice AI Agents, LLMs & Function Calling',
      subDetail: 'Failover pipelines, CNN, NLP & Computer Vision',
      icon: 'Sparkles',
      accent: 'violet',
    },
    {
      id: 'dsa',
      label: 'Problem Solving',
      value: '500+ DSA Solved',
      detail: 'Consistent practice on LeetCode',
      subDetail: 'Arrays, Trees, Graphs, DP & Binary Search',
      icon: 'Code2',
      accent: 'emerald',
      href: 'https://leetcode.com/u/abhaysinh123/',
    },
  ],
};

export const skillsData = {
  eyebrow: '02 / Capabilities',
  title: 'Technical',
  titleAccent: 'arsenal.',
  subtitle:
    'Focused engineering stack spanning systems programming, modern web interfaces, distributed backends, and production AI pipelines.',
  categories: [
    {
      id: 'languages',
      title: 'Programming Languages',
      subtitle: 'Systems, scripting & query foundations',
      icon: 'Terminal',
      accent: 'indigo',
      skills: ['Python', 'C++', 'Java', 'JavaScript', 'C', 'SQL'],
    },
    {
      id: 'frontend',
      title: 'Frontend Development',
      subtitle: 'Responsive, high-craft interfaces',
      icon: 'Layout',
      accent: 'sky',
      skills: ['React', 'Vite', 'HTML5', 'CSS3', 'Tailwind CSS', 'Recharts'],
    },
    {
      id: 'backend',
      title: 'Backend Development',
      subtitle: 'APIs, real-time streams & auth',
      icon: 'Server',
      accent: 'violet',
      skills: [
        'FastAPI',
        'Node.js',
        'Express.js',
        'REST APIs',
        'GraphQL APIs',
        'WebSockets',
        'Socket.io',
        'JWT Auth',
        'Firebase Auth',
      ],
    },
    {
      id: 'ai-ml',
      title: 'AI / Machine Learning',
      subtitle: 'LLMs, voice agents & deep learning',
      icon: 'Cpu',
      accent: 'indigo',
      skills: [
        'LLMs',
        'Function Calling',
        'Pipecat',
        'Deepgram',
        'ElevenLabs',
        'Gemini API',
        'TensorFlow',
        'Scikit-learn',
        'CNN',
        'NLP',
        'Computer Vision',
      ],
    },
    {
      id: 'databases',
      title: 'Databases',
      subtitle: 'Relational integrity & document stores',
      icon: 'Database',
      accent: 'emerald',
      skills: ['PostgreSQL', 'Supabase (RLS)', 'MongoDB'],
    },
    {
      id: 'tools',
      title: 'Tools & Technologies',
      subtitle: 'Testing, shipping & cloud workflows',
      icon: 'Wrench',
      accent: 'amber',
      skills: ['Git', 'GitHub', 'Docker', 'Pytest', 'Postman', 'Render', 'Vercel', 'Twilio'],
    },
  ],
  coreCs: [
    'Data Structures & Algorithms',
    'Object-Oriented Programming',
    'DBMS',
    'Operating Systems',
    'Computer Networks',
  ],
};

export const experienceData = {
  eyebrow: '03 / Experience & Education',
  title: 'Applied engineering',
  titleAccent: 'timeline.',
  subtitle:
    'Hands-on industry internship work in machine learning paired with rigorous computer science coursework.',
  items: [
    {
      id: 'codtech-ml-intern',
      type: 'Internship',
      role: 'Machine Learning Intern',
      organization: 'CODTECH IT Solutions Pvt. Ltd.',
      duration: 'Jan 2026 – Apr 2026',
      location: 'Remote / India',
      highlights: [
        'Built and evaluated four end-to-end Python ML/DL pipelines using TensorFlow, Scikit-learn, NLP, and Computer Vision: Pest Detection (91% accuracy), Language Classification (94% accuracy), Sentiment Analysis (89% F1-score), and Salary Prediction (R² = 0.89).',
        'Engineered a multimodal AI-vs-real content classification service covering text, image, and video inputs.',
        'Applied feature engineering, hyperparameter tuning, and k-fold cross-validation across structured and media datasets containing 10,000+ records.',
      ],
      technologies: ['Python', 'TensorFlow', 'Scikit-learn', 'NLP', 'Computer Vision'],
    },
    {
      id: 'sgsits-btech',
      type: 'Education',
      role: 'B.Tech in Information Technology',
      organization: 'SGSITS, Indore (RGPV)',
      duration: '2023 – 2027',
      location: 'Indore, MP',
      highlights: [
        'Maintaining a CGPA of 7.60 / 10 with deep focus on backend engineering, database design, full-stack systems, and Generative AI.',
        'Core CS coursework: Data Structures & Algorithms, Object-Oriented Programming, DBMS, Operating Systems, and Computer Networks.',
        'Prior Education: Class 12th — 82.40% from Divya Convent, Indore (MP Board, 2023).',
      ],
      technologies: ['DSA', 'OOP', 'DBMS', 'Operating Systems', 'Computer Networks'],
    },
  ],
};

export const projectCategories = ['All', 'AI & Voice', 'Full-Stack', 'ML / Vision'];

export const projectsData = {
  eyebrow: '04 / Selected Work',
  title: 'Featured',
  titleAccent: 'engineering projects.',
  subtitle:
    'Production-minded architectures built with real-time streaming, concurrency safety, multimodal ML, and crisp user interfaces.',
  items: [
    {
      id: 'voice-ai-receptionist',
      title: 'Voice AI Receptionist',
      subtitle: 'Real-Time AI Phone Agent & Live Operations Dashboard',
      category: 'AI & Voice',
      featured: true,
      previewType: 'voice-ai',
      description:
        'An asynchronous WebSocket voice agent achieving sub-1s perceived latency with Twilio Media Streams, Deepgram STT, and ElevenLabs TTS. Features sticky Gemini-to-Groq failover on 429/5xx errors, bounded sliding context, and a PostgreSQL partial unique index eliminating concurrent double-bookings (verified with 73 Pytest unit tests).',
      bullets: [
        'Authenticated-only Supabase Row-Level Security (RLS) protecting customer PII.',
        'Real-time React + Vite dashboard with live transcript, tool-call inspection, CSV export, and per-stage STT/LLM/TTS latency analytics.',
      ],
      highlights: ['Sub-1s Latency', 'Gemini → Groq Failover', '73 Pytest Tests & RLS'],
      technologies: [
        'Python',
        'FastAPI',
        'Pipecat',
        'Deepgram',
        'Gemini / Groq',
        'ElevenLabs',
        'Twilio',
        'PostgreSQL',
        'React',
      ],
      githubUrl: 'https://github.com/Abhayraj-chouhan/ai-receptionist',
      liveUrl: '',
    },
    {
      id: 'dsa-tracker',
      title: 'DSA Tracker',
      subtitle: 'AI-Powered Coding Progress & Intelligence Platform',
      category: 'Full-Stack',
      featured: true,
      previewType: 'dsa-tracker',
      description:
        'Full-stack DSA preparation platform hosting 250 curated problems across 17 topics with hybrid localStorage + PostgreSQL persistence and Firebase Auth (RS256 token verification). Integrates LeetCode GraphQL, GeeksforGeeks, and Codeforces APIs for live stats, 365-day activity heatmaps, contest ratings, and curated roadmaps.',
      bullets: [
        'AI DSA Intelligence analyzer via Gemini API scoring topic proficiency (0–100) from rigor, solved count, and acceptance rates.',
        'Diagnoses weak areas, recommends unsolved problems with live LeetCode verification, and builds a personalized 7-day study plan.',
      ],
      highlights: ['250 Curated Problems', 'Multi-Platform Sync', 'Gemini AI Analyzer'],
      technologies: [
        'React',
        'Vite',
        'Node.js',
        'Express.js',
        'PostgreSQL',
        'Firebase Auth',
        'Gemini API',
        'Recharts',
      ],
      githubUrl: '',
      liveUrl: 'https://dsa-tracker-dgwq4elxu-abhay-bde7.vercel.app/',
    },
    {
      id: 'ai-content-detector',
      title: 'AI Content Detector',
      subtitle: 'Multimodal Real vs. AI Classification',
      category: 'ML / Vision',
      featured: false,
      previewType: 'ai-detector',
      description:
        'Multimodal classification system distinguishing AI-generated content across text, image, and video inputs. Pairs a CNN-based image forensics module with an NLP text classifier served over REST APIs with sub-200ms inference time and a drag-and-drop React interface.',
      highlights: ['Text · Image · Video', '< 200ms Inference', 'CNN + NLP REST API'],
      technologies: ['Python', 'TensorFlow', 'CNN', 'NLP', 'Computer Vision', 'React'],
      githubUrl: 'https://github.com/Abhayraj-chouhan/ai_content_detection',
      liveUrl: 'https://ai-content-detection-1.onrender.com/',
    },
    {
      id: 'sgsits-predictor',
      title: 'SGSITS Predictor',
      subtitle: 'Branch Admission Chance & Cutoff Predictor',
      category: 'Full-Stack',
      featured: false,
      previewType: 'sgsits-predictor',
      description:
        'Branch-admission predictor for SGSITS, Indore that estimates the probability of securing a target branch based on exam rank, category, domicile, and preferences. Combines a Python prediction engine built on historical cutoff data with an interactive JavaScript frontend for result visualization.',
      highlights: ['Historical Cutoff Data', 'Python Engine', 'Interactive Visualization'],
      technologies: ['Python', 'JavaScript', 'HTML5', 'CSS3', 'Data Analysis'],
      githubUrl: 'https://github.com/Abhayraj-chouhan/sgsits-predictor',
      liveUrl: 'https://sgsits-predictor-migb.onrender.com/',
    },
    {
      id: 'applied-ml-suite',
      title: 'Applied ML & Vision Suite',
      subtitle: 'Four End-to-End Predictive & NLP Pipelines',
      category: 'ML / Vision',
      featured: false,
      previewType: 'ml-suite',
      description:
        'Suite of four production-evaluated pipelines built during the CODTECH IT Solutions internship spanning Pest Detection (91% accuracy), Language Classification (94% accuracy), Sentiment Analysis (89% F1-score), and Salary Prediction (R² = 0.89) across 10,000+ records.',
      highlights: ['91–94% Accuracy', '10,000+ Records', 'K-Fold Validation'],
      technologies: ['Python', 'TensorFlow', 'Scikit-learn', 'NLP', 'Computer Vision'],
      githubUrl: '',
      liveUrl: '',
      profileUrl: 'https://github.com/Abhayraj-chouhan?tab=repositories',
    },
  ],
};

export const achievementsData = {
  eyebrow: '05 / Recognition',
  title: 'Achievements &',
  titleAccent: 'certifications.',
  items: [
    {
      id: 'leetcode',
      category: 'Coding Profile',
      title: '500+ DSA Problems',
      subtitle: 'Solved on LeetCode spanning Arrays, Trees, Graphs, Dynamic Programming, and Binary Search.',
      metric: '500+',
      icon: 'Code2',
      accent: 'emerald',
      href: 'https://leetcode.com/u/abhaysinh123/',
      linkLabel: 'View LeetCode',
    },
    {
      id: 'nptel',
      category: 'Certification',
      title: 'Python for Data Science',
      subtitle: 'NPTEL Certification awarded by IIT Madras.',
      metric: 'IITM',
      icon: 'BadgeCheck',
      accent: 'indigo',
    },
    {
      id: 'jee',
      category: 'Award',
      title: '96 Percentile in JEE Main',
      subtitle: 'Secured among top candidates in the national engineering entrance examination.',
      metric: '96%ile',
      icon: 'Trophy',
      accent: 'amber',
    },
    {
      id: 'football',
      category: 'Achievement',
      title: 'Inter-Branch Football',
      subtitle: 'Represented the Information Technology department at SGSITS, Indore.',
      metric: 'SGSITS',
      icon: 'Medal',
      accent: 'sky',
    },
  ],
};

export const contactData = {
  eyebrow: '06 / Contact',
  title: "Let's build something",
  titleAccent: 'remarkable together.',
  description:
    'Currently seeking Software Development Engineer (SDE) and Software Engineering Intern opportunities. Open to backend, full-stack, and Generative AI engineering collaborations.',
};
