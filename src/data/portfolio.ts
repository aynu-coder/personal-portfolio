export interface Project {
  title: string;
  description: string;
  features: string[];
  technologies: string[];
  contribution: string;
  githubUrl: string;
  liveUrl: string | null;
  screenshotHint: string;
  category: string;
}

export interface CreativeWork {
  title: string;
  category: string;
  description: string;
  images: string[];
  imageHint?: string;
  behanceUrl: string;
}

export const projects: Project[] = [
  {
    title: 'Ethiopian Travel Planner',
    description:
      'A web-based travel planning system for exploring Ethiopian destinations, estimating travel costs in Birr, and planning trips interactively. Built as a Web Design course project without any frontend frameworks.',
    features: [
      'Browse 6 popular Ethiopian destinations with images and details',
      'Add destinations to a personal travel plan via session-based cart',
      'Automatic cost calculation in Ethiopian Birr (ETB)',
      'Contact form with server-side handling',
      'Fully responsive across desktop, tablet, and mobile',
    ],
    technologies: ['PHP', 'MySQL', 'JavaScript', 'HTML5', 'CSS3'],
    contribution:
      'Sole developer — designed the database schema, built the PHP backend API, wrote all frontend HTML/CSS/JS, and implemented the cost calculation logic.',
    githubUrl: 'https://github.com/aynu-coder/Travel-planner-',
    liveUrl: null,
    screenshotHint: 'Screenshot of the Ethiopian Travel Planner homepage showing destination cards and the trip planner interface',
    category: 'Full-stack Web App',
  },
  {
    title: 'Project Management Tool',
    description:
      'A modern collaborative project management web application with JWT-based authentication, built as a CodeAlpha internship project.',
    features: [
      'User authentication with JWT tokens',
      'Create and manage projects',
      'Task assignment and tracking',
      'Collaborative team workflows',
      'RESTful API backend with Express',
    ],
    technologies: ['React', 'Node.js', 'Express', 'MongoDB', 'JWT'],
    contribution:
      'Built the full-stack application — developed the React frontend, Express REST API, MongoDB data models, and JWT authentication flow.',
    githubUrl: 'https://github.com/aynu-coder/Code-Alpha-_Projects-Management-Tool-',
    liveUrl: null,
    screenshotHint: 'Screenshot of the Project Management Tool dashboard showing project cards and task lists',
    category: 'Full-stack Web App',
  },
  {
    title: 'Social Media Platform',
    description:
      'A social media web application where users can create posts, interact with other users, and manage profiles. Built during a CodeAlpha internship.',
    features: [
      'User registration and login with JWT authentication',
      'Create, edit, and delete posts',
      'User profiles with avatars',
      'Social interaction between users',
      'Responsive feed layout',
    ],
    technologies: ['React', 'Node.js', 'Express', 'MongoDB'],
    contribution:
      'Full-stack development — implemented authentication, post CRUD operations, user profiles, and the social interaction features.',
    githubUrl: 'https://github.com/aynu-coder/code-Alpha--Social-Media-Platform',
    liveUrl: null,
    screenshotHint: 'Screenshot of the Social Media Platform showing a user feed with posts and profile sidebar',
    category: 'Full-stack Web App',
  },
  {
    title: 'E-Commerce Site',
    description:
      'An e-commerce web application with product browsing, shopping cart, and checkout flow. Developed as part of the CodeAlpha internship program.',
    features: [
      'Product catalog with categories',
      'Shopping cart functionality',
      'Checkout flow',
      'Product search and filtering',
      'Responsive design',
    ],
    technologies: ['React', 'Node.js', 'Express', 'MongoDB'],
    contribution:
      'Built the complete e-commerce flow — product display, cart management, and checkout integration.',
    githubUrl: 'https://github.com/aynu-coder/Code-Alpha_-e-commence-site',
    liveUrl: null,
    screenshotHint: 'Screenshot of the E-Commerce site showing product grid with cart sidebar',
    category: 'Full-stack Web App',
  },
  {
    title: 'Basic AI Chatbot',
    description:
      'An artificial intelligence chatbot built to demonstrate natural language processing concepts and conversational interaction patterns.',
    features: [
      'Conversational interaction interface',
      'Natural language input processing',
      'Response generation logic',
      'Chat history display',
    ],
    technologies: ['Python', 'NLP'],
    contribution:
      'Implemented the chatbot logic and natural language processing pipeline as a learning project.',
    githubUrl: 'https://github.com/aynu-coder/Basic-Artificial-Intelligence-Chatbot',
    liveUrl: null,
    screenshotHint: 'Screenshot of the AI Chatbot showing a chat interface with message history',
    category: 'AI / Machine Learning',
  },
  {
    title: 'Coffee House Website',
    description:
      'A website designed for coffee houses featuring a modern, inviting layout with menu display, about section, and contact information.',
    features: [
      'Responsive landing page',
      'Menu showcase section',
      'About and story section',
      'Contact information display',
      'Modern, warm visual design',
    ],
    technologies: ['HTML5', 'CSS3', 'JavaScript'],
    contribution:
      'Designed and built the entire front-end — layout, styling, and interactivity.',
    githubUrl: 'https://github.com/aynu-coder/website-for-coffee-houses-',
    liveUrl: null,
    screenshotHint: 'Screenshot of the Coffee House website showing the hero section and menu layout',
    category: 'Frontend',
  },
];

export const creativeWorks: CreativeWork[] = [
  {
    title: 'BRAVO Logo',
    category: 'Logo Design',
    description:
      'The BRAVO logo represents growth, vision, and forward movement. Its bold geometric mark supports the message “Build Bold Beyond,” expressing innovation and continuous progress.',
    images: [
      '/images/portfolio/design/bravo1.png',
      '/images/portfolio/design/bravo2.jpg',
    ],
    behanceUrl: 'https://www.behance.net/aynuaynu1',
  },
  {
    title: 'Ethio Green Organic Fertilizer',
    category: 'Packaging & Sticker Design',
    description:
      'Packaging and label concepts for Ethio Green organic fertilizer. A fresh green palette, plant imagery, and a natural seal communicate sustainable growing, with the brand identity carried across multiple package formats.',
    images: [
      '/images/portfolio/design/Ethio%20green1.jpg',
      '/images/portfolio/design/ethio%20green%202.png',
    ],
    behanceUrl: 'https://www.behance.net/aynuaynu1',
  },
  {
    title: 'Bridgeport Consulting Logo',
    category: 'Logo Design',
    description:
      'A modern logo combining “B” and “E” to represent connection and strategic alignment. The design reflects Bridgeport’s goal of bridging gaps and driving business growth.',
    images: [
      '/images/portfolio/design/bridgeport1.png',
      '/images/portfolio/design/bridgeeport2.jpg',
    ],
    behanceUrl: 'https://www.behance.net/aynuaynu1',
  },
  {
    title: 'Plocolo Book Cover',
    category: 'Book Cover Design',
    description:
      'A vibrant book cover concept combining expressive imagery and brush-inspired elements to celebrate creativity and encourage young readers’ self-expression.',
    images: [
      '/images/portfolio/design/plocolo.jpg',
      '/images/portfolio/design/plocolo2.png',
    ],
    behanceUrl: 'https://www.behance.net/aynuaynu1',
  },
  {
    title: 'FZ Advert',
    category: 'Advertising & Branding',
    description:
      'A distinctive visual identity for FZ Advert, pairing a black-and-gold palette with a prominent emblem and clear contact details to create a polished, memorable presentation.',
    images: [
      '/images/portfolio/design/fz%20advert1.jpg',
      '/images/portfolio/design/fz%20advert%202.jpg',
    ],
    behanceUrl: 'https://www.behance.net/aynuaynu1',
  },
  {
    title: 'LELACON Logo',
    category: 'Logo Design',
    description:
      'The LELACON logo expresses strength, structure, and progress in construction. Its architectural “L” symbol and directional forms suggest forward movement, while bold yellow brings energy and visibility.',
    images: [
      '/images/portfolio/design/lelancon1.png',
      '/images/portfolio/design/lelancon2.png',
    ],
    behanceUrl: 'https://www.behance.net/aynuaynu1',
  },
];

export const skills = {
  languages: ['JavaScript', 'Python', 'Java', 'C', 'C++', 'PHP', 'SQL'],
  frontend: ['React', 'HTML5', 'CSS3', 'Tailwind CSS', 'Responsive Design'],
  backend: ['Node.js', 'Express', 'REST APIs', 'MySQL', 'MongoDB'],
  tools: ['Git', 'GitHub', 'Figma', 'Adobe Photoshop', 'Adobe Illustrator'],
  design: ['Branding', 'Logo Design', 'Print Design', 'Typography', 'Video Editing'],
};
