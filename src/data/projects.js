export const projects = [
  {
    id: 1,
    name: 'StreetStore',
    desc: 'Full-stack e-commerce platform with JWT authentication.',
    image: '/projects/streetstore.png',
    role: 'Full Stack Developer',
    timeline: '2026',
    tools: 'React.js, Node.js, Express.js, MongoDB, JWT Authentication',
    liveUrl: 'https://streetstorefrontend.vercel.app',
    githubUrl: 'https://github.com/rudrapandit22/StreetStore',
    summary: 'A full-stack e-commerce app cloning Snitch with product listings, category browsing, and a live-updating shopping cart secured with JWT auth.',
    longDesc: 'Built a full-stack e-commerce application with product listings, category browsing, and a live-updating shopping cart. Implemented a complete checkout flow secured with JWT-based user authentication for persistent, protected sessions. Designed a responsive, mobile-first UI in React.js, managing cart and authentication state across the app for a smooth end-to-end shopping experience. Built RESTful APIs connected to MongoDB Atlas via Mongoose to handle product, cart, and user data.',
    challenge: 'The key challenge was building a seamless shopping experience across devices while keeping sessions secure. I implemented JWT-based authentication with persistent cart state, ensuring users could browse and shop without friction while maintaining robust session security.'
  },
  {
    id: 2,
    name: 'AI Resume Builder',
    desc: 'AI-powered resume builder with guided wizard and live preview.',
    image: '/projects/resumebuilder.png',
    role: 'Full Stack Developer',
    timeline: '2026',
    tools: 'Next.js, TypeScript, MongoDB, Tailwind CSS, Google Gemini AI',
    liveUrl: 'https://aresumeibuilder.vercel.app',
    githubUrl: 'https://github.com/rudrapandit25',
    summary: 'A full-stack resume builder with an 8-step guided wizard, Gemini AI integration for auto-generating content, and a glassmorphism UI with live preview.',
    longDesc: 'Built a full-stack resume builder with a guided 8-step wizard covering Personal Info, Education, Experience, Projects, Skills, Certifications, and Summary. Implemented secure JWT authentication with HTTP-only cookies to protect user sessions and saved resume data. Integrated Google Gemini AI to auto-generate professional summaries and project descriptions from user-entered content. Designed a fully responsive, glassmorphism-style UI with a live resume preview, giving users real-time feedback as they edit.',
    challenge: 'Integrating Google Gemini AI to generate contextually relevant professional summaries while keeping the response latency low was the main challenge. I engineered precise prompts that produce polished, ATS-friendly content based on minimal user input, creating a seamless AI-assisted writing experience.'
  },
  {
    id: 3,
    name: 'Task Manager',
    desc: 'Minimal task management app with drag-and-drop and dark mode.',
    image: '/projects/taskmanager.png',
    role: 'Frontend Developer',
    timeline: '2026',
    tools: 'React.js, Tailwind CSS, Local Storage',
    liveUrl: 'https://task-manager-three-eta-83.vercel.app',
    githubUrl: 'https://github.com/rudrapandit25',
    summary: 'A clean, minimal task manager with drag-and-drop reordering, status filtering, completion tracking, and light/dark mode toggle.',
    longDesc: 'Built a minimal yet feature-rich task management application with drag-and-drop reordering, status-based filtering (All, Pending, Completed), and a completion progress bar. Implemented persistent data storage using localStorage so tasks survive page refreshes. Designed a polished UI with both light and dark mode themes, smooth transitions, and a focus on usability and clean interaction patterns.',
    challenge: 'Creating a smooth drag-and-drop experience that feels native while maintaining consistent state across reorders and filters required careful state management. I focused on making interactions feel instantaneous with optimistic UI updates and automatic persistence.'
  }
];
