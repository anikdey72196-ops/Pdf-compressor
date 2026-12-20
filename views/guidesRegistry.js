/**
 * Declarative registry for Zip doc's /guides editorial hub and individual articles.
 *
 * Each entry in GUIDES should follow this shape:
 * {
 *   slug: '/guides/example-slug',
 *   category: 'Compression',
 *   title: 'SEO Title | Zip doc',
 *   description: 'Concise meta description for search results.',
 *   h1: 'Article Heading',
 *   subtitle: 'Short plain-language deck summarizing what the guide solves.',
 *   summary: 'One-to-two sentence card summary shown on /guides.',
 *   publishedDate: '2026-12-20',   // ISO YYYY-MM-DD
 *   updatedDate: '2026-12-20',     // ISO YYYY-MM-DD
 *   readingTime: '5 min read',
 *   toc: [{ id: 'section-id', label: 'Section Label' }],
 *   relatedTools: ['/compress-pdf', '/protect-pdf'],
 *   bodyHtml: '<section id="section-id">...</section>'
 * }
 *
 * Kept empty during Phase 1 so no thin/placeholder guide URLs enter sitemap.xml
 * or llms.txt before the full original articles are added in Phase 2.
 */

const GUIDES_META = {
  slug: '/guides',
  title: 'PDF & Document Guides — Practical Tutorials | Zip doc',
  description: 'Practical guides on compressing PDFs for portal uploads, understanding DPI settings, optimizing scanned vs. text PDFs, and protecting sensitive documents.',
  h1: 'PDF & Document Guides',
  subtitle: 'Clear, practical walkthroughs for shrinking files, choosing the right resolution, and sharing documents safely.'
};

const GUIDES = [];

const GUIDES_BY_SLUG = new Map(GUIDES.map(guide => [guide.slug, guide]));

module.exports = {
  GUIDES_META,
  GUIDES,
  GUIDES_BY_SLUG
};
