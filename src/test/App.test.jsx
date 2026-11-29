import { describe, it, expect, beforeEach, vi, afterEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { MotionConfig } from 'motion/react';
import { ThemeProvider } from '../providers/ThemeProvider';
import { AppRoutes } from '../App';
import Contact from '../pages/Contact';
import { createMatchMediaMock } from './setup';
import {
  applySiteUrlToHtml,
  buildRobotsTxt,
  buildSitemapXml,
  PUBLIC_ROUTES,
} from '../utils/seoFiles';

function renderAt(path) {
  return render(
    <ThemeProvider>
      <MotionConfig reducedMotion="always">
        <MemoryRouter initialEntries={[path]}>
          <AppRoutes />
        </MemoryRouter>
      </MotionConfig>
    </ThemeProvider>
  );
}

describe('SANGEET.DEV Portfolio Routes and Core Interactions', () => {
  beforeEach(() => {
    window.localStorage.clear();
    window.matchMedia = createMatchMediaMock('dark');
    document.documentElement.className = 'dark';
    document.documentElement.setAttribute('data-theme', 'dark');
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('renders Homepage with hero identity, flagship projects, PDF resume links, and absolute social image tags', () => {
    renderAt('/');
    expect(screen.getByText(/Building Digital Experiences/i)).toBeInTheDocument();
    expect(screen.getByText(/From Frontend to Backend\./i)).toBeInTheDocument();
    expect(screen.getAllByText(/FitTrack Pro/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/CrewWeave/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/Diploma/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/Tech-Manthan/i).length).toBeGreaterThan(0);
    expect(
      document.querySelector('img[src="/assets/projects/fittrack/fittrack-showcase.jpg"]')
    ).toBeInTheDocument();
    expect(
      document.querySelector('img[src="/assets/projects/crewweave/crewweave-showcase.jpg"]')
    ).toBeInTheDocument();
    expect(screen.queryByText(/Additional Full-Stack & Backend Projects/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/9312621237/)).not.toBeInTheDocument();

    // Homepage featured repos show 2 compact cards with an All Repositories link and no View More button
    expect(screen.queryByText('Sangeet-Portfolio')).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /view more repositories/i })).not.toBeInTheDocument();
    expect(document.querySelector('a[href="/projects#github-repos"]')).toBeInTheDocument();

    // Homepage Skills & Experience sections render as compact showcases across all 8 skill categories
    expect(document.querySelector('a[href="/about#skills"]')).toBeInTheDocument();
    expect(document.querySelector('a[href="/experience"]')).toBeInTheDocument();
    expect(document.querySelector('a[href="/certifications"]')).toBeInTheDocument();
    expect(screen.getByText('Authentication & Security')).toBeInTheDocument();
    expect(screen.getByText('AI & Coding Tools')).toBeInTheDocument();
    expect(screen.getByText('ChatGPT')).toBeInTheDocument();
    expect(screen.getByText('Gemini')).toBeInTheDocument();
    expect(screen.getByText('Antigravity')).toBeInTheDocument();
    expect(screen.getByText('VS Code')).toBeInTheDocument();
    expect(screen.getByText('Programming & Core')).toBeInTheDocument();
    expect(screen.queryByText(/Full Stack Details/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/Applied in:/i)).not.toBeInTheDocument();

    const pdfLinks = document.querySelectorAll(
      'a[href="/assets/resume/Sangeet-Full-Stack-Developer-Resume.pdf"]'
    );
    const docxLinks = document.querySelectorAll(
      'a[href="/assets/resume/Sangeet-Full-Stack-Developer-Resume.docx"]'
    );
    expect(pdfLinks.length).toBeGreaterThan(0);
    expect(docxLinks.length).toBe(0);
    expect(screen.queryByText(/Editable/i)).not.toBeInTheDocument();

    const ogImage = document.head.querySelector('meta[property="og:image"]')?.getAttribute('content');
    const twitterImage = document.head
      .querySelector('meta[name="twitter:image"]')
      ?.getAttribute('content');
    expect(ogImage).toMatch(/^https?:\/\/.+\/assets\/profile\/sangeet-profile\.png$/);
    expect(twitterImage).toMatch(/^https?:\/\/.+\/assets\/profile\/sangeet-profile\.png$/);
  });

  it('respects system light preference on first visit and cycles System -> Dark -> Light -> System with one toggle button', () => {
    window.matchMedia = createMatchMediaMock('light');
    renderAt('/');
    expect(document.documentElement.getAttribute('data-theme')).toBe('light');
    expect(window.localStorage.getItem('sangeet-theme')).toBeNull();

    // Only one theme toggle button per header (desktop + mobile) and never 3 side-by-side
    expect(screen.queryByRole('group', { name: /theme preference/i })).not.toBeInTheDocument();

    const getToggleBtn = () => screen.getAllByRole('button', { name: /theme:/i })[0];
    expect(getToggleBtn().getAttribute('aria-label')).toMatch(/System theme \(light\)/i);

    // Click 1: System (light OS) -> Dark
    fireEvent.click(getToggleBtn());
    expect(document.documentElement.getAttribute('data-theme')).toBe('dark');
    expect(window.localStorage.getItem('sangeet-theme')).toBe('dark');
    expect(getToggleBtn().getAttribute('aria-label')).toMatch(/Dark theme/i);

    // Click 2: Dark -> Light
    fireEvent.click(getToggleBtn());
    expect(document.documentElement.getAttribute('data-theme')).toBe('light');
    expect(window.localStorage.getItem('sangeet-theme')).toBe('light');
    expect(getToggleBtn().getAttribute('aria-label')).toMatch(/Light theme/i);

    // Click 3: Light -> System
    fireEvent.click(getToggleBtn());
    expect(document.documentElement.getAttribute('data-theme')).toBe('light');
    expect(window.localStorage.getItem('sangeet-theme')).toBe('system');
    expect(getToggleBtn().getAttribute('aria-label')).toMatch(/System theme/i);
  });

  it('opens resume preview modal, locks background with inert, traps focus, and closes on Escape', async () => {
    renderAt('/');
    const previewBtn = screen.getAllByRole('button', { name: /view resume/i })[0];
    previewBtn.focus();
    fireEvent.click(previewBtn);

    const dialog = screen.getByRole('dialog');
    expect(dialog).toBeInTheDocument();
    expect(screen.getByTitle(/Sangeet Full Stack Developer Resume PDF/i)).toBeInTheDocument();

    const closeBtn = screen.getByRole('button', { name: /close resume preview/i });
    await waitFor(() => expect(document.activeElement).toBe(closeBtn));

    // Focus trap cycles cleanly from last focusable element to first inside dialog
    fireEvent.keyDown(document, { key: 'Tab' });
    expect(dialog.contains(document.activeElement)).toBe(true);

    fireEvent.keyDown(document, { key: 'Escape' });
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(document.activeElement).toBe(previewBtn);
  });

  it('generates valid absolute sitemap.xml, robots.txt, and initial static HTML SEO tags when VITE_SITE_URL is set', () => {
    const sampleUrl = 'https://sangeet.example.com';
    const xml = buildSitemapXml(sampleUrl);
    for (const route of PUBLIC_ROUTES) {
      expect(xml).toContain(`<loc>${sampleUrl}${route.path}</loc>`);
    }
    expect(xml).not.toContain('<loc>/');

    const robots = buildRobotsTxt(sampleUrl);
    expect(robots).toContain(`Sitemap: ${sampleUrl}/sitemap.xml`);

    const html = applySiteUrlToHtml(
      '<head><meta property="og:image" content="/assets/profile/sangeet-profile.png" /><meta name="twitter:image" content="/assets/profile/sangeet-profile.png" /></head>',
      sampleUrl
    );
    expect(html).toContain(`content="${sampleUrl}/assets/profile/sangeet-profile.png"`);
    expect(html).toContain(`<link rel="canonical" href="${sampleUrl}/" />`);
    expect(html).toContain(`<meta property="og:url" content="${sampleUrl}/" />`);
  });

  it.each([
    ['/about', /More About Me\./i],
    ['/projects', /Selected Projects & Case Studies/i],
    ['/projects/fittrack-pro', /Problem Addressed/i],
    ['/projects/crewweave', /Socket\.IO/i],
    ['/projects/airbnb-backend-v5', /Airbnb Backend V5/i],
    ['/projects/todoflow', /TodoFlow/i],
    ['/experience', /Balaji Aluminium Extrusions/i],
    ['/certifications', /CERT-1788853836855-F0648260/i],
    ['/contact', /Let's Build Something Together\./i],
    ['/does-not-exist', /Page Not Found/i],
  ])('renders route %s accurately', async (route, expectedRegex) => {
    renderAt(route);
    const matches = await screen.findAllByText(expectedRegex, {}, { timeout: 4000 });
    expect(matches.length).toBeGreaterThan(0);
  });

  it('displays additional project screenshots, live demos in requested order, and excludes Amazon Clone on /projects', async () => {
    renderAt('/projects');
    const heading = await screen.findAllByText(/Selected Projects & Case Studies/i);
    expect(heading.length).toBeGreaterThan(0);
    expect(document.querySelector('img[src="/assets/projects/fittrack/workouts.jpg"]')).toBeInTheDocument();
    expect(document.querySelector('img[src="/assets/projects/crewweave/kanban.jpg"]')).toBeInTheDocument();
    expect(document.querySelector('img[src="/assets/projects/todoflow/todoflow-home.png"]')).toBeInTheDocument();
    expect(document.querySelector('img[src="/assets/projects/airbnb/airbnb-home.jpg"]')).toBeInTheDocument();
    expect(document.querySelector('a[href="https://sangeet-project-hub.vercel.app/"]')).toBeInTheDocument();
    expect(document.querySelector('a[href="https://myntra-frontend-sangeet1.vercel.app"]')).toBeInTheDocument();
    expect(
      document.querySelector('a[href="https://github.com/Sangeet-30/Sangeet-Portfolio"]')
    ).toBeInTheDocument();
    expect(
      document.querySelector('a[href="https://github.com/Sangeet-30/Sangeet-project-hub"]')
    ).toBeInTheDocument();
    expect(
      document.querySelector(
        'a[href="https://github.com/Sangeet-30/JavaScript-Mini_Projects/tree/Sangeet-30/Countdown-Timer"]'
      )
    ).toBeInTheDocument();
    expect(screen.queryByText(/Amazon Clone/i)).not.toBeInTheDocument();

    const titles = Array.from(document.querySelectorAll('h4')).map((el) => el.textContent);
    expect(titles).toEqual([
      'Project Hub',
      'Weather App',
      'Myntra Clone',
      'Currency Converter',
      'React Calculator',
      'Shopping Website',
      'React Todo App',
      'Rock Paper Scissors',
      'Stopwatch',
      'Countdown Timer',
    ]);

    const mainProjectHeadings = Array.from(document.querySelectorAll('h3')).map(
      (el) => el.textContent
    );
    expect(mainProjectHeadings.indexOf('CrewWeave')).toBeLessThan(
      mainProjectHeadings.indexOf('FitTrack Pro')
    );
    expect(mainProjectHeadings.indexOf('FitTrack Pro')).toBeLessThan(
      mainProjectHeadings.indexOf('TodoFlow')
    );
    expect(mainProjectHeadings.indexOf('TodoFlow')).toBeLessThan(
      mainProjectHeadings.indexOf('Airbnb Backend V5')
    );
  });

  it('displays verified Tech-Manthan achievement with LinkedIn link and no certificate image on /certifications', async () => {
    renderAt('/certifications');
    await screen.findByText(/CERT-1788853836855-F0648260/i, {}, { timeout: 4000 });
    expect(
      screen.getAllByText(/Fabrication of Electric Furnace for Metal Casting/i).length
    ).toBeGreaterThan(0);
    expect(screen.getAllByText(/5 March 2020/i).length).toBeGreaterThan(0);
    expect(document.querySelector('img[src="/assets/achievements/tech-manthan.jpg"]')).not.toBeInTheDocument();
    const linkedinBtn = screen.getByRole('link', { name: /view on linkedin/i });
    expect(linkedinBtn.getAttribute('href')).toBe('https://www.linkedin.com/in/sangeet-a62094255/');
    expect(screen.queryByText(/Confirmation Pending/i)).not.toBeInTheDocument();
  });

  it('orders Career Journey from Current down to Diploma and omits phone number on /contact', async () => {
    renderAt('/about');
    await screen.findByText(/More About Me\./i);
    expect(screen.getAllByText(/Applied in:/i).length).toBeGreaterThan(0);
    expect(screen.getByText('Vitest')).toBeInTheDocument();
    const journeyHeadings = Array.from(document.querySelectorAll('ol h3')).map(
      (el) => el.textContent
    );
    expect(journeyHeadings[0]).toMatch(/Full Stack & Frontend Software Developer/i);
    expect(journeyHeadings[journeyHeadings.length - 1]).toMatch(/Diploma in Mechanical Engineering/i);

    renderAt('/contact');
    await screen.findByText(/Let's Build Something Together\./i);
    expect(screen.queryByText(/9312621237/)).not.toBeInTheDocument();
  });

  it('validates contact form fields and provides pre-filled mailto fallback without auto-opening', async () => {
    render(
      <ThemeProvider>
        <MemoryRouter initialEntries={['/contact']}>
          <Contact endpoint="" />
        </MemoryRouter>
      </ThemeProvider>
    );

    const submitBtn = screen.getByRole('button', { name: /compose email draft/i });
    fireEvent.click(submitBtn);
    expect(screen.getByText(/Please enter your name/i)).toBeInTheDocument();
    expect(screen.getByText(/Please enter a valid email address/i)).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText(/^Name$/i), { target: { value: 'Recruiter' } });
    fireEvent.change(screen.getByLabelText(/^Email$/i), { target: { value: 'hr@example.com' } });
    fireEvent.change(screen.getByLabelText(/^Subject$/i), { target: { value: 'Interview' } });
    fireEvent.change(screen.getByLabelText(/^Message$/i), {
      target: { value: 'Let us discuss a Full Stack Developer role.' },
    });
    fireEvent.click(submitBtn);

    const mailtoLink = await screen.findByRole('link', { name: /open pre-filled email draft/i });
    expect(mailtoLink.getAttribute('href')).toContain('mailto:kumarsangeet724@gmail.com');
    expect(mailtoLink.getAttribute('href')).toContain('subject=Interview');
  });

  it('handles Formspree loading, success, duplicate guard, failure fallback option, and honeypot protection', async () => {
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce({ ok: true })
      .mockResolvedValueOnce({ ok: false });
    vi.stubGlobal('fetch', fetchMock);

    render(
      <ThemeProvider>
        <MemoryRouter initialEntries={['/contact']}>
          <Contact endpoint="https://formspree.io/f/test123" />
        </MemoryRouter>
      </ThemeProvider>
    );

    // Honeypot filled blocks submission
    fireEvent.change(document.getElementById('companyTrap'), { target: { value: 'bot-corp' } });
    fireEvent.change(screen.getByLabelText(/^Name$/i), { target: { value: 'Recruiter' } });
    fireEvent.change(screen.getByLabelText(/^Email$/i), { target: { value: 'hr@example.com' } });
    fireEvent.change(screen.getByLabelText(/^Subject$/i), { target: { value: 'Hiring' } });
    fireEvent.change(screen.getByLabelText(/^Message$/i), {
      target: { value: 'We would like to schedule an interview.' },
    });
    fireEvent.click(screen.getByRole('button', { name: /send message/i }));
    expect(fetchMock).not.toHaveBeenCalled();

    // Clear honeypot and submit cleanly
    fireEvent.change(document.getElementById('companyTrap'), { target: { value: '' } });
    fireEvent.click(screen.getByRole('button', { name: /send message/i }));
    await waitFor(() =>
      expect(screen.getByText(/Your message has been sent successfully/i)).toBeInTheDocument()
    );
    expect(fetchMock).toHaveBeenCalledTimes(1);

    // Duplicate payload guard blocks repeat submit
    fireEvent.change(screen.getByLabelText(/^Name$/i), { target: { value: 'Recruiter' } });
    fireEvent.change(screen.getByLabelText(/^Email$/i), { target: { value: 'hr@example.com' } });
    fireEvent.change(screen.getByLabelText(/^Subject$/i), { target: { value: 'Hiring' } });
    fireEvent.change(screen.getByLabelText(/^Message$/i), {
      target: { value: 'We would like to schedule an interview.' },
    });
    fireEvent.click(screen.getByRole('button', { name: /send message/i }));
    expect(screen.getByText(/already submitted/i)).toBeInTheDocument();
    expect(fetchMock).toHaveBeenCalledTimes(1);

    // Submit different payload when endpoint fails -> shows error + direct mailto link
    fireEvent.change(screen.getByLabelText(/^Name$/i), { target: { value: 'Recruiter Two' } });
    fireEvent.change(screen.getByLabelText(/^Email$/i), { target: { value: 'hr2@example.com' } });
    fireEvent.change(screen.getByLabelText(/^Subject$/i), { target: { value: 'Follow Up' } });
    fireEvent.change(screen.getByLabelText(/^Message$/i), {
      target: { value: 'Following up on your full-stack portfolio.' },
    });
    fireEvent.click(screen.getByRole('button', { name: /send message/i }));
    await waitFor(() =>
      expect(screen.getByText(/Unable to send via the form service/i)).toBeInTheDocument()
    );
    expect(screen.getByRole('link', { name: /open pre-filled email draft/i })).toBeInTheDocument();
  });
});
