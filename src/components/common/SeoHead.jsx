import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { personal } from '../../data/personal';

function upsertMeta(selector, attrName, attrValue, content) {
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export default function SeoHead({ title, description, image, type = 'website', structuredData }) {
  const { pathname } = useLocation();
  const resolvedTitle = title || 'SANGEET.DEV | Full Stack Developer | MERN Stack';
  const resolvedDescription =
    description ||
    'Portfolio of Sangeet, a Full Stack Developer building modern web applications using React, Node.js, Express.js and MongoDB. Explore projects, skills and experience.';
  const rawImage = image || personal.profileImage;
  const runtimeOrigin =
    typeof window !== 'undefined' && window.location?.origin?.startsWith('http')
      ? window.location.origin
      : '';
  const origin = personal.siteUrl || runtimeOrigin;
  const resolvedImage = rawImage.startsWith('http')
    ? rawImage
    : origin
      ? `${origin}${rawImage}`
      : rawImage;
  const canonicalHref = personal.siteUrl ? `${personal.siteUrl}${pathname}` : '';

  useEffect(() => {
    document.title = resolvedTitle;
    upsertMeta('meta[name="description"]', 'name', 'description', resolvedDescription);
    upsertMeta('meta[property="og:title"]', 'property', 'og:title', resolvedTitle);
    upsertMeta('meta[property="og:description"]', 'property', 'og:description', resolvedDescription);
    upsertMeta('meta[property="og:type"]', 'property', 'og:type', type);
    upsertMeta('meta[property="og:image"]', 'property', 'og:image', resolvedImage);
    upsertMeta('meta[name="twitter:title"]', 'name', 'twitter:title', resolvedTitle);
    upsertMeta('meta[name="twitter:description"]', 'name', 'twitter:description', resolvedDescription);
    upsertMeta('meta[name="twitter:image"]', 'name', 'twitter:image', resolvedImage);

    if (canonicalHref) {
      upsertMeta('meta[property="og:url"]', 'property', 'og:url', canonicalHref);
    }

    let canonical = document.head.querySelector('link[rel="canonical"]');
    if (canonicalHref) {
      if (!canonical) {
        canonical = document.createElement('link');
        canonical.setAttribute('rel', 'canonical');
        document.head.appendChild(canonical);
      }
      canonical.setAttribute('href', canonicalHref);
    } else if (canonical) {
      canonical.remove();
    }

    const scriptId = 'sangeet-structured-data';
    const existingScript = document.getElementById(scriptId);
    if (structuredData) {
      const script = existingScript || document.createElement('script');
      script.id = scriptId;
      script.type = 'application/ld+json';
      script.textContent = JSON.stringify(structuredData);
      if (!existingScript) document.head.appendChild(script);
    } else if (existingScript) {
      existingScript.remove();
    }
  }, [resolvedTitle, resolvedDescription, resolvedImage, type, canonicalHref, structuredData]);

  return null;
}
