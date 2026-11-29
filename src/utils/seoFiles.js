export const PUBLIC_ROUTES = [
  { path: '/', priority: '1.0' },
  { path: '/about', priority: '0.8' },
  { path: '/projects', priority: '0.9' },
  { path: '/projects/crewweave', priority: '0.9' },
  { path: '/projects/fittrack-pro', priority: '0.9' },
  { path: '/projects/todoflow', priority: '0.8' },
  { path: '/projects/airbnb-backend-v5', priority: '0.8' },
  { path: '/experience', priority: '0.7' },
  { path: '/certifications', priority: '0.8' },
  { path: '/contact', priority: '0.8' },
];

export function normalizeSiteUrl(raw) {
  if (!raw) return '';
  const trimmed = String(raw).trim().replace(/\/+$/, '');
  if (!/^https?:\/\//i.test(trimmed)) return '';
  return trimmed;
}

export function buildSitemapXml(siteUrl) {
  const normalized = normalizeSiteUrl(siteUrl);
  if (!normalized) {
    return [
      '<?xml version="1.0" encoding="UTF-8"?>',
      '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
      '  <!-- Set VITE_SITE_URL in your deployment environment to emit absolute <loc> URLs during build -->',
      '</urlset>',
      '',
    ].join('\n');
  }

  const urls = PUBLIC_ROUTES.map(
    ({ path, priority }) =>
      `  <url>\n    <loc>${normalized}${path}</loc>\n    <priority>${priority}</priority>\n  </url>`
  ).join('\n');

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    urls,
    '</urlset>',
    '',
  ].join('\n');
}

export function buildRobotsTxt(siteUrl) {
  const normalized = normalizeSiteUrl(siteUrl);
  const lines = ['User-agent: *', 'Allow: /'];
  if (normalized) {
    lines.push(`Sitemap: ${normalized}/sitemap.xml`);
  }
  return `${lines.join('\n')}\n`;
}

export function applySiteUrlToHtml(html, siteUrl) {
  const normalized = normalizeSiteUrl(siteUrl);
  if (!normalized) return html;

  const absoluteImage = `${normalized}/assets/profile/sangeet-profile.png`;
  let updated = html
    .replace(
      /(<meta\s+property="og:image"\s+content=")([^"]+)("\s*\/?>)/i,
      `$1${absoluteImage}$3`
    )
    .replace(
      /(<meta\s+name="twitter:image"\s+content=")([^"]+)("\s*\/?>)/i,
      `$1${absoluteImage}$3`
    );

  const injection = [
    `    <link rel="canonical" href="${normalized}/" />`,
    `    <meta property="og:url" content="${normalized}/" />`,
  ].join('\n');

  if (!/rel="canonical"/i.test(updated)) {
    updated = updated.replace('</head>', `${injection}\n  </head>`);
  }

  return updated;
}
