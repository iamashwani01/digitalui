export interface ProjectData {
  id: number;
  title: string;
  subtitle?: string;
  image: string;
  details: string;
  technologies?: string[];
  duration?: string;
  status?: 'Completed' | 'In Progress' | 'Planning';
  githubUrl?: string;
  liveUrl?: string;
  videos?: {
    url: string;
    title?: string;
    thumbnail?: string;
  }[];
  gallery?: {
    url: string;
    alt?: string;
    caption?: string;
  }[];
}

export const projectDetails: ProjectData[] = [
  {
    id: 0,
    title: "E-Commerce Platform",
    subtitle: "Full-stack marketplace solution",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=600&fit=crop",
    details: "A comprehensive e-commerce platform built with modern web technologies. Features include user authentication, product catalog, shopping cart, payment integration, order management, and admin dashboard. The platform supports multiple vendors, advanced search functionality, and responsive design for mobile and desktop users.",
    technologies: ["React", "Node.js", "MongoDB", "Express", "Stripe", "JWT"],
    duration: "6 months",
    status: "Completed",
    githubUrl: "https://github.com/username/ecommerce-platform",
    liveUrl: "https://demo-ecommerce.example.com",
    videos: [
      {
        url: "https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4",
        title: "Platform Demo",
        thumbnail: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&h=300&fit=crop"
      },
      {
        url: "https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_2mb.mp4",
        title: "Admin Dashboard Tour",
        thumbnail: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=300&fit=crop"
      }
    ],
    gallery: [
      {
        url: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=600&h=400&fit=crop",
        alt: "Homepage design",
        caption: "Clean and modern homepage layout"
      },
      {
        url: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?w=600&h=400&fit=crop",
        alt: "Product listing",
        caption: "Dynamic product catalog with filtering"
      },
      {
        url: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop",
        alt: "Analytics dashboard",
        caption: "Real-time sales analytics and reporting"
      }
    ]
  },
  {
    id: 1,
    title: "Task Management App",
    subtitle: "Collaborative productivity tool",
    image: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=800&h=600&fit=crop",
    details: "A sophisticated task management application designed for teams and individuals. Features include project creation, task assignment, real-time collaboration, file attachments, comment threads, deadline tracking, and progress visualization. The app includes customizable workflows, automated notifications, and integration with popular tools like Slack and Google Calendar.",
    technologies: ["Vue.js", "Firebase", "Tailwind CSS", "WebSockets"],
    duration: "4 months",
    status: "In Progress",
    githubUrl: "https://github.com/username/task-manager",
    videos: [
      {
        url: "https://sample-videos.com/zip/10/mp4/SampleVideo_640x360_1mb.mp4",
        title: "App Overview",
        thumbnail: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=400&h=300&fit=crop"
      }
    ],
    gallery: [
      {
        url: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600&h=400&fit=crop",
        alt: "Dashboard view",
        caption: "Comprehensive project dashboard"
      },
      {
        url: "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=600&h=400&fit=crop",
        alt: "Task board",
        caption: "Kanban-style task organization"
      }
    ]
  },
  {
    id: 2,
    title: "AI-Powered Analytics Tool",
    subtitle: "Machine learning data insights",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop",
    details: "An advanced analytics platform that leverages artificial intelligence to provide actionable insights from complex datasets. The tool features automated data processing, predictive modeling, customizable dashboards, and natural language querying. Built with scalability in mind, it can handle large volumes of data and provides real-time analysis capabilities.",
    technologies: ["Python", "TensorFlow", "React", "PostgreSQL", "Docker", "AWS"],
    duration: "8 months",
    status: "Completed",
    githubUrl: "https://github.com/username/ai-analytics",
    liveUrl: "https://analytics-demo.example.com",
    videos: [
      {
        url: "https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_5mb.mp4",
        title: "AI Features Demo",
        thumbnail: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=300&fit=crop"
      }
    ],
    gallery: [
      {
        url: "https://images.unsplash.com/photo-1543286386-713bdd548da4?w=600&h=400&fit=crop",
        alt: "Data visualization",
        caption: "Interactive charts and graphs"
      },
      {
        url: "https://images.unsplash.com/photo-1518186285589-2f7649de83e0?w=600&h=400&fit=crop",
        alt: "ML model interface",
        caption: "Machine learning model configuration"
      },
      {
        url: "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=600&h=400&fit=crop",
        alt: "Real-time dashboard",
        caption: "Live data monitoring and alerts"
      }
    ]
  },
  {
    id: 3,
    title: "Mobile Weather App",
    subtitle: "Cross-platform weather application",
    image: "https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?w=800&h=600&fit=crop",
    details: "A beautiful and intuitive weather application that provides accurate forecasts and weather information. Features include current conditions, hourly and weekly forecasts, weather maps, severe weather alerts, and location-based services. The app includes beautiful animations, customizable widgets, and offline capability for recently viewed locations.",
    technologies: ["React Native", "Redux", "Weather API", "Maps SDK"],
    duration: "3 months",
    status: "Completed",
    githubUrl: "https://github.com/username/weather-app",
    videos: [
      {
        url: "https://sample-videos.com/zip/10/mp4/SampleVideo_640x360_2mb.mp4",
        title: "App Walkthrough",
        thumbnail: "https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?w=400&h=300&fit=crop"
      }
    ],
    gallery: [
      {
        url: "https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?w=600&h=400&fit=crop",
        alt: "Main interface",
        caption: "Clean weather display interface"
      },
      {
        url: "https://images.unsplash.com/photo-1592210454359-9043f067919b?w=600&h=400&fit=crop",
        alt: "Weather maps",
        caption: "Interactive weather radar and maps"
      }
    ]
  },
  {
    id: 4,
    title: "Blockchain Voting System",
    subtitle: "Secure digital democracy platform",
    image: "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?w=800&h=600&fit=crop",
    details: "A revolutionary voting system built on blockchain technology to ensure transparency, security, and immutability in digital elections. The platform features voter authentication, encrypted ballot casting, real-time result tracking, and comprehensive audit trails. Designed for various voting scenarios from corporate governance to public elections.",
    technologies: ["Solidity", "Web3.js", "React", "IPFS", "MetaMask"],
    duration: "10 months",
    status: "In Progress",
    githubUrl: "https://github.com/username/blockchain-voting",
    videos: [
      {
        url: "https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4",
        title: "Voting Process Demo",
        thumbnail: "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?w=400&h=300&fit=crop"
      }
    ],
    gallery: [
      {
        url: "https://images.unsplash.com/photo-1495592822108-9e6261896da8?w=600&h=400&fit=crop",
        alt: "Voting interface",
        caption: "Secure ballot casting interface"
      },
      {
        url: "https://images.unsplash.com/photo-1563986768711-b3bde3dc821e?w=600&h=400&fit=crop",
        alt: "Results dashboard",
        caption: "Real-time election results and analytics"
      }
    ]
  },
  {
    id: 5,
    title: "Smart Home IoT Platform",
    subtitle: "Connected home automation system",
    image: "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=800&h=600&fit=crop",
    details: "An intelligent home automation platform that connects and controls various IoT devices throughout the home. Features include device management, automation rules, energy monitoring, security integration, voice control compatibility, and mobile app control. The system supports multiple protocols and can learn user preferences to optimize home efficiency.",
    technologies: ["Python", "MQTT", "React Native", "Raspberry Pi", "AWS IoT"],
    duration: "12 months",
    status: "Completed",
    githubUrl: "https://github.com/username/smart-home",
    liveUrl: "https://smarthome-demo.example.com",
    videos: [
      {
        url: "https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_2mb.mp4",
        title: "Home Automation Demo",
        thumbnail: "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=400&h=300&fit=crop"
      }
    ],
    gallery: [
      {
        url: "https://images.unsplash.com/photo-1556075798-4825dfaaf498?w=600&h=400&fit=crop",
        alt: "Control dashboard",
        caption: "Centralized device control interface"
      },
      {
        url: "https://images.unsplash.com/photo-1604671801908-6f0c6a092c05?w=600&h=400&fit=crop",
        alt: "Energy monitoring",
        caption: "Real-time energy consumption tracking"
      },
      {
        url: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=600&h=400&fit=crop",
        alt: "Smart home setup",
        caption: "Connected devices throughout the home"
      }
    ]
  }
];