// Portfolio content is maintained here. Source: Bhumi's résumé.
export const profile = {
  name: 'Bhumi Moradiya',
  initials: 'BM',
  role: 'Flutter Developer',
  email: 'moradiyabhumi55@gmail.com',
  phone: '+91 74860 76832',
  location: 'Surat, Gujarat',
  linkedin: 'https://linkedin.com/in/bhumimoradiya',
  github: 'https://github.com/Bhumimoradiya',
  summary: 'Flutter Developer with 2 years of experience building cross-platform mobile applications using Flutter and Dart. Experienced with Firebase, REST APIs, GetX, and BLoC, with a focus on responsive UI, performance, and maintainable development.',
};

export const projects = [
  {
    name: 'Parmi Sales', type: 'Hardware e-commerce', art: 'hardware',
    imageAlt: 'Illustration of a drill and a kitchen faucet',
    description: 'A shopping app for hardware, tools, and accessories used in home and commercial projects.',
    highlights: ['Browse hardware products including kitchen sinks, clamps, and gauges.', 'Explore tools and accessories for home improvement and professional tasks.', 'Designed around an intuitive mobile shopping experience.'],
    tools: ['E-commerce', 'Mobile app'],
    link: 'https://play.google.com/store/apps/details?id=com.parmi.sales&hl=en_IN',
    linkLabel: 'View on Google Play',
  },
  {
    name: 'DG Cart Furniture', type: 'Furniture e-commerce', art: 'furniture',
    imageAlt: 'Illustration of a sofa, floor lamp, and plant',
    description: 'A furniture e-commerce application with user authentication and Firebase integration.',
    highlights: ['Built a mobile shopping experience for furniture products.', 'Integrated user authentication with Firebase.', 'Connected the application to Firebase services.'],
    tools: ['Flutter', 'Firebase', 'Firebase Authentication'],
  },
  {
    name: 'SonicBillX', type: 'Billing management', art: 'billing',
    imageAlt: 'Illustration of a billing receipt and payment terminal',
    description: 'A responsive billing application for streamlined business operations and transaction workflows.',
    highlights: ['Developed and maintained billing management modules.', 'Built user-friendly Flutter interfaces and integrated billing APIs.', 'Optimized performance for a smooth user experience.'],
    tools: ['Flutter', 'Dart', 'REST API', 'GetX'],
    link: 'https://sonicsoftware.in/',
    linkLabel: 'Visit website',
  },
  {
    name: 'Greenline Commander', subtitle: 'Mumbai', type: 'Fleet operations', art: 'fleet',
    imageAlt: 'Illustration of a delivery truck on a route map',
    description: 'A driver operations and load management app with reusable, responsive mobile screens.',
    highlights: ['Developed frontend modules for driver and load management.', 'Built navigation flows and reusable UI components.', 'Used BLoC for state management and optimized performance.'],
    tools: ['Flutter', 'Dart', 'REST API', 'BLoC'],
    link: 'https://play.google.com/store/apps/details?id=greenline.commander.app&hl=en_IN',
    linkLabel: 'View on Google Play',
  },
  {
    name: 'AMNS Platemill', subtitle: 'AMNS Hazira, Surat', type: 'Industrial operations', art: 'industrial',
    imageAlt: 'Illustration of a steel coil in a rolling mill',
    description: 'Frontend modules for industrial plant workflows, built for stability and usability.',
    highlights: ['Developed frontend modules for industrial operations.', 'Created scalable and maintainable UI components.', 'Collaborated on API integration and business requirements.'],
    tools: ['Flutter', 'Dart', 'REST API'],
  },
];

export const skillGroups = [
  { title: 'Mobile development', icon: 'phone', skills: ['Flutter', 'Dart', 'Responsive UI'] },
  { title: 'State management', icon: 'layers', skills: ['GetX', 'BLoC'] },
  { title: 'Backend integration', icon: 'cloud', skills: ['Firebase', 'Cloud Firestore', 'Firebase Authentication', 'REST APIs'] },
  { title: 'Engineering', icon: 'code', skills: ['Performance optimization', 'Problem solving', 'Reusable widgets'] },
];

export const experience = [
  { role: 'Flutter Developer', company: 'YEW Technology', period: 'Oct 2024 – Sep 2026', points: ['Developed enterprise-level mobile applications using Flutter and Dart.', 'Implemented Firebase Authentication, Firestore, and Cloud Messaging.', 'Integrated REST APIs and managed application state with GetX.', 'Optimized performance, resolved technical issues, and built responsive interfaces.'] },
  { role: 'Flutter Intern', company: 'Dash Infotech', period: 'Jun 2024 – Sep 2024', points: ['Developed cross-platform Flutter applications.', 'Integrated Firebase services and REST APIs.', 'Improved application performance and UI responsiveness.'] },
  { role: 'Flutter Intern', company: 'Sridix Technology', period: 'Aug 2023 – Sep 2023', points: ['Built an e-commerce mobile application in Flutter.', 'Worked on Flutter widgets and API integrations.'] },
];

export const education = [
  { degree: 'Diploma in Information Technology Engineering', school: 'Dr. S & S.S. Ghandhy College, Surat', period: '2021 – 2024', result: 'Final CGPA 8.61' },
  { degree: 'SSC (10th), Gujarat Board', school: 'Shubh Laxmi Vidyalaya', period: '2021', result: '90.33%' },
];
