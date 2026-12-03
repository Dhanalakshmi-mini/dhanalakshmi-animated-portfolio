export const PERSONAL_INFO = {
  brandLogo: 'DHANA',
  name: 'Dhanalakshmi S',
  firstName: 'Dhanalakshmi',
  greeting: 'HELLO, WELCOME TO MY PORTFOLIO',
  roles: [
    'Full Stack Developer',
    'MERN Stack Developer',
    'AI Enthusiast',
    'Software Developer',
  ],
  heroDescription:
    "I'm a passionate Full Stack Developer and AI enthusiast who enjoys building modern web applications and intelligent solutions. I love transforming ideas into practical digital experiences through technology and creativity.",
  careerObjective:
    'Aspiring Full Stack Developer with hands-on experience in React.js, Node.js, databases, and AI-based applications. Seeking to apply problem-solving and development skills to build scalable, user-focused software solutions.',
  photo: '/images/profile.jpeg',
  resumeUrl: '/resume.pdf',
  resumeFileName: 'Dhanalakshmi_S_Resume.pdf',
  location: 'Chennai, India',
  email: 'Skpsdl2006@gmail.com',
  phone: '+91 9360107899',
  github: 'https://github.com/dhanalakshmi2006-S',
  linkedin: 'https://www.linkedin.com/in/dhanalakshmi93',
  languages: [
    { name: 'Tamil', level: 'Native' },
    { name: 'English', level: 'Intermediate' },
  ],
};

export const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'contact', label: 'Contact' },
];

export const EDUCATION = [
  {
    degree: 'B.Tech in Information Technology',
    institution: 'Meenakshi Sundararajan College of Engineering',
    period: '2023 – 2027',
    metricLabel: 'Current CGPA',
    metricValue: '8.57',
    highlights:
      'Pursuing undergraduate engineering with focus on Full Stack Development, Databases, and AI-driven software systems.',
  },
  {
    degree: 'Higher Secondary Education (Class XII)',
    institution: 'Government Higher Secondary School',
    period: 'Completed',
    metricLabel: 'Score',
    metricValue: '86%',
    highlights:
      'Strong foundation in mathematics, analytical reasoning, and computer fundamentals.',
  },
];

export const SKILL_CATEGORIES = [
  {
    category: 'Frontend',
    iconKey: 'layout',
    description: 'Responsive, interactive, and accessible user interfaces',
    skills: ['HTML', 'CSS', 'React.js'],
  },
  {
    category: 'Backend',
    iconKey: 'server',
    description: 'Scalable server logic and RESTful service architectures',
    skills: ['Node.js', 'Express.js'],
  },
  {
    category: 'Database',
    iconKey: 'database',
    description: 'Relational, NoSQL, and real-time cloud data management',
    skills: ['MongoDB', 'MySQL', 'Firebase', 'PostgreSQL'],
  },
  {
    category: 'Programming',
    iconKey: 'code',
    description: 'Core object-oriented and scripting foundations',
    skills: ['Java', 'Python'],
  },
  {
    category: 'AI & Emerging Technology',
    iconKey: 'cpu',
    description: 'Intelligent systems, generative models, and multimodal AI',
    skills: ['Machine Learning', 'Generative AI', 'Multimodal AI'],
  },
  {
    category: 'Tools',
    iconKey: 'wrench',
    description: 'Collaborative source control and modern developer workflows',
    skills: ['Git', 'GitHub'],
  },
  {
    category: 'Other',
    iconKey: 'sparkles',
    description: 'Human-centered interface design and API architecture',
    skills: ['UI/UX Design', 'REST APIs'],
  },
];

export const EXPERIENCES = [
  {
    id: 'dlk-internship',
    role: 'Full Stack Developer Intern',
    company: 'DLK Software Solutions, Vadapalani',
    duration: 'Internship',
    type: 'Industry Internship',
    stack: ['React.js', 'Firebase', 'Full Stack Integration'],
    responsibilities: [
      'Developed an E-Commerce Website using React.js and Firebase.',
      'Implemented product catalog, user authentication, cart functionality, and order management features.',
      'Worked on frontend and backend integration across application workflows.',
      'Gained practical experience in database management and deployment.',
    ],
  },
  {
    id: 'research-internship',
    role: 'Research Centre Intern',
    company: 'Sri Shankara Meenakshi Sundararajan',
    duration: 'Jul – Nov 2026',
    type: 'Research Internship',
    stack: ['Artificial Intelligence', 'Machine Learning', 'Emerging Technologies'],
    responsibilities: [
      'Contributed to research-oriented projects involving AI, machine learning, and emerging technologies.',
      'Participated in technical analysis, experimentation, and evaluation.',
      'Developed structured technical problem-solving and research documentation skills.',
    ],
  },
];

export const PROJECTS = [
  {
    id: 'smart-accessibility-assistant',
    title: 'Smart Accessibility Assistant for Visually Impaired Users',
    subtitle: 'Multi-Agent AI & Cognitive Digital Twin',
    theme: 'ai',
    technologies: [
      'Multi-Agent Agentic AI',
      'Cognitive Digital Twin',
      'Multimodal AI',
      'Computer Vision',
      'NLP',
    ],
    summary:
      'An AI-powered accessibility assistant built with a multi-agent architecture and multimodal AI to deliver intelligent, real-time assistance for visually impaired users.',
    details: [
      'Integrated computer vision, natural language processing, and contextual reasoning to interpret user queries and environmental information.',
      'Implemented a Cognitive Digital Twin to maintain persistent user context and support personalized, adaptive interactions.',
      'Coordinated specialized agents to deliver concise, context-aware guidance tailored to accessibility needs.',
    ],
    githubUrl: 'https://github.com/dhanalakshmi2006-S',
    githubIsPlaceholder: true,
    liveUrl: null,
  },
  {
    id: 'recipe-sharing-platform',
    title: 'Recipe Sharing Platform',
    subtitle: 'Real-Time Culinary Community App',
    theme: 'web',
    technologies: ['React.js', 'Node.js', 'Firebase'],
    summary:
      'A user-friendly full-stack web application where users can share, browse, and save recipes in real time with authentication and categorized discovery.',
    details: [
      'Built real-time recipe publishing, browsing, and bookmarking backed by Firebase.',
      'Implemented user login/signup authentication flows and categorized recipe filtering.',
      'Designed a clean, responsive interface for seamless browsing across desktop and mobile.',
    ],
    githubUrl: 'https://github.com/dhanalakshmi2006-S',
    githubIsPlaceholder: true,
    liveUrl: null,
  },
  {
    id: 'dyslexia-learning-platform',
    title: 'Smart & Engaging Learning Platform for Children with Dyslexia',
    subtitle: 'PERN Stack Assistive EdTech Solution',
    theme: 'edtech',
    technologies: ['PostgreSQL', 'Express.js', 'React.js', 'Node.js', 'AI Integration'],
    summary:
      'An interactive assistive learning platform built on the PERN stack with AI integration to support engaging, accessible education for children with dyslexia.',
    details: [
      'Engineered full-stack architecture using PostgreSQL, Express.js, React.js, and Node.js.',
      'Integrated AI-driven assistance and interactive UI patterns tailored for dyslexic learners.',
      'Focused on readability, supportive visual hierarchy, and engaging assistive learning tools.',
    ],
    githubUrl: 'https://github.com/dhanalakshmi2006-S',
    githubIsPlaceholder: true,
    liveUrl: null,
  },
  {
    id: 'blockchain-ai-donation',
    title: 'Blockchain & AI Donation Platform',
    subtitle: 'Transparent Fund Distribution & ML Prioritization',
    theme: 'blockchain',
    technologies: ['React.js', 'Node.js', 'Ganache', 'Supabase', 'Machine Learning'],
    summary:
      'A transparent donation platform combining local Ethereum blockchain transactions via Ganache with ML-based prioritization for accountable fund distribution.',
    details: [
      'Tracked fund distribution transparently through verifiable blockchain transactions on Ganache.',
      'Incorporated ML-based prioritization to evaluate and surface urgent donation needs.',
      'Connected React.js frontend and Node.js services with Supabase data persistence.',
    ],
    githubUrl: 'https://github.com/dhanalakshmi2006-S',
    githubIsPlaceholder: true,
    liveUrl: null,
  },
];

export const CERTIFICATIONS = [
  {
    title: 'Java Programming',
    issuer: 'Udemy',
    tag: 'Programming Certification',
  },
  {
    title: 'MongoDB',
    issuer: 'MongoDB University',
    tag: 'Database Certification',
  },
  {
    title: 'Infosys Springboard',
    issuer: 'Infosys',
    tag: 'Industry Learning',
  },
];

export const ACHIEVEMENTS = [
  {
    title: 'First Prize — Paper Presentation on Blockchain Technology',
    organization: 'St. Lourdes Engineering College',
    badge: '1st Prize Winner',
    description:
      'Awarded First Prize for presenting technical research and architectural insights on Blockchain Technology.',
  },
  {
    title: 'Special Mention — 8-Hour Hackathon',
    organization: 'Meenakshi Sundararajan College of Engineering',
    badge: 'Special Mention',
    description:
      'Recognized with a Special Mention for rapid ideation, engineering execution, and problem-solving during an intensive 8-hour hackathon.',
  },
];
