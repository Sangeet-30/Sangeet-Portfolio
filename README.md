# SANGEET.DEV

Personal developer portfolio of **Sangeet** — a Full Stack Developer (MERN Stack) based in New Delhi, India, building modern, responsive, and scalable web applications with React, Node.js, Express.js, and MongoDB.

- **Portfolio Live URL:** Configurable via `VITE_SITE_URL` upon deployment *(not yet published to a custom domain)*
- **GitHub:** [github.com/Sangeet-30](https://github.com/Sangeet-30)
- **LinkedIn:** [linkedin.com/in/sangeet-a62094255](https://www.linkedin.com/in/sangeet-a62094255/)

---

## 1. Overview

**SANGEET.DEV** is a multi-page React 19 + Vite + Tailwind CSS 4 developer portfolio featuring flagship full-stack case studies, live deployed project demos, an interactive PDF resume preview and download workflow, verified KnowledgeGate certifications, engineering education and experience timelines, accessible modal dialogs, and a single-button System / Dark / Light theme switcher.

---

## 2. Live Demo

- **Portfolio Live URL:** Set `VITE_SITE_URL` in your deployment environment once deployed on Vercel.
- **Featured Deployed Applications:**
  - **01 — CrewWeave:** [crewweave.vercel.app](https://crewweave.vercel.app/) ([GitHub](https://github.com/Sangeet-30/CrewWeave))
  - **02 — FitTrack Pro:** [fit-track-performance-lab.vercel.app](https://fit-track-performance-lab.vercel.app/) ([GitHub](https://github.com/Sangeet-30/FitTrack-performance-lab))
  - **03 — TodoFlow:** [full-stack-todo-app-sigma-hazel.vercel.app](https://full-stack-todo-app-sigma-hazel.vercel.app/) ([GitHub](https://github.com/Sangeet-30/Full-Stack-Todo-App))
  - **04 — Airbnb Backend V5:** [airbnb-backend-v5.onrender.com](https://airbnb-backend-v5.onrender.com/) ([GitHub](https://github.com/Sangeet-30/airbnb-Backend-Project/tree/Sangeet-30/Version-5_Auth-Upload-Download))

---

## 3. Screenshots

### Flagship Project 01 — CrewWeave
![CrewWeave Platform Showcase](public/assets/projects/crewweave/crewweave-showcase.jpg)
![CrewWeave Interactive Kanban Board](public/assets/projects/crewweave/kanban.jpg)

### Flagship Project 02 — FitTrack Pro
![FitTrack Pro Platform Overview](public/assets/projects/fittrack/fittrack-showcase.jpg)
![FitTrack Pro Workouts Library](public/assets/projects/fittrack/workouts.jpg)

### Additional Full-Stack & Backend Projects
![TodoFlow Task Manager](public/assets/projects/todoflow/todoflow-home.png)
![Airbnb Backend V5 Live Home](public/assets/projects/airbnb/airbnb-home.jpg)

---

## 4. Features

- **Responsive Design:** Fluid typography (`clamp()`), adaptive grids, mobile navigation drawer, and zero horizontal overflow across mobile (`360px` / `390px`), tablet (`768px`), laptop (`1024px`), and desktop (`1440px+`) viewports.
- **System, Dark & Light Themes:** Single-button theme switcher cycling through System (`prefers-color-scheme`), Dark, and Light modes with `localStorage` persistence (`sangeet-theme`) and an inline pre-paint script in `index.html` to prevent theme flashing.
- **Home & About Pages:** Editorial hero with portrait integration, concise homepage briefs linking to each inner route, and a dedicated `/about` page with biography, engineering strengths, technical interests, and reverse-chronological career journey.
- **Project Showcase & Detailed Case Studies:** Large-format spotlights for **CrewWeave** and **FitTrack Pro** (main showcase + 3 app screenshots below), **TodoFlow**, **Airbnb Backend V5**, and 10 frontend practice builds with live demos, plus full architectural case study pages (`/projects/crewweave`, `/projects/fittrack-pro`, `/projects/todoflow`, `/projects/airbnb-backend-v5`).
- **Experience & Education:** Dedicated `/experience` page detailing Quality Engineering experience at Balaji Aluminium Extrusions (P) Ltd., B.Tech in Mechanical Engineering (GITAM / MDU Rohtak), Diploma in Mechanical Engineering (Ganga Technical Campus), and Matriculation.
- **Certifications & Achievements:** Dedicated `/certifications` page displaying all 5 KnowledgeGate completion certificates with PNG previews, PDF view/download, verification links, and verified honors (including 1st Position — Tech-Manthan Project Competition).
- **Contact Form:** Validated contact form with optional Formspree integration (`VITE_FORMSPREE_ENDPOINT`), loading/success/error states, duplicate-submission prevention, honeypot anti-spam protection, and a user-triggered pre-filled `mailto:` fallback when no endpoint is configured.
- **PDF Resume Preview & Download:** Integrated single-page ATS-friendly PDF resume (`/assets/resume/Sangeet-Full-Stack-Developer-Resume.pdf`) with direct download, open-in-new-tab, and an in-app PDF preview modal.
- **SEO & Social Sharing Metadata:** Route-specific page titles and descriptions (`SeoHead.jsx`), JSON-LD `Person` structured data, Open Graph and Twitter card metadata, plus build-time `sitemap.xml`, `robots.txt`, canonical tags, and absolute `og:image`/`twitter:image` URL generation driven by `VITE_SITE_URL`.
- **Accessibility Features:** Semantic landmarks, skip-to-content link, visible focus indicators, descriptive `alt` text, `prefers-reduced-motion` support, and accessible modal dialogs (`ResumeModal` & `LightboxModal`) with React portals, `Escape`-to-close, focus trapping, focus restoration, and background `inert` locking.

---

## 5. Tech Stack

- **Frontend:** React 19, React Router 7, Tailwind CSS 4, Motion (`motion/react`), Lucide React
- **Build & Tooling:** Vite 6, `@tailwindcss/vite`, ESLint 9
- **Testing:** Vitest, React Testing Library, `@testing-library/jest-dom`, jsdom
- **Deployment:** Vercel (with SPA rewrites and static asset cache headers in `vercel.json`)

---

## 6. Project Structure

```text
Sangeet-Portfolio/
├── public/
│   ├── assets/
│   │   ├── branding/          # logo.svg, favicon.svg
│   │   ├── certificates/      # 5 KnowledgeGate PDFs + previews/
│   │   ├── profile/           # sangeet-profile.png
│   │   ├── projects/          # crewweave/, fittrack/, todoflow/, airbnb/ screenshots
│   │   └── resume/            # Sangeet-Full-Stack-Developer-Resume.pdf
│   ├── robots.txt
│   └── sitemap.xml
├── scripts/
│   └── generate_resume_pdf.py # ATS PDF generator script (ReportLab)
├── src/
│   ├── components/
│   │   ├── common/            # LightboxModal, ResumeModal, SeoHead
│   │   ├── layout/            # Footer, ScrollHelpers
│   │   ├── navigation/        # Navbar, ThemeSwitcher
│   │   ├── projects/          # CaseStudyView, FeaturedProjectSpotlight
│   │   ├── sections/          # Hero, Intro, Skills, GitHub, HomeOverviewBriefs, ContactCta
│   │   └── ui/                # Button, SectionHeading, TechIcon
│   ├── data/                  # Centralized portfolio content modules
│   ├── hooks/                 # useAccessibleModal
│   ├── layouts/               # MainLayout
│   ├── pages/                 # Home, About, Projects, Experience, Certifications, Contact, NotFound + projects/*
│   ├── providers/             # ThemeProvider
│   ├── styles/                # index.css (Tailwind CSS 4 + CSS theme tokens)
│   ├── test/                  # setup.js, App.test.jsx
│   ├── utils/                 # seoFiles.js
│   ├── App.jsx
│   └── main.jsx
├── .env.example
├── .gitignore
├── eslint.config.js
├── index.html
├── LICENSE
├── package.json
├── vercel.json
└── vite.config.js
```

---

## 7. Installation and Setup

```bash
git clone https://github.com/Sangeet-30/Sangeet-Portfolio.git
cd Sangeet-Portfolio
npm install
npm run dev
```

To configure optional environment variables locally:

```bash
cp .env.example .env
```

---

## 8. Environment Variables

Defined in [`.env.example`](.env.example) (never commit `.env` files):

| Variable | Required | Description |
| :--- | :--- | :--- |
| `VITE_SITE_URL` | Recommended for production | Canonical production URL (e.g., `https://your-domain.vercel.app`). Used at build time to emit absolute `<loc>` URLs in `dist/sitemap.xml`, `Sitemap:` in `dist/robots.txt`, canonical `<link>` tags, and absolute `og:image` / `twitter:image` tags in `dist/index.html`. |
| `VITE_FORMSPREE_ENDPOINT` | Optional | Formspree endpoint URL (e.g., `https://formspree.io/f/your-form-id`). When omitted, the Contact form uses a pre-filled `mailto:` draft fallback. |

---

## 9. Available Scripts

From [`package.json`](package.json):

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start the Vite local development server |
| `npm run build` | Build production assets into `dist/` and generate `sitemap.xml` / `robots.txt` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint across the repository |
| `npm test` | Run the Vitest test suite (`vitest run`) |

---

## 10. Deployment

The repository is configured for **Vercel** via [`vercel.json`](vercel.json):

1. Import `Sangeet-30/Sangeet-Portfolio` in Vercel with Framework Preset **Vite**.
2. Build Command: `npm run build` | Output Directory: `dist`.
3. Add `VITE_SITE_URL` (and optionally `VITE_FORMSPREE_ENDPOINT`) in Vercel Project Environment Variables.
4. [`vercel.json`](vercel.json) rewrites all routes (`/(.*)`) to `/index.html` so direct visits and refreshes on nested routes work seamlessly.

---

## 11. Author

**Sangeet** — Full Stack Developer | MERN Stack (New Delhi, India)

- **Email:** [kumarsangeet724@gmail.com](mailto:kumarsangeet724@gmail.com)
- **GitHub:** [github.com/Sangeet-30](https://github.com/Sangeet-30)
- **LinkedIn:** [linkedin.com/in/sangeet-a62094255](https://www.linkedin.com/in/sangeet-a62094255/)

---

## 12. License

This project is licensed under the **MIT License** — see the [`LICENSE`](LICENSE) file for details.
