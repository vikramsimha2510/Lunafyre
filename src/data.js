// Default data for LunaFyre - fallback when localStorage is empty

const defaultData = {
  projects: [
    {
      id: 'proj-1',
      title: 'Nebula Commerce',
      category: 'Web',
      description: 'A next-gen e-commerce platform with AI-powered recommendations and immersive 3D product views.',
      color: '#FF4D00',
      link: '#',
      featured: true
    },
    {
      id: 'proj-2',
      title: 'Stellar Identity',
      category: 'Branding',
      description: 'Complete brand system for a fintech startup, including logo, guidelines, and motion assets.',
      color: '#7B61FF',
      link: '#',
      featured: true
    },
    {
      id: 'proj-3',
      title: 'Cosmos SaaS',
      category: 'Products',
      description: 'Enterprise dashboard with real-time analytics, built for scale and performance.',
      color: '#FFB800',
      link: '#',
      featured: true
    },
    {
      id: 'proj-4',
      title: 'Eclipse Mobile',
      category: 'Web',
      description: 'Progressive web app with offline-first architecture and native-like interactions.',
      color: '#00D9FF',
      link: '#',
      featured: false
    },
    {
      id: 'proj-5',
      title: 'Aurora Brand',
      category: 'Branding',
      description: 'Visual identity for a creative agency, featuring dynamic logo system and brand animations.',
      color: '#FF006E',
      link: '#',
      featured: false
    },
    {
      id: 'proj-6',
      title: 'Quantum Platform',
      category: 'Products',
      description: 'AI-powered content creation tool with intuitive interface and powerful automation.',
      color: '#8338EC',
      link: '#',
      featured: false
    }
  ],
  posts: [
    {
      id: 'post-1',
      title: 'The Future of Web Design: Beyond Flat and Skeuomorphic',
      category: 'Design',
      excerpt: 'Exploring the emerging design paradigms that blend physical and digital aesthetics in ways we\'ve never seen before.',
      date: '2026-04-15',
      readTime: '8 min'
    },
    {
      id: 'post-2',
      title: 'Building for Performance: Our Sub-Second Load Time Strategy',
      category: 'Dev',
      excerpt: 'How we achieve blazing-fast load times without sacrificing rich interactions and visual appeal.',
      date: '2026-04-10',
      readTime: '12 min'
    },
    {
      id: 'post-3',
      title: 'Brand Strategy in the Age of AI',
      category: 'Strategy',
      excerpt: 'Why human-centered brand storytelling matters more than ever in an AI-saturated market.',
      date: '2026-04-05',
      readTime: '10 min'
    },
    {
      id: 'post-4',
      title: 'Micro-Interactions That Convert',
      category: 'Design',
      excerpt: 'The psychology behind delightful UI animations and how they drive user engagement.',
      date: '2026-03-28',
      readTime: '6 min'
    },
    {
      id: 'post-5',
      title: 'Headless CMS: When and Why',
      category: 'Dev',
      excerpt: 'A practical guide to choosing between traditional and headless content management systems.',
      date: '2026-03-20',
      readTime: '9 min'
    },
    {
      id: 'post-6',
      title: 'Pricing Digital Products: A Founder\'s Guide',
      category: 'Strategy',
      excerpt: 'How to price your digital product based on value, not hours, and communicate it confidently.',
      date: '2026-03-15',
      readTime: '11 min'
    }
  ],
  settings: {
    heroHeadline: 'We Build Digital Worlds That Convert.',
    heroSubheadline: 'LunaFyre crafts high-performance web experiences, brand systems, and digital products for founders who refuse to blend in.',
    comingSoon: {}
  }
};

// LocalStorage keys
const STORAGE_KEYS = {
  projects: 'lunafyre_projects',
  posts: 'lunafyre_posts',
  settings: 'lunafyre_settings'
};

// Get data with localStorage fallback
export function getData() {
  try {
    const projects = JSON.parse(localStorage.getItem(STORAGE_KEYS.projects)) || defaultData.projects;
    const posts = JSON.parse(localStorage.getItem(STORAGE_KEYS.posts)) || defaultData.posts;
    const settings = JSON.parse(localStorage.getItem(STORAGE_KEYS.settings)) || defaultData.settings;
    
    return { projects, posts, settings };
  } catch (error) {
    console.error('Error reading from localStorage:', error);
    return defaultData;
  }
}

// Save projects
export function saveProjects(projects) {
  try {
    localStorage.setItem(STORAGE_KEYS.projects, JSON.stringify(projects));
    return true;
  } catch (error) {
    console.error('Error saving projects:', error);
    return false;
  }
}

// Save posts
export function savePosts(posts) {
  try {
    localStorage.setItem(STORAGE_KEYS.posts, JSON.stringify(posts));
    return true;
  } catch (error) {
    console.error('Error saving posts:', error);
    return false;
  }
}

// Save settings
export function saveSettings(settings) {
  try {
    localStorage.setItem(STORAGE_KEYS.settings, JSON.stringify(settings));
    return true;
  } catch (error) {
    console.error('Error saving settings:', error);
    return false;
  }
}

export default defaultData;
