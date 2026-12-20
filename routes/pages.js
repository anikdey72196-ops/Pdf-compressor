const express = require('express');
const router = express.Router();
const { TOOLS, TOOLS_BY_SLUG, HOME_META } = require('../views/toolRegistry');
const { INFO_PAGES, INFO_PAGES_BY_SLUG } = require('../views/infoPages');
const { GUIDES_META, GUIDES, GUIDES_BY_SLUG } = require('../views/guidesRegistry');
const {
  escapeHtml,
  buildHomeSchemas,
  buildToolSchemas,
  buildGuidesHubSchemas,
  buildGuideSchemas,
  renderLayout,
  renderHomeHubContent,
  renderToolPageContent,
  renderGuidesHubContent,
  renderGuideArticleContent
} = require('../views/layout');

const SITE_ORIGIN = 'https://zipdoc.info';
const SITEMAP_LASTMOD = new Date().toISOString().slice(0, 10);

// Redirect legacy index.html to canonical root
router.get('/index.html', (req, res) => {
  res.redirect(301, '/');
});

// Homepage hub route
router.get('/', (req, res) => {
  const html = renderLayout({
    title: HOME_META.title,
    description: HOME_META.description,
    canonicalPath: '/',
    activeCategory: 'home',
    activeSlug: '/',
    bodyHtml: renderHomeHubContent(HOME_META),
    includeAppScript: false,
    jsonLd: buildHomeSchemas(HOME_META)
  });
  res.type('html').send(html);
});

// Dedicated crawlable routes for all 10 tools
for (const [slug, tool] of TOOLS_BY_SLUG.entries()) {
  router.get(slug, (req, res) => {
    const html = renderLayout({
      title: tool.title,
      description: tool.description,
      canonicalPath: tool.slug,
      activeCategory: tool.category,
      activeSlug: tool.slug,
      bodyHtml: renderToolPageContent(tool),
      includeAppScript: true,
      jsonLd: buildToolSchemas(tool)
    });
    res.type('html').send(html);
  });
}

// Dedicated crawlable routes for footer / legal / info pages + 301 redirects from legacy .html
for (const [slug, page] of INFO_PAGES_BY_SLUG.entries()) {
  router.get(slug, (req, res) => {
    const bodyHtml = `
      <section class="page-hero">
        <h1>${escapeHtml(page.h1)}</h1>
        <p class="page-subtitle">${escapeHtml(page.subtitle)}</p>
      </section>
      ${page.bodyHtml}`;

    const html = renderLayout({
      title: page.title,
      description: page.description,
      canonicalPath: page.slug,
      activeCategory: null,
      activeSlug: page.slug,
      bodyHtml,
      includeAppScript: false
    });
    res.type('html').send(html);
  });

  for (const legacyPath of page.legacyPaths) {
    router.get(legacyPath, (req, res) => {
      res.redirect(301, page.slug);
    });
  }
}

// Guides hub route
router.get('/guides', (req, res) => {
  const html = renderLayout({
    title: GUIDES_META.title,
    description: GUIDES_META.description,
    canonicalPath: GUIDES_META.slug,
    activeCategory: 'guides',
    activeSlug: GUIDES_META.slug,
    bodyHtml: renderGuidesHubContent(GUIDES_META, GUIDES),
    includeAppScript: false,
    jsonLd: buildGuidesHubSchemas(GUIDES_META, GUIDES)
  });
  res.type('html').send(html);
});

// Individual guide article routes
router.get('/guides/:slug', (req, res, next) => {
  const guide = GUIDES_BY_SLUG.get(`/guides/${req.params.slug}`);
  if (!guide) {
    return next();
  }

  const html = renderLayout({
    title: guide.title,
    description: guide.description,
    canonicalPath: guide.slug,
    activeCategory: 'guides',
    activeSlug: guide.slug,
    bodyHtml: renderGuideArticleContent(guide),
    includeAppScript: false,
    jsonLd: buildGuideSchemas(guide)
  });
  res.type('html').send(html);
});

// Dynamic XML sitemap listing all crawlable routes
router.get('/sitemap.xml', (req, res) => {
  const urls = [
    { loc: `${SITE_ORIGIN}/`, lastmod: SITEMAP_LASTMOD, changefreq: 'weekly', priority: '1.0' },
    ...TOOLS.map(t => ({ loc: `${SITE_ORIGIN}${t.slug}`, lastmod: SITEMAP_LASTMOD, changefreq: 'weekly', priority: '0.9' })),
    { loc: `${SITE_ORIGIN}${GUIDES_META.slug}`, lastmod: SITEMAP_LASTMOD, changefreq: 'weekly', priority: '0.8' },
    ...GUIDES.map(g => ({
      loc: `${SITE_ORIGIN}${g.slug}`,
      lastmod: g.updatedDate || g.publishedDate || SITEMAP_LASTMOD,
      changefreq: 'monthly',
      priority: '0.8'
    })),
    ...INFO_PAGES.map(p => ({ loc: `${SITE_ORIGIN}${p.slug}`, lastmod: SITEMAP_LASTMOD, changefreq: 'monthly', priority: '0.5' }))
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(u => `  <url>
    <loc>${u.loc}</loc>
    <lastmod>${u.lastmod}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`).join('\n')}
</urlset>`;

  res.setHeader('Content-Type', 'application/xml; charset=utf-8');
  res.setHeader('Cache-Control', 'public, max-age=86400');
  res.send(xml);
});

// Dynamic llms.txt route for AI search engines (auto-syncs tools, guides, and key pages)
router.get('/llms.txt*', (req, res) => {
  const toolLines = TOOLS.map(t => `- [${t.navLabel}](${SITE_ORIGIN}${t.slug}): ${t.hubSummary}`);
  const guideLines = GUIDES.length > 0
    ? [
        `- [Guides Hub](${SITE_ORIGIN}${GUIDES_META.slug}): ${GUIDES_META.description}`,
        ...GUIDES.map(g => `- [${g.h1}](${SITE_ORIGIN}${g.slug}): ${g.summary}`)
      ]
    : [`- [Guides Hub](${SITE_ORIGIN}${GUIDES_META.slug}): ${GUIDES_META.description}`];

  const body = `# Zip doc

> Free online PDF & Document Suite for compressing, merging, splitting, converting, and protecting documents in your browser—no sign-up, no paywalls, and no watermarks.

## Privacy & Security

- All uploaded files are processed in isolated temporary server directories.
- Uploaded inputs, processed outputs, and job records are automatically and permanently deleted within 15 minutes.
- Zip doc does not inspect, sell, or train models on user-uploaded documents.

## Available Tools

${toolLines.join('\n')}

## Guides

${guideLines.join('\n')}

## Supported Formats

- **Documents:** PDF (\`.pdf\`), Word (\`.doc\`, \`.docx\`), PowerPoint (\`.ppt\`, \`.pptx\`), Excel (\`.xls\`, \`.xlsx\`)
- **Images:** JPEG (\`.jpg\`, \`.jpeg\`), PNG (\`.png\`), WebP (\`.webp\`)

## Key Pages

- [Homepage](${SITE_ORIGIN}/): Directory of all ${TOOLS.length} free online PDF and image tools.
- [Guides](${SITE_ORIGIN}${GUIDES_META.slug}): Practical tutorials on PDF compression, DPI settings, and document privacy.
- [How It Works & FAQ](${SITE_ORIGIN}/faq): Step-by-step workflow, file limits, and answers to common questions.
- [About Us](${SITE_ORIGIN}/about): Overview of Zip doc's purpose and privacy-first architecture.
- [Privacy Policy](${SITE_ORIGIN}/privacy-policy): Full details on the 15-minute automatic file deletion schedule.
- [Terms of Service](${SITE_ORIGIN}/terms-of-service): Usage guidelines, acceptable file handling, and service terms.
- [Contact Us](${SITE_ORIGIN}/contact): Support and privacy inquiry contact details.
`;

  res.setHeader('Content-Type', 'text/plain; charset=utf-8');
  res.setHeader('Cache-Control', 'public, max-age=86400');
  res.send(body);
});

module.exports = router;
