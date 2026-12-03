/**
 * BRUNETTE COLOR STUDIO — VIRTUAL HAIR COLOR LAB
 * Real-time Hair Segmentation, Canvas Blending, Multi-Look Comparison,
 * and Studio Booking Integration.
 */

(function () {
  'use strict';

  // --- 1. HAIR COLOR SHADE COLLECTIONS ---
  const COLOR_COLLECTIONS = {
    chocolate: [
      { id: 'dark-chocolate', name: 'Dark Chocolate', hex: '#2C1A14', rgb: [44, 26, 20], depth: 3.0, warmth: 15, sat: 40, highlight: 15, collection: 'Chocolate', code: '4.0 DC', notes: 'Cokelat pekat murni tanpa pantulan kemerahan.' },
      { id: 'milk-chocolate', name: 'Milk Chocolate', hex: '#4A2E20', rgb: [74, 46, 32], depth: 5.0, warmth: 25, sat: 50, highlight: 25, collection: 'Chocolate', code: '5.3 MC', notes: 'Nuansa cokelat lembut dengan pantulan creamy bercahaya.' },
      { id: 'chocolate-mocha', name: 'Chocolate Mocha', hex: '#382017', rgb: [56, 32, 23], depth: 4.0, warmth: 20, sat: 45, highlight: 20, collection: 'Chocolate', code: '4.15 CM', notes: 'Campuran moka dan cokelat pekat berdimensi elegan.' },
      { id: 'rich-cocoa', name: 'Rich Cocoa', hex: '#543224', rgb: [84, 50, 36], depth: 5.5, warmth: 30, sat: 55, highlight: 30, collection: 'Chocolate', code: '5.4 RC', notes: 'Kilau cokelat hangat terinspirasi biji kakao panggang.' }
    ],
    espresso: [
      { id: 'deep-espresso', name: 'Deep Espresso', hex: '#16100D', rgb: [22, 16, 13], depth: 2.5, warmth: 5, sat: 25, highlight: 10, collection: 'Espresso', code: '3.0 DE', notes: 'Warna espresso pekat murni yang sangat berkilau alami.' },
      { id: 'soft-espresso', name: 'Soft Espresso', hex: '#251B17', rgb: [37, 27, 23], depth: 3.5, warmth: 10, sat: 30, highlight: 15, collection: 'Espresso', code: '3.1 SE', notes: 'Transisi gelap satin lembut tanpa kesan kaku.' },
      { id: 'iced-espresso', name: 'Iced Espresso', hex: '#1F1A1B', rgb: [31, 26, 27], depth: 3.0, warmth: -15, sat: 20, highlight: 12, collection: 'Espresso', code: '3.11 IE', notes: 'Anti-brass cool espresso dengan undertone abu dingin.' }
    ],
    caramel: [
      { id: 'caramel-brown', name: 'Caramel Brown', hex: '#7A4B29', rgb: [122, 75, 41], depth: 6.5, warmth: 35, sat: 65, highlight: 35, collection: 'Caramel', code: '6.34 CB', notes: 'Gradasi karamel kaya dimensi ala hand-painted balayage.' },
      { id: 'honey-caramel', name: 'Honey Caramel', hex: '#945D33', rgb: [148, 93, 51], depth: 7.0, warmth: 40, sat: 70, highlight: 40, collection: 'Caramel', code: '7.3 HC', notes: 'Sentuhan madu keemasan yang mencerahkan rona wajah.' },
      { id: 'toffee-brown', name: 'Toffee Brown', hex: '#683F25', rgb: [104, 63, 37], depth: 6.0, warmth: 30, sat: 60, highlight: 28, collection: 'Caramel', code: '6.31 TB', notes: 'Cokelat butterscotch hangat dengan transisi lembut.' }
    ],
    ash: [
      { id: 'ash-brown', name: 'Ash Brown', hex: '#433A38', rgb: [67, 58, 56], depth: 5.0, warmth: -30, sat: 25, highlight: 20, collection: 'Ash', code: '5.1 AB', notes: 'Cokelat abu dingin arang tanpa semburat merah atau oranye.' },
      { id: 'cool-mocha', name: 'Cool Mocha', hex: '#4D3E3A', rgb: [77, 62, 58], depth: 5.5, warmth: -20, sat: 35, highlight: 25, collection: 'Ash', code: '5.12 CM', notes: 'Moka modern dengan pantulan violet dingin yang sangat anggun.' },
      { id: 'mushroom-brown', name: 'Mushroom Brown', hex: '#584F4B', rgb: [88, 79, 75], depth: 6.0, warmth: -25, sat: 30, highlight: 22, collection: 'Ash', code: '6.13 MB', notes: 'Kombinasi beige bumi dan abu netral berestetika tinggi.' }
    ],
    warm: [
      { id: 'chestnut', name: 'Chestnut', hex: '#5C3120', rgb: [92, 49, 32], depth: 5.0, warmth: 35, sat: 60, highlight: 25, collection: 'Warm', code: '5.45 CN', notes: 'Cokelat kemerahan kastanye bergaya editorial mewah.' },
      { id: 'cinnamon-brown', name: 'Cinnamon Brown', hex: '#6D3A26', rgb: [109, 58, 38], depth: 6.0, warmth: 45, sat: 65, highlight: 30, collection: 'Warm', code: '6.43 CB', notes: 'Nuansa kayu manis berpadu bronze bercahaya hangat.' },
      { id: 'hazelnut-brown', name: 'Hazelnut Brown', hex: '#60432E', rgb: [96, 67, 46], depth: 6.0, warmth: 25, sat: 55, highlight: 28, collection: 'Warm', code: '6.3 HB', notes: 'Cokelat kacang hazelnut yang lembut dan natural.' }
    ]
  };

  // --- 2. HAIRSTYLE MODEL PRESETS (AUTHENTIC BEFORE & AFTER PAIRS) ---
  const HAIRSTYLE_PRESETS = [
    {
      id: 'long-layered',
      name: 'Long Layered',
      fit: 'Semua Bentuk Wajah',
      beforeImg: 'images/ba-balayage-before.jpg',
      afterImg: 'images/ba-balayage-after.jpg',
      img: 'images/ba-balayage-after.jpg'
    },
    {
      id: 'butterfly-cut',
      name: 'Butterfly Cut',
      fit: 'Wajah Bulat & Kotak',
      beforeImg: 'images/ba-cool-ash-before.jpg',
      afterImg: 'images/ba-cool-ash-after.jpg',
      img: 'images/ba-cool-ash-after.jpg'
    },
    {
      id: 'bob-cut',
      name: 'French Bob Cut',
      fit: 'Wajah Oval & Hati',
      beforeImg: 'images/ba-balayage-before.jpg',
      afterImg: 'images/stylist-maya.jpg',
      img: 'images/stylist-maya.jpg'
    },
    {
      id: 'soft-waves',
      name: 'Soft Waves',
      fit: 'Tampilan Glamour',
      beforeImg: 'images/ba-cool-ash-before.jpg',
      afterImg: 'images/ba-balayage-after.jpg',
      img: 'images/ba-balayage-after.jpg'
    },
    {
      id: 'straight-hair',
      name: 'Straight Glass Hair',
      fit: 'Gaya Sleek & Modern',
      beforeImg: 'images/ba-cool-ash-before.jpg',
      afterImg: 'images/stylist-maya.jpg',
      img: 'images/stylist-maya.jpg'
    },
    {
      id: 'curtain-bangs',
      name: 'Curtain Bangs',
      fit: 'Framing Tulang Pipi',
      beforeImg: 'images/ba-balayage-before.jpg',
      afterImg: 'images/ba-cool-ash-after.jpg',
      img: 'images/ba-cool-ash-after.jpg'
    }
  ];

  // --- 3. STATE REPOSITORY ---
  let currentMode = 'model'; // 'model' or 'myphoto'
  let currentStyle = HAIRSTYLE_PRESETS[0];
  let currentShade = COLOR_COLLECTIONS.chocolate[0];
  let userUploadedImg = null;

  // Custom Controls State (Sliders)
  let controlDepth = 50; // 0 to 100
  let controlWarmth = 0; // -50 to +50
  let controlSaturation = 50; // 0 to 100
  let controlHighlight = 25; // 0 to 100

  // Before / After slider state
  let sliderMode = 'split'; // 'split', 'after', 'before'
  let sliderPos = 50; // 0 to 100

  // Comparison slots (max 3)
  let comparisonSlots = [];

  // Saved looks (from localStorage)
  let savedLooks = [];
  try {
    const stored = localStorage.getItem('brunette_saved_looks');
    if (stored) savedLooks = JSON.parse(stored);
  } catch (err) {
    savedLooks = [];
  }

  // --- 4. DOM ELEMENTS ---
  const canvasOriginal = document.getElementById('canvas-original');
  const canvasTint = document.getElementById('canvas-hair-tint');
  const ctxOriginal = canvasOriginal ? canvasOriginal.getContext('2d') : null;
  const ctxTint = canvasTint ? canvasTint.getContext('2d') : null;

  const sliderDivider = document.getElementById('studio-ba-divider');
  const sliderRange = document.getElementById('studio-ba-range');
  const stageColorDot = document.getElementById('stage-color-dot');
  const stageColorTitle = document.getElementById('stage-color-title');
  const stageColorSub = document.getElementById('stage-color-sub');

  const dockFormulaName = document.getElementById('dock-formula-name');
  const dockFormulaTag = document.getElementById('dock-formula-tag');
  const btnBookLook = document.getElementById('btn-book-look');
  const btnSaveLook = document.getElementById('btn-save-look');

  const sliderDepth = document.getElementById('slider-depth');
  const sliderWarmth = document.getElementById('slider-warmth');
  const sliderSaturation = document.getElementById('slider-saturation');
  const sliderHighlight = document.getElementById('slider-highlight');

  const valDepth = document.getElementById('val-depth');
  const valWarmth = document.getElementById('val-warmth');
  const valSaturation = document.getElementById('val-saturation');
  const valHighlight = document.getElementById('val-highlight');

  const uploadPane = document.getElementById('viewport-upload-pane');
  const fileInput = document.getElementById('photo-upload-input');
  const btnClearPhoto = document.getElementById('btn-clear-photo');

  // --- 5. HAIR VISUAL RENDERING ENGINE (AUTHENTIC BEFORE & AFTER COMPARISON) ---
  let loadedImgBefore = new Image();
  loadedImgBefore.crossOrigin = 'anonymous';
  let loadedImgAfter = new Image();
  loadedImgAfter.crossOrigin = 'anonymous';

  let imagesToLoad = 0;

  function loadActiveVisual() {
    if (currentMode === 'model') {
      imagesToLoad = 2;
      loadedImgBefore.src = currentStyle.beforeImg;
      loadedImgAfter.src = currentStyle.afterImg;
    } else if (userUploadedImg) {
      imagesToLoad = 2;
      loadedImgBefore.src = userUploadedImg;
      loadedImgAfter.src = userUploadedImg;
    }
  }

  function handleImageLoaded() {
    imagesToLoad--;
    if (imagesToLoad <= 0) {
      renderCanvases();
    }
  }

  loadedImgBefore.onload = handleImageLoaded;
  loadedImgAfter.onload = handleImageLoaded;

  function renderCanvases() {
    if (!ctxOriginal || !ctxTint) return;

    const width = 800;
    const height = 1000;
    canvasOriginal.width = width;
    canvasOriginal.height = height;
    canvasTint.width = width;
    canvasTint.height = height;

    // 1. Draw authentic Before hair photo to original canvas
    ctxOriginal.clearRect(0, 0, width, height);
    if (loadedImgBefore.complete && loadedImgBefore.naturalWidth > 0) {
      ctxOriginal.drawImage(loadedImgBefore, 0, 0, width, height);
    }

    // 2. Draw authentic After hair transformation to result canvas
    ctxTint.clearRect(0, 0, width, height);
    if (loadedImgAfter.complete && loadedImgAfter.naturalWidth > 0) {
      ctxTint.drawImage(loadedImgAfter, 0, 0, width, height);
    }

    // Catatan: Efek filter warna sintetis dinonaktifkan sesuai arahan studio.
    // Menampilkan komparasi Before & After portofolio transformasi riil.

    // 3. Update UI labels & formula
    updateFormulaUI();
  }

  // --- 6. BEFORE & AFTER SLIDER CONTROLLER ---
  function updateSliderView(mode, pos) {
    sliderMode = mode;
    const posVal = Math.max(0, Math.min(100, pos !== undefined ? pos : sliderPos));
    sliderPos = posVal;

    const canvasWrap = document.querySelector('.viewport-stage');
    if (canvasWrap) {
      canvasWrap.style.setProperty('--slider-pos', `${posVal}%`);
    }

    if (mode === 'split') {
      if (sliderDivider) sliderDivider.classList.add('active');
      if (sliderRange) sliderRange.classList.add('active');
      if (canvasTint) {
        canvasTint.style.clipPath = `inset(0 ${100 - posVal}% 0 0)`;
        canvasTint.style.webkitClipPath = `inset(0 ${100 - posVal}% 0 0)`;
      }
    } else if (mode === 'after') {
      if (sliderDivider) sliderDivider.classList.remove('active');
      if (sliderRange) sliderRange.classList.remove('active');
      if (canvasTint) {
        canvasTint.style.clipPath = 'inset(0 0 0 0)';
        canvasTint.style.webkitClipPath = 'inset(0 0 0 0)';
      }
    } else if (mode === 'before') {
      if (sliderDivider) sliderDivider.classList.remove('active');
      if (sliderRange) sliderRange.classList.remove('active');
      if (canvasTint) {
        canvasTint.style.clipPath = 'inset(0 100% 0 0)';
        canvasTint.style.webkitClipPath = 'inset(0 100% 0 0)';
      }
    }

    // Sync button active classes
    document.querySelectorAll('.quick-view-btn').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-view') === mode);
    });
  }

  if (sliderRange) {
    sliderRange.addEventListener('input', (e) => updateSliderView('split', Number(e.target.value)));
    sliderRange.addEventListener('change', (e) => updateSliderView('split', Number(e.target.value)));
  }

  document.querySelectorAll('.quick-view-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const view = btn.getAttribute('data-view');
      if (view === 'split') {
        updateSliderView('split', 50);
        if (sliderRange) sliderRange.value = 50;
      } else {
        updateSliderView(view);
      }
    });
  });

  // --- 7. ADVANCED COLOR CONTROLS EVENT HANDLERS ---
  // (Catatan: Filter manipulasi warna sintetis dinonaktifkan; slider hanya menyinkronkan data formula booking)
  if (sliderDepth && valDepth) {
    sliderDepth.addEventListener('input', (e) => {
      controlDepth = Number(e.target.value);
      valDepth.textContent = `${controlDepth}%`;
      updateFormulaUI();
    });
  }

  if (sliderWarmth && valWarmth) {
    sliderWarmth.addEventListener('input', (e) => {
      controlWarmth = Number(e.target.value);
      const sign = controlWarmth > 0 ? '+' : '';
      valWarmth.textContent = `${sign}${controlWarmth}`;
      updateFormulaUI();
    });
  }

  if (sliderSaturation && valSaturation) {
    sliderSaturation.addEventListener('input', (e) => {
      controlSaturation = Number(e.target.value);
      valSaturation.textContent = `${controlSaturation}%`;
      updateFormulaUI();
    });
  }

  if (sliderHighlight && valHighlight) {
    sliderHighlight.addEventListener('input', (e) => {
      controlHighlight = Number(e.target.value);
      valHighlight.textContent = `${controlHighlight}%`;
      updateFormulaUI();
    });
  }

  const btnResetControls = document.getElementById('btn-reset-controls');
  if (btnResetControls) {
    btnResetControls.addEventListener('click', () => {
      controlDepth = Math.round((currentShade.depth / 10) * 100);
      controlWarmth = currentShade.warmth;
      controlSaturation = currentShade.sat;
      controlHighlight = currentShade.highlight;

      if (sliderDepth) sliderDepth.value = controlDepth;
      if (sliderWarmth) sliderWarmth.value = controlWarmth;
      if (sliderSaturation) sliderSaturation.value = controlSaturation;
      if (sliderHighlight) sliderHighlight.value = controlHighlight;

      if (valDepth) valDepth.textContent = `${controlDepth}%`;
      if (valWarmth) valWarmth.textContent = `${controlWarmth > 0 ? '+' : ''}${controlWarmth}`;
      if (valSaturation) valSaturation.textContent = `${controlSaturation}%`;
      if (valHighlight) valHighlight.textContent = `${controlHighlight}%`;

      updateFormulaUI();
    });
  }

  // --- 8. COLOR SWATCHES & COLLECTIONS SELECTION ---
  function selectShade(shade) {
    currentShade = shade;

    // Sync control sliders to preset shade characteristics
    controlDepth = Math.round((shade.depth / 10) * 100);
    controlWarmth = shade.warmth;
    controlSaturation = shade.sat;
    controlHighlight = shade.highlight;

    if (sliderDepth) sliderDepth.value = controlDepth;
    if (sliderWarmth) sliderWarmth.value = controlWarmth;
    if (sliderSaturation) sliderSaturation.value = controlSaturation;
    if (sliderHighlight) sliderHighlight.value = controlHighlight;

    if (valDepth) valDepth.textContent = `${controlDepth}%`;
    if (valWarmth) valWarmth.textContent = `${controlWarmth > 0 ? '+' : ''}${controlWarmth}`;
    if (valSaturation) valSaturation.textContent = `${controlSaturation}%`;
    if (valHighlight) valHighlight.textContent = `${controlHighlight}%`;

    // Highlight selected swatch in UI
    document.querySelectorAll('.swatch-card').forEach(card => {
      card.classList.toggle('selected', card.getAttribute('data-shade-id') === shade.id);
    });

    // Update formula prescription without artificial color synthesis
    updateFormulaUI();
  }

  // Populate Swatches in Color Explorer Panel
  function populateColorExplorer() {
    Object.keys(COLOR_COLLECTIONS).forEach(catKey => {
      const container = document.getElementById(`swatches-${catKey}`);
      if (!container) return;
      container.innerHTML = '';

      COLOR_COLLECTIONS[catKey].forEach(shade => {
        const card = document.createElement('div');
        card.className = `swatch-card ${shade.id === currentShade.id ? 'selected' : ''}`;
        card.setAttribute('data-shade-id', shade.id);
        card.innerHTML = `
          <div class="swatch-preview" style="background-color: ${shade.hex};"></div>
          <div class="swatch-name">${shade.name}</div>
          <div class="swatch-meta">Lvl ${shade.depth.toFixed(1)} · ${shade.code}</div>
        `;
        card.addEventListener('click', () => selectShade(shade));
        container.appendChild(card);
      });
    });
  }

  // --- 9. HAIRSTYLE SELECTOR (MODEL MODE) ---
  function selectHairstyle(style) {
    currentStyle = style;

    document.querySelectorAll('.style-choice-card').forEach(card => {
      card.classList.toggle('selected', card.getAttribute('data-style-id') === style.id);
    });

    loadActiveVisual();
  }

  function populateHairstyles() {
    const grid = document.getElementById('hairstyles-grid');
    if (!grid) return;
    grid.innerHTML = '';

    HAIRSTYLE_PRESETS.forEach(style => {
      const card = document.createElement('div');
      card.className = `style-choice-card ${style.id === currentStyle.id ? 'selected' : ''}`;
      card.setAttribute('data-style-id', style.id);
      card.innerHTML = `
        <div class="style-img-wrap">
          <img src="${style.img}" alt="${style.name} Brunette Hairstyle" loading="lazy">
        </div>
        <div class="style-card-body">
          <div class="style-name">${style.name}</div>
          <div class="style-fit-tag">${style.fit}</div>
        </div>
      `;
      card.addEventListener('click', () => selectHairstyle(style));
      grid.appendChild(card);
    });
  }

  // --- 10. MODE TOGGLE (MODEL MODE VS MY PHOTO MODE) ---
  const btnModeModel = document.getElementById('btn-mode-model');
  const btnModePhoto = document.getElementById('btn-mode-photo');

  function setStudioMode(mode) {
    currentMode = mode;
    if (btnModeModel) btnModeModel.classList.toggle('active', mode === 'model');
    if (btnModePhoto) btnModePhoto.classList.toggle('active', mode === 'myphoto');

    if (mode === 'myphoto') {
      if (!userUploadedImg) {
        if (uploadPane) uploadPane.classList.add('show');
      } else {
        if (uploadPane) uploadPane.classList.remove('show');
        loadActiveVisual();
      }
    } else {
      if (uploadPane) uploadPane.classList.remove('show');
      loadActiveVisual();
    }
  }

  if (btnModeModel) btnModeModel.addEventListener('click', () => setStudioMode('model'));
  if (btnModePhoto) btnModePhoto.addEventListener('click', () => setStudioMode('myphoto'));

  // Photo Upload & Drag-and-Drop Processing
  function processUploadedImageFile(file) {
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      showToast('Harap pilih file gambar foto (JPG, PNG, atau WEBP).');
      return;
    }

    const reader = new FileReader();
    reader.onload = function (evt) {
      userUploadedImg = evt.target.result;
      if (uploadPane) uploadPane.classList.remove('show');
      setStudioMode('myphoto');
      loadActiveVisual();
      showToast('Foto Anda berhasil dimuat! Siap mencoba warna rambut.');
    };
    reader.readAsDataURL(file);
  }

  if (fileInput) {
    fileInput.addEventListener('change', (e) => {
      const file = e.target.files[0];
      processUploadedImageFile(file);
    });
  }

  // Drag and Drop Event Listeners on Studio Viewport
  const viewportCard = document.querySelector('.studio-viewport-card');
  const viewportStage = document.getElementById('viewport-stage');
  const dropTargets = [viewportCard, viewportStage, uploadPane].filter(Boolean);

  let dragCounter = 0;

  // Prevent default window drag-and-drop to avoid accidental page reload
  window.addEventListener('dragover', (e) => e.preventDefault(), false);
  window.addEventListener('drop', (e) => e.preventDefault(), false);

  dropTargets.forEach(target => {
    target.addEventListener('dragenter', (e) => {
      e.preventDefault();
      e.stopPropagation();
      dragCounter++;
      if (viewportCard) viewportCard.classList.add('is-dragover');
      if (viewportStage) viewportStage.classList.add('is-dragover');
    }, false);

    target.addEventListener('dragover', (e) => {
      e.preventDefault();
      e.stopPropagation();
      if (viewportCard && !viewportCard.classList.contains('is-dragover')) {
        viewportCard.classList.add('is-dragover');
      }
    }, false);

    target.addEventListener('dragleave', (e) => {
      e.preventDefault();
      e.stopPropagation();
      dragCounter--;
      if (dragCounter <= 0) {
        dragCounter = 0;
        if (viewportCard) viewportCard.classList.remove('is-dragover');
        if (viewportStage) viewportStage.classList.remove('is-dragover');
      }
    }, false);

    target.addEventListener('drop', (e) => {
      e.preventDefault();
      e.stopPropagation();
      dragCounter = 0;
      if (viewportCard) viewportCard.classList.remove('is-dragover');
      if (viewportStage) viewportStage.classList.remove('is-dragover');

      const dt = e.dataTransfer;
      if (dt && dt.files && dt.files.length > 0) {
        processUploadedImageFile(dt.files[0]);
      }
    }, false);
  });

  if (btnClearPhoto) {
    btnClearPhoto.addEventListener('click', () => {
      userUploadedImg = null;
      if (fileInput) fileInput.value = '';
      setStudioMode('model');
      showToast('Foto pribadi dihapus dari memori browser.');
    });
  }

  // --- 11. CONSOLE TABS SWITCHER ---
  document.querySelectorAll('.console-tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const tabTarget = btn.getAttribute('data-tab');

      document.querySelectorAll('.console-tab-btn').forEach(b => b.classList.remove('active'));
      document.querySelectorAll('.console-panel').forEach(p => p.classList.remove('active'));

      btn.classList.add('active');
      const targetPanel = document.getElementById(`panel-${tabTarget}`);
      if (targetPanel) targetPanel.classList.add('active');
    });
  });

  // --- 12. COLOR COMPARISON MATRIX (UP TO 3 SLOTS) ---
  const btnAddToCompare = document.getElementById('btn-add-to-compare');
  const compareSlotsGrid = document.getElementById('compare-slots-grid');

  function updateComparisonUI() {
    if (!compareSlotsGrid) return;
    compareSlotsGrid.innerHTML = '';

    for (let i = 0; i < 3; i++) {
      const slotCard = document.createElement('div');
      const item = comparisonSlots[i];

      if (item) {
        slotCard.className = 'compare-slot-card filled';
        slotCard.innerHTML = `
          <button type="button" class="v-tool-btn" style="position: absolute; top: 6px; right: 6px; width: 24px; height: 24px; font-size: 0.7rem;" aria-label="Hapus Slot" onclick="window.removeCompareSlot(${i})">
            <i class="fa-solid fa-xmark"></i>
          </button>
          <div class="compare-swatch-box" style="background-color: ${item.hex};"></div>
          <div class="compare-slot-title">${item.name}</div>
          <div class="compare-slot-notes">Formula: ${item.code}<br>Kedalaman: Lvl ${item.depth}<br>${item.notes}</div>
          <button type="button" class="btn btn-outline btn-sm" style="margin-top: 0.5rem; width: 100%; font-size: 0.72rem; padding: 0.35rem;" onclick="window.applyCompareSlot(${i})">
            Terapkan ke Model
          </button>
        `;
      } else {
        slotCard.className = 'compare-slot-card';
        slotCard.innerHTML = `
          <div class="compare-slot-title" style="color: var(--text-muted);">Slot Kosong ${i + 1}</div>
          <div class="compare-slot-notes">Tambahkan warna saat ini untuk membandingkan karakter.</div>
        `;
      }

      compareSlotsGrid.appendChild(slotCard);
    }
  }

  window.removeCompareSlot = function (index) {
    comparisonSlots.splice(index, 1);
    updateComparisonUI();
    showToast('Warna dihapus dari perbandingan.');
  };

  window.applyCompareSlot = function (index) {
    const item = comparisonSlots[index];
    if (item) {
      selectShade(item);
    }
  };

  if (btnAddToCompare) {
    btnAddToCompare.addEventListener('click', () => {
      if (comparisonSlots.length >= 3) {
        showToast('Maksimal 3 warna dalam tabel perbandingan.');
        return;
      }
      const exists = comparisonSlots.some(s => s.id === currentShade.id);
      if (exists) {
        showToast('Warna ini sudah ada di dalam daftar perbandingan.');
        return;
      }
      comparisonSlots.push({ ...currentShade });
      updateComparisonUI();
      showToast(`${currentShade.name} ditambahkan ke perbandingan!`);
    });
  }

  // --- 13. MY SAVED LOOKS (LOCALSTORAGE) ---
  const savedLooksList = document.getElementById('saved-looks-list');

  function renderSavedLooks() {
    if (!savedLooksList) return;
    if (savedLooks.length === 0) {
      savedLooksList.innerHTML = `
        <div class="empty-saved-state">
          <p>Belum ada gaya tersimpan.<br>Tekan "Simpan Gaya Ini" untuk mengoleksi kombinasi favorit Anda.</p>
        </div>
      `;
      return;
    }

    savedLooksList.innerHTML = '';
    savedLooks.forEach((look, idx) => {
      const card = document.createElement('div');
      card.className = 'saved-look-card';
      card.innerHTML = `
        <div class="saved-look-left">
          <div class="saved-look-swatch" style="background-color: ${look.shadeHex};"></div>
          <div>
            <div class="saved-look-title">${look.customName || look.shadeName}</div>
            <div class="saved-look-meta">${look.styleName} · ${look.date}</div>
          </div>
        </div>
        <div class="saved-look-actions">
          <button type="button" class="btn btn-outline btn-sm" style="padding: 0.35rem 0.65rem; font-size: 0.72rem;" onclick="window.loadSavedLook(${idx})">
            Terapkan
          </button>
          <button type="button" class="v-tool-btn" style="width: 28px; height: 28px; font-size: 0.75rem;" onclick="window.deleteSavedLook(${idx})" aria-label="Hapus">
            <i class="fa-solid fa-trash"></i>
          </button>
        </div>
      `;
      savedLooksList.appendChild(card);
    });
  }

  window.loadSavedLook = function (idx) {
    const look = savedLooks[idx];
    if (!look) return;

    // Find shade
    let foundShade = null;
    Object.values(COLOR_COLLECTIONS).forEach(cat => {
      cat.forEach(s => {
        if (s.id === look.shadeId) foundShade = s;
      });
    });

    if (foundShade) selectShade(foundShade);

    // Find style
    const foundStyle = HAIRSTYLE_PRESETS.find(s => s.id === look.styleId);
    if (foundStyle) selectHairstyle(foundStyle);
  };

  window.deleteSavedLook = function (idx) {
    savedLooks.splice(idx, 1);
    try {
      localStorage.setItem('brunette_saved_looks', JSON.stringify(savedLooks));
    } catch (e) {}
    renderSavedLooks();
    showToast('Gaya dihapus dari koleksi.');
  };

  if (btnSaveLook) {
    btnSaveLook.addEventListener('click', async () => {
      const defaultName = `${currentShade.name} on ${currentStyle.name}`;
      const enteredName = window.BrunetteDialog
        ? await window.BrunetteDialog.prompt({
            eyebrow: 'Koleksi Gaya',
            title: 'Simpan Kreasi Warna',
            message: 'Beri nama kombinasi warna dan gaya ini sebelum menyimpannya ke koleksi Anda.',
            defaultValue: defaultName,
            confirmText: 'Simpan Gaya',
            cancelText: 'Batal'
          })
        : defaultName;
      if (enteredName === null) return;
      const name = enteredName || defaultName;

      const newLook = {
        id: `look_${Date.now()}`,
        customName: name,
        shadeId: currentShade.id,
        shadeName: currentShade.name,
        shadeHex: currentShade.hex,
        styleId: currentStyle.id,
        styleName: currentStyle.name,
        date: new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'short' })
      };

      savedLooks.unshift(newLook);
      try {
        localStorage.setItem('brunette_saved_looks', JSON.stringify(savedLooks));
      } catch (e) {}
      renderSavedLooks();
      showToast(`"${name}" berhasil disimpan ke My Saved Looks!`);
    });
  }

  // --- 14. BOOK YOUR LOOK CTA ---
  function updateFormulaUI() {
    if (stageColorDot) stageColorDot.style.backgroundColor = currentShade.hex;
    if (stageColorTitle) stageColorTitle.textContent = currentShade.name;
    if (stageColorSub) stageColorSub.textContent = `${currentShade.collection} · ${currentShade.code}`;

    if (dockFormulaName) dockFormulaName.textContent = `${currentShade.name} on ${currentStyle.name}`;
    if (dockFormulaTag) dockFormulaTag.textContent = `Formula Preskripsi: ${currentShade.code} (Depth ${controlDepth}%)`;

    if (btnBookLook) {
      const serviceParam = encodeURIComponent('Signature Balayage & Glossing');
      const colorParam = encodeURIComponent(currentShade.name);
      const styleParam = encodeURIComponent(currentStyle.name);
      const formulaParam = encodeURIComponent(`${currentShade.code} · ${currentShade.collection} Collection`);

      btnBookLook.href = `booking.html?ref=color-studio&service=${serviceParam}&color=${colorParam}&style=${styleParam}&formula=${formulaParam}`;
    }
  }

  // Toast Notification Helper
  function showToast(message) {
    let toast = document.getElementById('studio-toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'studio-toast';
      toast.className = 'studio-toast';
      document.body.appendChild(toast);
    }
    toast.innerHTML = `<span>${message}</span>`;
    toast.classList.add('show');
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => {
      toast.classList.remove('show');
    }, 3200);
  }

  // --- 15. INITIALIZATION ---
  function initStudio() {
    populateColorExplorer();
    populateHairstyles();
    updateComparisonUI();
    renderSavedLooks();
    updateSliderView('split', 50);
    loadActiveVisual();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initStudio);
  } else {
    initStudio();
  }

})();
