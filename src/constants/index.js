export const navLinks = [
  {
    id: 1,
    name: 'Home',
    href: '#home',
  },
  {
    id: 2,
    name: 'About',
    href: '#about',
  },
  {
    id: 3,
    name: 'Work',
    href: '#work',
  },
  {
    id: 4,
    name: 'Contact',
    href: '#contact',
  },
];

export const clientReviews = [
  {
    id: 1,
    name: 'Kajal Narang',
    position: 'SRE at Cimpress',
    img: 'assets/review1.png',
    review:
      'Vanshika is a dedicated developer who approaches challenges with a creative mindset. Her ability to quickly adapt and deliver quality work is impressive.',
  },
  {
    id: 2,
    name: 'Nikhil Narang',
    position: 'Second year Btech Student at DCRUST ',
    img: 'assets/review2.png',
    review:
      'I’ve been working on projects with Vanshika, and she is consistently impressive. She combines strong coding skills with a passion for learning and consistently delivers great results, whether tackling algorithms or development projects.',
  },

];

export const myProjects = [
  {
    title: '3D PORTFOLIO',
    desc: 'Presenting my first project! A journey filled with unexpected twists, a bit of code sorcery, and plenty of "Why on earth is this happening?!" moments. Between refreshing the page a thousand times, dealing with bugs that seemed to multiply like rabbits, and some late-night ice cream therapy, I finally got it to work. It\'s far from perfect, but it’s a step in the right direction — and a reminder that persistence (and a bit of Google-fu) pays off. Here it is — a mix of creativity, code, and just a little chaos.',
    
    
    texture: '/textures/project/project1.mp4',
    logo: '/assets/jsm-logo.png',
    logoStyle: {
      backgroundColor: '#2A1816',
      border: '0.2px solid #36201D',
      boxShadow: '0px 0px 60px 0px #AA3C304D',
    },
    spotlight: '/assets/spotlight1.png',
    tags: [
      {
        id: 1,
        name: 'React.js',
        path: '/assets/react.svg',
      },
      {
        id: 2,
        name: 'TailwindCSS',
        path: 'assets/tailwindcss.png',
      },
      {
        id: 3,
        name: 'TypeScript',
        path: '/assets/typescript.png',
      },
      {
        id: 4,
        name: 'Framer Motion',
        path: '/assets/framer.png',
      },
    ],
  },
  {
    title: 'Uber Clone – RideFlow',
    desc: 'A full-stack Uber clone with separate User & Captain flows, real-time ride tracking via Socket.IO, live Leaflet maps, JWT role-based auth with token blacklisting, and dynamic fare estimation per vehicle type.',
    subdesc: 'Built with React 19, Node.js, Express 5, MongoDB, and Socket.IO — featuring geospatial captain matching, OTP ride verification, and geocoding with server-side caching.',
    href: 'http://50.17.59.55:8080/',
    texture: '/textures/project/project2.mp4',
    logo: '/assets/uber.svg',
    logoStyle: {
      backgroundColor: '#13202F',
      border: '0.2px solid #17293E',
      boxShadow: '0px 0px 60px 0px #2F6DB54D',
    },
    spotlight: '/assets/spotlight2.png',
    tags: [
      {
        id: 1,
        name: 'React.js',
        path: '/assets/react.svg',
      },
      {
        id: 2,
        name: 'TailwindCSS',
        path: 'assets/tailwindcss.png',
      },
      {
        id: 3,
        name: 'JavaScript',
        path: '/assets/javascript.svg',
      },
      {
        id: 4,
        name: 'Git',
        path: '/assets/git.svg',
      },
    ],
  },
  {
    title: 'AI Data Dictionary & SQL Copilot',
    desc: 'An intelligent backend that auto-documents database schemas and enables natural language querying over structured data using RAG with vector embeddings, dynamic SQL generation, and data profiling.',
    subdesc: 'Built with Python, FastAPI, PostgreSQL, pgvector, and Docker — featuring conversational memory, background ingestion pipelines, and Redis/Celery for async task processing.',
    href: 'http://50.17.59.55/login',
    texture: '/textures/project/project3.mp4',
    logo: '/assets/sqlcopilot.svg',
    logoStyle: {
      backgroundColor: '#1A1A2E',
      border: '0.2px solid #252550',
      boxShadow: '0px 0px 60px 0px #6348994D',
    },
    spotlight: '/assets/spotlight3.png',
    tags: [
      {
        id: 1,
        name: 'Python',
        path: '/assets/python.svg',
      },
      {
        id: 2,
        name: 'Docker',
        path: '/assets/docker.svg',
      },
      {
        id: 3,
        name: 'Git',
        path: '/assets/git.svg',
      },
      {
        id: 4,
        name: 'JavaScript',
        path: '/assets/javascript.svg',
      },
    ],
  },
];

export const calculateSizes = (isSmall, isMobile, isTablet) => {
  return {
    deskScale: isSmall ? 0.05 : isMobile ? 0.06 : 0.065,
    deskPosition: isMobile ? [0.5, -4.5, 0] : [0.25, -5.5, 0],
    cubePosition: isSmall ? [4, -5, 0] : isMobile ? [5, -5, 0] : isTablet ? [5, -5, 0] : [9, -5.5, 0],
    reactLogoPosition: isSmall ? [3, 4, 0] : isMobile ? [5, 4, 0] : isTablet ? [5, 4, 0] : [12, 3, 0],
    ringPosition: isSmall ? [-5, 7, 0] : isMobile ? [-10, 10, 0] : isTablet ? [-12, 10, 0] : [-24, 10, 0],
    targetPosition: isSmall ? [-5, -10, -10] : isMobile ? [-9, -10, -10] : isTablet ? [-11, -7, -10] : [-13, -13, -10],
  };
};

export const workExperiences = [
  {
    id: 1,
    name: 'Little Move',
    pos: 'Frontend Developer Intern – UI & Map Interface',
    duration: 'July 2025 – August 2025 | Remote',
    title: "Designed and developed a responsive, user-friendly map interface using React.js and Tailwind CSS. Built static route visualization components for a school tracking dashboard. Improved UI/UX consistency across devices, increasing responsiveness by approximately 45%. Collaborated in a 2-member agile team with regular standups and weekly progress reviews. Contributed to coordinate-based simulation tools to support future GPS and AI integration.",
    icon: '/assets/littlemove.svg',
    animation: 'victory',
    texture: '/textures/project/project1.mp4',
    spotlight: '/assets/spotlight1.png',
    logoStyle: {
      backgroundColor: '#2A1816',
      border: '0.2px solid #36201D',
      boxShadow: '0px 0px 60px 0px #AA3C304D',
    },
    tags: [
      { id: 1, name: 'React.js', path: '/assets/react.svg' },
      { id: 2, name: 'Tailwind CSS', path: '/assets/tailwindcss.png' },
      { id: 3, name: 'Google Maps API', path: '/assets/googlemaps.svg' },
      { id: 4, name: 'JavaScript', path: '/assets/javascript.svg' },
      { id: 5, name: 'Figma', path: '/assets/figma.svg' },
      { id: 6, name: 'Git', path: '/assets/git.svg' },
    ],
  },
];
