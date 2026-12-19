/**
 * Content definitions for Zip doc's indexable footer routes:
 * /privacy-policy, /terms-of-service, /about, /contact, and /faq.
 */

const INFO_PAGES = [
  {
    slug: '/privacy-policy',
    legacyPaths: ['/privacy.html'],
    navLabel: 'Privacy Policy',
    title: 'Privacy Policy — 15-Minute Auto-Delete Guarantee | Zip doc',
    description: 'Read Zip doc\'s Privacy Policy. All uploaded and processed documents are automatically deleted from our servers within 15 minutes.',
    h1: 'Privacy Policy',
    subtitle: 'How Zip doc handles uploaded files, server logs, and our 15-minute automatic deletion guarantee.',
    bodyHtml: `
      <article class="publisher-content-section glass-card info-article">
        <p class="info-meta">Last updated: December 19, 2026</p>

        <h2>1. Overview</h2>
        <p>Zip doc (<a href="/">zipdoc.info</a>) provides online PDF, image, and document processing utilities without requiring user accounts or software installation. Protecting the confidentiality of the documents you upload is central to how the service operates.</p>

        <h2>2. File Processing &amp; 15-Minute Auto-Delete Promise</h2>
        <p>Every file uploaded to Zip doc—including PDFs, images (JPG, PNG, WebP), and Office files (Word, PowerPoint, Excel)—is used strictly to perform the action you requested (such as compression, merging, splitting, conversion, or password encryption).</p>
        <ul>
          <li>Uploaded files and generated outputs are stored temporarily in isolated server directories only for the duration of your job and download window.</li>
          <li>An automated background cleanup process permanently deletes uploaded inputs, processed outputs, and in-memory job records older than <strong>15 minutes</strong>.</li>
          <li>We do not manually inspect, read, share, sell, or train models on the contents of your documents.</li>
        </ul>

        <h2>3. Server Logs &amp; Security</h2>
        <p>Like most web applications, Zip doc records standard operational request logs (such as IP address, request timestamp, HTTP status, and browser user-agent) to prevent abuse, enforce rate limits, and keep the service reliable. Operational logs are not linked to document contents.</p>

        <h2>4. Cookies &amp; Google AdSense</h2>
        <p>Zip doc displays third-party advertisements through Google AdSense to keep all document tools free to use. Google and its partners may use cookies to serve ads based on prior visits to this site or other sites on the internet. You can review or opt out of personalized advertising through <a href="https://policies.google.com/technologies/ads" target="_blank" rel="noopener noreferrer">Google's Advertising &amp; Privacy Policy</a>.</p>

        <h2>5. Contact Us</h2>
        <p>If you have questions about this Privacy Policy or our 15-minute file deletion schedule, reach out via our <a href="/contact">Contact Us</a> page.</p>
      </article>`
  },
  {
    slug: '/terms-of-service',
    legacyPaths: ['/terms.html'],
    navLabel: 'Terms of Service',
    title: 'Terms of Service | Zip doc',
    description: 'Terms of Service for using Zip doc\'s free online PDF compression, merging, splitting, conversion, and encryption tools.',
    h1: 'Terms of Service',
    subtitle: 'Usage guidelines, file retention window, and service terms for zipdoc.info.',
    bodyHtml: `
      <article class="publisher-content-section glass-card info-article">
        <p class="info-meta">Last updated: December 19, 2026</p>

        <h2>1. Acceptance of Terms</h2>
        <p>By accessing or using Zip doc (<a href="/">zipdoc.info</a>), you agree to comply with these Terms of Service and all applicable local, national, and international laws.</p>

        <h2>2. Permitted Use</h2>
        <p>Zip doc provides free online tools to compress, merge, split, convert, and password-protect documents for personal, educational, and commercial use. No account registration is required.</p>

        <h2>3. Acceptable Use Policy</h2>
        <p>You may only upload files that you own or have legal permission to process. You agree not to upload illegal, malicious, or harmful payloads, and not to attempt automated abuse, scraping of private endpoints, or denial-of-service attacks against server infrastructure.</p>

        <h2>4. Temporary Storage &amp; User Responsibility</h2>
        <p>Zip doc is a transient processing tool, not a cloud storage service. Uploaded and processed files are automatically purged after <strong>15 minutes</strong>, so please download your processed documents promptly and keep local backups of important originals.</p>

        <h2>5. Disclaimer &amp; Limitation of Liability</h2>
        <p>The tools on Zip doc are provided on an "as is" and "as available" basis without warranties of any kind, express or implied. Zip doc and its operators are not liable for any data loss, formatting variance, or indirect damages arising from the use or inability to use the service.</p>

        <h2>6. Questions</h2>
        <p>For questions about these terms, please visit our <a href="/contact">Contact Us</a> page.</p>
      </article>`
  },
  {
    slug: '/about',
    legacyPaths: ['/about.html'],
    navLabel: 'About Us',
    title: 'About Zip doc — Fast, Private Online PDF & Document Suite',
    description: 'Learn about Zip doc, our mission to provide fast, free, no-signup PDF and image tools, and our 15-minute automatic file deletion policy.',
    h1: 'About Zip doc',
    subtitle: 'Fast, browser-accessible PDF and image utilities built around zero sign-up and 15-minute file auto-deletion.',
    bodyHtml: `
      <article class="publisher-content-section glass-card info-article">
        <h2>Our Purpose</h2>
        <p>Zip doc exists to make everyday document tasks fast, straightforward, and free from paywalls, desktop software installs, or mandatory sign-ups. Whether you need to shrink a PDF attachment before sending an email or convert an Office report for sharing, each tool loads directly in your browser on its own dedicated page.</p>

        <h2>Privacy by Default</h2>
        <p>Documents often contain sensitive financial, academic, or personal information. Every file processed on Zip doc stays in temporary isolated storage only long enough to complete your request and is permanently purged within <strong>15 minutes</strong>.</p>

        <h2>Tools Available on Zip doc</h2>
        <ul>
          <li><strong>PDF Compression &amp; Organization:</strong> <a href="/compress-pdf">Compress PDF</a>, <a href="/merge-pdf">Merge PDF</a>, and <a href="/split-pdf">Split PDF</a>.</li>
          <li><strong>Format Conversion:</strong> <a href="/pdf-to-image">PDF to Image</a>, <a href="/office-to-pdf">Office to PDF</a>, <a href="/pdf-to-excel">PDF to Excel</a>, <a href="/image-to-pdf">Image to PDF</a>, and <a href="/image-to-word">Image to Word</a>.</li>
          <li><strong>Image Optimization &amp; Security:</strong> <a href="/compress-image">Compress Image</a> and <a href="/protect-pdf">Protect PDF</a>.</li>
        </ul>

        <h2>Get in Touch</h2>
        <p>Have feedback or want to report an issue with a specific file type? Visit our <a href="/contact">Contact Us</a> page or browse <a href="/faq">How It Works &amp; FAQ</a>.</p>
      </article>`
  },
  {
    slug: '/contact',
    legacyPaths: ['/contact.html'],
    navLabel: 'Contact Us',
    title: 'Contact Us | Zip doc',
    description: 'Contact the Zip doc team for bug reports, feature requests, privacy questions, or general support.',
    h1: 'Contact Us',
    subtitle: 'Questions, bug reports, or privacy inquiries regarding Zip doc tools.',
    bodyHtml: `
      <article class="publisher-content-section glass-card info-article">
        <h2>Reach Support</h2>
        <p>If you run into an unexpected error while compressing or converting a file, notice a formatting bug, or have questions about our <a href="/privacy-policy">15-minute auto-delete Privacy Policy</a>, email our team directly:</p>
        <p class="contact-email-box">Email: <a href="mailto:support@zipdoc.info" class="contact-link">support@zipdoc.info</a></p>

        <h2>Helpful Details to Include</h2>
        <ul>
          <li>Which tool route you were using (for example, <a href="/compress-pdf">/compress-pdf</a> or <a href="/office-to-pdf">/office-to-pdf</a>).</li>
          <li>The file format and approximate file size (please do not attach confidential documents unless needed).</li>
          <li>Any error message shown on screen and your browser or device type.</li>
        </ul>

        <h2>Response Time</h2>
        <p>We review incoming inquiries and typically respond within 24 to 48 business hours.</p>
      </article>`
  },
  {
    slug: '/faq',
    legacyPaths: ['/blog.html'],
    navLabel: 'How It Works & FAQ',
    title: 'How Zip doc Works & Frequently Asked Questions | Zip doc',
    description: 'Learn how Zip doc processes PDFs, Office files, and images securely on the server with automatic 15-minute file deletion, plus answers to common questions.',
    h1: 'How It Works & FAQ',
    subtitle: 'Step-by-step overview of how Zip doc optimizes and converts documents, plus answers to common questions.',
    bodyHtml: `
      <article class="publisher-content-section glass-card info-article">
        <h2>How Zip doc Works</h2>
        <ol class="guide-steps">
          <li><strong>Pick a dedicated tool:</strong> Open the tool you need from the <a href="/">homepage</a> or top navigation bar, such as <a href="/compress-pdf">Compress PDF</a>, <a href="/merge-pdf">Merge PDF</a>, or <a href="/compress-image">Compress Image</a>.</li>
          <li><strong>Upload your file:</strong> Drag and drop documents directly from your computer or phone. PDF and Office tools support uploads up to 100 MB; image tools support files up to 50 MB.</li>
          <li><strong>Fast server processing:</strong> Your document is processed in an isolated temporary directory using your chosen quality or format settings.</li>
          <li><strong>Download &amp; 15-minute auto-deletion:</strong> Download your output immediately. Both original uploads and generated files are automatically deleted within 15 minutes.</li>
        </ol>

        <h2>Frequently Asked Questions</h2>
        <div class="faq-list">
          <div class="faq-item">
            <h3>Is Zip doc free to use?</h3>
            <p>Yes. Every tool on Zip doc is free with no daily paywall, watermark, or account sign-up.</p>
          </div>
          <div class="faq-item">
            <h3>How long are my uploaded files kept on the server?</h3>
            <p>Files are stored only during processing and your short download window. An automated cleanup job permanently deletes uploaded and output files older than 15 minutes. Read our full <a href="/privacy-policy">Privacy Policy</a> for details.</p>
          </div>
          <div class="faq-item">
            <h3>Will PDF compression ruin text readability?</h3>
            <p>No. Vector text and shapes remain crisp across compression presets. Downsampling mainly reduces the resolution of large embedded images according to the DPI preset you choose (72, 150, or 300 DPI).</p>
          </div>
          <div class="faq-item">
            <h3>What happens if a PDF is already fully optimized?</h3>
            <p>During <a href="/compress-pdf">PDF compression</a>, if the compressed file is not smaller than your original upload, Zip doc automatically preserves and returns your original file instead of inflating it.</p>
          </div>
          <div class="faq-item">
            <h3>Can I compress a password-protected PDF?</h3>
            <p>Password-encrypted PDFs cannot be re-compressed while locked. Use an unlocked copy when compressing, merging, splitting, or converting pages, and apply <a href="/protect-pdf">Protect PDF</a> afterward when you want to add password encryption.</p>
          </div>
          <div class="faq-item">
            <h3>Does Zip doc work on mobile phones and tablets?</h3>
            <p>Yes. All pages are responsive and work in modern mobile and desktop browsers without installing an app.</p>
          </div>
        </div>
      </article>`
  }
];

const INFO_PAGES_BY_SLUG = new Map(INFO_PAGES.map(page => [page.slug, page]));

module.exports = {
  INFO_PAGES,
  INFO_PAGES_BY_SLUG
};
