export interface SceneSection {
  id: string;
  label: string;
  y: number;
  scrollStart: number;
  scrollEnd: number;
  group?: 'projects';
}

export const PORTFOLIO = {
  name: 'SUNDARESWARAN B',
  subtitle: 'Flutter Developer | Mobile Application Developer',
  about:
    'Flutter Developer building cross-platform Android and iOS apps with Flutter, Dart, Firebase, REST APIs, Provider and BLoC. I focus on clean, maintainable code, reusable components and good performance.',
  experience: {
    role: 'Junior Software Developer (Flutter)',
    company: 'Younderbots Private Limited',
    duration: '9 months',
    counters: [
      { value: '6+', label: 'Apps' },
      { value: '30+', label: 'UI Components' },
      { value: '20+', label: 'REST APIs' },
    ],
    points: [
      'Provider and BLoC architecture',
      'Firebase Authentication and Cloud Firestore',
      'Rendering and state optimisation',
      'Testing and debugging',
      'Git and GitHub',
    ],
  },
  skills: [
    'Dart',
    'Flutter',
    'Responsive UI',
    'Provider',
    'BLoC',
    'Firebase Auth',
    'Cloud Firestore',
    'REST APIs',
    'JSON',
    'Git',
    'GitHub',
    'Android Studio',
    'VS Code',
    'Clean Architecture',
  ],
  projects: [
    {
      id: 'payanam',
      name: 'PAYANAM',
      tagline: 'Ride Booking Platform',
      stack: ['Flutter', 'Firebase', 'REST APIs'],
      description:
        'Driver and passenger apps with live GPS tracking, fare estimation, and real-time ride status updates.',
      accent: '#FF6B00',
    },
    {
      id: 'blackai',
      name: 'BLACKAI',
      tagline: 'AI Powered App · Personal Project',
      stack: ['Flutter', 'Firebase', 'Backend Integration'],
      description:
        'Role-based access, admin-controlled backend, and real-time sync powered by an intelligent core.',
      accent: '#FF2E00',
    },
    {
      id: 'chatviq',
      name: 'CHATVIQ',
      tagline: 'Chat Automation',
      stack: ['Flutter', 'REST APIs', 'Firebase'],
      description:
        'Turn a single chat message into an automated workflow. Chatviq handles each step and confirms when the work is done.',
      accent: '#FFB800',
    },
    {
      id: 'emr',
      name: 'EMR APPLICATION',
      tagline: 'Medical Records',
      stack: ['Flutter', 'Firebase', 'REST APIs'],
      description:
        'Appointments, consultation history, digital prescriptions, and structured patient profiles.',
      accent: '#FB923C',
    },
  ],
  education: {
    degree: 'B.Tech, Artificial Intelligence and Data Science',
    institution: 'Erode Sengunthar Engineering College',
    graduated: 'March 2026',
  },
  contact: {
    email: 'sundarbaskar2411@gmail.com',
    whatsapp: 'https://wa.me/916379743702',
    linkedin: 'https://linkedin.com/in/sundareswaran-b-015008280',
    github: 'https://github.com/Sundar-black',
    location: 'Kumarapalayam, Tamil Nadu, India',
  },
} as const;

export const SCENES: SceneSection[] = [
  { id: 'hero', label: 'Hero', y: 0, scrollStart: 0, scrollEnd: 0.1 },
  { id: 'about', label: 'About', y: -14, scrollStart: 0.1, scrollEnd: 0.2 },
  { id: 'experience', label: 'Experience', y: -28, scrollStart: 0.2, scrollEnd: 0.31 },
  { id: 'skills', label: 'Skills', y: -42, scrollStart: 0.31, scrollEnd: 0.42 },
  { id: 'payanam', label: 'Payanam', y: -56, scrollStart: 0.42, scrollEnd: 0.52, group: 'projects' },
  { id: 'blackai', label: 'BlackAI', y: -70, scrollStart: 0.52, scrollEnd: 0.62, group: 'projects' },
  { id: 'chatviq', label: 'Chatviq', y: -84, scrollStart: 0.62, scrollEnd: 0.72, group: 'projects' },
  { id: 'emr', label: 'EMR App', y: -98, scrollStart: 0.72, scrollEnd: 0.82, group: 'projects' },
  { id: 'education', label: 'Education', y: -112, scrollStart: 0.82, scrollEnd: 0.91 },
  { id: 'contact', label: 'Contact', y: -126, scrollStart: 0.91, scrollEnd: 1.0 },
];

export const NAV_DOTS = [
  { id: 'hero', label: 'Hero' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'payanam', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];
