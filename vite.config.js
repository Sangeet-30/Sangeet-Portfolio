import fs from 'node:fs';
import path from 'node:path';
import process from 'node:process';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import {
  applySiteUrlToHtml,
  buildRobotsTxt,
  buildSitemapXml,
  normalizeSiteUrl,
} from './src/utils/seoFiles.js';

function resolveDeploymentSiteUrl(env) {
  const explicit = normalizeSiteUrl(env.VITE_SITE_URL);
  if (explicit) return explicit;
  const vercelProd = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercelProd) return normalizeSiteUrl(`https://${vercelProd}`);
  const vercelUrl = process.env.VERCEL_URL;
  if (vercelUrl) return normalizeSiteUrl(`https://${vercelUrl}`);
  return '';
}

function seoStaticPlugin(siteUrl) {
  return {
    name: 'sangeet-seo-static',
    transformIndexHtml(html) {
      return applySiteUrlToHtml(html, siteUrl);
    },
    writeBundle(outputOptions) {
      const outDir = outputOptions.dir || 'dist';
      fs.writeFileSync(path.join(outDir, 'sitemap.xml'), buildSitemapXml(siteUrl), 'utf-8');
      fs.writeFileSync(path.join(outDir, 'robots.txt'), buildRobotsTxt(siteUrl), 'utf-8');
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const siteUrl = resolveDeploymentSiteUrl(env);

  return {
    plugins: [react(), tailwindcss(), seoStaticPlugin(siteUrl)],
    define: {
      __RESOLVED_SITE_URL__: JSON.stringify(siteUrl),
    },
    build: {
      rollupOptions: {
        output: {
          manualChunks: {
            react: ['react', 'react-dom', 'react-router-dom'],
            motion: ['motion'],
            icons: ['lucide-react'],
          },
        },
      },
    },
    test: {
      environment: 'jsdom',
      globals: true,
      setupFiles: './src/test/setup.js',
    },
  };
});
