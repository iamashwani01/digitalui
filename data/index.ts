export interface ProjectDetail {
  id: string;
  title: string;
  image: string;
  details: string;
  description: string;
  images: string[];
  videos: string[];
  technologies: string[];
  demoUrl?: string;
  githubUrl?: string;
}

export const projectDetails: ProjectDetail[] = [
  {
    id: "ecommerce-platform",
    title: "E-Commerce Platform",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=600&fit=crop",
    details: "A full-stack e-commerce platform built with modern web technologies.",
    description: "This comprehensive e-commerce platform features user authentication, product catalog management, shopping cart functionality, secure payment processing, and an admin dashboard. Built with React, Node.js, and MongoDB, it provides a seamless shopping experience for customers and powerful management tools for administrators.",
    images: [
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1556742111-a301076d9d18?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=600&fit=crop"
    ],
    videos: [
      "https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4"
    ],
    technologies: ["React", "Node.js", "MongoDB", "Express", "Stripe API", "JWT"],
    demoUrl: "https://demo-ecommerce.example.com",
    githubUrl: "https://github.com/username/ecommerce-platform"
  },
  {
    id: "social-media-app",
    title: "Social Media Application",
    image: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=800&h=600&fit=crop",
    details: "A modern social media platform with real-time messaging and content sharing.",
    description: "A feature-rich social media application that allows users to share posts, images, and videos, connect with friends, send real-time messages, and discover new content. The platform includes user profiles, news feeds, story features, and advanced privacy controls. Built with React Native for mobile and React for web.",
    images: [
      "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1516251193007-45ef944ab0c6?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1525498128493-380d1990a112?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1493612276216-ee3925520721?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&h=600&fit=crop"
    ],
    videos: [
      "https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4"
    ],
    technologies: ["React", "React Native", "Firebase", "Socket.io", "Node.js", "PostgreSQL"],
    demoUrl: "https://social-demo.example.com",
    githubUrl: "https://github.com/username/social-media-app"
  },
  {
    id: "project-management-tool",
    title: "Project Management Tool",
    image: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=800&h=600&fit=crop",
    details: "A collaborative project management tool for teams and organizations.",
    description: "An intuitive project management platform that helps teams organize tasks, track progress, and collaborate effectively. Features include Kanban boards, Gantt charts, time tracking, team collaboration tools, file sharing, and detailed analytics. The tool supports multiple project methodologies including Agile and Waterfall.",
    images: [
      "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?w=800&h=600&fit=crop"
    ],
    videos: [
      "https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4"
    ],
    technologies: ["Vue.js", "Laravel", "MySQL", "Redis", "WebSocket", "Chart.js"],
    demoUrl: "https://pm-tool-demo.example.com",
    githubUrl: "https://github.com/username/project-management"
  },
  {
    id: "ai-powered-chatbot",
    title: "AI-Powered Chatbot",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&h=600&fit=crop",
    details: "An intelligent chatbot using natural language processing and machine learning.",
    description: "A sophisticated AI chatbot that can understand and respond to natural language queries, provide customer support, answer frequently asked questions, and learn from interactions. The system integrates with multiple platforms including websites, mobile apps, and messaging services. Features include sentiment analysis, multilingual support, and conversation analytics.",
    images: [
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1531746790731-6c087fecd65a?w=800&h=600&fit=crop"
    ],
    videos: [
      "https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4"
    ],
    technologies: ["Python", "TensorFlow", "OpenAI GPT", "FastAPI", "React", "Docker"],
    demoUrl: "https://ai-chatbot-demo.example.com",
    githubUrl: "https://github.com/username/ai-chatbot"
  },
  {
    id: "mobile-fitness-app",
    title: "Mobile Fitness Application",
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=600&fit=crop",
    details: "A comprehensive fitness tracking app with workout plans and nutrition guidance.",
    description: "A complete fitness companion app that helps users track workouts, monitor nutrition, set fitness goals, and maintain healthy habits. The app includes personalized workout plans, exercise demonstrations, calorie tracking, progress analytics, social challenges, and integration with wearable devices. Built natively for both iOS and Android platforms.",
    images: [
      "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1434596922112-19c563067271?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1540479859555-17af45c78602?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1562771242-a02d9090c90c?w=800&h=600&fit=crop"
    ],
    videos: [
      "https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4"
    ],
    technologies: ["React Native", "Swift", "Kotlin", "Firebase", "HealthKit", "Google Fit"],
    demoUrl: "https://fitness-app-demo.example.com",
    githubUrl: "https://github.com/username/fitness-app"
  },
  {
    id: "blockchain-wallet",
    title: "Cryptocurrency Wallet",
    image: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=800&h=600&fit=crop",
    details: "A secure cryptocurrency wallet with multi-chain support and DeFi integration.",
    description: "A secure and user-friendly cryptocurrency wallet that supports multiple blockchain networks including Bitcoin, Ethereum, and Binance Smart Chain. Features include secure private key management, transaction history, portfolio tracking, DeFi protocol integration, NFT support, and advanced security measures including biometric authentication and hardware wallet integration.",
    images: [
      "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1605792657660-596af9009e82?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1640161704729-cbe966a08476?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1621416894569-0f39ed31d247?w=800&h=600&fit=crop"
    ],
    videos: [
      "https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4"
    ],
    technologies: ["React", "Web3.js", "Solidity", "Node.js", "Electron", "MetaMask"],
    demoUrl: "https://crypto-wallet-demo.example.com",
    githubUrl: "https://github.com/username/crypto-wallet"
  }
];