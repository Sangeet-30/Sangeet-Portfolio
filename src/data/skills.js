export const skillCategories = [
  {
    id: 'frontend',
    title: 'Frontend',
    subtitle: 'Interfaces & state management',
    detail:
      'Building responsive single-page applications with reusable component architectures, client-side routing and predictable global state.',
    practices: [
      'Component systems & accessible forms/modals in React 19',
      'Global state management with Redux Toolkit & React Router navigation',
    ],
    appliedIn: ['CrewWeave', 'FitTrack Pro', 'TodoFlow', 'Sangeet-Portfolio'],
    skills: [
      { name: 'React 19', iconKey: 'react' },
      { name: 'Redux Toolkit', iconKey: 'redux' },
      { name: 'Tailwind CSS 4', iconKey: 'tailwind' },
      { name: 'JavaScript ES6+', iconKey: 'javascript' },
      { name: 'React Router', iconKey: 'router' },
      { name: 'Redux', iconKey: 'redux' },
      { name: 'HTML5', iconKey: 'html5' },
      { name: 'CSS3', iconKey: 'css3' },
      { name: 'Responsive Web Design', iconKey: 'responsive' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend',
    subtitle: 'APIs & real-time servers',
    detail:
      'Designing modular Node.js and Express.js REST APIs with validation middleware, structured controllers and real-time room broadcasts.',
    practices: [
      'RESTful CRUD endpoints & validation/error-handling middleware',
      'Workspace-scoped Socket.IO events & multipart file upload pipelines',
    ],
    appliedIn: ['CrewWeave', 'FitTrack Pro', 'TodoFlow', 'Airbnb Backend V5'],
    skills: [
      { name: 'Node.js', iconKey: 'nodejs' },
      { name: 'Express.js', iconKey: 'express' },
      { name: 'REST APIs', iconKey: 'api' },
      { name: 'Socket.IO', iconKey: 'socketio' },
    ],
  },
  {
    id: 'database',
    title: 'Database',
    subtitle: 'Data modeling & persistence',
    detail:
      'Modeling user-scoped and relational-style schemas with persistent storage, references and query optimization across NoSQL and SQL.',
    practices: [
      'Mongoose schemas linking workspaces, tasks, workout logs & activity trails',
      'Persistent CRUD storage across MongoDB Atlas clusters and SQL basics',
    ],
    appliedIn: ['CrewWeave', 'FitTrack Pro', 'TodoFlow', 'Airbnb Backend V5'],
    skills: [
      { name: 'MongoDB', iconKey: 'mongodb' },
      { name: 'Mongoose', iconKey: 'mongoose' },
      { name: 'MySQL', iconKey: 'mysql' },
    ],
  },
  {
    id: 'security',
    title: 'Authentication & Security',
    subtitle: 'Access control & sessions',
    detail:
      'Securing application flows with stateless JWT sessions, HttpOnly cookies, route guards and role-based authorization middleware.',
    practices: [
      'HttpOnly cookie JWT transport & protected frontend/backend routes',
      'Multi-workspace Role-Based Access Control (owner, admin & member checks)',
    ],
    appliedIn: ['CrewWeave', 'FitTrack Pro', 'Airbnb Backend V5'],
    skills: [
      { name: 'JWT Authentication', iconKey: 'jwt' },
      { name: 'HttpOnly Cookies', iconKey: 'cookie' },
      { name: 'Protected Routes', iconKey: 'shield' },
      { name: 'Role-Based Access Control', iconKey: 'rbac' },
    ],
  },
  {
    id: 'cloud',
    title: 'Cloud & Deployment',
    subtitle: 'Hosting & media storage',
    detail:
      'Shipping full-stack applications across decoupled frontend/backend hosts with environment configuration, CORS policies and cloud storage.',
    practices: [
      'Production SPA hosting on Vercel/Netlify/GitHub Pages & APIs on Render',
      'Managed MongoDB Atlas databases & Cloudinary file/media storage',
    ],
    appliedIn: ['CrewWeave', 'FitTrack Pro', 'Airbnb Backend V5', 'TodoFlow'],
    skills: [
      { name: 'Cloudinary', iconKey: 'cloudinary' },
      { name: 'MongoDB Atlas', iconKey: 'mongodb' },
      { name: 'Vercel', iconKey: 'vercel' },
      { name: 'GitHub Pages', iconKey: 'github' },
      { name: 'Netlify', iconKey: 'netlify' },
      { name: 'Render', iconKey: 'render' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools & Quality Workflow',
    subtitle: 'Developer workflow & build tools',
    detail:
      'Maintaining clean codebases with fast Vite bundling, Git branching workflows, linting and automated UI test verification.',
    practices: [
      'Feature branching & repository maintenance with Git and GitHub',
      'Vite production builds, ESLint checks and Vitest + Testing Library verification',
    ],
    appliedIn: ['Sangeet-Portfolio', 'CrewWeave', 'FitTrack Pro'],
    skills: [
      { name: 'Git', iconKey: 'git' },
      { name: 'GitHub', iconKey: 'github' },
      { name: 'VS Code', iconKey: 'vscode' },
      { name: 'Vite', iconKey: 'vite' },
      { name: 'ESLint', iconKey: 'eslint' },
      { name: 'Vitest', iconKey: 'vitest' },
    ],
  },
  {
    id: 'ai-tools',
    title: 'AI & Coding Tools',
    subtitle: 'AI-assisted development & workflow',
    detail:
      'Using AI coding assistants and agentic editors alongside VS Code to accelerate prototyping, refactoring, debugging, code reviews and documentation.',
    practices: [
      'Structured prompting for component design, debugging & test verification',
      'Reviewing and validating AI-assisted changes across React, Express and MongoDB',
    ],
    appliedIn: ['Sangeet-Portfolio', 'CrewWeave', 'FitTrack Pro'],
    skills: [
      { name: 'ChatGPT', iconKey: 'chatgpt' },
      { name: 'Gemini', iconKey: 'gemini' },
      { name: 'Antigravity', iconKey: 'antigravity' },
    ],
  },
  {
    id: 'programming',
    title: 'Programming & Core',
    subtitle: 'Languages & problem solving',
    detail:
      'Applying core JavaScript fundamentals, Python basics and structured algorithmic thinking to reliable full-stack feature development.',
    practices: [
      'Asynchronous programming, DOM/state patterns & modular JS architecture',
      'Structured problem solving, debugging and data structure fundamentals',
    ],
    appliedIn: ['KnowledgeGate JS Certified', 'Full-Stack MERN Projects'],
    skills: [
      { name: 'JavaScript', iconKey: 'javascript' },
      { name: 'Python', iconKey: 'python' },
      { name: 'Data Structures and Algorithms', iconKey: 'dsa' },
    ],
  },
];
