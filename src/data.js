// All portfolio content lives here — edit this file to update the site.

export const profile = {
  name: 'Uma Mule',
  firstName: 'Uma',
  lastName: 'Mule',
  roles: [
    'Full-Stack Developer',
    'MERN Stack Engineer',
    'API Designer',
    'Problem Solver',
  ],
  tagline:
    'Full-Stack Software Developer crafting clean, scalable web applications with the MERN stack.',
  summary:
    'Full-Stack Software Developer with hands-on experience in the MERN stack (PostgreSQL, Express.js, React.js, Node.js). Skilled in RESTful API design, relational database management, and building responsive user interfaces. Comfortable working in Agile teams and committed to writing clean, maintainable code.',
  location: 'Chhatrapati Sambhaji Nagar, Maharashtra, India',
  email: 'umule33@gmail.com',
  phone: '+91-7058235717',
  photo: '/profile.jpg', // drop your photo here: public/profile.jpg
  links: {
    linkedin: 'https://www.linkedin.com/in/uma-mule-1a1570280/',
    github: 'https://github.com/umamule',
    leetcode: 'https://leetcode.com/u/umule_/',
    hackerrank: 'https://www.hackerrank.com/profile/umule33',
    resume: '/Uma_Mule_Resume.pdf',
  },
}

export const stats = [
  { value: '2+', label: 'Years Building' },
  { value: '40+', label: 'GitHub Repos' },
  { value: '3', label: 'Certifications' },
  { value: '7.72', label: 'CGPA' },
]

// Marquee strip of technologies
export const techMarquee = [
  'React.js', 'Node.js', 'Express.js', 'PostgreSQL', 'MongoDB',
  'JavaScript', 'TypeScript', 'Java', 'React Native', 'Tailwind CSS',
  'JWT Auth', 'REST APIs', 'Git', 'AWS', 'Google Cloud', 'Agile',
]

export const skills = [
  {
    category: 'Languages',
    icon: '⚡',
    items: ['JavaScript (ES6+)', 'SQL', 'Java'],
  },
  {
    category: 'Frontend',
    icon: '🎨',
    items: ['React.js', 'React Hooks', 'Tailwind CSS', 'CSS3'],
  },
  {
    category: 'Backend',
    icon: '🛠️',
    items: ['Node.js', 'Express.js', 'RESTful APIs', 'JWT Auth'],
  },
  {
    category: 'Databases',
    icon: '🗄️',
    items: ['PostgreSQL', 'MongoDB'],
  },
  {
    category: 'Cloud',
    icon: '☁️',
    items: ['AWS Cloud Foundations', 'Google Cloud'],
  },
  {
    category: 'Tools',
    icon: '🧰',
    items: ['Git', 'GitHub', 'VS Code', 'Agile / Scrum'],
  },
]

export const experience = [
  {
    role: 'MERN Stack Developer Intern',
    company: 'Devanta Tech',
    period: 'Feb 2026 – Present',
    mode: 'On-site',
    certificate: '/DevantaCertification.jpg',
    points: [
      'Build and maintain scalable full-stack web applications using PostgreSQL, Express.js, React.js, and Node.js.',
      'Design and implement RESTful APIs with secure authentication, converting business requirements into reliable backend logic.',
      'Collaborate in Agile sprints — sprint planning, code reviews, and retrospectives — while upholding clean coding standards.',
    ],
  },
  {
    role: 'Full Stack Developer Intern',
    company: 'Farmeseasy',
    period: 'May 2025 – Feb 2026',
    mode: 'Hybrid',
    certificate: '/FarmeasyCertification.jpg',
    points: [
      'Engineered and optimized RESTful APIs and database queries in Node.js, Express.js, and PostgreSQL, measurably improving platform response times.',
      'Delivered features across Agile sprints, handling debugging, peer code reviews, and Git-based deployments.',
      'Integrated third-party APIs and resolved production issues, ensuring platform stability throughout the engagement.',
    ],
  },
]

// Project categories used by the filter tabs
export const projectFilters = ['All', 'Full-Stack', 'Frontend', 'Mobile', 'ML']

export const projects = [
  {
    title: 'Google Drive Clone',
    icon: '🗂️',
    type: 'Full-Stack',
    featured: true,
    period: 'May 2025 – Aug 2025',
    description:
      'A full-stack file management application replicating core Google Drive features — built end to end.',
    points: [
      'Secure authentication with folder create, rename, delete and a trash / restore workflow.',
      'Clean, responsive UI built with React Hooks for an intuitive experience across devices.',
    ],
    stack: ['React.js', 'Node.js', 'Express.js', 'PostgreSQL'],
    github: 'https://github.com/umamule/DriveClone',
    live: null,
    accent: '#6366f1',
  },
  {
    title: 'Weather Application',
    icon: '⛅',
    type: 'Frontend',
    period: 'React.js',
    description:
      'A sleek weather app that fetches live conditions for any city through a third-party weather API.',
    points: [
      'Real-time weather data with a clean, responsive React interface.',
      'API integration with graceful loading and error states.',
    ],
    stack: ['React.js', 'REST API', 'CSS3'],
    github: 'https://github.com/umamule/WeatherApplication',
    live: 'https://weather-application-blue-pi.vercel.app',
    accent: '#22d3ee',
  },
  {
    title: 'Spotify Clone',
    icon: '🎵',
    type: 'Mobile',
    period: 'React Native',
    description:
      'A mobile music-streaming UI clone of Spotify, built with React Native and TypeScript.',
    points: [
      'Pixel-aware recreation of Spotify’s core browsing experience.',
      'Component-driven architecture with reusable, typed UI building blocks.',
    ],
    stack: ['React Native', 'TypeScript'],
    github: 'https://github.com/umamule/spotify',
    live: 'https://spotify-theta-nine.vercel.app',
    accent: '#34d399',
  },
  {
    title: 'Zerodha Clone',
    icon: '📈',
    type: 'Frontend',
    period: 'React · SCSS',
    description:
      'A front-end clone of the Zerodha trading platform landing & dashboard experience.',
    points: [
      'Faithful layout and styling using SCSS and a modular component structure.',
      'Responsive marketing pages and a clean dashboard shell.',
    ],
    stack: ['React.js', 'SCSS'],
    github: 'https://github.com/umamule/ZerodhaClone',
    live: null,
    accent: '#ec4899',
  },
  {
    title: 'Admin Dashboard',
    icon: '📊',
    type: 'Frontend',
    period: 'React.js',
    description:
      'A reusable admin dashboard with data tables, charts and management views.',
    points: [
      'Modular, component-based layout designed for scalability.',
      'Clean data visualisations and management-friendly UI patterns.',
    ],
    stack: ['React.js', 'JavaScript', 'CSS3'],
    github: 'https://github.com/umamule/AdminDashboard',
    live: null,
    accent: '#f59e0b',
  },
  {
    title: 'Movie Recommendation',
    icon: '🎬',
    type: 'ML',
    period: 'Python',
    description:
      'A content-based movie recommendation system built in a Python / Jupyter workflow.',
    points: [
      'Recommends similar titles using feature similarity on movie metadata.',
      'Data exploration and modelling in a reproducible notebook.',
    ],
    stack: ['Python', 'Jupyter', 'scikit-learn'],
    github: 'https://github.com/umamule/movie_recommandation',
    live: null,
    accent: '#8b5cf6',
  },
]

export const education = {
  degree: 'Bachelor of Technology — Computer Science',
  school: 'Deogiri Institute of Engineering and Management Studies (DIEMS)',
  period: 'Sep 2022 – Sep 2026',
  cgpa: '7.72',
}

// Link to the full certificate folder (Google Drive)
export const certFolder =
  'https://drive.google.com/drive/folders/1grCyceAxgTgy7LZort0D5uQhVYuJ27hb?usp=sharing'

// Curated certificates (full collection lives in the Drive folder above)
export const certifications = [
  {
    name: 'MERN Stack Developer Internship',
    issuer: 'Devanta Tech',
    icon: '💼',
    image: '/DevantaCertification.jpg',
  },
  { name: 'AWS Academy Cloud Foundations', issuer: 'AWS Academy', icon: '☁️' },
  { name: 'AWS Academy: Introduction to Cloud', issuer: 'AWS Academy', icon: '☁️' },
  { name: 'Google Cloud Career Launchpad', issuer: 'Google Cloud', icon: '🌩️' },
  { name: 'Google Solution Challenge', issuer: 'Google · Hack2skill', icon: '🏆' },
  { name: 'Frontend Developer — React', issuer: 'Certification', icon: '⚛️' },
  { name: 'Generative AI', issuer: 'Certification', icon: '🤖' },
  { name: 'Enterprise Data Science', issuer: 'IBM', icon: '📊' },
  { name: 'Journey to Cloud', issuer: 'IBM', icon: '🚀' },
  { name: 'Android Development', issuer: 'Certification', icon: '📱' },
  { name: 'Java', issuer: 'HackerRank', icon: '☕' },
  { name: 'Data Science Internship (30 Days)', issuer: 'Internship', icon: '📈' },
  { name: 'Excel', issuer: 'Coursera', icon: '📗' },
]

// Competitive coding & dev profiles
export const codingProfiles = [
  {
    name: 'LeetCode',
    handle: 'umule_',
    url: 'https://leetcode.com/u/umule_/',
    icon: '🧩',
    desc: 'Solving DSA & problem-solving challenges',
  },
  {
    name: 'HackerRank',
    handle: 'umule33',
    url: 'https://www.hackerrank.com/profile/umule33',
    icon: '💚',
    desc: 'Certified in Java · problem solving',
  },
  {
    name: 'GitHub',
    handle: 'umamule',
    url: 'https://github.com/umamule',
    icon: '🐙',
    desc: '40+ repositories & open-source projects',
  },
]

export const languages = [
  { name: 'English', level: 'Professional' },
  { name: 'Marathi', level: 'Native' },
  { name: 'Hindi', level: 'Fluent' },
]
