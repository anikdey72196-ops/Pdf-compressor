document.addEventListener('DOMContentLoaded', () => {
  // Safe JSON fetch parser to avoid "Unexpected token <" HTML parsing crashes
  async function parseResponseJson(res, defaultErrorMsg = 'Server request failed') {
    const contentType = res.headers.get('content-type') || '';
    if (contentType.includes('application/json')) {
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || defaultErrorMsg);
      return data;
    }
    const text = await res.text();
    if (!res.ok) {
      if (text.includes('<html') || text.includes('<!DOCTYPE') || text.includes('<pre>')) {
        throw new Error(`Server returned error (${res.status}): ${res.statusText || 'Endpoint unavailable'}`);
      }
      throw new Error(`Server error (${res.status}): ${text.slice(0, 100)}`);
    }
    throw new Error(`Expected JSON but received ${contentType || 'non-JSON response'}`);
  }

  // ==========================================
  // General & Conditional DOM Helper Functions
  // ==========================================
  function formatBytes(bytes, decimals = 2) {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const dm = decimals < 0 ? 0 : decimals;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
  }

  function el(tag, props = {}, children = []) {
    const node = document.createElement(tag);
    Object.entries(props).forEach(([key, value]) => {
      if (value === undefined || value === null) return;
      if (key === 'className') node.className = value;
      else if (key === 'textContent') node.textContent = value;
      else if (key === 'style') node.style.cssText = value;
      else if (key === 'disabled') node.disabled = Boolean(value);
      else node.setAttribute(key, value);
    });
    children.forEach(child => {
      if (child === undefined || child === null) return;
      node.appendChild(typeof child === 'string' ? document.createTextNode(child) : child);
    });
    return node;
  }

  function svgEl(tag, attrs = {}, children = []) {
    const ns = 'http://www.w3.org/2000/svg';
    const node = document.createElementNS(ns, tag);
    Object.entries(attrs).forEach(([k, v]) => node.setAttribute(k, String(v)));
    children.forEach(c => node.appendChild(c));
    return node;
  }

  function createSvgIcon(kind) {
    if (kind === 'pdf') {
      return svgEl('svg', {
        viewBox: '0 0 24 24', width: 14, height: 14, stroke: 'currentColor',
        'stroke-width': 2, fill: 'none', 'aria-hidden': 'true'
      }, [
        svgEl('path', { d: 'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z' }),
        svgEl('polyline', { points: '14 2 14 8 20 8' })
      ]);
    }
    if (kind === 'image') {
      return svgEl('svg', {
        viewBox: '0 0 24 24', width: 14, height: 14, stroke: 'currentColor',
        'stroke-width': 2, fill: 'none', 'aria-hidden': 'true'
      }, [
        svgEl('rect', { x: 3, y: 3, width: 18, height: 18, rx: 2, ry: 2 }),
        svgEl('circle', { cx: 8.5, cy: 8.5, r: 1.5 }),
        svgEl('polyline', { points: '21 15 16 10 5 21' })
      ]);
    }
    if (kind === 'download') {
      return svgEl('svg', {
        viewBox: '0 0 24 24', width: 16, height: 16, stroke: 'currentColor',
        'stroke-width': 2.5, fill: 'none', class: 'download-icon', 'aria-hidden': 'true'
      }, [
        svgEl('path', { d: 'M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4' }),
        svgEl('polyline', { points: '7 10 12 15 17 10' }),
        svgEl('line', { x1: 12, y1: 15, x2: 12, y2: 3 })
      ]);
    }
    if (kind === 'check') {
      return svgEl('svg', {
        viewBox: '0 0 24 24', width: 48, height: 48, stroke: 'var(--color-primary)',
        'stroke-width': 2, fill: 'none', 'stroke-linecap': 'round', 'stroke-linejoin': 'round',
        class: 'pulse-icon', 'aria-hidden': 'true'
      }, [
        svgEl('path', { d: 'M22 11.08V12a10 10 0 1 1-5.93-9.14' }),
        svgEl('polyline', { points: '22 4 12 14.01 9 11.01' })
      ]);
    }
    if (kind === 'lock') {
      return svgEl('svg', {
        viewBox: '0 0 24 24', width: 48, height: 48, stroke: '#a370f0',
        'stroke-width': 2, fill: 'none', 'stroke-linecap': 'round', 'stroke-linejoin': 'round',
        class: 'pulse-icon', 'aria-hidden': 'true'
      }, [
        svgEl('rect', { x: 3, y: 11, width: 18, height: 11, rx: 2, ry: 2 }),
        svgEl('path', { d: 'M7 11V7a5 5 0 0 1 10 0v4' })
      ]);
    }
    return null;
  }

  function removeElementById(id) {
    document.getElementById(id)?.remove();
  }

  function toggleDropPrompt(dropZone, visible) {
    const method = visible ? 'remove' : 'add';
    dropZone.querySelector('.drop-content > .drop-illustration')?.classList[method]('hidden');
    dropZone.querySelector('.drop-title')?.classList[method]('hidden');
    dropZone.querySelector('.drop-subtitle')?.classList[method]('hidden');
  }

  function showFileBadge(dropZone, { id, iconType, fileName, fileSizeText, hidePrompt = false, onRemove }) {
    removeElementById(id);
    if (hidePrompt) toggleDropPrompt(dropZone, false);

    const removeBtn = el('button', {
      type: 'button',
      className: 'remove-file-btn',
      title: 'Remove file',
      'aria-label': 'Remove file',
      textContent: '\u00d7'
    });
    removeBtn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      onRemove();
    });

    const badgeChildren = [];
    if (iconType) {
      badgeChildren.push(el('span', { className: 'file-icon-mini' }, [createSvgIcon(iconType)]));
    }
    badgeChildren.push(el('span', { className: 'file-name', textContent: fileName }));
    if (fileSizeText) {
      badgeChildren.push(el('span', { className: 'file-size', textContent: fileSizeText }));
    }
    badgeChildren.push(removeBtn);

    const badge = el('div', { className: 'file-info-badge', id }, badgeChildren);
    dropZone.querySelector('.drop-content').appendChild(badge);
  }

  function clearFileBadge(dropZone, id, restorePrompt = false) {
    removeElementById(id);
    if (restorePrompt) toggleDropPrompt(dropZone, true);
  }

  function renderQueueContainer({ cardEl, containerId, listId, countBadgeId, titleText, countText, rows }) {
    if (!rows || rows.length === 0) {
      removeElementById(containerId);
      return;
    }

    let container = document.getElementById(containerId);
    let listEl;
    let countBadge;

    if (!container) {
      countBadge = el('span', { className: 'badge', id: countBadgeId, textContent: countText });
      listEl = el('div', {
        className: 'sortable-image-list',
        id: listId,
        style: 'display:flex; flex-direction:column; gap:8px; max-height:220px; overflow-y:auto; padding-right:4px;'
      });
      container = el('div', {
        className: 'sortable-list-container',
        id: containerId,
        style: 'display:flex; flex-direction:column; gap:12px; border-top:1px solid var(--border-color); padding-top:16px;'
      }, [
        el('div', {
          className: 'sortable-list-header',
          style: 'display:flex; justify-content:space-between; align-items:center;'
        }, [
          el('h4', { style: 'font-size:0.9rem; font-weight:600; color:var(--text-main);', textContent: titleText }),
          countBadge
        ]),
        listEl
      ]);
      cardEl.appendChild(container);
    } else {
      countBadge = document.getElementById(countBadgeId);
      listEl = document.getElementById(listId);
      if (countBadge) countBadge.textContent = countText;
    }

    listEl.replaceChildren(...rows);
  }

  function buildStatsComparison(rows, minWidth = '240px') {
    return el('div', { className: 'stats-comparison', style: `min-width: ${minWidth};` }, rows.map(row => {
      const rowClass = row.isStatus ? 'stat-row progress-stat' : 'stat-row';
      const valClass = row.valClass || 'stat-val';
      return el('div', { className: rowClass }, [
        el('span', { className: 'stat-lbl', textContent: row.label }),
        el('span', { className: valClass, style: row.valStyle, textContent: row.value })
      ]);
    }));
  }

  function buildSuccessRing({ iconKind, bgRgba, borderRgba, shadowRgba }) {
    return el('div', {
      className: 'success-ring-badge',
      style: `background:${bgRgba}; border:1px solid ${borderRgba}; border-radius:50%; width:100px; height:100px; display:flex; align-items:center; justify-content:center; box-shadow: 0 0 20px ${shadowRgba};`
    }, [createSvgIcon(iconKind)]);
  }

  function renderResultsSection({
    panelEl,
    id,
    titleText,
    badgeText,
    badgeClass = 'badge badge-success',
    bodyNode = null,
    resetLabel,
    onReset,
    downloadLabel,
    downloadUrl,
    downloadIcon = false,
    downloadStyle = null,
    actionBarStyle = null,
    sectionStyle = null
  }) {
    removeElementById(id);

    const resetBtn = el('button', {
      type: 'button',
      className: 'btn btn-secondary',
      textContent: resetLabel
    });
    resetBtn.addEventListener('click', onReset);

    const downloadChildren = [];
    if (downloadIcon) downloadChildren.push(createSvgIcon('download'));
    downloadChildren.push(downloadLabel);

    const downloadBtn = el('a', {
      href: downloadUrl,
      className: 'btn btn-primary',
      style: downloadStyle
    }, downloadChildren);

    const cardChildren = [
      el('div', { className: 'card-header' }, [
        el('h2', { textContent: titleText }),
        el('span', { className: badgeClass, textContent: badgeText })
      ])
    ];
    if (bodyNode) cardChildren.push(bodyNode);
    cardChildren.push(el('div', { className: 'action-bar', style: actionBarStyle }, [resetBtn, downloadBtn]));

    const section = el('section', { className: 'results-section', id, style: sectionStyle }, [
      el('div', { className: 'card glass-card results-card' }, cardChildren)
    ]);

    panelEl.appendChild(section);
    section.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    return section;
  }

  /**
   * Encapsulates drag-and-drop operations for any drop-zone element.
   */
  function setupDragAndDrop(element, inputElement, onFileSelect, multiple = false) {
    ['dragenter', 'dragover'].forEach(eventName => {
      element.addEventListener(eventName, (e) => {
        e.preventDefault();
        e.stopPropagation();
        element.classList.add('dragover');
      }, false);
    });

    ['dragleave', 'drop'].forEach(eventName => {
      element.addEventListener(eventName, (e) => {
        e.preventDefault();
        e.stopPropagation();
        element.classList.remove('dragover');
      }, false);
    });

    element.addEventListener('drop', (e) => {
      const files = e.dataTransfer.files;
      if (files.length > 0) {
        if (multiple) Array.from(files).forEach(onFileSelect);
        else onFileSelect(files[0]);
      }
    });

    inputElement.addEventListener('change', () => {
      const files = inputElement.files;
      if (files.length > 0) {
        if (multiple) Array.from(files).forEach(onFileSelect);
        else onFileSelect(files[0]);
      }
    });
  }

  // ==========================================
  // TOOL 1: PDF Compressor Controllers
  // ==========================================
  const panelCompress = document.getElementById('panelCompress');
  if (panelCompress) {
  const dropZone = document.getElementById('dropZone');
  const fileInput = document.getElementById('fileInput');
  const presetCards = document.querySelectorAll('#panelCompress .preset-card');
  const compressBtn = document.getElementById('compressBtn');
  const btnText = compressBtn.querySelector('.btn-text');
  const btnLoader = compressBtn.querySelector('.btn-loader');

  let compressSelectedFile = null;
  let compressSelectedQuality = 'ebook';
  let isCompressing = false;

  function resetCompressTool() {
    compressSelectedFile = null;
    fileInput.value = '';
    clearFileBadge(dropZone, 'queuedFileInfo');
    removeElementById('resultsSection');

    compressBtn.disabled = true;
    btnText.textContent = 'Compress PDF';
    btnLoader.classList.add('hidden');
    dropZone.style.pointerEvents = 'auto';
    isCompressing = false;
    presetCards.forEach(c => {
      c.style.opacity = '1';
      c.style.cursor = 'pointer';
    });
  }

  function updateCompressButtonState() {
    compressBtn.disabled = !compressSelectedFile;
    btnText.textContent = 'Compress PDF';
  }

  setupDragAndDrop(dropZone, fileInput, (file) => {
    if (file.type !== 'application/pdf' && !file.name.toLowerCase().endsWith('.pdf')) {
      alert('Zip doc only supports PDF files.');
      return;
    }
    compressSelectedFile = file;
    removeElementById('resultsSection');
    showFileBadge(dropZone, {
      id: 'queuedFileInfo',
      iconType: 'pdf',
      fileName: file.name,
      fileSizeText: formatBytes(file.size),
      onRemove: () => {
        compressSelectedFile = null;
        fileInput.value = '';
        clearFileBadge(dropZone, 'queuedFileInfo');
        updateCompressButtonState();
      }
    });
    updateCompressButtonState();
  });

  presetCards.forEach(card => {
    card.addEventListener('click', () => {
      if (isCompressing) return;
      presetCards.forEach(c => c.classList.remove('selected'));
      card.classList.add('selected');
      compressSelectedQuality = card.getAttribute('data-quality');
    });
  });

  compressBtn.addEventListener('click', async () => {
    if (!compressSelectedFile || isCompressing) return;

    isCompressing = true;
    presetCards.forEach(c => {
      c.style.opacity = '0.5';
      c.style.cursor = 'not-allowed';
    });
    compressBtn.disabled = true;
    btnText.textContent = 'Processing PDF...';
    btnLoader.classList.remove('hidden');
    dropZone.style.pointerEvents = 'none';

    const formData = new FormData();
    formData.append('pdf', compressSelectedFile);
    formData.append('preset', compressSelectedQuality);

    const unlockUI = () => {
      isCompressing = false;
      presetCards.forEach(c => {
        c.style.opacity = '1';
        c.style.cursor = 'pointer';
      });
      dropZone.style.pointerEvents = 'auto';
    };

    const renderSuccess = (data) => {
      const isAlreadyOptimized = data.alreadyOptimized || data.savedPercent <= 0;
      const percentage = isAlreadyOptimized ? 0 : Math.round(data.savedPercent);
      const radius = 70;
      const circumference = 2 * Math.PI * radius; // 439.82
      const offset = circumference - (percentage / 100) * circumference;

      const gradient = svgEl('linearGradient', { id: 'savingsGradient', x1: '0%', y1: '0%', x2: '100%', y2: '100%' }, [
        svgEl('stop', { offset: '0%', 'stop-color': '#00f2fe' }),
        svgEl('stop', { offset: '100%', 'stop-color': '#4facfe' })
      ]);
      const ringFill = svgEl('circle', {
        class: 'progress-ring-fill',
        id: 'savingsRingFill',
        stroke: 'url(#savingsGradient)',
        'stroke-width': 12,
        'stroke-dasharray': '439.82',
        'stroke-dashoffset': '439.82',
        fill: 'transparent',
        r: 70,
        cx: 80,
        cy: 80,
        'stroke-linecap': 'round'
      });

      const bodyNode = el('div', { className: 'results-visual' }, [
        el('div', { className: 'savings-ring' }, [
          svgEl('svg', { class: 'progress-ring-svg', width: 160, height: 160, 'aria-hidden': 'true' }, [
            svgEl('circle', {
              class: 'progress-ring-bg',
              stroke: 'rgba(255,255,255,0.06)',
              'stroke-width': 12,
              fill: 'transparent',
              r: 70,
              cx: 80,
              cy: 80
            }),
            ringFill,
            svgEl('defs', {}, [gradient])
          ]),
          el('div', { className: 'savings-content' }, [
            el('span', { className: 'savings-val', id: 'savingsVal', textContent: `${percentage}%` }),
            el('span', { className: 'savings-lbl', textContent: 'SAVED' })
          ])
        ]),
        buildStatsComparison([
          { label: 'Original File:', value: formatBytes(data.originalSize), valClass: 'stat-val font-light' },
          {
            label: isAlreadyOptimized ? 'File Size (Original Kept):' : 'Optimized File:',
            value: isAlreadyOptimized ? `${formatBytes(data.originalSize)} (unchanged)` : formatBytes(data.compressedSize),
            valClass: 'stat-val accent-glow'
          },
          {
            label: 'Status:',
            value: isAlreadyOptimized ? 'Already at optimal size — original file preserved' : 'Ready for Download',
            valClass: 'stat-val status-completed',
            isStatus: true
          }
        ])
      ]);

      renderResultsSection({
        panelEl: panelCompress,
        id: 'resultsSection',
        titleText: 'Compression Result',
        badgeText: isAlreadyOptimized ? 'Already Optimized' : 'Saved Successfully',
        badgeClass: isAlreadyOptimized ? 'badge badge-info' : 'badge badge-success',
        bodyNode,
        resetLabel: 'Compress Another',
        onReset: resetCompressTool,
        downloadLabel: 'Download PDF',
        downloadUrl: data.downloadUrl,
        downloadIcon: true
      });

      setTimeout(() => {
        ringFill.style.strokeDashoffset = String(offset);
      }, 150);

      btnLoader.classList.add('hidden');
      btnText.textContent = 'Compression Complete';
      unlockUI();
    };

    const handleError = (err) => {
      console.error(err);
      alert(`Compression Failed:\n${err.message}`);
      compressBtn.disabled = false;
      btnText.textContent = 'Compress PDF';
      btnLoader.classList.add('hidden');
      unlockUI();
    };

    const pollJobStatus = async (jobId) => {
      try {
        const res = await fetch(`/api/status/${jobId}`);
        const data = await parseResponseJson(res, 'Job not found');

        if (data.status === 'completed') {
          renderSuccess(data);
        } else if (data.status === 'failed' || data.status === 'error') {
          throw new Error(data.error || 'Processing failed');
        } else if (data.status === 'processing') {
          setTimeout(() => pollJobStatus(jobId), 2000);
        }
      } catch (err) {
        handleError(err);
      }
    };

    try {
      const response = await fetch('/api/compress', { method: 'POST', body: formData });
      const data = await parseResponseJson(response, 'Compression error occurred');
      if (data.status === 'processing') pollJobStatus(data.jobId);
      else renderSuccess(data);
    } catch (err) {
      handleError(err);
    }
  });

  }

  // ==========================================
  // TOOL 2: PDF to Image Controllers
  // ==========================================
  const panelPdfToImg = document.getElementById('panelPdfToImg');
  if (panelPdfToImg) {
  const pdfToImageDropZone = document.getElementById('pdfToImageDropZone');
  const pdfToImageFileInput = document.getElementById('pdfToImageFileInput');
  const pdfToImgFormatBtns = document.querySelectorAll('#pdfToImgFormatSelector .segment-btn');
  const pdfToImgDpiCards = document.querySelectorAll('#pdfToImgDpiGrid .preset-card');
  const pdfToImageBtn = document.getElementById('pdfToImageBtn');

  let pdfToImgSelectedFile = null;
  let pdfToImgSelectedFormat = 'png';
  let pdfToImgSelectedDpi = '150';

  pdfToImgFormatBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      pdfToImgFormatBtns.forEach(b => {
        b.classList.remove('active');
        b.style.color = 'var(--text-muted)';
        b.style.fontWeight = '500';
        b.style.background = 'none';
      });
      btn.classList.add('active');
      btn.style.color = 'var(--text-main)';
      btn.style.fontWeight = '600';
      btn.style.background = 'var(--color-accent-grad)';
      pdfToImgSelectedFormat = btn.getAttribute('data-format');
    });
  });

  pdfToImgDpiCards.forEach(card => {
    card.addEventListener('click', () => {
      pdfToImgDpiCards.forEach(c => c.classList.remove('selected'));
      card.classList.add('selected');
      pdfToImgSelectedDpi = card.getAttribute('data-dpi');
    });
  });

  function updatePdfToImgButtonState() {
    pdfToImageBtn.disabled = !pdfToImgSelectedFile;
    pdfToImageBtn.querySelector('.btn-text').textContent = 'Convert to Images';
  }

  function resetPdfToImgTool() {
    pdfToImgSelectedFile = null;
    pdfToImageFileInput.value = '';
    clearFileBadge(pdfToImageDropZone, 'pdfToImgFileInfo');
    removeElementById('pdfToImageResults');
    updatePdfToImgButtonState();
  }

  setupDragAndDrop(pdfToImageDropZone, pdfToImageFileInput, (file) => {
    if (file.type !== 'application/pdf' && !file.name.toLowerCase().endsWith('.pdf')) {
      alert('Only PDF files can be converted to images.');
      return;
    }
    pdfToImgSelectedFile = file;
    removeElementById('pdfToImageResults');
    showFileBadge(pdfToImageDropZone, {
      id: 'pdfToImgFileInfo',
      iconType: 'pdf',
      fileName: file.name,
      fileSizeText: formatBytes(file.size),
      onRemove: () => {
        pdfToImgSelectedFile = null;
        pdfToImageFileInput.value = '';
        clearFileBadge(pdfToImageDropZone, 'pdfToImgFileInfo');
        updatePdfToImgButtonState();
      }
    });
    updatePdfToImgButtonState();
  });

  pdfToImageBtn.addEventListener('click', async () => {
    if (!pdfToImgSelectedFile) return;

    pdfToImageBtn.disabled = true;
    pdfToImageBtn.querySelector('.btn-text').textContent = 'Processing Pages...';
    pdfToImageBtn.querySelector('.btn-loader').classList.remove('hidden');
    pdfToImageDropZone.style.pointerEvents = 'none';

    const formData = new FormData();
    formData.append('pdf', pdfToImgSelectedFile);
    formData.append('format', pdfToImgSelectedFormat);
    formData.append('dpi', pdfToImgSelectedDpi);

    try {
      const response = await fetch('/api/pdf-to-image', { method: 'POST', body: formData });
      const data = await parseResponseJson(response, 'Conversion error occurred');

      const ext = pdfToImgSelectedFormat === 'jpeg' ? 'jpg' : 'png';
      const cards = data.imageUrls.map((url, i) => {
        const thumbBox = el('div', {
          className: 'gallery-thumb-container',
          title: 'Open full screen preview'
        }, [el('img', { src: url, className: 'gallery-thumb', alt: `Page ${i + 1}` })]);
        thumbBox.addEventListener('click', () => window.open(url, '_blank'));

        return el('div', { className: 'gallery-card' }, [
          thumbBox,
          el('div', { className: 'gallery-card-info' }, [
            el('span', { className: 'gallery-page-num', textContent: `Page ${i + 1}` }),
            el('a', {
              href: url,
              download: `page_${i + 1}.${ext}`,
              className: 'gallery-download-btn',
              textContent: 'Download'
            })
          ])
        ]);
      });

      const galleryBody = el('div', {
        className: 'gallery-container',
        style: 'max-height:480px; overflow-y:auto; padding:8px; border-radius:12px; background:rgba(0,0,0,0.2); border:1px solid var(--border-color); margin-bottom:20px;'
      }, [
        el('div', {
          className: 'gallery-grid',
          id: 'pdfToImageGallery',
          style: 'display:grid; grid-template-columns:repeat(auto-fill, minmax(140px, 1fr)); gap:16px;'
        }, cards)
      ]);

      renderResultsSection({
        panelEl: panelPdfToImg,
        id: 'pdfToImageResults',
        titleText: 'Converted Pages Gallery',
        badgeText: `${data.pagesCount} Pages`,
        bodyNode: galleryBody,
        resetLabel: 'Convert Another',
        onReset: resetPdfToImgTool,
        downloadLabel: 'Download All (ZIP)',
        downloadUrl: data.downloadUrl,
        downloadIcon: true,
        sectionStyle: 'grid-column: 1 / -1;'
      });

      pdfToImageBtn.querySelector('.btn-loader').classList.add('hidden');
      pdfToImageBtn.querySelector('.btn-text').textContent = 'Conversion Success';
      pdfToImageDropZone.style.pointerEvents = 'auto';
    } catch (err) {
      console.error(err);
      alert(`Conversion Failed:\n${err.message}`);
      pdfToImageBtn.disabled = false;
      pdfToImageBtn.querySelector('.btn-loader').classList.add('hidden');
      pdfToImageBtn.querySelector('.btn-text').textContent = 'Convert to Images';
      pdfToImageDropZone.style.pointerEvents = 'auto';
    }
  });

  }

  // ==========================================
  // TOOL 3: Image to PDF Controllers
  // ==========================================
  const panelImgToPdf = document.getElementById('panelImgToPdf');
  if (panelImgToPdf) {
  const imgToPdfUploadCard = panelImgToPdf.querySelector('.upload-section > .card');
  const imgToPdfDropZone = document.getElementById('imgToPdfDropZone');
  const imgToPdfFileInput = document.getElementById('imgToPdfFileInput');
  const imgToPdfLayoutBtns = document.querySelectorAll('#imgToPdfLayoutSelector .segment-btn');
  const imgToPdfMarginBtns = document.querySelectorAll('#imgToPdfMarginSelector .segment-btn');
  const imgToPdfBtn = document.getElementById('imgToPdfBtn');

  let imgToPdfSelectedFiles = []; // Array of { file, previewUrl }
  let imgToPdfSelectedLayout = 'original';
  let imgToPdfSelectedMargin = '0';

  imgToPdfLayoutBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      imgToPdfLayoutBtns.forEach(b => {
        b.classList.remove('active');
        b.style.color = 'var(--text-muted)';
        b.style.fontWeight = '500';
        b.style.background = 'none';
      });
      btn.classList.add('active');
      btn.style.color = 'var(--text-main)';
      btn.style.fontWeight = '600';
      btn.style.background = 'var(--color-accent-grad)';
      imgToPdfSelectedLayout = btn.getAttribute('data-layout');
    });
  });

  imgToPdfMarginBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      imgToPdfMarginBtns.forEach(b => {
        b.classList.remove('active');
        b.style.color = 'var(--text-muted)';
        b.style.fontWeight = '500';
        b.style.background = 'none';
      });
      btn.classList.add('active');
      btn.style.color = 'var(--text-main)';
      btn.style.fontWeight = '600';
      btn.style.background = 'var(--color-accent-grad)';
      imgToPdfSelectedMargin = btn.getAttribute('data-margin');
    });
  });

  function updateImgToPdfBtnState() {
    imgToPdfBtn.disabled = imgToPdfSelectedFiles.length === 0;
    imgToPdfBtn.querySelector('.btn-text').textContent = 'Compile into PDF';
  }

  function renderImgQueue() {
    const rows = imgToPdfSelectedFiles.map((item, index) => {
      const upBtn = el('button', {
        type: 'button', className: 'sort-control-btn sort-up-btn',
        title: 'Move Up', disabled: index === 0, textContent: '\u2191'
      });
      upBtn.addEventListener('click', (e) => {
        e.preventDefault();
        swapItems(index, index - 1);
      });

      const downBtn = el('button', {
        type: 'button', className: 'sort-control-btn sort-down-btn',
        title: 'Move Down', disabled: index === imgToPdfSelectedFiles.length - 1, textContent: '\u2193'
      });
      downBtn.addEventListener('click', (e) => {
        e.preventDefault();
        swapItems(index, index + 1);
      });

      const delBtn = el('button', {
        type: 'button', className: 'sort-control-btn sort-delete-btn',
        title: 'Remove', textContent: '\u00d7'
      });
      delBtn.addEventListener('click', (e) => {
        e.preventDefault();
        removeItem(index);
      });

      return el('div', { className: 'sortable-item' }, [
        el('img', { src: item.previewUrl, className: 'sortable-thumb', alt: 'Thumbnail' }),
        el('div', { className: 'sortable-info' }, [
          el('span', { className: 'sortable-name', title: item.file.name, textContent: item.file.name }),
          el('span', { className: 'sortable-size', textContent: formatBytes(item.file.size) })
        ]),
        el('div', { className: 'sortable-controls' }, [upBtn, downBtn, delBtn])
      ]);
    });

    renderQueueContainer({
      cardEl: imgToPdfUploadCard,
      containerId: 'imgToPdfListContainer',
      listId: 'imgToPdfSortableList',
      countBadgeId: 'imgToPdfQueueCount',
      titleText: 'Reorder & Compile Queue',
      countText: `${imgToPdfSelectedFiles.length} Images`,
      rows
    });
  }

  function swapItems(i1, i2) {
    const temp = imgToPdfSelectedFiles[i1];
    imgToPdfSelectedFiles[i1] = imgToPdfSelectedFiles[i2];
    imgToPdfSelectedFiles[i2] = temp;
    renderImgQueue();
  }

  function removeItem(index) {
    URL.revokeObjectURL(imgToPdfSelectedFiles[index].previewUrl);
    imgToPdfSelectedFiles.splice(index, 1);
    renderImgQueue();
    updateImgToPdfBtnState();
  }

  function resetImgToPdfTool() {
    imgToPdfSelectedFiles.forEach(item => URL.revokeObjectURL(item.previewUrl));
    imgToPdfSelectedFiles = [];
    imgToPdfFileInput.value = '';
    renderImgQueue();
    removeElementById('imgToPdfResults');
    imgToPdfBtn.querySelector('.btn-text').textContent = 'Compile into PDF';
    updateImgToPdfBtnState();
  }

  setupDragAndDrop(imgToPdfDropZone, imgToPdfFileInput, (file) => {
    const ext = file.name.substring(file.name.lastIndexOf('.')).toLowerCase();
    const allowed = ['.png', '.jpg', '.jpeg'];
    if (!allowed.includes(ext)) {
      alert('Only PNG, JPG, JPEG image formats are supported.');
      return;
    }

    const previewUrl = URL.createObjectURL(file);
    imgToPdfSelectedFiles.push({ file, previewUrl });

    renderImgQueue();
    removeElementById('imgToPdfResults');
    updateImgToPdfBtnState();
  }, true);

  imgToPdfBtn.addEventListener('click', async () => {
    if (imgToPdfSelectedFiles.length === 0) return;

    imgToPdfBtn.disabled = true;
    imgToPdfBtn.querySelector('.btn-text').textContent = 'Compiling Pages...';
    imgToPdfBtn.querySelector('.btn-loader').classList.remove('hidden');
    imgToPdfDropZone.style.pointerEvents = 'none';

    const formData = new FormData();
    imgToPdfSelectedFiles.forEach(item => formData.append('images', item.file));
    formData.append('layout', imgToPdfSelectedLayout);
    formData.append('margin', imgToPdfSelectedMargin);
    formData.append('order', JSON.stringify(imgToPdfSelectedFiles.map(item => item.file.name)));

    try {
      const response = await fetch('/api/image-to-pdf', { method: 'POST', body: formData });
      const data = await parseResponseJson(response, 'Server compilation error');

      const bodyNode = el('div', {
        className: 'results-visual',
        style: 'border:none; margin:0; padding:10px 0; justify-content:center; gap:40px;'
      }, [
        buildSuccessRing({
          iconKind: 'check',
          bgRgba: 'rgba(0, 242, 254, 0.05)',
          borderRgba: 'rgba(0, 242, 254, 0.15)',
          shadowRgba: 'rgba(0,242,254,0.1)'
        }),
        buildStatsComparison([
          {
            label: 'Total Pages compiled:',
            value: `${imgToPdfSelectedFiles.length} Pages`,
            valStyle: 'color:var(--color-primary); font-weight:700;'
          },
          { label: 'Output format:', value: 'PDF Document', valClass: 'stat-val font-light' },
          { label: 'Status:', value: 'Ready for Download', valClass: 'stat-val status-completed', isStatus: true }
        ], '280px')
      ]);

      renderResultsSection({
        panelEl: panelImgToPdf,
        id: 'imgToPdfResults',
        titleText: 'PDF Compilation Finished',
        badgeText: 'Completed',
        bodyNode,
        resetLabel: 'Compile Another',
        onReset: resetImgToPdfTool,
        downloadLabel: 'Download PDF',
        downloadUrl: data.downloadUrl,
        downloadIcon: true,
        actionBarStyle: 'margin-top: 16px;',
        sectionStyle: 'grid-column: 1 / -1;'
      });

      imgToPdfBtn.querySelector('.btn-loader').classList.add('hidden');
      imgToPdfBtn.querySelector('.btn-text').textContent = 'PDF Ready';
      imgToPdfDropZone.style.pointerEvents = 'auto';
    } catch (err) {
      console.error(err);
      alert(`Compilation Failed:\n${err.message}`);
      imgToPdfBtn.disabled = false;
      imgToPdfBtn.querySelector('.btn-loader').classList.add('hidden');
      imgToPdfBtn.querySelector('.btn-text').textContent = 'Compile into PDF';
      imgToPdfDropZone.style.pointerEvents = 'auto';
    }
  });

  }

  // ==========================================
  // 4. Protect PDF Logic
  // ==========================================
  const panelProtect = document.getElementById('panelProtect');
  if (panelProtect) {
  const protectDropZone = document.getElementById('protectDropZone');
  const protectFileInput = document.getElementById('protectFileInput');
  const protectPasswordInput = document.getElementById('protectPasswordInput');
  const protectBtn = document.getElementById('protectBtn');

  let protectSelectedFile = null;
  let isProtecting = false;

  function updateProtectButtonState() {
    protectBtn.disabled = !(protectSelectedFile && !isProtecting);
  }

  function resetProtectUI() {
    protectBtn.disabled = false;
    protectBtn.innerHTML = `Lock PDF
      <div class="icon">
        <svg height="24" width="24" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <path d="M0 0h24v24H0z" fill="none"></path>
          <path d="M16.172 11l-5.364-5.364 1.414-1.414L20 12l-7.778 7.778-1.414-1.414L16.172 13H4v-2z" fill="currentColor"></path>
        </svg>
      </div>`;
    protectDropZone.style.pointerEvents = 'auto';
    protectDropZone.style.opacity = '1';
    protectPasswordInput.disabled = false;
    isProtecting = false;
  }

  function resetProtectTool() {
    protectSelectedFile = null;
    protectFileInput.value = '';
    protectPasswordInput.value = '';
    clearFileBadge(protectDropZone, 'protectFileInfo', true);
    removeElementById('protectResults');
    resetProtectUI();
    updateProtectButtonState();
  }

  protectPasswordInput.addEventListener('input', () => {
    protectPasswordInput.style.borderColor = 'var(--border-color)';
    updateProtectButtonState();
  });

  setupDragAndDrop(protectDropZone, protectFileInput, (file) => {
    if (file.type !== 'application/pdf' && !file.name.toLowerCase().endsWith('.pdf')) {
      alert('Zip doc only supports PDF files.');
      return;
    }
    protectSelectedFile = file;
    removeElementById('protectResults');
    resetProtectUI();
    showFileBadge(protectDropZone, {
      id: 'protectFileInfo',
      iconType: 'pdf',
      fileName: file.name,
      fileSizeText: formatBytes(file.size),
      hidePrompt: true,
      onRemove: () => {
        protectSelectedFile = null;
        protectFileInput.value = '';
        clearFileBadge(protectDropZone, 'protectFileInfo', true);
        updateProtectButtonState();
      }
    });
    updateProtectButtonState();
  });

  async function pollProtectJobStatus(jobId) {
    try {
      const res = await fetch(`/api/status/${jobId}`);
      const job = await parseResponseJson(res, 'Status API Error');

      if (job.status === 'completed') {
        const bodyNode = el('div', {
          className: 'results-visual',
          style: 'border:none; margin:0; padding:10px 0; justify-content:center; gap:40px;'
        }, [
          buildSuccessRing({
            iconKind: 'lock',
            bgRgba: 'rgba(163, 112, 240, 0.05)',
            borderRgba: 'rgba(163, 112, 240, 0.15)',
            shadowRgba: 'rgba(163, 112, 240, 0.1)'
          }),
          buildStatsComparison([
            { label: 'File Status:', value: 'Password Protected', valStyle: 'color:#a370f0; font-weight:700;' },
            { label: 'Status:', value: 'Ready for Download', valClass: 'stat-val status-completed', isStatus: true }
          ], '280px')
        ]);

        renderResultsSection({
          panelEl: panelProtect,
          id: 'protectResults',
          titleText: 'Protection Applied',
          badgeText: 'Encrypted',
          bodyNode,
          resetLabel: 'Protect Another',
          onReset: resetProtectTool,
          downloadLabel: 'Download Protected PDF',
          downloadUrl: job.downloadUrl,
          downloadIcon: true,
          downloadStyle: 'background:linear-gradient(135deg, #a370f0 0%, #7b52b9 100%);',
          actionBarStyle: 'margin-top: 16px;',
          sectionStyle: 'grid-column: 1 / -1;'
        });

        protectBtn.textContent = 'Protected!';
        protectDropZone.style.pointerEvents = 'auto';
        protectDropZone.style.opacity = '1';
        protectPasswordInput.disabled = false;
        isProtecting = false;
      } else if (job.status === 'failed' || job.status === 'error') {
        alert(`Protection Failed:\n${job.error || 'Unable to protect PDF. Please try again.'}`);
        resetProtectUI();
      } else {
        setTimeout(() => pollProtectJobStatus(jobId), 2000);
      }
    } catch (e) {
      console.error('Polling error:', e);
      alert('Lost connection to server while protecting.');
      resetProtectUI();
    }
  }

  protectBtn.addEventListener('click', async () => {
    if (!protectSelectedFile) {
      alert('Please upload a PDF file first.');
      return;
    }

    const password = protectPasswordInput.value;
    if (!password || password.trim().length === 0) {
      protectPasswordInput.style.borderColor = '#00f2fe';
      protectPasswordInput.focus();
      alert('Please enter a password to lock this PDF.');
      return;
    }

    const formData = new FormData();
    formData.append('pdf', protectSelectedFile);
    formData.append('password', password);

    protectBtn.disabled = true;
    isProtecting = true;
    protectBtn.textContent = 'Protecting...';
    protectDropZone.style.pointerEvents = 'none';
    protectDropZone.style.opacity = '0.5';
    protectPasswordInput.disabled = true;

    try {
      const response = await fetch('/api/protect', { method: 'POST', body: formData });
      const data = await parseResponseJson(response, 'Server error');
      pollProtectJobStatus(data.jobId);
    } catch (err) {
      console.error(err);
      alert(`Upload Failed:\n${err.message}`);
      resetProtectUI();
    }
  });

  }

  // ==========================================
  // 5. Compress Image Tool Logic
  // ==========================================
  const panelCompressImg = document.getElementById('panelCompressImg');
  if (panelCompressImg) {
  const compressImgDropZone = document.getElementById('compressImgDropZone');
  const compressImgFileInput = document.getElementById('compressImgFileInput');
  const compressImgPresetCards = document.querySelectorAll('#compressImgPresetGrid .preset-card');
  const compressImgBtn = document.getElementById('compressImgBtn');

  let compressImgSelectedFile = null;
  let compressImgSelectedQuality = 'medium';

  function resetCompressImgTool() {
    compressImgSelectedFile = null;
    compressImgFileInput.value = '';
    clearFileBadge(compressImgDropZone, 'compressImgFileInfo');
    removeElementById('compressImgResults');
    compressImgBtn.disabled = true;
  }

  setupDragAndDrop(compressImgDropZone, compressImgFileInput, (file) => {
    compressImgSelectedFile = file;
    removeElementById('compressImgResults');
    showFileBadge(compressImgDropZone, {
      id: 'compressImgFileInfo',
      iconType: 'image',
      fileName: file.name,
      fileSizeText: formatBytes(file.size),
      onRemove: resetCompressImgTool
    });
    compressImgBtn.disabled = false;
  });

  compressImgPresetCards.forEach(card => {
    card.addEventListener('click', () => {
      compressImgPresetCards.forEach(c => c.classList.remove('selected'));
      card.classList.add('selected');
      compressImgSelectedQuality = card.getAttribute('data-img-quality');
    });
  });

  compressImgBtn.addEventListener('click', async () => {
    if (!compressImgSelectedFile) return;
    compressImgBtn.disabled = true;
    const formData = new FormData();
    formData.append('image', compressImgSelectedFile);
    formData.append('quality', compressImgSelectedQuality);

    try {
      const res = await fetch('/api/compress-image', { method: 'POST', body: formData });
      const data = await parseResponseJson(res, 'Failed to compress image');

      const bodyNode = el('div', { className: 'results-visual' }, [
        el('div', { className: 'savings-ring' }, [
          el('div', { className: 'savings-content' }, [
            el('span', { className: 'savings-val', textContent: `${data.savedPercent}%` }),
            el('span', { className: 'savings-lbl', textContent: 'SAVED' })
          ])
        ]),
        buildStatsComparison([
          { label: 'Original Size:', value: formatBytes(data.originalSize), valClass: 'stat-val font-light' },
          { label: 'Compressed Size:', value: formatBytes(data.compressedSize), valClass: 'stat-val accent-glow' }
        ])
      ]);

      renderResultsSection({
        panelEl: panelCompressImg,
        id: 'compressImgResults',
        titleText: 'Image Compression Complete',
        badgeText: 'Optimized',
        bodyNode,
        resetLabel: 'Compress Another',
        onReset: resetCompressImgTool,
        downloadLabel: 'Download Image',
        downloadUrl: data.downloadUrl
      });
    } catch (err) {
      alert(`Image Compression Error:\n${err.message}`);
    } finally {
      compressImgBtn.disabled = false;
    }
  });

  }

  // ==========================================
  // 6. Image to Word Tool Logic
  // ==========================================
  const panelImgToWord = document.getElementById('panelImgToWord');
  if (panelImgToWord) {
  const imgToWordDropZone = document.getElementById('imgToWordDropZone');
  const imgToWordFileInput = document.getElementById('imgToWordFileInput');
  const imgToWordBtn = document.getElementById('imgToWordBtn');

  let imgToWordFiles = [];

  function resetImgToWordTool() {
    imgToWordFiles = [];
    imgToWordFileInput.value = '';
    clearFileBadge(imgToWordDropZone, 'imgToWordFileInfo');
    removeElementById('imgToWordResults');
    imgToWordBtn.disabled = true;
  }

  setupDragAndDrop(imgToWordDropZone, imgToWordFileInput, (file) => {
    imgToWordFiles.push(file);
    removeElementById('imgToWordResults');
    showFileBadge(imgToWordDropZone, {
      id: 'imgToWordFileInfo',
      fileName: `${imgToWordFiles.length} image(s) selected`,
      onRemove: resetImgToWordTool
    });
    imgToWordBtn.disabled = false;
  }, true);

  imgToWordBtn.addEventListener('click', async () => {
    if (imgToWordFiles.length === 0) return;
    imgToWordBtn.disabled = true;
    const formData = new FormData();
    imgToWordFiles.forEach(f => formData.append('images', f));

    try {
      const res = await fetch('/api/image-to-word', { method: 'POST', body: formData });
      const data = await parseResponseJson(res, 'Failed to convert to Word');

      renderResultsSection({
        panelEl: panelImgToWord,
        id: 'imgToWordResults',
        titleText: 'Word Document Ready',
        badgeText: 'Compiled',
        resetLabel: 'Convert Another',
        onReset: resetImgToWordTool,
        downloadLabel: 'Download Word Document',
        downloadUrl: data.downloadUrl,
        actionBarStyle: 'margin-top: 16px;'
      });
    } catch (err) {
      alert(`Image to Word Error:\n${err.message}`);
    } finally {
      imgToWordBtn.disabled = false;
    }
  });

  }

  // ==========================================
  // 7. Office to PDF Tool Logic
  // ==========================================
  const panelOfficeToPdf = document.getElementById('panelOfficeToPdf');
  if (panelOfficeToPdf) {
  const officeToPdfDropZone = document.getElementById('officeToPdfDropZone');
  const officeToPdfFileInput = document.getElementById('officeToPdfFileInput');
  const officeToPdfBtn = document.getElementById('officeToPdfBtn');

  let officeToPdfFile = null;

  function resetOfficeToPdfTool() {
    officeToPdfFile = null;
    officeToPdfFileInput.value = '';
    clearFileBadge(officeToPdfDropZone, 'officeToPdfFileInfo');
    removeElementById('officeToPdfResults');
    officeToPdfBtn.disabled = true;
  }

  setupDragAndDrop(officeToPdfDropZone, officeToPdfFileInput, (file) => {
    officeToPdfFile = file;
    removeElementById('officeToPdfResults');
    showFileBadge(officeToPdfDropZone, {
      id: 'officeToPdfFileInfo',
      fileName: file.name,
      fileSizeText: formatBytes(file.size),
      onRemove: resetOfficeToPdfTool
    });
    officeToPdfBtn.disabled = false;
  });

  officeToPdfBtn.addEventListener('click', async () => {
    if (!officeToPdfFile) return;
    officeToPdfBtn.disabled = true;
    const formData = new FormData();
    formData.append('document', officeToPdfFile);

    try {
      const res = await fetch('/api/office-to-pdf', { method: 'POST', body: formData });
      const data = await parseResponseJson(res, 'Failed to convert document to PDF');

      renderResultsSection({
        panelEl: panelOfficeToPdf,
        id: 'officeToPdfResults',
        titleText: 'Conversion Complete',
        badgeText: 'PDF Ready',
        resetLabel: 'Convert Another',
        onReset: resetOfficeToPdfTool,
        downloadLabel: 'Download PDF',
        downloadUrl: data.downloadUrl,
        actionBarStyle: 'margin-top: 16px;'
      });
    } catch (err) {
      alert(`Office to PDF Error:\n${err.message}`);
    } finally {
      officeToPdfBtn.disabled = false;
    }
  });

  }

  // ==========================================
  // 8. PDF to Excel Tool Logic
  // ==========================================
  const panelPdfToExcel = document.getElementById('panelPdfToExcel');
  if (panelPdfToExcel) {
  const pdfToExcelDropZone = document.getElementById('pdfToExcelDropZone');
  const pdfToExcelFileInput = document.getElementById('pdfToExcelFileInput');
  const pdfToExcelBtn = document.getElementById('pdfToExcelBtn');

  let pdfToExcelFile = null;

  function resetPdfToExcelTool() {
    pdfToExcelFile = null;
    pdfToExcelFileInput.value = '';
    clearFileBadge(pdfToExcelDropZone, 'pdfToExcelFileInfo');
    removeElementById('pdfToExcelResults');
    pdfToExcelBtn.disabled = true;
  }

  setupDragAndDrop(pdfToExcelDropZone, pdfToExcelFileInput, (file) => {
    pdfToExcelFile = file;
    removeElementById('pdfToExcelResults');
    showFileBadge(pdfToExcelDropZone, {
      id: 'pdfToExcelFileInfo',
      fileName: file.name,
      fileSizeText: formatBytes(file.size),
      onRemove: resetPdfToExcelTool
    });
    pdfToExcelBtn.disabled = false;
  });

  pdfToExcelBtn.addEventListener('click', async () => {
    if (!pdfToExcelFile) return;
    pdfToExcelBtn.disabled = true;
    const formData = new FormData();
    formData.append('pdf', pdfToExcelFile);

    try {
      const res = await fetch('/api/pdf-to-excel', { method: 'POST', body: formData });
      const data = await parseResponseJson(res, 'Failed to extract PDF to Excel');

      renderResultsSection({
        panelEl: panelPdfToExcel,
        id: 'pdfToExcelResults',
        titleText: 'Excel Spreadsheet Ready',
        badgeText: 'Extracted',
        resetLabel: 'Extract Another',
        onReset: resetPdfToExcelTool,
        downloadLabel: 'Download Excel (.xlsx)',
        downloadUrl: data.downloadUrl,
        actionBarStyle: 'margin-top: 16px;'
      });
    } catch (err) {
      alert(`PDF to Excel Error:\n${err.message}`);
    } finally {
      pdfToExcelBtn.disabled = false;
    }
  });

  }

  // ==========================================
  // TOOL 10: Merge PDF Controllers
  // ==========================================
  const panelMergePdf = document.getElementById('panelMergePdf');
  if (panelMergePdf) {
  const mergeUploadCard = panelMergePdf.querySelector('.upload-section > .card');
  const mergeDropZone = document.getElementById('mergeDropZone');
  const mergeFileInput = document.getElementById('mergeFileInput');
  const mergeBtn = document.getElementById('mergeBtn');

  let mergeSelectedFiles = [];

  function renderMergeQueue() {
    mergeBtn.disabled = mergeSelectedFiles.length < 2;

    const rows = mergeSelectedFiles.map((file, index) => {
      const upBtn = el('button', {
        type: 'button', className: 'sort-control-btn sort-up-btn',
        title: 'Move Up', disabled: index === 0, textContent: '\u2191'
      });
      upBtn.addEventListener('click', (e) => {
        e.preventDefault();
        const temp = mergeSelectedFiles[index];
        mergeSelectedFiles[index] = mergeSelectedFiles[index - 1];
        mergeSelectedFiles[index - 1] = temp;
        renderMergeQueue();
      });

      const downBtn = el('button', {
        type: 'button', className: 'sort-control-btn sort-down-btn',
        title: 'Move Down', disabled: index === mergeSelectedFiles.length - 1, textContent: '\u2193'
      });
      downBtn.addEventListener('click', (e) => {
        e.preventDefault();
        const temp = mergeSelectedFiles[index];
        mergeSelectedFiles[index] = mergeSelectedFiles[index + 1];
        mergeSelectedFiles[index + 1] = temp;
        renderMergeQueue();
      });

      const delBtn = el('button', {
        type: 'button', className: 'sort-control-btn sort-delete-btn',
        title: 'Remove', textContent: '\u00d7'
      });
      delBtn.addEventListener('click', (e) => {
        e.preventDefault();
        mergeSelectedFiles.splice(index, 1);
        renderMergeQueue();
      });

      return el('div', { className: 'sortable-item' }, [
        el('div', {
          style: 'width:36px; height:36px; border-radius:6px; background:rgba(0,242,254,0.1); border:1px solid rgba(0,242,254,0.25); display:flex; align-items:center; justify-content:center; color:var(--color-primary); font-weight:700; font-size:0.75rem; flex-shrink:0;',
          textContent: 'PDF'
        }),
        el('div', { className: 'sortable-info' }, [
          el('span', { className: 'sortable-name', title: file.name, textContent: file.name }),
          el('span', { className: 'sortable-size', textContent: formatBytes(file.size) })
        ]),
        el('div', { className: 'sortable-controls' }, [upBtn, downBtn, delBtn])
      ]);
    });

    renderQueueContainer({
      cardEl: mergeUploadCard,
      containerId: 'mergeListContainer',
      listId: 'mergeSortableList',
      countBadgeId: 'mergeQueueCount',
      titleText: 'Merge Order Queue',
      countText: `${mergeSelectedFiles.length} PDFs`,
      rows
    });
  }

  function resetMergeTool() {
    mergeSelectedFiles = [];
    mergeFileInput.value = '';
    renderMergeQueue();
    removeElementById('mergeResults');
  }

  setupDragAndDrop(mergeDropZone, mergeFileInput, (file) => {
    if (file && file.name.toLowerCase().endsWith('.pdf')) {
      mergeSelectedFiles.push(file);
      removeElementById('mergeResults');
      renderMergeQueue();
    }
  }, true);

  mergeBtn.addEventListener('click', async () => {
    if (mergeSelectedFiles.length < 2) return;
    mergeBtn.disabled = true;
    const mergeBtnText = mergeBtn.querySelector('.btn-text');
    const mergeBtnLoader = mergeBtn.querySelector('.btn-loader');
    mergeBtnText.textContent = 'Merging PDFs...';
    mergeBtnLoader.classList.remove('hidden');

    const formData = new FormData();
    const orderList = [];
    mergeSelectedFiles.forEach((file) => {
      formData.append('pdfs', file);
      orderList.push(file.name);
    });
    formData.append('order', JSON.stringify(orderList));

    try {
      const res = await fetch('/api/merge-pdf', { method: 'POST', body: formData });
      const data = await parseResponseJson(res, 'Failed to merge PDF files');

      const bodyNode = el('div', {
        className: 'results-visual',
        style: 'border:none; margin:0; padding:10px 0; justify-content:center; gap:40px;'
      }, [
        buildSuccessRing({
          iconKind: 'check',
          bgRgba: 'rgba(0, 242, 254, 0.05)',
          borderRgba: 'rgba(0, 242, 254, 0.15)',
          shadowRgba: 'rgba(0,242,254,0.1)'
        }),
        buildStatsComparison([
          { label: 'Files Merged:', value: `${data.totalFiles} Files`, valClass: 'stat-val font-light' },
          { label: 'Total Pages:', value: `${data.totalPages} Pages`, valStyle: 'color:var(--color-primary); font-weight:700;' },
          { label: 'Merged File Size:', value: formatBytes(data.fileSize), valClass: 'stat-val accent-glow' },
          { label: 'Status:', value: 'Ready for Download', valClass: 'stat-val status-completed', isStatus: true }
        ], '280px')
      ]);

      renderResultsSection({
        panelEl: panelMergePdf,
        id: 'mergeResults',
        titleText: 'PDF Merge Finished',
        badgeText: 'Merged Successfully',
        bodyNode,
        resetLabel: 'Merge More PDFs',
        onReset: resetMergeTool,
        downloadLabel: 'Download Merged PDF',
        downloadUrl: data.downloadUrl,
        actionBarStyle: 'margin-top: 16px;',
        sectionStyle: 'grid-column: 1 / -1;'
      });
    } catch (err) {
      alert(`Merge Error:\n${err.message}`);
    } finally {
      mergeBtn.disabled = mergeSelectedFiles.length < 2;
      mergeBtnText.textContent = 'Merge PDFs';
      mergeBtnLoader.classList.add('hidden');
    }
  });

  }

  // ==========================================
  // TOOL 11: Split PDF Controllers
  // ==========================================
  const panelSplitPdf = document.getElementById('panelSplitPdf');
  if (panelSplitPdf) {
  const splitDropZone = document.getElementById('splitDropZone');
  const splitFileInput = document.getElementById('splitFileInput');
  const splitModeBtns = document.querySelectorAll('#splitModeSelector .segment-btn');
  const splitRangeContainer = document.getElementById('splitRangeContainer');
  const splitRangeInput = document.getElementById('splitRangeInput');
  const splitModeHint = document.getElementById('splitModeHint');
  const splitBtn = document.getElementById('splitBtn');

  let splitFile = null;
  let splitMode = 'all';

  splitModeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      splitModeBtns.forEach(b => {
        b.classList.remove('active');
        b.style.fontWeight = '500';
        b.style.color = 'var(--text-muted)';
      });
      btn.classList.add('active');
      btn.style.fontWeight = '600';
      btn.style.color = 'var(--text-main)';

      splitMode = btn.getAttribute('data-mode');
      if (splitMode === 'range') {
        splitRangeContainer.classList.remove('hidden');
        splitModeHint.textContent = 'Enter the pages you want to keep as a single extracted PDF (e.g. 1-3, 5).';
      } else {
        splitRangeContainer.classList.add('hidden');
        splitModeHint.textContent = 'Every page of your PDF will be extracted as a separate document and bundled in a ZIP download.';
      }
    });
  });

  function resetSplitTool() {
    splitFile = null;
    splitFileInput.value = '';
    splitRangeInput.value = '';
    clearFileBadge(splitDropZone, 'splitFileInfo');
    removeElementById('splitResults');
    splitBtn.disabled = true;
  }

  function handleSplitFileSelect(file) {
    if (!file || !file.name.toLowerCase().endsWith('.pdf')) {
      alert('Please select a valid PDF file.');
      return;
    }
    splitFile = file;
    removeElementById('splitResults');
    showFileBadge(splitDropZone, {
      id: 'splitFileInfo',
      fileName: file.name,
      fileSizeText: formatBytes(file.size),
      onRemove: resetSplitTool
    });
    splitBtn.disabled = false;
  }

  setupDragAndDrop(splitDropZone, splitFileInput, handleSplitFileSelect);

  splitBtn.addEventListener('click', async () => {
    if (!splitFile) return;
    if (splitMode === 'range' && !splitRangeInput.value.trim()) {
      alert('Please specify the page numbers or ranges to extract (e.g. 1-3, 5).');
      splitRangeInput.focus();
      return;
    }

    splitBtn.disabled = true;
    const splitBtnText = splitBtn.querySelector('.btn-text');
    const splitBtnLoader = splitBtn.querySelector('.btn-loader');
    splitBtnText.textContent = 'Splitting PDF...';
    splitBtnLoader.classList.remove('hidden');

    const formData = new FormData();
    formData.append('pdf', splitFile);
    formData.append('mode', splitMode);
    if (splitMode === 'range') {
      formData.append('range', splitRangeInput.value.trim());
    }

    try {
      const res = await fetch('/api/split-pdf', { method: 'POST', body: formData });
      const data = await parseResponseJson(res, 'Failed to split PDF');

      const bodyNode = el('div', {
        className: 'results-visual',
        style: 'border:none; margin:0; padding:10px 0; justify-content:center; gap:40px;'
      }, [
        buildSuccessRing({
          iconKind: 'check',
          bgRgba: 'rgba(0, 242, 254, 0.05)',
          borderRgba: 'rgba(0, 242, 254, 0.15)',
          shadowRgba: 'rgba(0,242,254,0.1)'
        }),
        buildStatsComparison([
          { label: 'Original Pages:', value: `${data.totalPages} Pages`, valClass: 'stat-val font-light' },
          { label: 'Extracted Pages:', value: `${data.extractedCount} Pages`, valStyle: 'color:var(--color-primary); font-weight:700;' },
          { label: 'Output Format:', value: data.isZip ? 'ZIP Archive' : 'PDF Document', valClass: 'stat-val accent-glow' },
          { label: 'Status:', value: 'Ready for Download', valClass: 'stat-val status-completed', isStatus: true }
        ], '280px')
      ]);

      renderResultsSection({
        panelEl: panelSplitPdf,
        id: 'splitResults',
        titleText: 'PDF Split Complete',
        badgeText: 'Processed',
        bodyNode,
        resetLabel: 'Split Another PDF',
        onReset: resetSplitTool,
        downloadLabel: data.isZip ? 'Download All Pages (ZIP)' : 'Download Extracted PDF',
        downloadUrl: data.downloadUrl,
        actionBarStyle: 'margin-top: 16px;',
        sectionStyle: 'grid-column: 1 / -1;'
      });
    } catch (err) {
      alert(`Split Error:\n${err.message}`);
    } finally {
      splitBtn.disabled = !splitFile;
      splitBtnText.textContent = 'Split PDF';
      splitBtnLoader.classList.add('hidden');
    }
  });
  }
});
