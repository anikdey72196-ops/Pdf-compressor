/**
 * Declarative registry for Zip doc's 10 dedicated tool routes and homepage hub.
 * Each route has unique SEO metadata, a single H1, its active tool workspace HTML,
 * and tool-specific steps + FAQ copy.
 */

const TOOLS = [
  {
    slug: '/compress-pdf',
    category: 'pdf',
    navLabel: 'Compress PDF',
    hubSummary: 'Shrink PDF file size with 72 DPI, 150 DPI, or 300 DPI compression presets.',
    title: 'Compress PDF Online Free — Reduce PDF File Size | Zip doc',
    description: 'Compress PDF files online without losing readability. Choose from four quality levels for email, web, or print. Fast processing with 15-minute auto-delete.',
    h1: 'Compress PDF Online',
    subtitle: 'Reduce PDF file size for email, web uploads, and storage while keeping text sharp.',
    panelHtml: `
      <div class="tool-panel grid-panel" id="panelCompress">
        <section class="upload-section">
          <div class="card glass-card">
            <div class="drop-zone" id="dropZone">
              <input type="file" id="fileInput" class="file-input" accept=".pdf" />
              <div class="drop-content">
                <div class="drop-illustration">
                  <svg viewBox="0 0 24 24" width="56" height="56" stroke="currentColor" stroke-width="1.5" fill="none" stroke-linecap="round" stroke-linejoin="round" class="pulse-icon" aria-hidden="true">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                    <polyline points="14 2 14 8 20 8"></polyline>
                    <line x1="12" y1="18" x2="12" y2="12"></line>
                    <polyline points="9 15 12 12 15 15"></polyline>
                  </svg>
                </div>
                <h2 class="drop-title">Drag &amp; drop your PDF here</h2>
                <p class="drop-subtitle">or <span class="browse-link">browse files</span></p>
              </div>
            </div>
          </div>
        </section>

        <section class="settings-section">
          <div class="card glass-card settings-card">
            <div class="card-header">
              <h2>Compression Level</h2>
              <span class="badge">Select Profile</span>
            </div>

            <div class="presets-grid">
              <div class="preset-card" data-quality="screen">
                <div class="preset-icon">
                  <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" stroke-width="2" fill="none" aria-hidden="true"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect><line x1="8" y1="21" x2="16" y2="21"></line><line x1="12" y1="17" x2="12" y2="21"></line></svg>
                </div>
                <div class="preset-details">
                  <h3>Low Quality (72 DPI)</h3>
                  <p>Maximum compression. Ideal for rapid emailing &amp; mobile display.</p>
                  <span class="size-projection small-size">Smallest Size</span>
                </div>
              </div>

              <div class="preset-card selected" data-quality="ebook">
                <div class="preset-icon">
                  <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" stroke-width="2" fill="none" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path></svg>
                </div>
                <div class="preset-details">
                  <h3>Medium Quality (150 DPI)</h3>
                  <p>Clean text sharpness with strong size reduction for everyday documents.</p>
                  <span class="size-projection medium-size">Recommended</span>
                </div>
              </div>

              <div class="preset-card" data-quality="printer">
                <div class="preset-icon">
                  <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" stroke-width="2" fill="none" aria-hidden="true"><polyline points="6 9 6 2 18 2 18 9"></polyline><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"></path><rect x="6" y="14" width="12" height="8"></rect></svg>
                </div>
                <div class="preset-details">
                  <h3>High Quality (300 DPI)</h3>
                  <p>Office and physical print target. Keeps sharp vector detailing.</p>
                  <span class="size-projection high-size">Balanced</span>
                </div>
              </div>

              <div class="preset-card" data-quality="prepress">
                <div class="preset-icon">
                  <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" stroke-width="2" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><line x1="12" y1="2" x2="12" y2="22"></line></svg>
                </div>
                <div class="preset-details">
                  <h3>Maximum Quality (300 DPI)</h3>
                  <p>Preserves full color profiles with light compression for archives.</p>
                  <span class="size-projection max-size">Large Size</span>
                </div>
              </div>
            </div>

            <div class="trigger-area">
              <button class="btn btn-primary btn-block" id="compressBtn" disabled>
                <span class="btn-text">Compress PDF</span>
                <span class="btn-loader hidden"></span>
              </button>
            </div>
          </div>
        </section>
      </div>`,
    steps: [
      'Drop your PDF file (up to 100 MB) into the upload area or click to browse.',
      'Select a compression profile: 72 DPI for smallest size, 150 DPI for balanced quality, or 300 DPI for print.',
      'Click Compress PDF and download your smaller PDF immediately.'
    ],
    faqs: [
      { q: 'Will compressing a PDF blur the text?', a: 'No. Vector text remains crisp across presets; only embedded raster images are downsampled to match your selected DPI.' },
      { q: 'What if my PDF is already compressed?', a: 'If the output is not smaller than your upload, Zip doc automatically preserves and returns your original file.' }
    ]
  },
  {
    slug: '/merge-pdf',
    category: 'pdf',
    navLabel: 'Merge PDF',
    hubSummary: 'Combine multiple PDF documents in any order into one unified file.',
    title: 'Merge PDF Files Online Free — Combine PDFs in Order | Zip doc',
    description: 'Combine two or more PDF documents into a single PDF file online. Reorder pages before merging with automatic 15-minute file deletion.',
    h1: 'Merge PDF Files Online',
    subtitle: 'Combine multiple PDF documents into a single file and arrange the exact page sequence.',
    panelHtml: `
      <div class="tool-panel grid-panel" id="panelMergePdf">
        <section class="upload-section">
          <div class="card glass-card" style="display: flex; flex-direction: column; gap: 16px; min-height: 380px;">
            <div class="drop-zone" id="mergeDropZone">
              <input type="file" id="mergeFileInput" class="file-input" accept=".pdf" multiple />
              <div class="drop-content">
                <div class="drop-illustration">
                  <svg viewBox="0 0 24 24" width="56" height="56" stroke="currentColor" stroke-width="1.5" fill="none" stroke-linecap="round" stroke-linejoin="round" class="pulse-icon" aria-hidden="true">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                    <polyline points="14 2 14 8 20 8"></polyline>
                    <line x1="12" y1="18" x2="12" y2="12"></line>
                    <polyline points="9 15 12 12 15 15"></polyline>
                  </svg>
                </div>
                <h2 class="drop-title">Drag &amp; drop multiple PDFs here</h2>
                <p class="drop-subtitle">or <span class="browse-link">browse files</span></p>
                <p class="drop-small-text" style="font-size:0.75rem; color:var(--text-dim); margin-top:4px;">Select 2 or more PDF documents</p>
              </div>
            </div>
          </div>
        </section>

        <section class="settings-section">
          <div class="card glass-card settings-card">
            <div class="card-header">
              <h2>Merge Settings</h2>
              <span class="badge">Combine PDFs</span>
            </div>
            <p style="font-size:0.88rem; color:var(--text-muted); line-height:1.6; margin-bottom:20px;">
              Combine multiple PDF documents into one unified file. Once uploaded, use the up and down controls to set the exact merge order.
            </p>
            <div class="trigger-area" style="margin-top: auto; padding-top: 16px;">
              <button class="btn btn-primary btn-block" id="mergeBtn" disabled>
                <span class="btn-text">Merge PDFs</span>
                <span class="btn-loader hidden"></span>
              </button>
            </div>
          </div>
        </section>
      </div>`,
    steps: [
      'Upload two or more PDF documents by dragging them into the upload zone.',
      'Reorder the queued files using the up, down, or remove buttons.',
      'Click Merge PDFs to combine them into a single downloadable PDF.'
    ],
    faqs: [
      { q: 'Can I change the file order before merging?', a: 'Yes. Once you add two or more PDFs, an order queue appears so you can move documents up or down.' },
      { q: 'Are my merged files stored on the server?', a: 'No. Uploaded inputs and merged PDFs are automatically deleted after 15 minutes.' }
    ]
  },
  {
    slug: '/split-pdf',
    category: 'pdf',
    navLabel: 'Split PDF',
    hubSummary: 'Extract every PDF page into separate files or pull a specific page range.',
    title: 'Split PDF Online Free — Extract PDF Pages | Zip doc',
    description: 'Split a PDF into individual pages as a ZIP archive or extract specific page ranges into a new PDF file online for free.',
    h1: 'Split PDF & Extract Pages',
    subtitle: 'Separate every page into individual PDFs or extract specific page ranges in seconds.',
    panelHtml: `
      <div class="tool-panel grid-panel" id="panelSplitPdf">
        <section class="upload-section">
          <div class="card glass-card">
            <div class="drop-zone" id="splitDropZone">
              <input type="file" id="splitFileInput" class="file-input" accept=".pdf" />
              <div class="drop-content">
                <div class="drop-illustration">
                  <svg viewBox="0 0 24 24" width="56" height="56" stroke="currentColor" stroke-width="1.5" fill="none" stroke-linecap="round" stroke-linejoin="round" class="pulse-icon" aria-hidden="true">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                    <polyline points="14 2 14 8 20 8"></polyline>
                    <line x1="8" y1="13" x2="16" y2="13"></line>
                  </svg>
                </div>
                <h2 class="drop-title">Drag &amp; drop PDF to split</h2>
                <p class="drop-subtitle">or <span class="browse-link">browse files</span></p>
              </div>
            </div>
          </div>
        </section>

        <section class="settings-section">
          <div class="card glass-card settings-card">
            <div class="card-header">
              <h2>Split Settings</h2>
              <span class="badge">Extract Pages</span>
            </div>

            <div class="form-group" style="display:flex; flex-direction:column; gap:8px;">
              <span class="form-label" style="font-size: 0.88rem; font-weight: 500; color: var(--text-muted);">Split Method</span>
              <div class="segment-selector" id="splitModeSelector" style="display:flex; background:rgba(255,255,255,0.03); border:1px solid var(--border-color); border-radius:10px; padding:4px;">
                <button type="button" class="segment-btn active" data-mode="all" style="flex:1; background:none; border:none; padding:8px; border-radius:6px; color:var(--text-main); font-weight:600; cursor:pointer; font-family:var(--font-family); font-size:0.82rem; transition:all 0.2s; white-space:nowrap;">Extract All Pages</button>
                <button type="button" class="segment-btn" data-mode="range" style="flex:1; background:none; border:none; padding:8px; border-radius:6px; color:var(--text-muted); font-weight:500; cursor:pointer; font-family:var(--font-family); font-size:0.82rem; transition:all 0.2s; white-space:nowrap;">Select Page Range</button>
              </div>
            </div>

            <div class="form-group hidden" id="splitRangeContainer" style="margin-top: 18px; display:flex; flex-direction:column; gap:8px;">
              <label for="splitRangeInput" class="form-label" style="font-size: 0.88rem; font-weight: 500; color: var(--text-muted);">Pages to Extract</label>
              <input type="text" id="splitRangeInput" class="form-input" placeholder="e.g. 1-3, 5, 8" style="background:rgba(255,255,255,0.03); border:1px solid var(--border-color); border-radius:8px; padding:10px 14px; color:var(--text-main); font-family:var(--font-family); font-size:0.9rem;" />
              <span style="font-size:0.75rem; color:var(--text-dim);">Separate numbers and ranges with commas (e.g. 1-2, 4).</span>
            </div>

            <p id="splitModeHint" style="font-size:0.82rem; color:var(--text-muted); line-height:1.5; margin-top:16px;">
              Every page of your PDF will be extracted as a separate document and bundled in a ZIP download.
            </p>

            <div class="trigger-area" style="margin-top: auto; padding-top: 16px;">
              <button class="btn btn-primary btn-block" id="splitBtn" disabled>
                <span class="btn-text">Split PDF</span>
                <span class="btn-loader hidden"></span>
              </button>
            </div>
          </div>
        </section>
      </div>`,
    steps: [
      'Upload the PDF document you want to split.',
      'Choose Extract All Pages (for a ZIP of single-page PDFs) or Select Page Range (for example 1-3, 5).',
      'Click Split PDF to generate and download your extracted document.'
    ],
    faqs: [
      { q: 'What format do I get when splitting all pages?', a: 'Extracting all pages bundles each page as an individual PDF inside a single ZIP archive.' },
      { q: 'How do I specify custom page ranges?', a: 'Switch to Select Page Range and enter comma-separated pages or ranges such as 1-3, 5, 8-10.' }
    ]
  },
  {
    slug: '/pdf-to-image',
    category: 'pdf',
    navLabel: 'PDF to Image',
    hubSummary: 'Render PDF pages into crisp PNG or JPEG images at 72, 150, or 300 DPI.',
    title: 'PDF to Image Converter — PDF to PNG & JPG Online | Zip doc',
    description: 'Convert PDF pages into high-resolution PNG or JPEG images online. Preview each page and download individually or together in a ZIP file.',
    h1: 'Convert PDF to Image',
    subtitle: 'Export every PDF page as PNG or JPEG images with selectable DPI resolution.',
    panelHtml: `
      <div class="tool-panel grid-panel" id="panelPdfToImg">
        <section class="upload-section">
          <div class="card glass-card">
            <div class="drop-zone" id="pdfToImageDropZone">
              <input type="file" id="pdfToImageFileInput" class="file-input" accept=".pdf" />
              <div class="drop-content">
                <div class="drop-illustration">
                  <svg viewBox="0 0 24 24" width="56" height="56" stroke="currentColor" stroke-width="1.5" fill="none" stroke-linecap="round" stroke-linejoin="round" class="pulse-icon" aria-hidden="true">
                    <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
                    <circle cx="8.5" cy="8.5" r="1.5"/>
                    <polyline points="21 15 16 10 5 21"/>
                  </svg>
                </div>
                <h2 class="drop-title">Drag &amp; drop PDF to convert</h2>
                <p class="drop-subtitle">or <span class="browse-link">browse files</span></p>
              </div>
            </div>
          </div>
        </section>

        <section class="settings-section">
          <div class="card glass-card settings-card">
            <div class="card-header">
              <h2>Convert Settings</h2>
              <span class="badge">Configuration</span>
            </div>

            <div class="form-group" style="display:flex; flex-direction:column; gap:8px;">
              <span class="form-label" style="font-size: 0.88rem; font-weight: 500; color: var(--text-muted);">Image Format</span>
              <div class="segment-selector" id="pdfToImgFormatSelector" style="display:flex; background:rgba(255,255,255,0.03); border:1px solid var(--border-color); border-radius:10px; padding:4px;">
                <button type="button" class="segment-btn active" data-format="png" style="flex:1; background:none; border:none; padding:8px; border-radius:6px; color:var(--text-main); font-weight:600; cursor:pointer; font-family:var(--font-family); font-size:0.85rem; transition:all 0.2s;">PNG</button>
                <button type="button" class="segment-btn" data-format="jpeg" style="flex:1; background:none; border:none; padding:8px; border-radius:6px; color:var(--text-muted); font-weight:500; cursor:pointer; font-family:var(--font-family); font-size:0.85rem; transition:all 0.2s;">JPEG</button>
              </div>
            </div>

            <div class="form-group" style="margin-top: 18px;">
              <span class="form-label" style="font-size: 0.88rem; font-weight: 500; color: var(--text-muted); display:block; margin-bottom:8px;">Resolution / Quality</span>
              <div class="presets-grid" id="pdfToImgDpiGrid">
                <div class="preset-card" data-dpi="72">
                  <div class="preset-icon">
                    <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" stroke-width="2" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/></svg>
                  </div>
                  <div class="preset-details">
                    <h3>Draft Resolution (72 DPI)</h3>
                    <p>Small file sizes, fast processing. Good for quick previews.</p>
                    <span class="size-projection small-size">Web Fast</span>
                  </div>
                </div>

                <div class="preset-card selected" data-dpi="150">
                  <div class="preset-icon">
                    <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" stroke-width="2" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="4"/></svg>
                  </div>
                  <div class="preset-details">
                    <h3>High Resolution (150 DPI)</h3>
                    <p>Optimal clarity and detail for reading documents on screen.</p>
                    <span class="size-projection medium-size">Recommended</span>
                  </div>
                </div>

                <div class="preset-card" data-dpi="300">
                  <div class="preset-icon">
                    <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" stroke-width="2" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>
                  </div>
                  <div class="preset-details">
                    <h3>Print Resolution (300 DPI)</h3>
                    <p>Maximum detail, ideal for presentations and printing.</p>
                    <span class="size-projection high-size">Maximum Quality</span>
                  </div>
                </div>
              </div>
            </div>

            <div class="trigger-area" style="margin-top:auto; padding-top:16px;">
              <button class="btn btn-primary btn-block" id="pdfToImageBtn" disabled>
                <span class="btn-text">Convert to Images</span>
                <span class="btn-loader hidden"></span>
              </button>
            </div>
          </div>
        </section>
      </div>`,
    steps: [
      'Upload the PDF document you want to render as images.',
      'Select PNG or JPEG format and choose 72, 150, or 300 DPI.',
      'Click Convert to Images to preview individual pages or download all images as a ZIP.'
    ],
    faqs: [
      { q: 'Should I choose PNG or JPEG?', a: 'Choose PNG for sharp text, diagrams, and lossless pages; choose JPEG for smaller photo-heavy exports.' },
      { q: 'Can I download a single page instead of a ZIP?', a: 'Yes. After conversion, every page appears in a gallery with its own Download button alongside the full ZIP download.' }
    ]
  },
  {
    slug: '/office-to-pdf',
    category: 'pdf',
    navLabel: 'Office to PDF',
    hubSummary: 'Convert Word (.docx), PowerPoint (.pptx), and Excel (.xlsx) files to PDF.',
    title: 'Office to PDF Converter — Word, PPT & Excel to PDF | Zip doc',
    description: 'Convert Word (.doc, .docx), PowerPoint (.ppt, .pptx), and Excel (.xls, .xlsx) documents into clean, printable PDF files online.',
    h1: 'Convert Office Files to PDF',
    subtitle: 'Turn Word documents, PowerPoint decks, and Excel spreadsheets into portable PDFs.',
    panelHtml: `
      <div class="tool-panel grid-panel" id="panelOfficeToPdf">
        <section class="upload-section">
          <div class="card glass-card">
            <div class="drop-zone" id="officeToPdfDropZone">
              <input type="file" id="officeToPdfFileInput" class="file-input" accept=".docx, .doc, .pptx, .ppt, .xlsx, .xls" />
              <div class="drop-content">
                <div class="drop-illustration">
                  <svg viewBox="0 0 24 24" width="56" height="56" stroke="currentColor" stroke-width="1.5" fill="none" stroke-linecap="round" stroke-linejoin="round" class="pulse-icon" aria-hidden="true">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                    <polyline points="14 2 14 8 20 8"/>
                    <path d="M12 18v-6"/>
                    <path d="m9 15 3 3 3-3"/>
                  </svg>
                </div>
                <h2 class="drop-title">Drag &amp; drop Word, PPT, or Excel</h2>
                <p class="drop-subtitle">or <span class="browse-link">browse files</span></p>
              </div>
            </div>
          </div>
        </section>

        <section class="settings-section">
          <div class="card glass-card settings-card">
            <div class="card-header">
              <h2>Office to PDF</h2>
              <span class="badge">Converter</span>
            </div>
            <p style="font-size:0.88rem; color:var(--text-muted); line-height:1.6; margin-bottom:20px;">
              Supports Word (.doc, .docx), PowerPoint (.ppt, .pptx), and Excel (.xls, .xlsx) spreadsheets while preserving page layout and tables.
            </p>
            <div class="trigger-area" style="margin-top:auto;">
              <button class="btn btn-primary btn-block" id="officeToPdfBtn" disabled>
                <span class="btn-text">Convert to PDF</span>
                <span class="btn-loader hidden"></span>
              </button>
            </div>
          </div>
        </section>
      </div>`,
    steps: [
      'Drop a Word (.doc/.docx), PowerPoint (.ppt/.pptx), or Excel (.xls/.xlsx) file into the upload box.',
      'Click Convert to PDF to preserve layout, fonts, and embedded tables.',
      'Download the generated PDF ready for sharing or archiving.'
    ],
    faqs: [
      { q: 'Which Office formats are supported?', a: 'Zip doc supports .doc, .docx, .ppt, .pptx, .xls, and .xlsx files up to 100 MB.' },
      { q: 'Are my uploaded documents kept private?', a: 'Yes. Original Office documents and converted PDFs are automatically deleted after 15 minutes.' }
    ]
  },
  {
    slug: '/pdf-to-excel',
    category: 'pdf',
    navLabel: 'PDF to Excel',
    hubSummary: 'Extract tabular text and structured rows from PDFs into Excel (.xlsx).',
    title: 'PDF to Excel Converter — Extract PDF Tables to XLSX | Zip doc',
    description: 'Extract tables and structured text rows from PDF documents into editable Microsoft Excel (.xlsx) spreadsheets online for free.',
    h1: 'Convert PDF to Excel (.xlsx)',
    subtitle: 'Parse structured text data from PDF documents into editable Excel spreadsheets.',
    panelHtml: `
      <div class="tool-panel grid-panel" id="panelPdfToExcel">
        <section class="upload-section">
          <div class="card glass-card">
            <div class="drop-zone" id="pdfToExcelDropZone">
              <input type="file" id="pdfToExcelFileInput" class="file-input" accept=".pdf" />
              <div class="drop-content">
                <div class="drop-illustration">
                  <svg viewBox="0 0 24 24" width="56" height="56" stroke="currentColor" stroke-width="1.5" fill="none" stroke-linecap="round" stroke-linejoin="round" class="pulse-icon" aria-hidden="true">
                    <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
                    <line x1="3" y1="9" x2="21" y2="9"/>
                    <line x1="3" y1="15" x2="21" y2="15"/>
                    <line x1="9" y1="3" x2="9" y2="21"/>
                  </svg>
                </div>
                <h2 class="drop-title">Drag &amp; drop PDF to extract tables</h2>
                <p class="drop-subtitle">or <span class="browse-link">browse files</span></p>
              </div>
            </div>
          </div>
        </section>

        <section class="settings-section">
          <div class="card glass-card settings-card">
            <div class="card-header">
              <h2>PDF to Excel</h2>
              <span class="badge">Table Extractor</span>
            </div>
            <p style="font-size:0.88rem; color:var(--text-muted); line-height:1.6; margin-bottom:20px;">
              Parses tabular text data inside your PDF and compiles it into structured Excel (.xlsx) rows and columns.
            </p>
            <div class="trigger-area" style="margin-top:auto;">
              <button class="btn btn-primary btn-block" id="pdfToExcelBtn" disabled>
                <span class="btn-text">Extract to Excel (.xlsx)</span>
                <span class="btn-loader hidden"></span>
              </button>
            </div>
          </div>
        </section>
      </div>`,
    steps: [
      'Select or drag your PDF report or table document into the dropzone.',
      'Click Extract to Excel (.xlsx) to parse tabular rows and columns.',
      'Download the resulting .xlsx workbook and open it in Excel or Google Sheets.'
    ],
    faqs: [
      { q: 'What kind of PDFs work best with PDF to Excel?', a: 'Text-based PDFs such as invoices, bank statements, and financial reports produce the cleanest row-and-column spreadsheets.' },
      { q: 'Is sign-up required to download the Excel file?', a: 'No account or sign-up is required, and files are purged automatically within 15 minutes.' }
    ]
  },
  {
    slug: '/compress-image',
    category: 'image',
    navLabel: 'Compress Image',
    hubSummary: 'Shrink JPG, PNG, and WebP file sizes at 30%, 60%, or 85% quality.',
    title: 'Compress Image Online Free — JPG, PNG & WebP Optimizer | Zip doc',
    description: 'Compress JPG, PNG, and WebP images online while keeping crisp visual quality. Pick 30%, 60%, or 85% quality profiles with instant download.',
    h1: 'Compress Images Online',
    subtitle: 'Optimize JPG, PNG, and WebP photos for faster websites, emails, and messaging.',
    panelHtml: `
      <div class="tool-panel grid-panel" id="panelCompressImg">
        <section class="upload-section">
          <div class="card glass-card">
            <div class="drop-zone" id="compressImgDropZone">
              <input type="file" id="compressImgFileInput" class="file-input" accept="image/png, image/jpeg, image/webp" />
              <div class="drop-content">
                <div class="drop-illustration">
                  <svg viewBox="0 0 24 24" width="56" height="56" stroke="currentColor" stroke-width="1.5" fill="none" stroke-linecap="round" stroke-linejoin="round" class="pulse-icon" aria-hidden="true">
                    <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
                    <circle cx="8.5" cy="8.5" r="1.5"/>
                    <polyline points="21 15 16 10 5 21"/>
                  </svg>
                </div>
                <h2 class="drop-title">Drag &amp; drop image here</h2>
                <p class="drop-subtitle">or <span class="browse-link">browse files</span></p>
              </div>
            </div>
          </div>
        </section>

        <section class="settings-section">
          <div class="card glass-card settings-card">
            <div class="card-header">
              <h2>Image Quality</h2>
              <span class="badge">Compression Profile</span>
            </div>

            <div class="presets-grid" id="compressImgPresetGrid">
              <div class="preset-card" data-img-quality="low">
                <div class="preset-icon">
                  <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" stroke-width="2" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/></svg>
                </div>
                <div class="preset-details">
                  <h3>High Compression (30% Quality)</h3>
                  <p>Maximum size reduction. Ideal for quick messaging and web thumbnails.</p>
                  <span class="size-projection small-size">Smallest File</span>
                </div>
              </div>

              <div class="preset-card selected" data-img-quality="medium">
                <div class="preset-icon">
                  <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" stroke-width="2" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="4"/></svg>
                </div>
                <div class="preset-details">
                  <h3>Balanced (60% Quality)</h3>
                  <p>Strong visual clarity with substantial file size savings.</p>
                  <span class="size-projection medium-size">Recommended</span>
                </div>
              </div>

              <div class="preset-card" data-img-quality="high">
                <div class="preset-icon">
                  <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" stroke-width="2" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="7"/></svg>
                </div>
                <div class="preset-details">
                  <h3>High Quality (85% Quality)</h3>
                  <p>Preserves fine texture and color fidelity with light compression.</p>
                  <span class="size-projection high-size">Sharp Detail</span>
                </div>
              </div>
            </div>

            <div class="trigger-area">
              <button class="btn btn-primary btn-block" id="compressImgBtn" disabled>
                <span class="btn-text">Compress Image</span>
                <span class="btn-loader hidden"></span>
              </button>
            </div>
          </div>
        </section>
      </div>`,
    steps: [
      'Upload a JPG, JPEG, PNG, or WebP image (up to 50 MB).',
      'Pick High Compression (30%), Balanced (60%), or High Quality (85%).',
      'Click Compress Image to view exact byte savings and download your optimized image.'
    ],
    faqs: [
      { q: 'Which image formats can I compress?', a: 'JPG, JPEG, PNG, and WebP images are supported and returned in their original format.' },
      { q: 'Does image compression reduce resolution?', a: 'No. Dimensions stay unchanged; compression targets encoding quality and redundant file data.' }
    ]
  },
  {
    slug: '/image-to-pdf',
    category: 'image',
    navLabel: 'Image to PDF',
    hubSummary: 'Combine JPG and PNG photos into an ordered multi-page PDF with A4 or fit layout.',
    title: 'Image to PDF Converter — JPG & PNG to PDF Online | Zip doc',
    description: 'Convert and combine JPG and PNG images into a single PDF file online. Reorder photos, select A4 or original dimensions, and set page margins.',
    h1: 'Convert Images to PDF',
    subtitle: 'Compile one or multiple JPG and PNG images into a single ordered PDF document.',
    panelHtml: `
      <div class="tool-panel grid-panel" id="panelImgToPdf">
        <section class="upload-section">
          <div class="card glass-card" style="display: flex; flex-direction: column; gap: 16px; min-height: 380px;">
            <div class="drop-zone" id="imgToPdfDropZone">
              <input type="file" id="imgToPdfFileInput" class="file-input" accept="image/png, image/jpeg" multiple />
              <div class="drop-content">
                <div class="drop-illustration">
                  <svg viewBox="0 0 24 24" width="56" height="56" stroke="currentColor" stroke-width="1.5" fill="none" stroke-linecap="round" stroke-linejoin="round" class="pulse-icon" aria-hidden="true">
                    <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
                    <line x1="12" y1="8" x2="12" y2="16"/>
                    <line x1="8" y1="12" x2="16" y2="12"/>
                  </svg>
                </div>
                <h2 class="drop-title">Drag &amp; drop images here</h2>
                <p class="drop-subtitle">or <span class="browse-link">browse files</span></p>
                <p class="drop-small-text" style="font-size:0.75rem; color:var(--text-dim); margin-top:4px;">Accepts PNG, JPG, JPEG</p>
              </div>
            </div>
          </div>
        </section>

        <section class="settings-section">
          <div class="card glass-card settings-card">
            <div class="card-header">
              <h2>Compile Settings</h2>
              <span class="badge">Options</span>
            </div>

            <div class="form-group" style="display:flex; flex-direction:column; gap:8px;">
              <span class="form-label" style="font-size: 0.88rem; font-weight: 500; color: var(--text-muted);">Page Dimensions</span>
              <div class="segment-selector" id="imgToPdfLayoutSelector" style="display:flex; background:rgba(255,255,255,0.03); border:1px solid var(--border-color); border-radius:10px; padding:4px;">
                <button type="button" class="segment-btn active" data-layout="original" style="flex:1; background:none; border:none; padding:8px; border-radius:6px; color:var(--text-main); font-weight:600; cursor:pointer; font-family:var(--font-family); font-size:0.82rem; transition:all 0.2s; white-space:nowrap;">Fit Image Size</button>
                <button type="button" class="segment-btn" data-layout="a4" style="flex:1; background:none; border:none; padding:8px; border-radius:6px; color:var(--text-muted); font-weight:500; cursor:pointer; font-family:var(--font-family); font-size:0.82rem; transition:all 0.2s; white-space:nowrap;">Standard A4</button>
              </div>
            </div>

            <div class="form-group" style="margin-top: 18px; display:flex; flex-direction:column; gap:8px;">
              <span class="form-label" style="font-size: 0.88rem; font-weight: 500; color: var(--text-muted);">Page Margins</span>
              <div class="segment-selector" id="imgToPdfMarginSelector" style="display:flex; background:rgba(255,255,255,0.03); border:1px solid var(--border-color); border-radius:10px; padding:4px;">
                <button type="button" class="segment-btn active" data-margin="0" style="flex:1; background:none; border:none; padding:8px; border-radius:6px; color:var(--text-main); font-weight:600; cursor:pointer; font-family:var(--font-family); font-size:0.82rem; transition:all 0.2s; white-space:nowrap;">Full Bleed (0px)</button>
                <button type="button" class="segment-btn" data-margin="20" style="flex:1; background:none; border:none; padding:8px; border-radius:6px; color:var(--text-muted); font-weight:500; cursor:pointer; font-family:var(--font-family); font-size:0.82rem; transition:all 0.2s; white-space:nowrap;">Clean Margin (20px)</button>
              </div>
            </div>

            <div class="trigger-area" style="margin-top: auto; padding-top: 24px;">
              <button class="btn btn-primary btn-block" id="imgToPdfBtn" disabled>
                <span class="btn-text">Compile into PDF</span>
                <span class="btn-loader hidden"></span>
              </button>
            </div>
          </div>
        </section>
      </div>`,
    steps: [
      'Drop one or more PNG or JPG photos into the upload zone.',
      'Reorder the image queue and choose Fit Image Size or Standard A4 plus margins.',
      'Click Compile into PDF and download your finished multi-page PDF.'
    ],
    faqs: [
      { q: 'Can I combine multiple photos into one PDF?', a: 'Yes. Add multiple images, adjust their page order in the queue, and compile them into one PDF.' },
      { q: 'What is the difference between Fit Image Size and Standard A4?', a: 'Fit Image Size matches each page to the photo dimensions, while Standard A4 scales each photo onto uniform A4 pages.' }
    ]
  },
  {
    slug: '/image-to-word',
    category: 'image',
    navLabel: 'Image to Word',
    hubSummary: 'Embed JPG, PNG, and WebP images directly into an editable Word (.docx) file.',
    title: 'Image to Word Converter — JPG & PNG to DOCX Online | Zip doc',
    description: 'Insert one or multiple JPG, PNG, or WebP images into a clean Microsoft Word (.docx) document online for free.',
    h1: 'Convert Images to Word (.docx)',
    subtitle: 'Place one or more images into a formatted Microsoft Word document ready for editing.',
    panelHtml: `
      <div class="tool-panel grid-panel" id="panelImgToWord">
        <section class="upload-section">
          <div class="card glass-card">
            <div class="drop-zone" id="imgToWordDropZone">
              <input type="file" id="imgToWordFileInput" class="file-input" accept="image/png, image/jpeg, image/webp" multiple />
              <div class="drop-content">
                <div class="drop-illustration">
                  <svg viewBox="0 0 24 24" width="56" height="56" stroke="currentColor" stroke-width="1.5" fill="none" stroke-linecap="round" stroke-linejoin="round" class="pulse-icon" aria-hidden="true">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                    <polyline points="14 2 14 8 20 8"/>
                    <line x1="16" y1="13" x2="8" y2="13"/>
                    <line x1="16" y1="17" x2="8" y2="17"/>
                  </svg>
                </div>
                <h2 class="drop-title">Drag &amp; drop images for Word document</h2>
                <p class="drop-subtitle">or <span class="browse-link">browse files</span></p>
              </div>
            </div>
          </div>
        </section>

        <section class="settings-section">
          <div class="card glass-card settings-card">
            <div class="card-header">
              <h2>Convert to Word</h2>
              <span class="badge">Word Output</span>
            </div>
            <p style="font-size:0.88rem; color:var(--text-muted); line-height:1.6; margin-bottom:20px;">
              Embeds your images into an editable Microsoft Word (.docx) document formatted for clean presentation and sharing.
            </p>
            <div class="trigger-area" style="margin-top:auto;">
              <button class="btn btn-primary btn-block" id="imgToWordBtn" disabled>
                <span class="btn-text">Convert to Word (.docx)</span>
                <span class="btn-loader hidden"></span>
              </button>
            </div>
          </div>
        </section>
      </div>`,
    steps: [
      'Select or drag one or more PNG, JPG, or WebP images into the dropzone.',
      'Click Convert to Word (.docx) to package your images into a Word document.',
      'Download the .docx file and add captions, headings, or notes in Word or Google Docs.'
    ],
    faqs: [
      { q: 'Can I edit the generated Word file afterwards?', a: 'Yes. The downloaded .docx opens directly in Microsoft Word, LibreOffice Writer, and Google Docs.' },
      { q: 'Can I add multiple images at once?', a: 'Yes. Select multiple image files together and each image will be embedded in sequence.' }
    ]
  },
  {
    slug: '/protect-pdf',
    category: 'protect',
    navLabel: 'Protect PDF',
    hubSummary: 'Encrypt and lock PDF files with 128-bit password protection.',
    title: 'Password Protect PDF Online Free — Encrypt PDF | Zip doc',
    description: 'Lock your PDF with a password using 128-bit AES encryption online. Fast server processing with automatic 15-minute file deletion.',
    h1: 'Password Protect PDF',
    subtitle: 'Secure sensitive PDF documents with strong password encryption before sharing.',
    panelHtml: `
      <div class="tool-panel grid-panel" id="panelProtect">
        <section class="upload-section">
          <div class="card glass-card">
            <div class="drop-zone" id="protectDropZone">
              <input type="file" id="protectFileInput" class="file-input" accept=".pdf" />
              <div class="drop-content">
                <div class="drop-illustration">
                  <svg viewBox="0 0 24 24" width="56" height="56" stroke="currentColor" stroke-width="1.5" fill="none" stroke-linecap="round" stroke-linejoin="round" class="pulse-icon" aria-hidden="true">
                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
                    <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
                  </svg>
                </div>
                <h2 class="drop-title">Drag &amp; drop PDF to protect</h2>
                <p class="drop-subtitle">or <span class="browse-link">browse files</span></p>
              </div>
            </div>
          </div>
        </section>

        <section class="settings-section">
          <div class="card glass-card settings-card">
            <div class="card-header">
              <h2>Encryption Details</h2>
              <span class="badge">Security</span>
            </div>

            <div class="form-group" style="display:flex; flex-direction:column; gap:8px;">
              <label for="protectPasswordInput" class="form-label" style="font-size: 0.88rem; font-weight: 500; color: var(--text-muted);">Enter Password</label>
              <input type="password" id="protectPasswordInput" autocomplete="new-password" placeholder="Secret password..." style="background:rgba(255,255,255,0.03); border:1px solid var(--border-color); border-radius:10px; padding:12px; color:var(--text-main); font-family:var(--font-family); font-size:0.95rem; outline:none; transition:border-color 0.2s;" />
              <p style="font-size:0.75rem; color:var(--text-dim); margin-top:4px;">You will need this password to open the protected file.</p>
            </div>

            <div class="trigger-area" style="margin-top:auto; padding-top:16px;">
              <button class="cssbuttons-io-button" id="protectBtn" disabled>
                Lock PDF
                <div class="icon" aria-hidden="true">
                  <svg height="24" width="24" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path d="M0 0h24v24H0z" fill="none"></path>
                    <path d="M16.172 11l-5.364-5.364 1.414-1.414L20 12l-7.778 7.778-1.414-1.414L16.172 13H4v-2z" fill="currentColor"></path>
                  </svg>
                </div>
              </button>
            </div>
          </div>
        </section>
      </div>`,
    steps: [
      'Upload the PDF document you want to lock.',
      'Enter the password required to open the protected PDF.',
      'Click Lock PDF and download your encrypted document.'
    ],
    faqs: [
      { q: 'Does Zip doc save my PDF password?', a: 'No. Your password is used only during encryption, and uploaded/output files are automatically deleted within 15 minutes.' },
      { q: 'Can anyone open the PDF without the password?', a: 'No. Standard PDF viewers require the password before decrypting and displaying pages.' }
    ]
  }
];

const TOOLS_BY_SLUG = new Map(TOOLS.map(tool => [tool.slug, tool]));

const HOME_META = {
  slug: '/',
  title: 'Zip doc — Free Online PDF & Document Suite',
  description: 'Free online PDF compressor, PDF merger, splitter, image optimizer, Office converter, and PDF protection tools. Fast server processing with 15-minute auto-delete.',
  h1: 'Free Online PDF & Document Suite',
  subtitle: 'Compress, merge, split, convert, and protect PDFs and images in your browser. Files are automatically deleted within 15 minutes.',
  faqs: [
    {
      q: 'Is Zip doc free to use?',
      a: 'Yes. All 10 PDF and image tools on Zip doc are free to use with no account registration or watermarks.'
    },
    {
      q: 'How long does Zip doc keep uploaded files?',
      a: 'Uploaded files and processed outputs are stored temporarily in isolated directories and automatically deleted within 15 minutes.'
    },
    {
      q: 'Which file formats does Zip doc support?',
      a: 'Zip doc supports PDF, JPG, JPEG, PNG, WebP, Word (.doc, .docx), PowerPoint (.ppt, .pptx), and Excel (.xls, .xlsx) files.'
    }
  ]
};

module.exports = {
  TOOLS,
  TOOLS_BY_SLUG,
  HOME_META
};
