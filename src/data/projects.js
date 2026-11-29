export const flagshipProjects = [
  {
    id: 'crewweave',
    number: '01',
    slug: 'crewweave',
    route: '/projects/crewweave',
    title: 'CrewWeave',
    category: 'Full-Stack Team Collaboration & Task Management Platform',
    tagline: 'Unified collaborative workspace with Kanban workflows, RBAC and real-time sync.',
    shortDescription:
      'CrewWeave is a full-stack team collaboration platform designed to help teams manage workspaces, projects, tasks and collaborative workflows through a unified workspace.',
    liveUrl: 'https://crewweave.vercel.app/',
    githubUrl: 'https://github.com/Sangeet-30/CrewWeave',
    brandAccent: '#8B5CF6',
    brandSurface: '#12101F',
    showcaseImage: '/assets/projects/crewweave/crewweave-showcase.jpg',
    screenshots: [
      {
        src: '/assets/projects/crewweave/crewweave-showcase.jpg',
        title: 'CrewWeave Platform Showcase',
        caption: 'Collaborative project & team management overview spanning Kanban workflows, team members and workspace analytics.',
      },
      {
        src: '/assets/projects/crewweave/dashboard.jpg',
        title: 'Workspace Overview Dashboard',
        caption: 'Live sprint delivery status, quick actions, weekly completion trend, status breakdown and team workload.',
      },
      {
        src: '/assets/projects/crewweave/kanban.jpg',
        title: 'Interactive Kanban Board',
        caption: 'Drag-and-drop workflow across To Do, In Progress, In Review and Completed columns with priority badges, CSV export and task dependencies.',
      },
      {
        src: '/assets/projects/crewweave/landing.jpg',
        title: 'CrewWeave Landing Page',
        caption: 'Product landing page introducing collaborative project planning, Kanban orchestration and real-time analytics.',
      },
    ],
    techStack: [
      'React',
      'Vite',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Socket.IO',
      'Cloudinary',
    ],
    features: [
      'Multi-workspace & team management',
      'Project & task management',
      'Kanban boards & list views',
      'Real-time collaboration with Socket.IO',
      'Comments, notifications & activity logs',
      'Role-based access control (RBAC)',
      'JWT authentication & protected routes',
      'Cloudinary file uploads',
      'Task dependencies & analytics',
    ],
    caseStudy: {
      problem:
        'Growing product and engineering teams need a shared workspace where project permissions, Kanban task updates, comments, file attachments and delivery analytics stay synchronized without constant manual refreshes.',
      solution:
        'Developed CrewWeave as a full-stack multi-workspace platform combining structured role permissions, interactive Kanban and list views, real-time Socket.IO updates, task dependencies and team workload analytics.',
      frontendImplementation:
        'Built with React and Vite featuring a workspace sidebar, command search, Kanban board and list task views, status breakdown charts, team member directory, notification drawer and responsive modals.',
      backendImplementation:
        'Created a Node.js and Express.js backend exposing REST APIs for workspaces, invitations, projects, tasks, dependencies, comments and activity logs, paired with a Socket.IO server for live room broadcasts.',
      databaseImplementation:
        'Designed relational-style MongoDB documents connecting workspaces, member roles, projects, tasks, dependency references, comments and audit activity logs.',
      authAndSecurity:
        'Enforced JWT authentication, protected frontend/backend routes and Role-Based Access Control (RBAC) so workspace owners, admins and members only perform actions authorized for their role.',
      technicalDecisions: [
        'Scoped Socket.IO rooms by workspace and project so real-time task and notification events only reach relevant collaborators.',
        'Offloaded attachment storage to Cloudinary rather than storing binary assets inside application servers.',
        'Modeled explicit task dependencies and circular-dependency checks to keep project timelines consistent.',
      ],
      challengesAndSolutions: [
        {
          challenge: 'Synchronizing task state across connected team members without stale UI or duplicate updates.',
          solution:
            'Broadcast structured Socket.IO events on task mutations and reconciled client state cleanly across Kanban and dashboard views.',
        },
        {
          challenge: 'Enforcing multi-workspace permissions cleanly across every API endpoint.',
          solution:
            'Built reusable RBAC middleware validating user membership and role level before executing workspace or project operations.',
        },
      ],
      whatILearned: [
        'Architecting real-time Socket.IO event channels alongside standard REST APIs.',
        'Implementing multi-workspace Role-Based Access Control in Express and MongoDB.',
        'Integrating Cloudinary uploads and structured activity logging for collaborative workflows.',
      ],
    },
  },
  {
    id: 'fittrack-pro',
    number: '02',
    slug: 'fittrack-pro',
    route: '/projects/fittrack-pro',
    title: 'FitTrack Pro',
    category: 'Full-Stack Fitness Tracking Platform',
    tagline: 'Athletic performance lab for workouts, nutrition, hydration and biometrics.',
    shortDescription:
      'FitTrack Pro is a full-stack fitness tracking platform designed to help users manage workouts, nutrition, hydration, fitness goals and training progress through an integrated dashboard.',
    liveUrl: 'https://fit-track-performance-lab.vercel.app/',
    githubUrl: 'https://github.com/Sangeet-30/FitTrack-performance-lab',
    brandAccent: '#EF4444',
    brandSurface: '#0B0B0D',
    showcaseImage: '/assets/projects/fittrack/fittrack-showcase.jpg',
    screenshots: [
      {
        src: '/assets/projects/fittrack/fittrack-showcase.jpg',
        title: 'FitTrack Pro Platform Overview',
        caption: 'Multi-module showcase spanning Workouts, Progress & Biometrics, Nutrition & Fuel, and Milestones & Goals.',
      },
      {
        src: '/assets/projects/fittrack/dashboard.jpg',
        title: 'Performance Dashboard (Today View)',
        caption: 'Scheduled session card, recovery & readiness index, and weekly training habit tracking.',
      },
      {
        src: '/assets/projects/fittrack/workouts.jpg',
        title: 'Workout Programs & Routine Library',
        caption: '14 structured muscle-group routines with category/difficulty filters, muscle tags and custom workout creation.',
      },
      {
        src: '/assets/projects/fittrack/landing.png',
        title: 'Landing Experience',
        caption: 'Editorial dark interface highlighting recovery readiness, training calendar, and volume progression.',
      },
    ],
    techStack: [
      'React 19',
      'Vite',
      'Tailwind CSS 4',
      'Node.js',
      'Express.js 5',
      'MongoDB Atlas',
      'Mongoose',
    ],
    features: [
      'Fitness dashboard with analytics',
      'Workout programs & routine guides',
      'Workout tracking & training logs',
      'Fitness goals & milestones',
      'Progress & biometric analytics',
      'Nutrition, calorie & macronutrient tracking',
      'Hydration tracking',
      'JWT & HttpOnly cookie authentication',
      'Interactive demo mode',
      'Responsive light & dark themes',
    ],
    caseStudy: {
      problem:
        'Fitness enthusiasts often split workouts, body measurements, hydration and calorie logs across disconnected apps or spreadsheets, making it hard to see how training load and recovery align day to day.',
      solution:
        'Built an integrated MERN performance dashboard unifying scheduled workout splits, session logging, macro & hydration journals, milestone targets and readiness insights inside one cohesive interface.',
      frontendImplementation:
        'Engineered with React 19, Vite and Tailwind CSS 4 using modular view routes (Today, Logs, Workouts, Progress, Goals, Nutrition), custom theme switching, responsive navigation and data-rich summary cards.',
      backendImplementation:
        'Built on Node.js and Express.js 5 with structured REST endpoints for workouts, training logs, nutrition entries, hydration records and milestone goals, backed by validation and error-handling middleware.',
      databaseImplementation:
        'Modeled user-scoped fitness documents in MongoDB Atlas with Mongoose schemas linking workout sessions, exercise logs, daily nutrition totals, hydration intake and goal checkpoints.',
      authAndSecurity:
        'Implemented JWT authentication delivered via HttpOnly cookies along with protected routes and a non-destructive demo mode so visitors can explore the full application flow safely.',
      technicalDecisions: [
        'Used HttpOnly cookies for JWT session transport rather than localStorage tokens to reduce XSS exposure.',
        'Separated daily operational logging (Today/Logs) from long-term trend views (Progress/Goals) to keep daily entry friction low.',
        'Included an interactive demo mode so recruiters and users can test dashboard workflows immediately.',
      ],
      challengesAndSolutions: [
        {
          challenge: 'Keeping multiple health domains (workouts, nutrition, hydration, goals) visually clear without clutter.',
          solution:
            'Organized the dashboard around a single focused Today view paired with dedicated workspace tabs and consistent metric card patterns.',
        },
        {
          challenge: 'Supporting cross-origin authentication between the Vercel frontend and hosted API.',
          solution:
            'Configured CORS credentials and cookie flags cleanly alongside JWT verification middleware for authenticated routes.',
        },
      ],
      whatILearned: [
        'Structuring multi-collection Mongoose models for time-oriented user logs.',
        'Designing dark/light athletic UI systems with clear hierarchy and readable data density.',
        'Implementing secure HttpOnly cookie authentication flows in React + Express 5.',
      ],
    },
  },
];

export const additionalProjects = [
  {
    id: 'todoflow',
    number: '03',
    slug: 'todoflow',
    route: '/projects/todoflow',
    title: 'TodoFlow',
    category: 'Full-Stack Task Management Application',
    shortDescription:
      'A full-stack task management application for organizing daily tasks with due dates, active/done counters, completion progress tracking and persistent CRUD workflows.',
    liveUrl: 'https://full-stack-todo-app-sigma-hazel.vercel.app/',
    githubUrl: 'https://github.com/Sangeet-30/Full-Stack-Todo-App',
    showcaseImage: '/assets/projects/todoflow/todoflow-home.png',
    screenshots: [
      {
        src: '/assets/projects/todoflow/todoflow-home.png',
        title: 'TodoFlow — Plan · Do · Done Interface',
        caption: 'Minimalist task manager showing task creation with date picker, Total/Active/Done counters and live Completion Rate progress bar.',
      },
    ],
    techStack: ['React', 'Node.js', 'Express.js', 'MongoDB', 'REST API'],
    features: [
      'Create, read, update and delete daily tasks with due dates',
      'Total, Active and Done task counters with Completion Rate bar',
      'Persistent backend storage with MongoDB',
      'REST API integration between frontend and server',
      'Responsive UI deployed on Vercel',
    ],
    caseStudy: {
      problem:
        'Browser-only todo lists lose data when storage clears or when switching devices; a practical task manager requires real database persistence via an API.',
      solution:
        'Built TodoFlow as a clean full-stack MERN task management app connecting a responsive React client to an Express + MongoDB REST API.',
      frontendImplementation:
        'Implemented an intuitive React task interface handling asynchronous task creation, status toggling, editing and deletion with clear UI feedback.',
      backendImplementation:
        'Created Express.js REST endpoints supporting full CRUD operations, request validation and JSON status responses.',
      databaseImplementation:
        'Stored task documents in MongoDB with completion flags and timestamps so user tasks persist across sessions.',
      authAndSecurity:
        'Configured structured CORS policies and environment-based API configuration for production deployment.',
      technicalDecisions: [
        'Kept the UI focused on fast task entry and clear status updates without visual bloat.',
        'Separated API client helpers from UI components to keep state updates predictable.',
      ],
      challengesAndSolutions: [
        {
          challenge: 'Keeping frontend task lists synchronized with asynchronous database mutations.',
          solution:
            'Updated local state cleanly from verified API responses and handled loading/error states gracefully.',
        },
      ],
      whatILearned: [
        'Connecting a deployed React frontend to a RESTful Express and MongoDB backend.',
        'Designing clean CRUD API contracts and handling asynchronous UI states.',
      ],
    },
  },
  {
    id: 'airbnb-backend-v5',
    number: '04',
    slug: 'airbnb-backend-v5',
    route: '/projects/airbnb-backend-v5',
    title: 'Airbnb Backend V5',
    category: 'Backend & Server-Side Web Application',
    shortDescription:
      'Backend development project featuring user authentication, property listings, session/route protection, and file upload and download functionality.',
    liveUrl: 'https://airbnb-backend-v5.onrender.com/',
    githubUrl:
      'https://github.com/Sangeet-30/airbnb-Backend-Project/tree/Sangeet-30/Version-5_Auth-Upload-Download',
    showcaseImage: '/assets/projects/airbnb/airbnb-home.jpg',
    screenshots: [
      {
        src: '/assets/projects/airbnb/airbnb-home.jpg',
        title: 'Airbnb Backend V5 — Live Home & Property Listings',
        caption: 'Deployed Render application featuring Explore Houses CTA, Available Houses listing grid, favorites and user account navigation.',
      },
    ],
    techStack: ['Node.js', 'Express.js', 'MongoDB', 'Authentication', 'File Upload & Download'],
    features: [
      'User registration & authentication flow',
      'Protected server routes & authorization checks',
      'Property listing showcase & detail views',
      'File upload handling & authorized download endpoints',
      'Deployed live on Render',
    ],
    caseStudy: {
      problem:
        'Listing and booking backends require reliable user authentication paired with safe multipart file uploads and controlled download endpoints rather than open public file exposure.',
      solution:
        'Built Version 5 of the Airbnb Backend project focusing on end-to-end authentication alongside structured file upload and download pipelines deployed on Render.',
      frontendImplementation:
        'Server-rendered/backend-driven request flows tested against live form submissions, file upload forms and download links.',
      backendImplementation:
        'Implemented modular Express.js route handlers and controllers separating authentication routes, resource management and file upload/download endpoints.',
      databaseImplementation:
        'Persisted user credentials and resource metadata in MongoDB to tie uploaded files and listings to authenticated accounts.',
      authAndSecurity:
        'Protected sensitive routes with authentication middleware so only authorized requests can upload, modify or retrieve protected resources.',
      technicalDecisions: [
        'Versioned the project incrementally (reaching Version 5) to isolate and solidify authentication and file-handling mechanics.',
        'Validated uploaded file metadata and served downloads through dedicated Express endpoints.',
      ],
      challengesAndSolutions: [
        {
          challenge: 'Handling multipart file uploads reliably in a deployed cloud environment.',
          solution:
            'Structured upload middleware and file path resolution carefully so uploads and downloads function consistently on Render.',
        },
      ],
      whatILearned: [
        'Managing multipart form data, file upload pipelines and download headers in Express.js.',
        'Structuring incremental backend versions and deploying Node.js services to Render.',
      ],
    },
  },
];

export const allCaseStudyProjects = [...flagshipProjects, ...additionalProjects];

export const compactProjects = [
  {
    title: 'Project Hub',
    category: 'Frontend Showcase',
    description: 'Centralized hub created and deployed to showcase my development projects.',
    tags: ['HTML5', 'CSS3', 'JavaScript'],
    liveUrl: 'https://sangeet-project-hub.vercel.app/',
    githubUrl: 'https://github.com/Sangeet-30/Sangeet-project-hub',
  },
  {
    title: 'Weather App',
    category: 'API Integration',
    description: 'Weather lookup application fetching live conditions and forecast details via external API.',
    tags: ['JavaScript', 'REST API', 'CSS3'],
    liveUrl: 'https://sangeet-30.github.io/JavaScript-API_Projects/weather-app/',
    githubUrl: 'https://github.com/Sangeet-30/JavaScript-API_Projects/tree/Sangeet-30/Weather_App',
  },
  {
    title: 'Myntra Clone',
    category: 'E-Commerce UI',
    description: 'Frontend shopping application built using React and Redux with product browsing and bag state.',
    tags: ['React', 'Redux', 'JavaScript', 'CSS3'],
    liveUrl: 'https://myntra-frontend-sangeet1.vercel.app',
    githubUrl: 'https://github.com/Sangeet-30/React_Projects/tree/Sangeet-30/Myntra-clone',
  },
  {
    title: 'Currency Converter',
    category: 'API Integration',
    description: 'Real-time currency conversion utility using exchange rate API data and instant calculation.',
    tags: ['JavaScript', 'Fetch API', 'HTML5'],
    liveUrl: 'https://sangeet-30.github.io/JavaScript-API_Projects/currency-converter/',
    githubUrl: 'https://github.com/Sangeet-30/JavaScript-API_Projects/tree/Sangeet-30/Currency_Converter',
  },
  {
    title: 'React Calculator',
    category: 'React Utility',
    description: 'Interactive calculator built in React with clean state transitions and responsive button layout.',
    tags: ['React', 'JavaScript', 'CSS3'],
    liveUrl: 'https://sangeet-30.github.io/React_Projects/Calculator/',
    githubUrl: 'https://github.com/Sangeet-30/React_Projects/tree/Sangeet-30/Calculator',
  },
  {
    title: 'Shopping Website',
    category: 'Frontend App',
    description: 'Interactive shopping interface with product cards, filtering and cart updates.',
    tags: ['JavaScript', 'REST API', 'CSS3'],
    liveUrl: 'https://sangeet-30.github.io/JavaScript-API_Projects/shopping-site/',
    githubUrl: 'https://github.com/Sangeet-30/JavaScript-API_Projects/tree/Sangeet-30/Shopping_Site',
  },
  {
    title: 'React Todo App',
    category: 'React App',
    description: 'Component-driven task manager practicing React hooks, controlled inputs and state updates.',
    tags: ['React', 'Hooks', 'CSS3'],
    liveUrl: 'https://sangeet-30.github.io/React_Projects/Todo-App/',
    githubUrl: 'https://github.com/Sangeet-30/React_Projects/tree/Sangeet-30/Todo-App',
  },
  {
    title: 'Rock Paper Scissors',
    category: 'Interactive Game',
    description: 'Browser game with score tracking, randomized computer moves and instant round feedback.',
    tags: ['JavaScript', 'DOM', 'CSS3'],
    liveUrl: 'https://sangeet-30.github.io/JavaScript-Mini_Projects/rock-paper-scissors/',
    githubUrl: 'https://github.com/Sangeet-30/JavaScript-Mini_Projects/tree/Sangeet-30/Rock-Paper-Scissors',
  },
  {
    title: 'Stopwatch',
    category: 'JavaScript Utility',
    description: 'Precision timer utility practicing intervals, lap tracking and start/pause/reset controls.',
    tags: ['JavaScript', 'DOM', 'CSS3'],
    liveUrl: 'https://sangeet-30.github.io/JavaScript-Mini_Projects/stopwatch/',
    githubUrl: 'https://github.com/Sangeet-30/JavaScript-Mini_Projects/tree/Sangeet-30/Stopwatch',
  },
  {
    title: 'Countdown Timer',
    category: 'JavaScript Utility',
    description: 'Event countdown tool computing remaining days, hours, minutes and seconds dynamically.',
    tags: ['JavaScript', 'HTML5', 'CSS3'],
    liveUrl: 'https://sangeet-30.github.io/JavaScript-Mini_Projects/countdown-timer/',
    githubUrl: 'https://github.com/Sangeet-30/JavaScript-Mini_Projects/tree/Sangeet-30/Countdown-Timer',
  },
];

export const githubRepositories = [
  {
    name: 'CrewWeave',
    description:
      'Full-stack team collaboration platform with multi-workspace Kanban boards, Socket.IO real-time sync, RBAC and Cloudinary uploads.',
    tags: ['React', 'Node.js', 'Express.js', 'MongoDB', 'Socket.IO', 'Cloudinary'],
    githubUrl: 'https://github.com/Sangeet-30/CrewWeave',
    liveUrl: 'https://crewweave.vercel.app/',
  },
  {
    name: 'FitTrack-performance-lab',
    description:
      'Full-stack fitness tracking platform featuring workout programs, progress analytics, nutrition, hydration and HttpOnly JWT auth.',
    tags: ['React 19', 'Tailwind CSS 4', 'Node.js', 'Express.js 5', 'MongoDB Atlas'],
    githubUrl: 'https://github.com/Sangeet-30/FitTrack-performance-lab',
    liveUrl: 'https://fit-track-performance-lab.vercel.app/',
  },
  {
    name: 'Sangeet-Portfolio',
    description:
      'Personal developer portfolio built with React 19, Vite, Tailwind CSS 4, and Motion showcasing projects, case studies, skills, certifications, and PDF resume.',
    tags: ['React 19', 'Vite', 'Tailwind CSS 4', 'React Router', 'Motion'],
    githubUrl: 'https://github.com/Sangeet-30/Sangeet-Portfolio',
  },
  {
    name: 'Full-Stack-Todo-App',
    description:
      'Full-stack task management application (TodoFlow) built with React, Node.js, Express.js and MongoDB for daily task workflows.',
    tags: ['React', 'Node.js', 'Express.js', 'MongoDB', 'REST API'],
    githubUrl: 'https://github.com/Sangeet-30/Full-Stack-Todo-App',
    liveUrl: 'https://full-stack-todo-app-sigma-hazel.vercel.app/',
  },
  {
    name: 'airbnb-Backend-Project',
    description:
      'Express and MongoDB backend project (Version 5) implementing authentication, protected routes, file upload and download workflows.',
    tags: ['Node.js', 'Express.js', 'MongoDB', 'Authentication', 'File Upload'],
    githubUrl:
      'https://github.com/Sangeet-30/airbnb-Backend-Project/tree/Sangeet-30/Version-5_Auth-Upload-Download',
    liveUrl: 'https://airbnb-backend-v5.onrender.com/',
  },
];
