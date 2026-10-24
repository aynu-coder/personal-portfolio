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
  imageHint: string;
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
    title: 'Brand Identity Design',
    category: 'Branding',
    description: 'Complete brand identity system including logo design, color palette, and typography guidelines.',
    imageHint: 'Brand identity mockup showing logo, color palette, and typography on a clean background',
    behanceUrl: 'https://www.behance.net/aynuaynu1',
  },
  {
    title: 'Logo Design Collection',
    category: 'Logo Design',
    description: 'A series of custom logo designs created for various clients and personal projects.',
    imageHint: 'Collection of logo designs displayed on a grid background',
    behanceUrl: 'https://www.behance.net/aynuaynu1',
  },
  {
    title: 'Book Cover Design',
    category: 'Print Design',
    description: 'Book cover design project featuring custom typography and illustration work.',
    imageHint: 'Book cover design mockup showing front cover with typography and illustration',
    behanceUrl: 'https://www.behance.net/aynuaynu1',
  },
  {
    title: 'Business Card Design',
    category: 'Print Design',
    description: 'Professional business card design with modern layout, typography, and print-ready specifications.',
    imageHint: 'Business card design mockup showing front and back on a textured surface',
    behanceUrl: 'https://www.behance.net/aynuaynu1',
  },
  {
    title: 'Advertising Graphics',
    category: 'Advertising',
    description: 'Promotional advertising graphics created for social media campaigns and print materials.',
    imageHint: 'Advertising graphic design showing promotional poster with bold typography and imagery',
    behanceUrl: 'https://www.behance.net/aynuaynu1',
  },
  {
    title: 'Poster Design Series',
    category: 'Print Design',
    description: 'Creative poster series exploring visual communication through composition and color.',
    imageHint: 'Poster design displayed on a wall showing bold visual composition',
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
