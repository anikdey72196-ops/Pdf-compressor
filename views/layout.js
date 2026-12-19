const { TOOLS } = require('./toolRegistry');

const SITE_ORIGIN = 'https://zipdoc.info';

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function renderNav({ activeCategory, activeSlug }) {
  const pdfTools = TOOLS.filter(t => t.category === 'pdf');
  const imageTools = TOOLS.filter(t => t.category === 'image');

  const categoryLinks = [
    { href: '/', label: 'All Tools', key: 'home', icon: '<svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" stroke-width="2.2" fill="none" class="tab-icon" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>' },
    { href: '/compress-pdf', label: 'PDF Tools', key: 'pdf', icon: '<svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" stroke-width="2.5" fill="none" class="tab-icon" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline></svg>' },
    { href: '/compress-image', label: 'Image Tools', key: 'image', icon: '<svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" stroke-width="2.5" fill="none" class="tab-icon" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>' },
    { href: '/protect-pdf', label: 'Protect PDF', key: 'protect', icon: '<svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" stroke-width="2.5" fill="none" class="tab-icon" aria-hidden="true"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>' }
  ];

  const primaryHtml = categoryLinks.map(item => {
    const isActive = activeCategory === item.key;
    const isCurrentExact = (item.key === 'home' && activeSlug === '/') || (item.key === 'protect' && activeSlug === '/protect-pdf');
    return `<a href="${item.href}" class="cat-tab-btn${isActive ? ' active' : ''}"${isCurrentExact ? ' aria-current="page"' : ''}>${item.icon}${escapeHtml(item.label)}</a>`;
  }).join('');

  let subNavHtml = '';
  if (activeCategory === 'pdf' || activeCategory === 'image') {
    const items = activeCategory === 'pdf' ? pdfTools : imageTools;
    const subLinks = items.map(tool => {
      const isActive = tool.slug === activeSlug;
      return `<a href="${tool.slug}" class="sub-tab-btn${isActive ? ' active' : ''}"${isActive ? ' aria-current="page"' : ''}>${escapeHtml(tool.navLabel)}</a>`;
    }).join('');
    subNavHtml = `
    <nav class="sub-nav-container" aria-label="${activeCategory === 'pdf' ? 'PDF Tools' : 'Image Tools'}">
      <div class="sub-tool-group">${subLinks}</div>
    </nav>`;
  }

  return `
    <nav class="tabs-nav-container" aria-label="Primary Tool Categories">
      <div class="category-tabs-nav">${primaryHtml}</div>
    </nav>
    ${subNavHtml}`;
}

function renderAllToolsDirectory(activeSlug) {
  const links = TOOLS.map(tool => {
    const isCurrent = tool.slug === activeSlug;
    return `<li><a href="${tool.slug}" class="tool-dir-link${isCurrent ? ' active' : ''}"${isCurrent ? ' aria-current="page"' : ''}>${escapeHtml(tool.navLabel)}</a></li>`;
  }).join('');

  return `
    <nav class="all-tools-nav glass-card" aria-label="All Document Tools">
      <h2>All Zip doc Tools</h2>
      <ul class="all-tools-links">${links}</ul>
    </nav>`;
}

function renderToolGuide(tool) {
  const stepsHtml = tool.steps.map(step => `<li>${escapeHtml(step)}</li>`).join('');
  const faqHtml = tool.faqs.map(item => `
    <div class="faq-item">
      <h3>${escapeHtml(item.q)}</h3>
      <p>${escapeHtml(item.a)}</p>
    </div>`).join('');

  return `
    <article class="publisher-content-section glass-card tool-guide">
      <h2>How to Use ${escapeHtml(tool.navLabel)}</h2>
      <ol class="guide-steps">${stepsHtml}</ol>
      <h2>Frequently Asked Questions</h2>
      <div class="faq-list">${faqHtml}</div>
    </article>`;
}

function serializeJsonLd(data) {
  return JSON.stringify(data, null, 2)
    .replace(/</g, '\\u003c')
    .replace(/>/g, '\\u003e')
    .replace(/&/g, '\\u0026');
}

function buildHomeSchemas(homeMeta) {
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      name: 'Zip doc',
      url: SITE_ORIGIN,
      description: homeMeta.description,
      applicationCategory: 'UtilitiesApplication',
      operatingSystem: 'All',
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD'
      },
      featureList: TOOLS.map(t => t.navLabel)
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: homeMeta.faqs.map(item => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.a
        }
      }))
    }
  ];
}

function buildToolSchemas(tool) {
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      name: `${tool.navLabel} — Zip doc`,
      url: `${SITE_ORIGIN}${tool.slug}`,
      description: tool.description,
      applicationCategory: 'UtilitiesApplication',
      operatingSystem: 'All',
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD'
      }
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: `${SITE_ORIGIN}/`
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: tool.navLabel,
          item: `${SITE_ORIGIN}${tool.slug}`
        }
      ]
    }
  ];
}

function renderHomeHubContent(homeMeta) {
  const groups = [
    { title: 'PDF Tools', items: TOOLS.filter(t => t.category === 'pdf') },
    { title: 'Image Tools', items: TOOLS.filter(t => t.category === 'image') },
    { title: 'PDF Security', items: TOOLS.filter(t => t.category === 'protect') }
  ];

  const groupsHtml = groups.map(group => {
    const cardsHtml = group.items.map(tool => `
      <a href="${tool.slug}" class="hub-card glass-card">
        <h3>${escapeHtml(tool.navLabel)}</h3>
        <p>${escapeHtml(tool.hubSummary)}</p>
        <span class="hub-card-cta">Open Tool &rarr;</span>
      </a>`).join('');

    return `
      <section class="hub-group">
        <h2>${escapeHtml(group.title)}</h2>
        <div class="hub-grid">${cardsHtml}</div>
      </section>`;
  }).join('');

  const faqHtml = homeMeta.faqs.map(item => `
    <div class="faq-item">
      <h3>${escapeHtml(item.q)}</h3>
      <p>${escapeHtml(item.a)}</p>
    </div>`).join('');

  return `
    <section class="page-hero">
      <h1>${escapeHtml(homeMeta.h1)}</h1>
      <p class="page-subtitle">${escapeHtml(homeMeta.subtitle)}</p>
    </section>

    <div class="hub-directory">${groupsHtml}</div>

    <article class="publisher-content-section glass-card tool-guide">
      <h2>Why Use Zip doc</h2>
      <p>Zip doc provides dedicated online utilities for compressing, merging, splitting, converting, and encrypting PDFs and images with zero sign-up or software installation.</p>
      <h2>Privacy &amp; File Retention</h2>
      <p>Uploaded files are processed in isolated server storage and automatically deleted within 15 minutes.</p>
      <h2>Frequently Asked Questions</h2>
      <div class="faq-list">${faqHtml}</div>
    </article>`;
}

function renderToolPageContent(tool) {
  return `
    <section class="page-hero">
      <h1>${escapeHtml(tool.h1)}</h1>
      <p class="page-subtitle">${escapeHtml(tool.subtitle)}</p>
    </section>
    ${tool.panelHtml}
    ${renderToolGuide(tool)}
    ${renderAllToolsDirectory(tool.slug)}`;
}

function renderFooter(activeSlug) {
  const footerLinks = [
    { href: '/', label: 'Home' },
    { href: '/privacy-policy', label: 'Privacy Policy' },
    { href: '/terms-of-service', label: 'Terms of Service' },
    { href: '/about', label: 'About Us' },
    { href: '/contact', label: 'Contact Us' },
    { href: '/faq', label: 'How It Works & FAQ' }
  ];

  const linksHtml = footerLinks.map(item => {
    const isCurrent = item.href === activeSlug;
    return `<a href="${item.href}"${isCurrent ? ' class="active" aria-current="page"' : ''}>${escapeHtml(item.label)}</a>`;
  }).join('');

  return `
    <footer class="app-footer">
      <nav aria-label="Footer" class="footer-links">${linksHtml}</nav>
      <p class="footer-copy">© 2026 Zip doc. All rights reserved.</p>
    </footer>`;
}

function renderLayout({ title, description, canonicalPath, activeCategory, activeSlug, bodyHtml, includeAppScript = true, jsonLd = [] }) {
  const jsonLdHtml = jsonLd
    .map(schema => `<script type="application/ld+json">\n${serializeJsonLd(schema)}\n</script>`)
    .join('\n  ');

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapeHtml(title)}</title>
  <meta name="description" content="${escapeHtml(description)}">
  <link rel="canonical" href="${SITE_ORIGIN}${escapeHtml(canonicalPath)}">
  <link rel="icon" type="image/png" sizes="48x48" href="/favicon-48x48.png">
  <link rel="icon" type="image/png" sizes="96x96" href="/favicon-96x96.png">
  <link rel="icon" type="image/svg+xml" href="/favicon.svg">
  <link rel="shortcut icon" href="/favicon.ico">
  <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-9788792161045032" crossorigin="anonymous"></script>
  <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="/style.css?v=2">
  ${jsonLdHtml}
</head>
<body>
  <a href="#main-content" class="skip-link visually-hidden">Skip to content</a>
  <div class="glow-sphere glow-sphere-1" aria-hidden="true"></div>
  <div class="glow-sphere glow-sphere-2" aria-hidden="true"></div>

  <div class="app-container">
    <header class="app-header">
      <a href="/" class="logo-area">
        <div class="logo-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="28" height="28" stroke="currentColor" stroke-width="2.5" fill="none" stroke-linecap="round" stroke-linejoin="round">
            <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path>
            <polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline>
            <line x1="12" y1="22.08" x2="12" y2="12"></line>
          </svg>
        </div>
        <div class="logo-text">
          <span class="logo-title">Zip doc</span>
          <span class="sub-logo">Online PDF &amp; Document Suite</span>
        </div>
      </a>

      <p class="trust-badge">
        <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
        </svg>
        Fast Server Processing • Files Auto-Deleted in 15 Mins
      </p>
    </header>

    ${renderNav({ activeCategory, activeSlug })}

    <main class="app-main" id="main-content" tabindex="-1">
      ${bodyHtml}
    </main>

    ${renderFooter(activeSlug)}
  </div>
  ${includeAppScript ? '<script src="/app.js"></script>' : ''}
</body>
</html>`;
}

module.exports = {
  escapeHtml,
  buildHomeSchemas,
  buildToolSchemas,
  renderLayout,
  renderHomeHubContent,
  renderToolPageContent
};
