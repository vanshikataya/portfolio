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
    title: 'Real-Time Chat App',
    desc: 'A full-stack real-time messaging application with instant message delivery, online presence indicators, and a sleek dark-themed interface. Built to handle concurrent users seamlessly with WebSocket connections.',
    subdesc: 'Developed using React, Node.js, Socket.io, and MongoDB — this project sharpened my skills in real-time communication, state management, and building scalable backend architectures.',
    href: 'https://www.example.com',
    texture: '/textures/project/project2.mp4',
    logo: '/assets/project-logo2.png',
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
    title: 'AI Image Generator',
    desc: 'An AI-powered image generation tool that transforms text prompts into stunning visuals. Features a gallery of community creations, prompt suggestions, and one-click download functionality.',
    subdesc: 'Built with React, TailwindCSS, and integrated with the OpenAI DALL-E API — this project was a deep dive into working with AI APIs, handling async operations, and creating intuitive creative tools.',
    href: 'https://www.example.com',
    texture: '/textures/project/project3.mp4',
    logo: '/assets/project-logo3.png',
    logoStyle: {
      backgroundColor: '#1A1A2E',
      border: '0.2px solid #252550',
      boxShadow: '0px 0px 60px 0px #6348994D',
    },
    spotlight: '/assets/spotlight3.png',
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
