export const personal = {
  brand: 'SANGEET.DEV',
  name: 'SANGEET',
  fullName: 'Sangeet',
  title: 'Full Stack Developer | MERN Stack',
  secondaryTitle: 'Frontend Developer',
  location: 'New Delhi, India',
  email: 'kumarsangeet724@gmail.com',
  emailHref: 'mailto:kumarsangeet724@gmail.com',
  linkedin: 'https://www.linkedin.com/in/sangeet-a62094255/',
  github: 'https://github.com/Sangeet-30',
  siteUrl: (
    import.meta.env.VITE_SITE_URL ||
    (typeof __RESOLVED_SITE_URL__ !== 'undefined' ? __RESOLVED_SITE_URL__ : '')
  ).replace(/\/$/, ''),
  availability: 'Open to Full Stack Developer & Frontend Developer roles',
  profileImage: '/assets/profile/sangeet-profile.png',
  profileAlt: 'Portrait of Sangeet, Full Stack Developer',
  resume: {
    pdfPath: '/assets/resume/Sangeet-Full-Stack-Developer-Resume.pdf',
    pdfFilename: 'Sangeet-Full-Stack-Developer-Resume.pdf',
  },
  hero: {
    eyebrow: "HELLO, I'M SANGEET",
    headlineStart: 'Building Digital Experiences',
    headlineAccent: 'From Frontend to Backend.',
    description:
      'I build modern, responsive and scalable web applications using React, Node.js, Express.js and MongoDB. From intuitive frontend experiences to reliable backend systems, I enjoy turning ideas into functional digital products.',
  },
  intro: {
    heading: 'Turning Ideas Into Working Products.',
    paragraphs: [
      "I'm currently focused on Full Stack MERN Development in New Delhi, building and deploying scalable web applications with React, Redux, Node.js, Express.js and MongoDB—including CrewWeave, FitTrack Pro, TodoFlow and Airbnb Backend V5.",
      'Prior to software development, I worked for 1 year 9 months as a Quality Engineer (2024–2025) after completing a B.Tech in Mechanical Engineering (2021–2024) and a Diploma in Mechanical Engineering (2017–2020).',
    ],
    highlights: [
      'Frontend Development',
      'Backend Engineering',
      'Database Integration',
      'REST API Development',
      'Full-Stack Application Development',
    ],
  },
  about: {
    heading: 'More About Me.',
    biography: [
      "I'm currently a Full Stack Developer based in New Delhi, India, building practical, production-deployed web applications with React, Redux, Node.js, Express.js and MongoDB.",
      'Through hands-on projects such as CrewWeave, FitTrack Pro, TodoFlow and Airbnb Backend V5, I have developed end-to-end experience across responsive user interfaces, REST APIs, Socket.IO real-time collaboration, database modeling and authentication systems.',
      'Before transitioning full-time into software development, I worked as a Quality Engineer at Balaji Aluminium Extrusions (P) Ltd. (February 2024 – October 2025), where I sharpened my analytical thinking, structured problem-solving and attention to detail.',
      'Earlier, I earned a Bachelor of Technology (B.Tech) in Mechanical Engineering with First Division (2021–2024) following a three-year Diploma in Mechanical Engineering (2017–2020).',
      "I'm continuously improving my software engineering skills and looking for Full Stack Developer and Frontend Developer opportunities.",
    ],
    interests: [
      'Full-Stack MERN Architecture',
      'Component Systems & Responsive UI',
      'RESTful APIs & Authentication Flows',
      'Real-Time Features with Socket.IO',
      'Data Structures & Problem Solving',
    ],
    strengths: [
      {
        title: 'Structured Problem-Solving',
        description:
          'Analytical discipline from Mechanical and Quality Engineering applied to debugging, schema modeling and application architecture.',
      },
      {
        title: 'End-to-End Ownership',
        description:
          'Comfortable moving from responsive React interfaces to Express APIs, MongoDB schemas and production deployment.',
      },
      {
        title: 'Attention to Detail',
        description:
          'Focus on clean validation, accessible markup, predictable state management and reliable user flows.',
      },
    ],
  },
  footer: {
    tagline: 'Building modern web experiences, one project at a time.',
  },
};
