export interface Project {
  id: string;
  name: string;
  category: ('Featured' | 'Application' | 'Game' | 'Research') | ('Featured' | 'Application' | 'Game' | 'Research')[];
  shortDescription: string;
  fullDescription: string;
  techStack: string[];
  deviceSupport: ('mobile' | 'laptop')[];
  liveUrl?: string;
  themeTag?: string;
  features?: string[];
  Features?: string[];
}

export const projects: Project[] = [
  // Featured Builds
  {
    id: 'layerly',
    name: 'Layerly',
    category: 'Featured',
    shortDescription: 'Interactive CSS learning and layout practice platform.',
    fullDescription:
      'Layerly is a frontend-focused learning platform designed to help users understand CSS structure, layout systems, spacing, and responsive design principles through interactive visual practice.',
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Responsive UI'],
    deviceSupport: ['mobile', 'laptop'],
    liveUrl: 'https://layerly-app.vercel.app/',
    themeTag: 'Frontend Tool',
  },
  {
    id: 'layerly',
    name: 'Layerly',
    category: 'Application',
    shortDescription: 'Interactive CSS learning and layout practice platform.',
    fullDescription:
      'Layerly is a frontend-focused learning platform designed to help users understand CSS structure, layout systems, spacing, and responsive design principles through interactive visual practice.',
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Responsive UI'],
    deviceSupport: ['mobile', 'laptop'],
    liveUrl: 'https://layerly-app.vercel.app/',
    themeTag: 'Frontend Tool',
  },
  {
    id: 't-strike',
    name: 'T-Strike',
    category: 'Featured',
    shortDescription: 'Interactive typing speed and focus enhancement game.',
    fullDescription:
      'T-Strike is a browser-based typing game built to improve typing speed, accuracy, and user interaction through engaging gameplay and responsive animations.',
    techStack: ['React', 'JavaScript', 'Tailwind CSS', 'Motion UI'],
    deviceSupport: ['laptop'],
    liveUrl: 'https://t-strike.vercel.app/',
    themeTag: 'Interactive Game',
  },
  {
    id: 't-strike',
    name: 'T-Strike',
    category: 'Game',
    shortDescription: 'Interactive typing speed and focus enhancement game.',
    fullDescription:
      'T-Strike is a browser-based typing game built to improve typing speed, accuracy, and user interaction through engaging gameplay and responsive animations.',
    techStack: ['React', 'JavaScript', 'Tailwind CSS', 'Motion UI'],
    deviceSupport: ['laptop'],
    liveUrl: 'https://t-strike.vercel.app/',
    themeTag: 'Interactive Game',
  },
  {
    id: 'qr-nest',
    name: 'QR Nest',
    category: 'Featured',
    Features: ['Feature 1', 'Feature 2'],
    shortDescription: 'Responsive QR generation and utility platform.',
    fullDescription:
      'QR Nest is a smart QR utility application built for quick code generation, scan-based workflows, and seamless cross-device usage across mobile and desktop.',
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Responsive UI'],
    deviceSupport: ['mobile', 'laptop'],
    liveUrl: 'https://qr-nest-app.vercel.app/',
    themeTag: 'Utility App',
  },
  {
    id: 'qr-nest',
    name: 'QR Nest',
    category: 'Application',
    Features: ['Feature 1', 'Feature 2'],
    shortDescription: 'Responsive QR generation and utility platform.',
    fullDescription:
      'QR Nest is a smart QR utility application built for quick code generation, scan-based workflows, and seamless cross-device usage across mobile and desktop.',
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Responsive UI'],
    deviceSupport: ['mobile', 'laptop'],
    liveUrl: 'https://qr-nest-app.vercel.app/',
    themeTag: 'Utility App',
  },
  {
    id: 'optiqo',
    name: 'Optiqo',
    category: 'Featured',
    shortDescription: 'Creative visual interaction game for designers.',
    fullDescription:
      'Optiqo is a visually engaging mini-game designed as a fun creative experience for designers, combining interaction, timing, and smooth frontend animations.',
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Motion UI'],
    deviceSupport: ['mobile', 'laptop'],
    liveUrl: 'https://optiqo-game.vercel.app/',
    themeTag: 'Creative Game',
  },
  {
    id: 'optiqo',
    name: 'Optiqo',
    category: 'Game',
    shortDescription: 'Creative visual interaction game for designers.',
    fullDescription:
      'Optiqo is a visually engaging mini-game designed as a fun creative experience for designers, combining interaction, timing, and smooth frontend animations.',
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Motion UI'],
    deviceSupport: ['mobile', 'laptop'],
    liveUrl: 'https://optiqo-game.vercel.app/',
    themeTag: 'Creative Game',
  },
  {
    id: 'hospital-info-system',
    name: 'Hospital Info System',
    category: 'Featured',
    shortDescription: 'Responsive healthcare management interface.',
    fullDescription:
      'A frontend-focused hospital management system designed to organize patient records, appointments, and workflow dashboards with clean UI and responsive layouts.',
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Dashboard UI'],
    deviceSupport: ['laptop'],
    liveUrl: 'https://hospital-info-system.vercel.app/',
    themeTag: 'Dashboard App',
  },
  {
    id: 'hospital-info-system',
    name: 'Hospital Info System',
    category: 'Application',
    shortDescription: 'Responsive healthcare management interface.',
    fullDescription:
      'A frontend-focused hospital management system designed to organize patient records, appointments, and workflow dashboards with clean UI and responsive layouts.',
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Dashboard UI'],
    deviceSupport: ['laptop'],
    liveUrl: 'https://hospital-info-system.vercel.app/',
    themeTag: 'Dashboard App',
  },

  // Applications
  {
    id: 'layout-lab',
    name: 'Layout Lab',
    category: 'Application',
    shortDescription: 'Interactive CSS grid and flexbox playground.',
    fullDescription:
      'A visual tool for mastering modern CSS layouts. Experiment with grid structures, flexbox properties, and responsive alignment in real time.',
    techStack: ['React', 'Tailwind CSS', 'TypeScript'],
    deviceSupport: ['laptop'],
    liveUrl: 'https://layout-lab-five.vercel.app/',
    themeTag: 'Frontend Tool',
  },
  {
    id: 'workflow',
    name: 'Workflow',
    category: 'Application',
    shortDescription: 'Task workflow and productivity management app.',
    fullDescription:
      'A clean and responsive workflow application designed for organizing daily tasks, project stages, and productivity flows with a minimal UI.',
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Motion UI'],
    deviceSupport: ['mobile', 'laptop'],
    liveUrl: 'https://work-flow-mu-two.vercel.app/',
    themeTag: 'Productivity',
  },
  {
    id: 'scm-nexus',
    name: 'SCM Nexus',
    category: 'Application',
    shortDescription: 'Supply chain and monitoring dashboard.',
    fullDescription:
      'A responsive dashboard interface built to visualize logistics workflows, inventory status, and operational tracking in a structured UI.',
    techStack: ['React', 'TypeScript', 'Dashboard UI'],
    deviceSupport: ['laptop'],
    liveUrl: 'https://scm-nexus.vercel.app/',
    themeTag: 'Dashboard',
  },
  {
    id: 'ethernote',
    name: 'Ethernote',
    category: 'Application',
    shortDescription: 'Modern note-taking and organization app.',
    fullDescription:
      'Ethernote is a responsive note-taking application focused on clean writing, structured documentation, and easy cross-device accessibility.',
    techStack: ['React', 'TypeScript', 'Tailwind CSS'],
    deviceSupport: ['mobile', 'laptop'],
    liveUrl: 'https://ethernote.vercel.app/',
    themeTag: 'Utility App',
  },
  {
    id: 'health-care',
    name: 'Health Care',
    category: 'Application',
    shortDescription: 'Personal health and fitness tracking app.',
    fullDescription:
      'A responsive application for tracking workouts, health goals, and activity logs with clean UI and mobile-friendly layouts.',
    techStack: ['React', 'TypeScript', 'Responsive UI'],
    deviceSupport: ['mobile'],
    liveUrl: 'https://health-care-flax-five.vercel.app/',
    themeTag: 'Mobile App',
  },
  {
    id: 'college-website',
    name: 'College Website',
    category: 'Application',
    shortDescription: 'Modern educational portal for students.',
    fullDescription:
      'A responsive academic portal built for students to access course materials, announcements, and campus information.',
    techStack: ['React', 'Tailwind CSS', 'Responsive UI'],
    deviceSupport: ['mobile', 'laptop'],
    liveUrl: 'https://college-website-henna-phi.vercel.app/',
    themeTag: 'Website',
  },
  {
    id: 'company-website',
    name: 'Company Website',
    category: 'Application',
    shortDescription: 'Premium responsive corporate website.',
    fullDescription:
      'A modern business website built with responsive UI principles, smooth transitions, and high-conversion landing page design.',
    techStack: ['React', 'Tailwind CSS', 'Motion UI'],
    deviceSupport: ['mobile', 'laptop'],
    liveUrl: 'https://company-website-lemon-theta.vercel.app/',
    themeTag: 'Business Site',
  },

  // Games
  {
    id: 'rock-paper-scissors',
    name: 'Rock Paper Scissors',
    category: 'Game',
    shortDescription: 'Classic logic game with smooth animations.',
    fullDescription:
      'A visually enhanced browser version of Rock Paper Scissors featuring responsive design, smooth interaction animations, and engaging game logic.',
    techStack: ['JavaScript', 'Tailwind CSS', 'Motion UI'],
    deviceSupport: ['mobile', 'laptop'],
    liveUrl: 'https://rock-paper-scissors-ebon-nine.vercel.app/',
    themeTag: 'Mini Game',
  },
];
