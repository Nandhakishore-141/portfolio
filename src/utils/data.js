// Portfolio data — updated with authentic project and personal details
export const personalData = {
  name: 'Nandhakishore L',
  firstName: 'Nandhakishore',
  role: 'Full-Stack & Mobile App Developer',
  tagline: 'Building scalable web applications and fluid cross-platform mobile apps with React, React Native, and modern APIs.',
  heroLabel: 'FULL STACK & MOBILE DEVELOPER',
  techStack: ['React', 'React Native', 'Node.js', 'Express.js', 'MySQL', 'JavaScript'],
  email: 'l.nandhakishore141@gmail.com',
  phone: '+91 9363731804',
  location: 'Tiruppur, Tamil Nadu',
  github: 'https://github.com/Nandhakishore-141',
  linkedin: 'https://www.linkedin.com/in/nandhakishore-l',
  resumeLink: '/Nandhakishore_Resume.pdf',
  education: [
    {
      institution: 'Bannari Amman Institute of Technology',
      location: 'Erode, Tamil Nadu',
      degree: 'B.Tech in Artificial Intelligence & Data Science (AIDS)',
      period: '2025 — 2029'
    },
    {
      institution: 'Vivekanandha Vidyalaya',
      location: 'Tiruppur, Tamil Nadu',
      degree: 'Higher Secondary (Computer Science Stream)',
      period: 'Completed 2025'
    }
  ],
  aboutText: [
    "I'm an aspiring Full-Stack and Mobile App Developer pursuing my B.Tech in Artificial Intelligence & Data Science at Bannari Amman Institute of Technology (2025–2029). I build high-performance web systems and fluid cross-platform mobile apps with the MERN stack and React Native.",
    "From solo-engineering award-winning solutions like FarmToHome (6th Place in Smart India Hackathon problem statement) to architecting multi-platform management tools like BuildFlow and real-time canvas games, I focus on clean architecture, responsive performance, and high-ownership engineering.",
    "Driven by continuous learning, I actively explore applied AI, LLM feature integrations, and scalable full-stack architectures while seeking high-impact software engineering opportunities."
  ],
  stats: [
    { number: '6th', label: 'Hackathon Rank (SIH)' },
    { number: '5+', label: 'Shipped Projects' },
    { number: '2', label: 'Platforms (Web & Mobile)' },
    { number: '100%', label: 'Solo Project Ownership' }
  ]
};

export const projects = [
  {
    id: 1,
    number: '01',
    badge: 'FEATURED MAIN PROJECT',
    title: 'BuildFlow',
    subtitle: 'Construction Workflow & Project Management Platform',
    description: 'An enterprise-grade construction project management platform built to bridge the gap between job sites and project directors. Provides real-time milestone planning, blueprint task annotations, workforce tracking, and cross-platform accessibility designed for both office workstations and mobile field crews.',
    tech: ['React', 'React Native', 'JavaScript', 'TypeScript', 'Node.js', 'CSS3'],
    link: 'https://build-flow-gilt.vercel.app/',
    github: 'https://github.com/Nandhakishore-141/BuildFlow',
    isMain: true
  },
  {
    id: 2,
    number: '02',
    badge: '🏆 HACKATHON WINNER — 6TH PLACE (SOLO)',
    title: 'Farm to Home',
    subtitle: 'Direct Farmer-to-Consumer Marketplace',
    description: 'Award-winning direct agricultural commerce solution engineered independently for a Smart India Hackathon (SIH) problem statement. Eliminates exploitative middlemen by connecting regional farmers directly with consumers. Features transparent pricing, dynamic harvest listings, and custom REST APIs for order flow and inventory tracking.',
    tech: ['React.js', 'Node.js', 'Express.js', 'MySQL', 'REST APIs'],
    link: 'https://github.com/Nandhakishore-141/FarmToHome',
    github: 'https://github.com/Nandhakishore-141/FarmToHome',
    isHackathon: true
  },
  {
    id: 3,
    number: '03',
    badge: 'SIDE PROJECT',
    title: 'Gravity Flipper',
    subtitle: '2D Physics & Obstacle Dodging Web Game',
    description: 'An arcade-style web game where players invert gravitational orientation on the fly to navigate intricate hazard fields. Implements modular level progression, reactive state handling, and collision physics on HTML5 canvas.',
    tech: ['React.js', 'Node.js', 'JavaScript', 'HTML5 Canvas', 'CSS3'],
    link: 'https://gravity-flipper.vercel.app',
    github: 'https://github.com/Nandhakishore-141/gravityFlipper',
    isSideProduct: true
  }
];

export const experience = [
  {
    id: 1,
    role: 'Solo Developer & 6th Place Winner',
    company: 'Smart India Hackathon (SIH) Solution — FarmToHome',
    period: '2026',
    tag: 'Hackathon Award',
    description: [
      'Engineered an end-to-end direct farmer-to-consumer digital marketplace solving agricultural supply chain bottlenecks.',
      'Designed and coded the entire React frontend and Node.js / Express backend with MySQL database integration.',
      'Secured 6th place by delivering real-time produce listings, transparent market pricing, and automated order routing.',
      'Demonstrated high ownership and rapid end-to-end prototyping under strict competitive deadlines.'
    ]
  },
  {
    id: 2,
    role: 'Full-Stack & Mobile Developer (Project Lead)',
    company: 'Independent Engineering & Product Development',
    period: '2024 — Present',
    tag: 'Engineering',
    description: [
      'Architected BuildFlow, a construction management tool spanning responsive web dashboards and mobile site interfaces.',
      'Built native-quality mobile interfaces with React Native and modern reactive state management patterns.',
      'Developed interactive web experiences including Gravity Flipper leveraging HTML5 Canvas and physics.',
      'Practiced clean modular architecture, Git version control workflows, and cloud deployments on Vercel.'
    ]
  },
  {
    id: 3,
    role: 'B.Tech Student in Artificial Intelligence & Data Science',
    company: 'Bannari Amman Institute of Technology, Erode',
    period: '2025 — 2029',
    tag: 'Education',
    description: [
      'Pursuing rigorous coursework in Data Structures, Algorithms, Problem Solving, and Artificial Intelligence.',
      'Focusing on applied AI integration, LLM prompt engineering, and modern web application scalability.',
      'Actively collaborating with peers on hackathons, tech symposiums, and engineering coding challenges.'
    ]
  }
];

export const skills = {
  fullstack: {
    title: 'Full-Stack Development',
    items: ['JavaScript (ES6+)', 'React.js', 'Node.js', 'Express.js', 'MySQL', 'REST API Design', 'HTML5', 'CSS3', 'Git / GitHub']
  },
  mobile: {
    title: 'Mobile App Development',
    items: ['React Native', 'Cross-Platform Dev', 'Mobile UI/UX', 'Component Architecture', 'Navigation', 'Device APIs']
  },
  ai: {
    title: 'AI & Data Science',
    items: ['Artificial Intelligence', 'Data Science', 'OpenAI API', 'Prompt Engineering', 'AI Feature Integration']
  },
  core: {
    title: 'Core Competencies',
    items: ['Data Structures & Algorithms', 'Problem Solving', 'API Integration', 'Agile Collaboration', 'Vercel Deployment']
  }
};

export const navLinks = [
  { label: 'Home', href: '#home', number: '01' },
  { label: 'About', href: '#about', number: '02' },
  { label: 'Projects', href: '#projects', number: '03' },
  { label: 'Experience', href: '#experience', number: '04' },
  { label: 'Skills', href: '#skills', number: '05' },
  { label: 'Contact / Resume', href: '#contact', number: '06' }
];
