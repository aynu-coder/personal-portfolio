import { publicImage } from '@/utils/publicImage';

export interface Project {
  title: string;
  description: string;
  technologies: string[];
  githubUrl: string;
  liveUrl: string | null;
  images: string[];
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

export interface Certificate {
  title: string;
  description: string;
  issuer?: string;
  date?: string;
  image?: string;
  credentialUrl?: string;
}

export const certificates: Certificate[] = [
  {
    title: 'First Place — Venture Meda Health Tech Innovation Hackathon',
    description:
      'Our team built a website to help hospitals coordinate patient transfers.',
    date: '10 Nov 2026',
    image: publicImage('/images/portfolio/certificates/photo_2026-12-13_07-51-48.jpg'),
  },
];

export const projects: Project[] = [
  {
    title: 'Hospitality Management System',
    description:
      'A hotel and restaurant platform for reservations, sales, stock, and daily operations.',
    technologies: ['React', 'TypeScript', 'Vite', 'Tailwind CSS'],
    githubUrl: 'https://github.com/aynu-coder/Service-and-hospitality-management',
    liveUrl: 'https://service-and-hospitality-management.vercel.app',
    images: [
      publicImage('/images/portfolio/software/hospitallity%20management%201.webp'),
      publicImage('/images/portfolio/software/hospitallity%20management%202.webp'),
    ],
    category: 'Hospitality',
  },
  {
    title: 'HerCircle Social Media',
    description:
      'A social platform for sharing posts, connecting with people, and managing profiles.',
    technologies: ['Node.js', 'Express', 'MongoDB', 'JavaScript'],
    githubUrl: 'https://github.com/aynu-coder/social-media-platform',
    liveUrl: 'https://social-media-platform-theta-six.vercel.app',
    images: [
      publicImage('/images/portfolio/software/hercircle%20social%20midea%201.webp'),
      publicImage('/images/portfolio/software/hercircle%20social%20midea%202.webp'),
    ],
    category: 'Social Media',
  },
  {
    title: 'AgriFlow Ethiopia',
    description:
      'A field dashboard that uses soil, rainfall, and crop data to support irrigation planning. Recommendations are simulation-only.',
    technologies: ['React', 'TypeScript', 'FastAPI', 'Python'],
    githubUrl: 'https://github.com/aynu-coder/Agri-Flow-Ethiopia',
    liveUrl: null,
    images: [
      publicImage('/images/portfolio/software/agriflow%20ethiopia%201.webp'),
      publicImage('/images/portfolio/software/agriflow%20ethiopia%202.webp'),
    ],
    category: 'AgriTech',
  },
  {
    title: 'Ethiopian Travel Planner',
    description:
      'Browse Ethiopian destinations, estimate trip costs, and plan an itinerary.',
    technologies: ['PHP', 'MySQL', 'JavaScript', 'HTML', 'CSS'],
    githubUrl: 'https://github.com/aynu-coder/Travel-planner-',
    liveUrl: 'https://travel-planner-aynucoder.vercel.app',
    images: [
      publicImage('/images/portfolio/software/travel%20planer%201.webp'),
      publicImage('/images/portfolio/software/travel%20palner%202.webp'),
    ],
    category: 'Travel',
  },
  {
    title: 'Online Shopping Platform',
    description:
      'A simple online store to browse products, manage a cart, and place orders.',
    technologies: ['Node.js', 'Express', 'MongoDB', 'JavaScript'],
    githubUrl: 'https://github.com/aynu-coder/online-shopping-platform',
    liveUrl: null,
    images: [
      publicImage('/images/portfolio/software/online%20shopping%201.webp'),
      publicImage('/images/portfolio/software/online%20shopping%202.webp'),
      publicImage('/images/portfolio/software/Screenshot%202026-12-12%20233403.webp'),
    ],
    category: 'E-Commerce',
  },
];

export const creativeWorks: CreativeWork[] = [
  {
    title: 'BRAVO Logo',
    category: 'Logo Design',
    description: 'A bold logo about growth, vision, and moving forward.',
    images: [
      publicImage('/images/portfolio/design/bravo1.png'),
      publicImage('/images/portfolio/design/bravo2.jpg'),
    ],
    behanceUrl: 'https://www.behance.net/aynuaynu1',
  },
  {
    title: 'Ethio Green Organic Fertilizer',
    category: 'Packaging & Sticker Design',
    description:
      'Fresh green packaging and labels for an organic fertilizer brand.',
    images: [
      publicImage('/images/portfolio/design/ethio%20green1.jpg'),
      publicImage('/images/portfolio/design/ethio%20green%202.webp'),
    ],
    behanceUrl: 'https://www.behance.net/aynuaynu1',
  },
  {
    title: 'Bridgeport Consulting Logo',
    category: 'Logo Design',
    description: 'A modern B and E logo about connection and business growth.',
    images: [
      publicImage('/images/portfolio/design/bridgeport1.png'),
      publicImage('/images/portfolio/design/bridgeeport2.jpg'),
    ],
    behanceUrl: 'https://www.behance.net/aynuaynu1',
  },
  {
    title: 'Plocolo Book Cover',
    category: 'Book Cover Design',
    description: 'A colorful book cover celebrating creativity and young readers.',
    images: [
      publicImage('/images/portfolio/design/plocolo.jpg'),
      publicImage('/images/portfolio/design/plocolo2.webp'),
    ],
    behanceUrl: 'https://www.behance.net/aynuaynu1',
  },
  {
    title: 'FZ Advert',
    category: 'Advertising & Branding',
    description: 'A bold black-and-gold identity for an advertising brand.',
    images: [
      publicImage('/images/portfolio/design/fz%20advert1.jpg'),
      publicImage('/images/portfolio/design/fz%20advert%202.jpg'),
    ],
    behanceUrl: 'https://www.behance.net/aynuaynu1',
  },
  {
    title: 'LELACON Logo',
    category: 'Logo Design',
    description: 'A strong construction logo inspired by structure and progress.',
    images: [
      publicImage('/images/portfolio/design/lelancon1.png'),
      publicImage('/images/portfolio/design/lelancon2.webp'),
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
