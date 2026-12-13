
export const projects = [
  {
    number: '01',
    category: 'FRONTEND DEVELOPMENT',
    name: 'Component Corner',
    image: '/images/Component-Corner.png',
    featured: true,
    description:
      'A PC component shopping application built with React. The application allows users to browse computer hardware, create accounts, and manage a shopping cart.',
    technologies: [
      'React',
      'JavaScript',
      'Firebase',
      'Vite',
      'CSS',
      'Vercel',
    ],
    features: [
      'Browse computer hardware and product information',
      'Register and log in using Firebase Authentication',
      'Add and remove products from a shopping cart',
      'Convert displayed prices using an exchange-rate API',
    ],
    demo: 'https://ad2w11.vercel.app/',
    github: 'https://github.com/JebDaGod/AD2W11',
  },
  {
    number: '02',
    category: 'BACKEND DEVELOPMENT',
    name: 'Backend API',
    image: null,
    featured: false,
    description:
      'A REST API developed to manage users, projects, and tasks. This project focuses on server-side development, database operations, and testing.',
    technologies: [
      'Node.js',
      'Express',
      'Sequelize',
      'SQLite',
      'Jest',
    ],
    features: [
      'CRUD operations for users, projects, and tasks',
      'Database models and relationships',
      'Middleware for request handling',
      'Automated API testing',
    ],
    demo: '',
    github: '',
  },
  {
    number: '03',
    category: 'APPLICATION DEVELOPMENT',
    name: 'Skill Swap',
    image: null,
    featured: false,
    description:
      'A student-focused platform concept designed to help students and recent graduates exchange skills, find learning opportunities, and connect with others.',
    technologies: [
      'JavaScript',
      'React',
      'API Integration',
    ],
    features: [
      'Student profiles and skill listings',
      'Search and filter opportunities',
      'Skill-sharing requests and connections',
    ],
    demo: '',
    github: '',
  },
]
