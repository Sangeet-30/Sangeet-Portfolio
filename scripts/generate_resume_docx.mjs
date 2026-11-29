import fs from 'node:fs';
import path from 'node:path';
import {
  Document,
  Packer,
  Paragraph,
  TextRun,
  ExternalHyperlink,
  AlignmentType,
  BorderStyle,
  HeadingLevel,
  convertInchesToTwip,
} from 'docx';

const OUTPUT_PATH = path.resolve(
  process.cwd(),
  'public',
  'assets',
  'resume',
  'Sangeet-Full-Stack-Developer-Resume.docx'
);

const PURPLE = '6D28D9';
const DARK = '18181B';
const MUTED = '52525B';
const RULE = 'DDD6FE';
const FONT = 'Calibri';

function hyper(label, url, size = 19) {
  return new ExternalHyperlink({
    link: url,
    children: [
      new TextRun({
        text: label,
        font: FONT,
        size,
        color: PURPLE,
        underline: {},
      }),
    ],
  });
}

function sectionHeading(title) {
  return new Paragraph({
    heading: HeadingLevel.HEADING_2,
    spacing: { before: 160, after: 70 },
    border: {
      bottom: {
        color: RULE,
        space: 3,
        style: BorderStyle.SINGLE,
        size: 6,
      },
    },
    keepNext: true,
    children: [
      new TextRun({
        text: title,
        bold: true,
        font: FONT,
        size: 23,
        color: PURPLE,
      }),
    ],
  });
}

function bulletItem(text, boldPrefix = '') {
  const children = [
    new TextRun({
      text: '•  ',
      font: FONT,
      size: 20,
      color: PURPLE,
    }),
  ];
  if (boldPrefix) {
    children.push(
      new TextRun({
        text: boldPrefix,
        bold: true,
        font: FONT,
        size: 20,
        color: DARK,
      })
    );
  }
  children.push(
    new TextRun({
      text,
      font: FONT,
      size: 20,
      color: DARK,
    })
  );
  return new Paragraph({
    spacing: { after: 45, line: 260 },
    indent: { left: convertInchesToTwip(0.18), hanging: convertInchesToTwip(0.14) },
    children,
  });
}

function projectHeader(title, subtitle, liveUrl, githubUrl) {
  return new Paragraph({
    spacing: { before: 100, after: 30 },
    keepNext: true,
    children: [
      new TextRun({ text: title, bold: true, font: FONT, size: 21, color: DARK }),
      new TextRun({ text: ` — ${subtitle}  |  `, font: FONT, size: 20, color: DARK }),
      hyper('Live Demo', liveUrl, 20),
      new TextRun({ text: '  |  ', font: FONT, size: 20, color: MUTED }),
      hyper('GitHub', githubUrl, 20),
    ],
  });
}

async function generate() {
  fs.mkdirSync(path.dirname(OUTPUT_PATH), { recursive: true });

  const doc = new Document({
    creator: 'Sangeet',
    title: 'Sangeet - Full Stack Developer Resume',
    description: 'ATS-friendly resume for Sangeet, Full Stack Developer (MERN Stack)',
    sections: [
      {
        properties: {
          page: {
            margin: {
              top: convertInchesToTwip(0.5),
              bottom: convertInchesToTwip(0.5),
              left: convertInchesToTwip(0.6),
              right: convertInchesToTwip(0.6),
            },
          },
        },
        children: [
          new Paragraph({
            spacing: { after: 30 },
            children: [
              new TextRun({
                text: 'SANGEET',
                bold: true,
                font: FONT,
                size: 46,
                color: DARK,
              }),
            ],
          }),
          new Paragraph({
            spacing: { after: 45 },
            children: [
              new TextRun({
                text: 'Full Stack Developer | MERN Stack  •  Frontend Developer',
                bold: true,
                font: FONT,
                size: 22,
                color: PURPLE,
              }),
            ],
          }),
          new Paragraph({
            spacing: { after: 110 },
            alignment: AlignmentType.LEFT,
            children: [
              new TextRun({ text: 'New Delhi, India  |  ', font: FONT, size: 19, color: MUTED }),
              hyper('+91 9312621237', 'tel:+919312621237', 19),
              new TextRun({ text: '  |  ', font: FONT, size: 19, color: MUTED }),
              hyper('kumarsangeet724@gmail.com', 'mailto:kumarsangeet724@gmail.com', 19),
              new TextRun({ text: '  |  ', font: FONT, size: 19, color: MUTED }),
              hyper('LinkedIn', 'https://www.linkedin.com/in/sangeet-a62094255/', 19),
              new TextRun({ text: '  |  ', font: FONT, size: 19, color: MUTED }),
              hyper('GitHub: Sangeet-30', 'https://github.com/Sangeet-30', 19),
            ],
          }),

          sectionHeading('PROFESSIONAL SUMMARY'),
          new Paragraph({
            spacing: { after: 80, line: 270 },
            children: [
              new TextRun({
                text:
                  'Full Stack Developer specializing in the MERN stack, with hands-on experience building and deploying modern web applications using React, Node.js, Express.js, and MongoDB. Experienced in developing responsive user interfaces, REST APIs, authentication systems, database integrations, and real-time application features. Built full-stack projects including fitness tracking and team collaboration platforms. Strong foundation in JavaScript, Redux, Python, and Data Structures & Algorithms, focused on developing maintainable and practical software solutions.',
                font: FONT,
                size: 20,
                color: DARK,
              }),
            ],
          }),

          sectionHeading('TECHNICAL SKILLS'),
          ...[
            ['Programming: ', 'JavaScript ES6+, Python, HTML5, CSS3'],
            ['Frontend: ', 'React 19, Redux, Redux Toolkit, React Router, Tailwind CSS 4, Vite'],
            ['Backend: ', 'Node.js, Express.js 5, REST APIs, Socket.IO'],
            ['Database: ', 'MongoDB, Mongoose, MySQL'],
            [
              'Authentication & Security: ',
              'JWT Authentication, HttpOnly Cookies, Protected Routes, Role-Based Access Control (RBAC)',
            ],
            ['Cloud & Deployment: ', 'Cloudinary, MongoDB Atlas, Vercel, GitHub Pages, Netlify, Render'],
            [
              'Tools & Core: ',
              'Git, GitHub, VS Code, Data Structures and Algorithms, Responsive Web Design, API Integration',
            ],
          ].map(
            ([label, value]) =>
              new Paragraph({
                spacing: { after: 35, line: 255 },
                children: [
                  new TextRun({ text: label, bold: true, font: FONT, size: 20, color: DARK }),
                  new TextRun({ text: value, font: FONT, size: 20, color: DARK }),
                ],
              })
          ),

          sectionHeading('FULL-STACK & BACKEND PROJECTS'),

          projectHeader(
            'FitTrack Pro',
            'Full-Stack Fitness Tracking Platform',
            'https://fit-track-performance-lab.vercel.app/',
            'https://github.com/Sangeet-30/FitTrack-performance-lab'
          ),
          new Paragraph({
            spacing: { after: 40 },
            keepNext: true,
            children: [
              new TextRun({
                text: 'Stack: React 19, Vite, Tailwind CSS 4, Node.js, Express.js 5, MongoDB Atlas, Mongoose',
                italics: true,
                font: FONT,
                size: 18,
                color: MUTED,
              }),
            ],
          }),
          bulletItem(
            'Developed a responsive full-stack fitness tracking application with integrated dashboard analytics and progress tracking.'
          ),
          bulletItem(
            'Implemented workout programs, training logs, fitness goals, and milestone tracking workflows.'
          ),
          bulletItem(
            'Built daily nutrition, calorie, macronutrient, and hydration tracking modules with light and dark theme support.'
          ),
          bulletItem(
            'Implemented JWT authentication using HttpOnly cookies, protected routes, and an interactive demo mode.'
          ),
          bulletItem(
            'Integrated React frontend views with Express.js 5 REST APIs and MongoDB Atlas persistence via Mongoose.'
          ),

          projectHeader(
            'CrewWeave',
            'Full-Stack Team Collaboration & Task Management Platform',
            'https://crewweave.vercel.app/',
            'https://github.com/Sangeet-30/CrewWeave'
          ),
          new Paragraph({
            spacing: { after: 40 },
            keepNext: true,
            children: [
              new TextRun({
                text: 'Stack: React, Vite, Node.js, Express.js, MongoDB, Socket.IO, Cloudinary',
                italics: true,
                font: FONT,
                size: 18,
                color: MUTED,
              }),
            ],
          }),
          bulletItem(
            'Implemented multi-workspace, team, project, and task management within a unified collaboration platform.'
          ),
          bulletItem(
            'Built interactive Kanban boards and list views alongside task dependencies and workspace analytics.'
          ),
          bulletItem(
            'Integrated real-time collaboration using Socket.IO for live updates, comments, notifications, and activity logs.'
          ),
          bulletItem(
            'Implemented JWT authentication, protected routes, and Role-Based Access Control (RBAC) across workspaces.'
          ),
          bulletItem('Integrated Cloudinary for cloud media and file uploads.'),

          projectHeader(
            'TodoFlow',
            'Full-Stack Task Management Application',
            'https://full-stack-todo-app-sigma-hazel.vercel.app/',
            'https://github.com/Sangeet-30/Full-Stack-Todo-App'
          ),
          bulletItem(
            'Built a full-stack task management application with React, Node.js, Express.js, and MongoDB for organizing and managing daily tasks.'
          ),

          projectHeader(
            'Airbnb Backend V5',
            'Backend Authentication & File Handling Project',
            'https://airbnb-backend-v5.onrender.com/',
            'https://github.com/Sangeet-30/airbnb-Backend-Project/tree/Sangeet-30/Version-5_Auth-Upload-Download'
          ),
          bulletItem(
            'Developed a Node.js and Express.js backend application featuring user authentication, protected routes, and file upload and download functionality.'
          ),

          sectionHeading('WORK EXPERIENCE'),
          new Paragraph({
            spacing: { before: 60, after: 30 },
            keepNext: true,
            children: [
              new TextRun({ text: 'Quality Engineer', bold: true, font: FONT, size: 21, color: DARK }),
              new TextRun({
                text: ' — Balaji Aluminium Extrusions (P) Ltd.  |  February 2024 – October 2025 (1 year 9 months)',
                font: FONT,
                size: 20,
                color: DARK,
              }),
            ],
          }),
          bulletItem(
            'Worked in quality inspection and assurance, GD&T dimensional inspection, testing equipment (VMM, UTM, Spectro), 5S documentation, and production quality processes.'
          ),

          sectionHeading('EDUCATION'),
          new Paragraph({
            spacing: { before: 60, after: 25 },
            keepNext: true,
            children: [
              new TextRun({
                text: 'Bachelor of Technology (B.Tech) — Mechanical Engineering',
                bold: true,
                font: FONT,
                size: 21,
                color: DARK,
              }),
              new TextRun({
                text: '  |  July 2021 – December 2024  |  First Division',
                font: FONT,
                size: 20,
                color: DARK,
              }),
            ],
          }),
          new Paragraph({
            spacing: { after: 35 },
            children: [
              new TextRun({
                text: 'Ganga Institute of Technology & Management (GITAM) — Maharishi Dayanand University (MDU), Rohtak',
                font: FONT,
                size: 20,
                color: DARK,
              }),
            ],
          }),
          new Paragraph({
            spacing: { after: 70 },
            children: [
              new TextRun({
                text: 'Diploma in Mechanical Engineering',
                bold: true,
                font: FONT,
                size: 20,
                color: DARK,
              }),
              new TextRun({
                text: '  |  August 2017 – October 2020 — School of Diploma Engineering (Ganga Technical Campus)',
                font: FONT,
                size: 20,
                color: DARK,
              }),
            ],
          }),

          sectionHeading('CERTIFICATIONS (KNOWLEDGEGATE) & HONORS'),
          ...[
            [
              'NodeJs + ExpressJs + MongoDB',
              '93%',
              'October 14, 2026',
              'https://knowledgegate.in/certificate/CFF2999A',
            ],
            [
              'React and Redux',
              '98%',
              'September 8, 2026',
              'https://knowledgegate.in/certificate/27F09C79',
            ],
            [
              'Complete JAVASCRIPT',
              '100%',
              'August 5, 2026',
              'https://knowledgegate.in/certificate/4B1D0450',
            ],
            [
              'Complete CSS',
              '100%',
              'July 22, 2026',
              'https://knowledgegate.in/certificate/CFA45A1D',
            ],
            [
              'Complete HTML',
              '100%',
              'July 22, 2026',
              'https://knowledgegate.in/certificate/59F58C58',
            ],
          ].map(
            ([title, score, date, url]) =>
              new Paragraph({
                spacing: { after: 40, line: 255 },
                indent: { left: convertInchesToTwip(0.18), hanging: convertInchesToTwip(0.14) },
                children: [
                  new TextRun({ text: '•  ', font: FONT, size: 20, color: PURPLE }),
                  new TextRun({ text: title, bold: true, font: FONT, size: 20, color: DARK }),
                  new TextRun({
                    text: ` — Score: ${score}  |  Issued: ${date}  |  `,
                    font: FONT,
                    size: 20,
                    color: DARK,
                  }),
                  hyper('Verify Certificate', url, 20),
                ],
              })
          ),
          bulletItem('1st Prize — Tech-Manthan Project Competition', 'Honor / Award: '),
        ],
      },
    ],
  });

  const buffer = await Packer.toBuffer(doc);
  fs.writeFileSync(OUTPUT_PATH, buffer);
  console.log(`Generated DOCX at ${OUTPUT_PATH} (${buffer.length} bytes)`);
}

generate().catch((err) => {
  console.error(err);
  process.exit(1);
});
