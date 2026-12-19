const express = require('express');
const router = express.Router();
const { TOOLS, TOOLS_BY_SLUG, HOME_META } = require('../views/toolRegistry');
const { INFO_PAGES, INFO_PAGES_BY_SLUG } = require('../views/infoPages');
const { escapeHtml, buildHomeSchemas, buildToolSchemas, renderLayout, renderHomeHubContent, renderToolPageContent } = require('../views/layout');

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

// Dynamic XML sitemap listing all crawlable routes
router.get('/sitemap.xml', (req, res) => {
  const urls = [
    { loc: `${SITE_ORIGIN}/`, changefreq: 'weekly', priority: '1.0' },
    ...TOOLS.map(t => ({ loc: `${SITE_ORIGIN}${t.slug}`, changefreq: 'weekly', priority: '0.9' })),
    ...INFO_PAGES.map(p => ({ loc: `${SITE_ORIGIN}${p.slug}`, changefreq: 'monthly', priority: '0.5' }))
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(u => `  <url>
    <loc>${u.loc}</loc>
    <lastmod>${SITEMAP_LASTMOD}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`).join('\n')}
</urlset>`;

  res.setHeader('Content-Type', 'application/xml; charset=utf-8');
  res.setHeader('Cache-Control', 'public, max-age=86400');
  res.send(xml);
});

module.exports = router;
