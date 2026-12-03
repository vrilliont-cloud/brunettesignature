/**
 * BRUNETTE The Hair Studio & Barbershop Malang - Main Script
 * Multi-Theme Engine, Global Delegated Events, 6-Step Booking Wizard,
 * AI Diagnostic, Location Switcher (Kedawung & Sigura-gura), and Year-End Calendar.
 */

(function () {
  'use strict';

  // --- CLIENT AUTH STORE (CONSOLIDATED) ---
  (function initBrunetteAuthStore() {
    if (window.BrunetteAuth) return;
    const STORAGE_KEY_USERS = 'brunette_registered_users';
    const STORAGE_KEY_SESSION = 'brunette_client_session';
    const DEFAULT_USERS = [
      {
        id: 'usr_clarissa_1',
        name: 'Clarissa Hartono',
        email: 'clarissa.h@gmail.com',
        phone: '081234567890',
        password: 'brunette123',
        dob: '1998-07-15',
        branch: 'kedawung',
        tier: 'VIP Black Member',
        avatar: 'images/stylist-maya.jpg',
        hairHistory: 'Bleaching Level 8 (September 2024), Toner Ash Mocca di Brunette Studio. Rutin memakai Keratin Silk Mask setiap 2 minggu.',
        hairConcern: 'Ujung rambut sedikit kering akibat styling catokan harian, ingin tambah kilau kaca.',
        createdAt: '2025-01-15T00:00:00.000Z'
      }
    ];
    function getRegisteredUsers() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY_USERS);
        if (!raw) {
          localStorage.setItem(STORAGE_KEY_USERS, JSON.stringify(DEFAULT_USERS));
          return DEFAULT_USERS;
        }
        const parsed = JSON.parse(raw);
        if (!Array.isArray(parsed) || parsed.length === 0) {
          localStorage.setItem(STORAGE_KEY_USERS, JSON.stringify(DEFAULT_USERS));
          return DEFAULT_USERS;
        }
        return parsed;
      } catch (e) { return DEFAULT_USERS; }
    }
    function saveRegisteredUsers(users) { localStorage.setItem(STORAGE_KEY_USERS, JSON.stringify(users)); }
    function getCurrentSession() {
      try { const raw = localStorage.getItem(STORAGE_KEY_SESSION); return raw ? JSON.parse(raw) : null; } catch (e) { return null; }
    }
    function setCurrentSession(user) { localStorage.setItem(STORAGE_KEY_SESSION, JSON.stringify(user)); }
    function markWelcomePending(user, isNewUser) {
      if (!user) return;
      try {
        sessionStorage.setItem('brunette_welcome_pending', JSON.stringify({
          key: `${user.id || user.email || user.name}_${user.loginAt || Date.now()}`,
          name: user.name || 'Klien',
          tier: user.tier || 'Member',
          isNewUser: Boolean(isNewUser)
        }));
      } catch (e) {}
    }
    function clearSession() {
      localStorage.removeItem(STORAGE_KEY_SESSION);
      try { sessionStorage.removeItem('brunette_welcome_pending'); sessionStorage.removeItem('brunette_welcome_shown'); } catch (e) {}
    }
    window.BrunetteAuth = { getRegisteredUsers, saveRegisteredUsers, getCurrentSession, setCurrentSession, markWelcomePending, clearSession, DEFAULT_USERS };
    getRegisteredUsers();
  })();

  // --- THEME ENGINE ---
  const THEMES = {
    'warm-cream': {
      name: 'Warm',
      indicatorColor: '#F3E8D7'
    },
    'dark-espresso': {
      name: 'Dark',
      indicatorColor: '#211A17'
    },
    'clean-minimalist': {
      name: 'Clean',
      indicatorColor: '#F5B0B0'
    }
  };

  const STORAGE_KEY = 'brunette_theme';

  function applyTheme(themeKey) {
    if (!THEMES[themeKey]) themeKey = 'warm-cream';
    document.documentElement.setAttribute('data-theme', themeKey);
    localStorage.setItem(STORAGE_KEY, themeKey);

    // Sync navbar dropdown indicator & label
    const labelEl = document.getElementById('current-theme-label');
    const dotEl = document.getElementById('current-theme-dot');
    if (labelEl) labelEl.textContent = THEMES[themeKey].name;
    if (dotEl) dotEl.style.backgroundColor = THEMES[themeKey].indicatorColor;

    // Sync navbar dropdown items active state
    document.querySelectorAll('.theme-menu-item').forEach(item => {
      const match = item.getAttribute('data-set-theme') === themeKey;
      item.classList.toggle('active', match);
    });

    // Sync mobile drawer chips
    document.querySelectorAll('.theme-chip').forEach(chip => {
      const match = chip.getAttribute('data-set-theme') === themeKey;
      chip.classList.toggle('active', match);
    });

    // Sync account palette cards if present
    document.querySelectorAll('.palette-card').forEach(card => {
      const match = card.getAttribute('data-set-theme') === themeKey;
      card.classList.toggle('active', match);
    });
  }

  // Initialize theme immediately
  const savedTheme = localStorage.getItem(STORAGE_KEY) || 'warm-cream';
  applyTheme(savedTheme);

  // --- GLOBAL CLICK DELEGATION ---
  document.addEventListener('click', function (e) {
    // 1. Theme trigger dropdown toggle
    const themeTrigger = e.target.closest('.theme-btn-trigger');
    if (themeTrigger) {
      const menu = document.getElementById('theme-menu');
      if (menu) menu.classList.toggle('show');
      return;
    }

    // 2. Select theme from dropdown, chips, or account palette cards
    const themeSetter = e.target.closest('[data-set-theme]');
    if (themeSetter) {
      const selectedTheme = themeSetter.getAttribute('data-set-theme');
      applyTheme(selectedTheme);
      const menu = document.getElementById('theme-menu');
      if (menu) menu.classList.remove('show');
      return;
    }

    // Close theme dropdown when clicking outside
    const themeDropdown = e.target.closest('.theme-nav-dropdown');
    if (!themeDropdown) {
      const menu = document.getElementById('theme-menu');
      if (menu) menu.classList.remove('show');
    }

    // 3. Mobile Hamburger Drawer open/close
    const hamburgerBtn = e.target.closest('#hamburger-btn');
    if (hamburgerBtn) {
      const drawer = document.getElementById('mobile-drawer');
      const overlay = document.getElementById('drawer-overlay');
      if (drawer && overlay) {
        drawer.classList.add('active');
        overlay.classList.add('active');
      }
      return;
    }

    const drawerClose = e.target.closest('#drawer-close') || e.target.closest('#drawer-overlay') || e.target.closest('.drawer-nav-link');
    if (drawerClose) {
      const drawer = document.getElementById('mobile-drawer');
      const overlay = document.getElementById('drawer-overlay');
      if (drawer && overlay) {
        drawer.classList.remove('active');
        overlay.classList.remove('active');
      }
    }

    // 4. Price Tabs Filter (index.html)
    const priceTab = e.target.closest('.tab-btn[data-category]');
    if (priceTab) {
      document.querySelectorAll('.tab-btn[data-category]').forEach(btn => btn.classList.remove('active'));
      priceTab.classList.add('active');
      const category = priceTab.getAttribute('data-category');
      document.querySelectorAll('.price-card').forEach(card => {
        if (category === 'all' || card.getAttribute('data-category') === category) {
          card.style.display = '';
        } else {
          card.style.display = 'none';
        }
      });
      return;
    }

    // 5. Account Dashboard Tabs (account.html)
    const accountTab = e.target.closest('.account-tab-link');
    if (accountTab) {
      const targetPanelId = accountTab.getAttribute('data-tab');
      document.querySelectorAll('.account-tab-link').forEach(btn => btn.classList.remove('active'));
      document.querySelectorAll('.account-panel').forEach(panel => panel.classList.remove('active'));
      accountTab.classList.add('active');
      const targetPanel = document.getElementById(targetPanelId);
      if (targetPanel) targetPanel.classList.add('active');
      return;
    }

    // 6. Booking Wizard: Step Next / Prev Navigation
    const nextBtn = e.target.closest('.wizard-next');
    if (nextBtn) {
      const nextStep = parseInt(nextBtn.getAttribute('data-next'), 10);
      goToWizardStep(nextStep);
      return;
    }

    const prevBtn = e.target.closest('.wizard-prev');
    if (prevBtn) {
      const prevStep = parseInt(prevBtn.getAttribute('data-prev'), 10);
      goToWizardStep(prevStep);
      return;
    }

    // 7. Booking Wizard: Location Card Selection (Kedawung vs Sigura-gura Barbershop)
    const locationCard = e.target.closest('.location-card');
    if (locationCard) {
      document.querySelectorAll('.location-card').forEach(c => {
        c.classList.remove('selected');
        c.setAttribute('aria-pressed', 'false');
        const icon = c.querySelector('.loc-check-icon');
        if (icon) {
          icon.className = 'fa-regular fa-circle loc-check-icon';
          icon.style.color = 'var(--text-muted)';
        }
      });
      locationCard.classList.add('selected');
      locationCard.setAttribute('aria-pressed', 'true');
      const activeIcon = locationCard.querySelector('.loc-check-icon');
      if (activeIcon) {
        activeIcon.className = 'fa-solid fa-circle-check loc-check-icon';
        activeIcon.style.color = 'var(--accent)';
      }
      initBookingStateDefaults();
      window.bookingState.location = locationCard.getAttribute('data-location-name');
      updateCheckoutCalculations();
      return;
    }

    // 8. Booking Wizard: Service Selection Row
    const serviceCard = e.target.closest('.service-select-card');
    if (serviceCard) {
      document.querySelectorAll('.service-select-card').forEach(c => {
        c.classList.remove('selected');
        c.setAttribute('aria-pressed', 'false');
      });
      serviceCard.classList.add('selected');
      serviceCard.setAttribute('aria-pressed', 'true');
      initBookingStateDefaults();
      window.bookingState.treatment = serviceCard.getAttribute('data-name');
      window.bookingState.basePriceNum = parseInt(serviceCard.getAttribute('data-base-price') || '1450000', 10);
      window.bookingState.duration = serviceCard.getAttribute('data-duration') || '2 jam';
      recalculateBookingAIPrice();
      return;
    }

    // 9. Booking Wizard: Stylist Selection Card
    const stylistCard = e.target.closest('.stylist-select-card');
    if (stylistCard) {
      document.querySelectorAll('.stylist-select-card').forEach(c => {
        c.classList.remove('selected');
        c.setAttribute('aria-pressed', 'false');
      });
      stylistCard.classList.add('selected');
      stylistCard.setAttribute('aria-pressed', 'true');
      initBookingStateDefaults();
      window.bookingState.stylist = stylistCard.getAttribute('data-stylist');
      updateCheckoutCalculations();
      return;
    }

    // 10. Booking Wizard: Time Slot
    const slotBtn = e.target.closest('.time-slot-btn');
    if (slotBtn) {
      document.querySelectorAll('.time-slot-btn').forEach(b => b.classList.remove('selected'));
      slotBtn.classList.add('selected');
      initBookingStateDefaults();
      window.bookingState.time = slotBtn.getAttribute('data-time');
      updateCheckoutCalculations();
      return;
    }

    // 10b. Checkout: Payment Scheme Selection (Full vs DP)
    const schemeCard = e.target.closest('.scheme-card');
    if (schemeCard) {
      document.querySelectorAll('.scheme-card').forEach(c => {
        c.classList.remove('selected');
        c.setAttribute('aria-pressed', 'false');
      });
      schemeCard.classList.add('selected');
      schemeCard.setAttribute('aria-pressed', 'true');
      initBookingStateDefaults();
      window.bookingState.paymentScheme = schemeCard.getAttribute('data-scheme') || 'full';
      updateCheckoutCalculations();
      return;
    }

    // 10c. Checkout: DP Percentage Toggle (30% vs 50%)
    const dpRateBtn = e.target.closest('.dp-rate-btn');
    if (dpRateBtn) {
      document.querySelectorAll('.dp-rate-btn').forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-pressed', 'false');
      });
      dpRateBtn.classList.add('active');
      dpRateBtn.setAttribute('aria-pressed', 'true');
      initBookingStateDefaults();
      window.bookingState.dpRate = parseInt(dpRateBtn.getAttribute('data-dp-rate') || '30', 10);
      window.bookingState.paymentScheme = 'dp';
      // Ensure DP card looks active
      const dpCard = document.getElementById('scheme-dp-card');
      const fullCard = document.getElementById('scheme-full-card');
      if (dpCard && fullCard) {
        fullCard.classList.remove('selected');
        fullCard.setAttribute('aria-pressed', 'false');
        dpCard.classList.add('selected');
        dpCard.setAttribute('aria-pressed', 'true');
      }
      updateCheckoutCalculations();
      return;
    }

    // 10d. Checkout: Payment Method Accordion Selection (QRIS / VA / Card)
    const methodTrigger = e.target.closest('.payment-method-trigger');
    if (methodTrigger) {
      const parentItem = methodTrigger.closest('.payment-method-item');
      if (parentItem) {
        document.querySelectorAll('.payment-method-item').forEach(item => {
          item.classList.remove('selected');
          const trig = item.querySelector('.payment-method-trigger');
          if (trig) trig.setAttribute('aria-expanded', 'false');
        });
        parentItem.classList.add('selected');
        methodTrigger.setAttribute('aria-expanded', 'true');
        initBookingStateDefaults();
        window.bookingState.paymentMethod = parentItem.getAttribute('data-method') || 'qris';
        updateCheckoutCalculations();
      }
      return;
    }

    // 10e. Checkout: Bank Virtual Account Choice
    const bankVaBtn = e.target.closest('.bank-va-btn');
    if (bankVaBtn) {
      document.querySelectorAll('.bank-va-btn').forEach(b => b.classList.remove('active'));
      bankVaBtn.classList.add('active');
      initBookingStateDefaults();
      window.bookingState.vaBank = bankVaBtn.getAttribute('data-bank') || 'BCA Virtual Account';
      updateCheckoutCalculations();
      return;
    }

    // 10f. Checkout: Submit & Finalize Payment
    const submitCheckoutBtn = e.target.closest('#btn-submit-checkout');
    if (submitCheckoutBtn) {
      handleCheckoutSubmission(submitCheckoutBtn);
      return;
    }

    // 10g. Confirmation: Copy Booking Code
    const copyCodeBtn = e.target.closest('#btn-copy-booking-code');
    if (copyCodeBtn) {
      const codeEl = document.getElementById('conf-booking-code');
      if (codeEl) {
        const bookingCode = codeEl.textContent.trim();
        navigator.clipboard?.writeText(bookingCode).then(() => {
          const origHtml = copyCodeBtn.innerHTML;
          copyCodeBtn.innerHTML = '<i class="fa-solid fa-check" aria-hidden="true"></i> Tersalin';
          setTimeout(() => { copyCodeBtn.innerHTML = origHtml; }, 2000);
          showBrunetteToast(`Kode booking ${bookingCode} berhasil disalin.`, 'success', 3500);
        });
      }
      return;
    }

    // 10h. Confirmation: Open ReceiptPrinter Modal + Stepped Animation on Click
    const printReceiptBtn = e.target.closest('#btn-print-receipt');
    if (printReceiptBtn) {
      const modal = document.getElementById('receipt-printer-modal');
      const printerRoot = document.getElementById('receipt-printer-root');
      const statusIcon = document.getElementById('receipt-printer-status-icon');
      const statusText = document.getElementById('receipt-printer-status-text');
      if (modal && printerRoot && statusIcon && statusText) {
        modal.classList.add('open');
        modal.setAttribute('aria-hidden', 'false');
        printerRoot.setAttribute('data-stage', 'processing');
        statusIcon.innerHTML = '<i class="fa-solid fa-circle-notch fa-spin"></i>';
        statusText.textContent = 'Memproses transaksi...';
        setTimeout(() => {
          printerRoot.setAttribute('data-stage', 'printing');
          statusText.textContent = 'Mencetak struk pembayaran...';
          setTimeout(() => {
            printerRoot.setAttribute('data-stage', 'complete');
            statusIcon.innerHTML = '<i class="fa-solid fa-circle-check"></i>';
            statusText.textContent = 'Pembayaran selesai';
          }, 1780);
        }, 360);
      } else {
        window.print();
      }
      return;
    }

    if (e.target.closest('#btn-trigger-browser-print')) {
      window.print();
      return;
    }

    if (e.target.closest('#btn-close-printer-modal') || e.target.closest('#receipt-printer-backdrop')) {
      const modal = document.getElementById('receipt-printer-modal');
      if (modal) {
        modal.classList.remove('open');
        modal.setAttribute('aria-hidden', 'true');
      }
      return;
    }

    const stepNodeClick = e.target.closest('.wizard-step-node');
    if (stepNodeClick && stepNodeClick.classList.contains('completed')) {
      const targetStep = parseInt(stepNodeClick.getAttribute('data-step'), 10);
      if (targetStep && targetStep < 6) goToWizardStep(targetStep);
      return;
    }

    const newBookingBtn = e.target.closest('#btn-new-booking');
    if (newBookingBtn) {
      window.bookingState.bookingCode = '';
      goToWizardStep(1);
      return;
    }

    // 10i. QRIS Download Buttons (Step 5 & Step 6)
    const downloadQrisBtn = e.target.closest('#btn-download-qris');
    if (downloadQrisBtn) {
      initBookingStateDefaults();
      const s = window.bookingState;
      window.BrunetteQRIS?.download('qris-canvas', s.dueTodayNum, s.bookingCode || 'CHECKOUT');
      showBrunetteToast('Gambar QRIS pembayaran berhasil diunduh.', 'success', 3500);
      return;
    }

    const downloadConfQrisBtn = e.target.closest('#btn-conf-download-qris');
    if (downloadConfQrisBtn) {
      initBookingStateDefaults();
      const s = window.bookingState;
      window.BrunetteQRIS?.download('conf-qris-canvas', s.dueTodayNum, s.bookingCode || 'RESERVASI');
      showBrunetteToast('Gambar QRIS bukti reservasi berhasil diunduh.', 'success', 3500);
      return;
    }

    // 11. Booking Wizard: Remove Uploaded Photo Preview
    const removePhotoBtn = e.target.closest('#photo-preview-remove');
    if (removePhotoBtn) {
      const fileInp = document.getElementById('book-hair-photo');
      const previewBox = document.getElementById('photo-preview-box');
      const placeholder = document.getElementById('upload-placeholder');
      const previewImg = document.getElementById('photo-preview-img');
      if (fileInp) fileInp.value = '';
      if (previewImg) previewImg.src = '';
      if (previewBox) previewBox.style.display = 'none';
      if (placeholder) placeholder.style.display = 'block';
      initBookingStateDefaults();
      window.bookingState.photoAttached = false;
      return;
    }

    // 12. Booking Wizard: WhatsApp Confirmation Action
    const confirmWaBtn = e.target.closest('#btn-confirm-wa');
    if (confirmWaBtn) {
      confirmBookingToWhatsApp();
      return;
    }

    // 13. Lightbox Open / Close
    const galleryItem = e.target.closest('.gallery-item');
    if (galleryItem) {
      const img = galleryItem.querySelector('img');
      const title = galleryItem.querySelector('.gallery-overlay-title') || { textContent: 'Brunette Studio Look' };
      const modal = document.getElementById('lightbox-modal');
      const lightboxImg = document.getElementById('lightbox-img');
      const lightboxCaption = document.getElementById('lightbox-caption');
      if (modal && lightboxImg && img) {
        lightboxImg.src = img.src;
        lightboxImg.alt = img.alt || 'Portfolio image';
        if (lightboxCaption) lightboxCaption.textContent = title.textContent;
        modal.classList.add('active');
      }
      return;
    }

    const lightboxClose = e.target.closest('#lightbox-close') || e.target.closest('#lightbox-modal');
    if (lightboxClose && !e.target.closest('.lightbox-content img')) {
      const modal = document.getElementById('lightbox-modal');
      if (modal) modal.classList.remove('active');
    }
  });

  // --- WIZARD & CHECKOUT HELPER FUNCTIONS ---
  function formatIDR(num) {
    return 'Rp ' + Math.round(num).toLocaleString('id-ID');
  }

  function initBookingStateDefaults() {
    window.bookingState = window.bookingState || {
      location: 'BRUNETTE The Hair Studio (Jl. Kedawung No. 63 Malang)',
      treatment: 'Signature Balayage & Glossing',
      basePriceNum: 1450000,
      lengthAdjNum: 0,
      totalNum: 1450000,
      price: 'Rp 1.450.000',
      duration: '3.5 - 4.5 jam',
      stylist: 'Fery (Artistic Director · Kedawung)',
      date: '2026-11-21',
      time: '13:00 WIB',
      clientName: '',
      clientPhone: '',
      clientEmail: '',
      hairNotes: '',
      hairCondition: '',
      photoAttached: false,
      hairLength: 'Sebahu / Sedang (Medium)',
      hairHistory: 'Pernah Bleach / Highlight',
      paymentScheme: 'full',
      dpRate: 30,
      paymentMethod: 'qris',
      vaBank: 'BCA Virtual Account',
      cardLast4: '',
      dueTodayNum: 1450000,
      remainingNum: 0,
      bookingCode: ''
    };
  }

  function goToWizardStep(stepNum) {
    if (stepNum < 1 || stepNum > 6) return;

    initBookingStateDefaults();

    if (stepNum > 1 && !window.bookingState.treatment) {
      showBrunetteToast('Silakan pilih jenis layanan terlebih dahulu.', 'warning');
      return;
    }

    // Step 2 Gather diagnostic data
    const conditionInp = document.getElementById('book-hair-condition');
    const lengthSel = document.getElementById('ai-diag-length');
    const historySel = document.getElementById('ai-diag-history');
    if (conditionInp) window.bookingState.hairCondition = conditionInp.value.trim();
    if (lengthSel && lengthSel.selectedIndex >= 0) {
      window.bookingState.hairLength = lengthSel.options[lengthSel.selectedIndex].text;
    }
    if (historySel && historySel.selectedIndex >= 0) {
      window.bookingState.hairHistory = historySel.options[historySel.selectedIndex].text;
    }

    if (stepNum > 3 && !window.bookingState.stylist) {
      showBrunetteToast('Silakan pilih spesialis terlebih dahulu.', 'warning');
      return;
    }

    if (stepNum >= 5) {
      const dateInp = document.getElementById('book-date');
      if (dateInp && dateInp.value) window.bookingState.date = dateInp.value;
      recalculateBookingAIPrice();
      updateCheckoutCalculations();
    }

    // Update Nodes & Panels
    const stepCounterEl = document.getElementById('wizard-step-counter');
    const stepNameEl = document.getElementById('wizard-step-name');
    if (stepCounterEl) stepCounterEl.textContent = `Langkah ${stepNum} dari 6`;
    document.querySelectorAll('.wizard-step-node').forEach(node => {
      const nodeStep = parseInt(node.getAttribute('data-step'), 10);
      node.classList.remove('active', 'completed');
      if (nodeStep === stepNum) {
        node.classList.add('active');
        if (stepNameEl) stepNameEl.textContent = node.getAttribute('data-label') || '';
      } else if (nodeStep < stepNum) {
        node.classList.add('completed');
      }
    });

    document.querySelectorAll('.wizard-panel').forEach(panel => {
      const pStep = parseInt(panel.getAttribute('data-step'), 10);
      panel.classList.toggle('active', pStep === stepNum);
    });

    window.scrollTo({ top: 100, behavior: 'smooth' });
  }

  function recalculateBookingAIPrice() {
    initBookingStateDefaults();
    const s = window.bookingState;
    const lengthSel = document.getElementById('ai-diag-length');
    const historySel = document.getElementById('ai-diag-history');
    const durEl = document.getElementById('ai-diag-dur');
    const protEl = document.getElementById('ai-diag-prot');
    const priceEl = document.getElementById('ai-diag-price');

    let base = s.basePriceNum || 1450000;
    let dur = s.duration || '3.5 - 4.5 jam';
    let prot = 'Plex Bond Builder Level 2';

    if (s.treatment && s.treatment.includes('Ash Brown')) {
      base = 850000; dur = '2 jam'; prot = 'Anti-Brass Neutralizer + Vitamin';
    } else if (s.treatment && s.treatment.includes('Precision Cut')) {
      base = 120000; dur = '45 menit'; prot = 'Cooling Mint Wash & Hot Towel';
    } else if (s.treatment && s.treatment.includes('Beard')) {
      base = 180000; dur = '60 menit'; prot = 'Black Mask Detox & Shave Balm';
    } else if (s.treatment && s.treatment.includes('Keratin')) {
      base = 950000; dur = '2.5 - 3 jam'; prot = 'Silk Collagen Sealing (0% Formaldehida)';
    } else if (s.treatment && s.treatment.includes('Smoothing')) {
      base = 890000; dur = '3 jam'; prot = 'Argan Heat Shield + Hydration Mist';
    } else {
      base = 1450000; dur = '3.5 - 4.5 jam'; prot = 'Plex Bond Builder Level 2';
    }

    s.basePriceNum = base;
    s.duration = dur;

    let lengthAdj = 0;
    const isBarberService = s.treatment && (s.treatment.includes('Precision Cut') || s.treatment.includes('Beard'));
    if (lengthSel && !isBarberService) {
      if (lengthSel.value === 'ekstra') lengthAdj = 200000;
      else if (lengthSel.value === 'panjang') lengthAdj = 100000;
      else if (lengthSel.value === 'pendek') lengthAdj = -50000;
    }

    s.lengthAdjNum = lengthAdj;
    let total = base + lengthAdj;
    if (total < 120000 && isBarberService) total = base;

    if (historySel && historySel.value === 'colored') prot += ' (Persiapan Warna Gelap)';

    s.totalNum = total;
    s.price = formatIDR(total);

    if (durEl) durEl.textContent = dur;
    if (protEl) protEl.textContent = prot;
    if (priceEl) priceEl.textContent = s.price;

    updateCheckoutCalculations();
  }

  function getActiveMethodLabel(s) {
    if (s.paymentMethod === 'va') return s.vaBank || 'BCA Virtual Account';
    if (s.paymentMethod === 'card') {
      return s.cardLast4 ? `Kartu Debit/Kredit (•••• ${s.cardLast4})` : 'Kartu Debit / Kredit';
    }
    return 'QRIS Instan';
  }

  function updateCheckoutCalculations() {
    initBookingStateDefaults();
    const s = window.bookingState;
    const total = s.totalNum || 1450000;
    const dpRate = s.dpRate || 30;
    const dpAmount = Math.round((total * dpRate) / 100);
    const isDP = s.paymentScheme === 'dp';

    s.dueTodayNum = isDP ? dpAmount : total;
    s.remainingNum = isDP ? Math.max(0, total - dpAmount) : 0;

    // Update Scheme Option Cards & DP Subpanel
    const schemeFullAmount = document.getElementById('scheme-full-amount');
    const schemeDpAmount = document.getElementById('scheme-dp-amount');
    const dpSubPanel = document.getElementById('dp-sub-panel');
    const dpSplitNote = document.getElementById('dp-split-note');

    if (schemeFullAmount) schemeFullAmount.textContent = formatIDR(total);
    if (schemeDpAmount) schemeDpAmount.textContent = formatIDR(dpAmount);
    if (dpSubPanel) dpSubPanel.classList.toggle('visible', isDP);
    if (dpSplitNote) {
      dpSplitNote.innerHTML = `Dibayar hari ini (${dpRate}%): <strong>${formatIDR(dpAmount)}</strong> · Sisa pelunasan di studio: <strong>${formatIDR(total - dpAmount)}</strong>`;
    }

    // Update QRIS dynamic amount, QR canvas, & Primary CTA button
    const qrisAmountEl = document.getElementById('qris-exact-amount');
    const ctaLabelEl = document.getElementById('btn-submit-checkout-label');
    if (qrisAmountEl) qrisAmountEl.textContent = formatIDR(s.dueTodayNum);
    if (ctaLabelEl) ctaLabelEl.textContent = `Konfirmasi & Bayar ${formatIDR(s.dueTodayNum)}`;
    if (window.BrunetteQRIS) {
      window.BrunetteQRIS.render('qris-canvas', {
        amount: s.dueTodayNum,
        schemeLabel: isDP ? `Uang Muka (DP ${dpRate}%)` : 'Bayar Lunas (100%)',
        refCode: s.bookingCode || 'BRN-CHECKOUT'
      });
    }

    // Update Sticky Right Sidebar
    const elLoc = document.getElementById('sum-location');
    const elTreatment = document.getElementById('sum-treatment');
    const elDur = document.getElementById('sum-duration');
    const elStylist = document.getElementById('sum-stylist');
    const elSchedule = document.getElementById('sum-schedule');
    const elAiDiag = document.getElementById('sum-ai-diag');

    const elBase = document.getElementById('sum-base-price');
    const elAdjRow = document.getElementById('sum-length-adj-row');
    const elAdjVal = document.getElementById('sum-length-adj-val');
    const elSubtotal = document.getElementById('sum-subtotal');
    const elSchemeLabel = document.getElementById('sum-scheme-label');
    const elMethodLabel = document.getElementById('sum-method-label');
    const elDueToday = document.getElementById('sum-due-today');
    const elBalanceDue = document.getElementById('sum-balance-due');

    if (elLoc) elLoc.textContent = s.location || 'BRUNETTE The Hair Studio (Jl. Kedawung No. 63)';
    if (elTreatment) elTreatment.textContent = s.treatment || '-';
    if (elDur) elDur.textContent = s.duration || '-';
    if (elStylist) elStylist.textContent = s.stylist || '-';
    if (elSchedule) elSchedule.textContent = `${s.date || '2026-11-21'} · ${s.time || '13:00 WIB'}`;
    if (elAiDiag) {
      const photoNote = s.photoAttached ? 'Foto terlampir' : 'Tanpa foto';
      elAiDiag.textContent = `${s.hairLength || 'Sedang'} · ${photoNote}`;
    }

    if (elBase) elBase.textContent = formatIDR(s.basePriceNum || total);
    if (elAdjRow && elAdjVal) {
      if (s.lengthAdjNum && s.lengthAdjNum !== 0) {
        elAdjRow.style.display = 'flex';
        elAdjVal.textContent = (s.lengthAdjNum > 0 ? '+' : '-') + formatIDR(Math.abs(s.lengthAdjNum));
      } else {
        elAdjRow.style.display = 'none';
      }
    }
    if (elSubtotal) elSubtotal.textContent = formatIDR(total);
    if (elSchemeLabel) elSchemeLabel.textContent = isDP ? `Uang Muka (DP ${dpRate}%)` : 'Bayar Lunas (100%)';
    if (elMethodLabel) elMethodLabel.textContent = getActiveMethodLabel(s);
    if (elDueToday) elDueToday.textContent = formatIDR(s.dueTodayNum);
    if (elBalanceDue) {
      elBalanceDue.textContent = isDP ? `${formatIDR(s.remainingNum)} (di studio)` : 'Rp 0 (Lunas)';
      elBalanceDue.style.color = isDP ? 'var(--accent)' : 'var(--text-primary)';
    }
  }

  function handleCheckoutSubmission(submitBtn) {
    initBookingStateDefaults();
    const s = window.bookingState;
    const errorBox = document.getElementById('checkout-error-alert');
    const errorText = document.getElementById('checkout-error-text');

    const nameInp = document.getElementById('book-name');
    const phoneInp = document.getElementById('book-phone');
    const emailInp = document.getElementById('book-email');
    const notesInp = document.getElementById('book-notes');

    s.clientName = nameInp ? nameInp.value.trim() : '';
    s.clientPhone = phoneInp ? phoneInp.value.trim() : '';
    s.clientEmail = emailInp ? emailInp.value.trim() : '';
    s.hairNotes = notesInp ? notesInp.value.trim() : '';

    const showErr = (msg, focusEl) => {
      if (errorText) errorText.textContent = msg;
      if (errorBox) errorBox.classList.add('visible');
      showBrunetteToast(msg, 'warning', 4000);
      if (focusEl) focusEl.focus();
    };

    if (!s.clientName || s.clientName.length < 2) {
      showErr('Harap masukkan nama lengkap pemesan.', nameInp);
      return;
    }

    const phoneDigits = s.clientPhone.replace(/\D/g, '');
    if (phoneDigits.length < 8) {
      showErr('Harap masukkan nomor WhatsApp aktif yang valid (minimal 8 digit).', phoneInp);
      return;
    }

    if (s.paymentMethod === 'card') {
      const cardNumInp = document.getElementById('card-number');
      const cardExpInp = document.getElementById('card-expiry');
      const cardCvvInp = document.getElementById('card-cvv');
      const cardDigits = (cardNumInp ? cardNumInp.value : '').replace(/\D/g, '');
      const expVal = cardExpInp ? cardExpInp.value.trim() : '';
      const cvvDigits = (cardCvvInp ? cardCvvInp.value : '').replace(/\D/g, '');

      if (cardDigits.length < 13) {
        showErr('Harap periksa kembali nomor kartu debit/kredit Anda.', cardNumInp);
        return;
      }
      if (!/^\d{2}\s*\/\s*\d{2}$/.test(expVal)) {
        showErr('Format masa berlaku kartu harus MM / YY.', cardExpInp);
        return;
      }
      if (cvvDigits.length < 3) {
        showErr('Harap masukkan 3-4 digit kode keamanan CVV/CVC.', cardCvvInp);
        return;
      }
      s.cardLast4 = cardDigits.slice(-4);
    }

    if (errorBox) errorBox.classList.remove('visible');

    // Processing feedback
    const origBtnHtml = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin" aria-hidden="true"></i> Memproses Reservasi...';

    setTimeout(() => {
      submitBtn.disabled = false;
      submitBtn.innerHTML = origBtnHtml;

      // Generate unique booking code
      const randomNum = Math.floor(1000 + Math.random() * 9000);
      const dateCode = (s.date || '2026-11-21').replace(/-/g, '').slice(2, 6);
      s.bookingCode = `BRN-${dateCode}-${randomNum}`;

      // Save reservation to localStorage
      saveBookingRecord(s);

      // Populate Confirmation View
      renderConfirmationView(s);

      // Advance to Step 6 Confirmation View
      goToWizardStep(6);
      if (window.BrunetteDialog) {
        window.BrunetteDialog.alert({
          eyebrow: 'Reservasi Terkonfirmasi',
          title: 'Booking Anda Berhasil Dibuat!',
          message: `Kode booking ${s.bookingCode} untuk layanan ${s.treatment} pada ${s.date} · ${s.time} (${s.location}) telah tersimpan. Tunjukkan bukti atau QR kode saat tiba di studio.`,
          confirmText: 'Lihat Bukti Reservasi'
        });
      }
    }, 550);
  }

  function renderConfirmationView(s) {
    const isDP = s.paymentScheme === 'dp';
    const badgeEl = document.getElementById('conf-payment-badge');
    const codeEl = document.getElementById('conf-booking-code');
    const totalEl = document.getElementById('conf-total-service');
    const paidLabelEl = document.getElementById('conf-paid-label');
    const paidAmountEl = document.getElementById('conf-paid-amount');
    const remainingEl = document.getElementById('conf-remaining-amount');

    const locEl = document.getElementById('conf-location');
    const treatEl = document.getElementById('conf-treatment');
    const stylistEl = document.getElementById('conf-stylist');
    const schedEl = document.getElementById('conf-schedule');
    const clientEl = document.getElementById('conf-client');
    const methodEl = document.getElementById('conf-method');
    const settleInstrEl = document.getElementById('conf-settlement-instruction');

    if (codeEl) codeEl.textContent = s.bookingCode || 'BRN-2611-8801';
    if (badgeEl) {
      badgeEl.textContent = isDP
        ? `DP Terbayar (${s.dpRate}%)`
        : `Lunas (100%)`;
    }
    if (totalEl) totalEl.textContent = formatIDR(s.totalNum);
    if (paidLabelEl) paidLabelEl.textContent = isDP ? `Uang Muka Terbayar (${s.dpRate}%)` : 'Status Pembayaran (Lunas)';
    if (paidAmountEl) paidAmountEl.textContent = isDP ? `${formatIDR(s.dueTodayNum)} (DP Terbayar)` : `${formatIDR(s.dueTodayNum)} (Lunas)`;
    if (remainingEl) remainingEl.textContent = isDP ? formatIDR(s.remainingNum) : 'Rp 0';

    if (locEl) locEl.textContent = s.location || '-';
    if (treatEl) treatEl.textContent = `${s.treatment || '-'} (${s.duration || '-'})`;
    if (stylistEl) stylistEl.textContent = s.stylist || '-';
    if (schedEl) schedEl.textContent = `${s.date || '-'} · Pukul ${s.time || '-'}`;
    if (clientEl) clientEl.textContent = `${s.clientName || '-'} (${s.clientPhone || '-'})`;
    if (methodEl) methodEl.textContent = getActiveMethodLabel(s);

    // Populate Printable Payment Receipt
    const setText = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
    setText('receipt-code', s.bookingCode || 'BRN-2611-8801');
    setText('receipt-date', new Date().toLocaleString('id-ID'));
    setText('receipt-location', s.location || '-');
    setText('receipt-client', `${s.clientName || '-'} (${s.clientPhone || '-'})`);
    setText('receipt-treatment', `${s.treatment || '-'}`);
    setText('receipt-stylist', s.stylist || '-');
    setText('receipt-schedule', `${s.date || '-'} ${s.time || ''}`);
    setText('receipt-method', getActiveMethodLabel(s));
    setText('receipt-total', formatIDR(s.totalNum));
    setText('receipt-paid', isDP ? `${formatIDR(s.dueTodayNum)} (DP ${s.dpRate}%)` : `${formatIDR(s.dueTodayNum)} (Lunas)`);
    setText('receipt-remaining', isDP ? formatIDR(s.remainingNum) : 'Rp 0');
    setText('printer-screen-service', s.treatment || 'Signature Balayage');
    setText('printer-screen-sub', `${s.location || 'Kedawung'} · ${s.stylist || 'Fery'}`);
    setText('printer-screen-total', formatIDR(s.dueTodayNum));

    if (settleInstrEl) {
      settleInstrEl.innerHTML = isDP
        ? `Sisa pelunasan sebesar <strong>${formatIDR(s.remainingNum)}</strong> dibayarkan langsung di meja resepsionis studio setelah sesi perawatan selesai.`
        : `Tagihan Anda telah <strong>Lunas (100%)</strong>. Tidak ada pembayaran tambahan di studio kecuali ada penambahan layanan atas persetujuan Anda.`;
    }

    // Show QRIS Receipt Card if QRIS was selected
    const confQrisWrap = document.getElementById('conf-qris-wrap');
    if (confQrisWrap) {
      if (s.paymentMethod === 'qris') {
        confQrisWrap.style.display = 'block';
        window.BrunetteQRIS?.render('conf-qris-canvas', {
          amount: s.dueTodayNum,
          schemeLabel: isDP ? `Uang Muka (DP ${s.dpRate}%)` : 'Bayar Lunas (100%)',
          refCode: s.bookingCode || 'BRN-QRIS'
        });
      } else {
        confQrisWrap.style.display = 'none';
      }
    }
  }

  function saveBookingRecord(s) {
    try {
      const existing = JSON.parse(localStorage.getItem('brunette_user_bookings') || '[]');
      const record = {
        bookingCode: s.bookingCode,
        location: s.location,
        treatment: s.treatment,
        duration: s.duration,
        stylist: s.stylist,
        date: s.date,
        time: s.time,
        clientName: s.clientName,
        clientPhone: s.clientPhone,
        totalNum: s.totalNum,
        paymentScheme: s.paymentScheme,
        dpRate: s.dpRate,
        dueTodayNum: s.dueTodayNum,
        remainingNum: s.remainingNum,
        paymentMethodLabel: getActiveMethodLabel(s),
        paymentStatusLabel: s.paymentScheme === 'dp' ? `DP Terbayar (${s.dpRate}%)` : 'Lunas (100%)',
        createdAt: new Date().toISOString()
      };
      existing.unshift(record);
      localStorage.setItem('brunette_user_bookings', JSON.stringify(existing));
    } catch (err) {}
  }

  function confirmBookingToWhatsApp() {
    initBookingStateDefaults();
    const s = window.bookingState;
    const isDP = s.paymentScheme === 'dp';
    const paymentStatusText = isDP
      ? `DP Terbayar ${s.dpRate}% (${formatIDR(s.dueTodayNum)}) | Sisa di Lokasi: ${formatIDR(s.remainingNum)}`
      : `Lunas 100% (${formatIDR(s.dueTodayNum)})`;

    const studioPhone = '6281234567890';
    const text = encodeURIComponent(
      `*KONFIRMASI RESERVASI - BRUNETTE STUDIO & BARBERSHOP*\n` +
      `----------------------------------------\n` +
      `*Kode Booking:* ${s.bookingCode || 'BRN-NEW'}\n` +
      `*Status Pembayaran:* ${paymentStatusText}\n` +
      `*Metode:* ${getActiveMethodLabel(s)}\n` +
      `----------------------------------------\n` +
      `*Lokasi Cabang:* ${s.location}\n` +
      `*Klien:* ${s.clientName} (${s.clientPhone})\n` +
      `*Layanan:* ${s.treatment}\n` +
      `*Spesialis:* ${s.stylist}\n` +
      `*Jadwal Kedatangan:* ${s.date} pukul ${s.time}\n` +
      `*Panjang & Kondisi Rambut:* ${s.hairLength} | ${s.hairHistory}\n` +
      `*Catatan:* ${s.hairNotes || '-'}\n` +
      `----------------------------------------\n` +
      `Mohon bantu catat konfirmasi reservasi ini. Terima kasih.`
    );

    window.open(`https://wa.me/${studioPhone}?text=${text}`, '_blank');
  }

  // --- INTERACTIVE YEAR-END CALENDAR GENERATOR (UP TO 31 DESEMBER 2026) ---
  let calYear = 2026;
  let calMonth = 10; // 0-indexed: 10 is November, 11 is December

  function renderYearEndCalendar() {
    const monthNames = [
      'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
      'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
    ];

    const label = document.getElementById('cal-month-year-label');
    const container = document.getElementById('cal-dates-body');
    if (!label || !container) return;

    label.textContent = `${monthNames[calMonth]} ${calYear}`;

    // Clear previous
    container.innerHTML = '';

    const firstDayIndex = new Date(calYear, calMonth, 1).getDay(); // 0 is Sunday
    const daysInMonth = new Date(calYear, calMonth + 1, 0).getDate();

    // Blank cells before first day
    for (let i = 0; i < firstDayIndex; i++) {
      const blank = document.createElement('div');
      container.appendChild(blank);
    }

    // Days cells
    const today = new Date(2026, 10, 21); // November 21, 2026
    const selectedDateStr = window.bookingState?.date || '2026-11-21';

    for (let day = 1; day <= daysInMonth; day++) {
      const cell = document.createElement('div');
      cell.classList.add('cal-date-cell');
      cell.textContent = day;

      const cellDate = new Date(calYear, calMonth, day);
      const cellDateStr = `${calYear}-${String(calMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;

      // Check if past date
      if (cellDate < today) {
        cell.classList.add('disabled');
        cell.title = 'Tanggal sudah lewat';
      }
      // Check if Monday (Studio closed)
      else if (cellDate.getDay() === 1) {
        cell.classList.add('closed-monday');
        cell.title = 'Senin Studio & Barbershop Tutup';
      }
      // Beyond Dec 31 2026
      else if (calYear > 2026 || (calYear === 2026 && calMonth > 11)) {
        cell.classList.add('disabled');
      } else {
        if (cellDateStr === selectedDateStr) {
          cell.classList.add('selected');
        }

        cell.addEventListener('click', () => {
          document.querySelectorAll('.cal-date-cell').forEach(c => c.classList.remove('selected'));
          cell.classList.add('selected');
          window.bookingState = window.bookingState || {};
          window.bookingState.date = cellDateStr;
          const dateInp = document.getElementById('book-date');
          if (dateInp) dateInp.value = cellDateStr;
        });
      }

      container.appendChild(cell);
    }
  }

  // --- PHOTO UPLOAD & INIT LISTENERS ---
  document.addEventListener('DOMContentLoaded', function () {
    // 1. Photo upload handler
    const photoInput = document.getElementById('book-hair-photo');
    if (photoInput) {
      photoInput.addEventListener('change', function (e) {
        const file = e.target.files[0];
        if (file) {
          const reader = new FileReader();
          reader.onload = function (event) {
            const previewImg = document.getElementById('photo-preview-img');
            const previewBox = document.getElementById('photo-preview-box');
            const placeholder = document.getElementById('upload-placeholder');
            if (previewImg) previewImg.src = event.target.result;
            if (previewBox) previewBox.style.display = 'block';
            if (placeholder) placeholder.style.display = 'none';
            window.bookingState = window.bookingState || {};
            window.bookingState.photoAttached = true;
          };
          reader.readAsDataURL(file);
        }
      });
    }

    // 2. AI diagnostic length/history change listeners
    const diagLength = document.getElementById('ai-diag-length');
    const diagHistory = document.getElementById('ai-diag-history');
    if (diagLength) diagLength.addEventListener('change', recalculateBookingAIPrice);
    if (diagHistory) diagHistory.addEventListener('change', recalculateBookingAIPrice);

    // 2b. Card input formatting listeners (Checkout)
    const cardNumInp = document.getElementById('card-number');
    if (cardNumInp) {
      cardNumInp.addEventListener('input', function () {
        const digits = this.value.replace(/\D/g, '').slice(0, 16);
        this.value = digits.replace(/(\d{4})(?=\d)/g, '$1 ');
      });
    }
    const cardExpInp = document.getElementById('card-expiry');
    if (cardExpInp) {
      cardExpInp.addEventListener('input', function () {
        const digits = this.value.replace(/\D/g, '').slice(0, 4);
        if (digits.length > 2) {
          this.value = digits.slice(0, 2) + ' / ' + digits.slice(2);
        } else {
          this.value = digits;
        }
      });
    }

    // Initialize default booking prices & checkout summary on load
    if (document.querySelector('.booking-wizard-card')) {
      initBookingStateDefaults();
      recalculateBookingAIPrice();
    }

    // 3. Date input sync
    const dateInput = document.getElementById('book-date');
    if (dateInput) {
      dateInput.value = '2026-11-21';
      dateInput.min = '2026-11-21';
      dateInput.max = '2026-12-31';
      dateInput.addEventListener('change', function () {
        window.bookingState = window.bookingState || {};
        window.bookingState.date = this.value;
        const d = new Date(this.value);
        if (!isNaN(d.getTime())) {
          calYear = d.getFullYear();
          calMonth = d.getMonth();
          renderYearEndCalendar();
        }
      });
    }

    // 4. Initialize year-end calendar
    renderYearEndCalendar();

    const prevMonthBtn = document.getElementById('cal-prev-month');
    const nextMonthBtn = document.getElementById('cal-next-month');

    if (prevMonthBtn && nextMonthBtn) {
      prevMonthBtn.addEventListener('click', () => {
        // Can only go back to November 2026
        if (calYear === 2026 && calMonth > 10) {
          calMonth--;
          renderYearEndCalendar();
        }
      });

      nextMonthBtn.addEventListener('click', () => {
        // Can only go forward up to December 2026
        if (calYear === 2026 && calMonth < 11) {
          calMonth++;
          renderYearEndCalendar();
        }
      });
    }

    // 4.5 Transparent Hero Navbar Scroll State
    const mainNavbar = document.getElementById('navbar');
    if (mainNavbar && document.body.classList.contains('has-transparent-hero')) {
      const syncNavbarScroll = () => {
        mainNavbar.classList.toggle('is-scrolled', window.scrollY > 36);
      };
      window.addEventListener('scroll', syncNavbarScroll, { passive: true });
      syncNavbarScroll();
    }

    // 5. Testimonials Carousel (Auto-Slide every 3s + Looping + Progress Bar)
    const testiTrack = document.getElementById('testi-track');
    const testiPrev = document.getElementById('testi-prev');
    const testiNext = document.getElementById('testi-next');
    const testiThumb = document.getElementById('testi-progress-thumb');

    if (testiTrack) {
      let autoSlideTimer = null;

      const getStepSize = () => {
        const firstSlide = testiTrack.querySelector('.testi-slide');
        if (!firstSlide) return 360;
        const styles = window.getComputedStyle(testiTrack);
        const gap = parseFloat(styles.columnGap || styles.gap || '24') || 24;
        return firstSlide.offsetWidth + gap;
      };

      const updateProgress = () => {
        if (!testiThumb) return;
        const maxScroll = Math.max(1, testiTrack.scrollWidth - testiTrack.clientWidth);
        const ratio = Math.min(1, Math.max(0, testiTrack.scrollLeft / maxScroll));
        const trackWidth = testiThumb.parentElement ? testiThumb.parentElement.clientWidth : 200;
        const thumbW = Math.max(44, Math.round(trackWidth * (testiTrack.clientWidth / Math.max(testiTrack.clientWidth, testiTrack.scrollWidth))));
        testiThumb.style.width = `${thumbW}px`;
        testiThumb.style.transform = `translateX(${Math.round(ratio * (trackWidth - thumbW))}px)`;
      };

      const slideNext = () => {
        const maxScroll = testiTrack.scrollWidth - testiTrack.clientWidth;
        if (maxScroll <= 4 || testiTrack.scrollLeft >= maxScroll - 8) {
          testiTrack.scrollTo({ left: 0, behavior: 'smooth' });
        } else {
          testiTrack.scrollBy({ left: getStepSize(), behavior: 'smooth' });
        }
      };

      const slidePrev = () => {
        const maxScroll = testiTrack.scrollWidth - testiTrack.clientWidth;
        if (testiTrack.scrollLeft <= 8) {
          testiTrack.scrollTo({ left: Math.max(0, maxScroll), behavior: 'smooth' });
        } else {
          testiTrack.scrollBy({ left: -getStepSize(), behavior: 'smooth' });
        }
      };

      const startAutoSlide = () => {
        clearInterval(autoSlideTimer);
        autoSlideTimer = setInterval(slideNext, 3000);
      };

      const stopAutoSlide = () => {
        clearInterval(autoSlideTimer);
      };

      if (testiPrev) {
        testiPrev.addEventListener('click', () => {
          slidePrev();
          startAutoSlide();
        });
      }

      if (testiNext) {
        testiNext.addEventListener('click', () => {
          slideNext();
          startAutoSlide();
        });
      }

      testiTrack.addEventListener('scroll', updateProgress, { passive: true });
      testiTrack.addEventListener('mouseenter', stopAutoSlide);
      testiTrack.addEventListener('mouseleave', startAutoSlide);
      testiTrack.addEventListener('focusin', stopAutoSlide);
      testiTrack.addEventListener('focusout', startAutoSlide);
      window.addEventListener('resize', updateProgress);

      updateProgress();
      startAutoSlide();
    }

    // 6. Gallery Lookbook Filter Tabs, Pagination (1/2) & 2-Column Spotlight Slider
    const lookbookGrid = document.getElementById('gallery-lookbook-grid');
    const lookbookPagerPrev = document.getElementById('gallery-page-prev');
    const lookbookPagerNext = document.getElementById('gallery-page-next');
    const lookbookIndicator = document.getElementById('gallery-page-indicator');
    const spotlightTrack = document.getElementById('gallery-spotlight-track');
    const spotlightPrev = document.getElementById('spotlight-prev');
    const spotlightNext = document.getElementById('spotlight-next');

    if (lookbookGrid) {
      let currentFilter = 'all';
      let currentIndex = 0;

      const getVisibleCount = () => (window.innerWidth >= 960 ? 4 : 2);

      const updateLookbookPosition = () => {
        const allItems = Array.from(lookbookGrid.querySelectorAll('.gallery-ed-item'));
        const matching = allItems.filter(item => currentFilter === 'all' || item.getAttribute('data-filter-cat') === currentFilter);
        const visibleCount = getVisibleCount();
        const totalSteps = Math.max(1, matching.length - visibleCount + 1);

        if (currentIndex >= totalSteps) currentIndex = 0;
        if (currentIndex < 0) currentIndex = totalSteps - 1;

        const firstVisible = matching[0];
        const styles = window.getComputedStyle(lookbookGrid);
        const gap = parseFloat(styles.columnGap || styles.gap || '20') || 20;
        const stepPx = firstVisible ? firstVisible.offsetWidth + gap : 0;

        lookbookGrid.style.transform = `translateX(-${Math.round(currentIndex * stepPx)}px)`;

        if (lookbookIndicator) {
          lookbookIndicator.textContent = `${currentIndex + 1} / ${totalSteps}`;
        }
      };

      const applyLookbookFilter = () => {
        const allItems = Array.from(lookbookGrid.querySelectorAll('.gallery-ed-item'));
        allItems.forEach(item => {
          const match = currentFilter === 'all' || item.getAttribute('data-filter-cat') === currentFilter;
          item.style.display = match ? 'flex' : 'none';
        });
        currentIndex = 0;
        updateLookbookPosition();
      };

      document.querySelectorAll('.gallery-chip[data-filter]').forEach(chip => {
        chip.addEventListener('click', function () {
          document.querySelectorAll('.gallery-chip[data-filter]').forEach(c => c.classList.remove('active'));
          this.classList.add('active');
          currentFilter = this.getAttribute('data-filter') || 'all';
          applyLookbookFilter();
        });
      });

      if (lookbookPagerPrev) {
        lookbookPagerPrev.addEventListener('click', () => {
          currentIndex--;
          updateLookbookPosition();
        });
      }

      if (lookbookPagerNext) {
        lookbookPagerNext.addEventListener('click', () => {
          currentIndex++;
          updateLookbookPosition();
        });
      }

      window.addEventListener('resize', updateLookbookPosition);
      applyLookbookFilter();
    }

    if (spotlightTrack && spotlightPrev && spotlightNext) {
      const getSpotlightStep = () => {
        const card = spotlightTrack.querySelector('.gallery-spotlight-card');
        if (!card) return 400;
        return card.offsetWidth + 24;
      };

      spotlightPrev.addEventListener('click', () => {
        if (spotlightTrack.scrollLeft <= 8) {
          spotlightTrack.scrollTo({ left: spotlightTrack.scrollWidth, behavior: 'smooth' });
        } else {
          spotlightTrack.scrollBy({ left: -getSpotlightStep(), behavior: 'smooth' });
        }
      });

      spotlightNext.addEventListener('click', () => {
        if (spotlightTrack.scrollLeft + spotlightTrack.clientWidth >= spotlightTrack.scrollWidth - 8) {
          spotlightTrack.scrollTo({ left: 0, behavior: 'smooth' });
        } else {
          spotlightTrack.scrollBy({ left: getSpotlightStep(), behavior: 'smooth' });
        }
      });
    }

    // 7.5 Promo S&K Manual-Close Popup Modal (index.html & promo.html)
    if (document.querySelector('[data-promo-sk]')) {
      let skOverlay = document.getElementById('promo-sk-modal');
      if (!skOverlay) {
        skOverlay = document.createElement('div');
        skOverlay.id = 'promo-sk-modal';
        skOverlay.className = 'promo-sk-overlay';
        skOverlay.setAttribute('role', 'dialog');
        skOverlay.setAttribute('aria-modal', 'true');
        skOverlay.innerHTML = `
          <div class="promo-sk-dialog">
            <div class="promo-sk-head">
              <div>
                <span class="section-tag" style="margin-bottom: 0.25rem; display: inline-block;">Syarat &amp; Ketentuan Promo</span>
                <h3 id="promo-sk-title" style="font-family: var(--font-display); font-size: 1.3rem; color: var(--text-primary); margin: 0;"></h3>
              </div>
              <button type="button" class="promo-sk-close" id="promo-sk-close-x" aria-label="Tutup Syarat dan Ketentuan">
                <i class="fa-solid fa-xmark"></i>
              </button>
            </div>
            <div style="font-size: 0.82rem; color: var(--text-muted); margin-bottom: 0.35rem;">
              Layanan: <strong id="promo-sk-service" style="color: var(--text-primary);"></strong> · Kode: <strong id="promo-sk-code" style="color: var(--accent);"></strong>
            </div>
            <ul class="promo-sk-list" id="promo-sk-list"></ul>
            <button type="button" class="btn btn-primary" id="promo-sk-close-btn" style="width: 100%;">Tutup Keterangan</button>
          </div>
        `;
        document.body.appendChild(skOverlay);
      }

      const closeSkModal = () => {
        skOverlay.classList.remove('is-open');
        document.body.style.overflow = '';
      };

      document.getElementById('promo-sk-close-x')?.addEventListener('click', closeSkModal);
      document.getElementById('promo-sk-close-btn')?.addEventListener('click', closeSkModal);

      document.querySelectorAll('[data-promo-sk]').forEach(btn => {
        btn.addEventListener('click', () => {
          const title = btn.getAttribute('data-sk-title') || 'Syarat & Ketentuan';
          const code = btn.getAttribute('data-sk-code') || '-';
          const service = btn.getAttribute('data-sk-service') || '-';
          const termsRaw = btn.getAttribute('data-sk-terms') || '';
          const terms = termsRaw.split('|').map(t => t.trim()).filter(Boolean);

          const titleEl = document.getElementById('promo-sk-title');
          const codeEl = document.getElementById('promo-sk-code');
          const serviceEl = document.getElementById('promo-sk-service');
          const listEl = document.getElementById('promo-sk-list');

          if (titleEl) titleEl.textContent = title;
          if (codeEl) codeEl.textContent = code;
          if (serviceEl) serviceEl.textContent = service;
          if (listEl) {
            listEl.innerHTML = terms.map(t => `<li>${t}</li>`).join('');
          }

          skOverlay.classList.add('is-open');
          document.body.style.overflow = 'hidden';
        });
      });
    }

    // 7. Coupon Code Copy Quick Action
    document.querySelectorAll('.promo-coupon-box').forEach(box => {
      box.style.cursor = 'pointer';
      box.title = 'Klik untuk salin kode voucher';
      box.addEventListener('click', function (e) {
        const codeEl = this.querySelector('.promo-coupon-code');
        if (codeEl) {
          const code = codeEl.textContent.trim();
          navigator.clipboard?.writeText(code).then(() => {
            showBrunetteToast(`Kode promo ${code} berhasil disalin.`, 'success', 3500);
            const btnEl = this.querySelector('.btn-copy-action');
            if (btnEl) {
              const textEl = btnEl.querySelector('.copy-btn-text');
              const iconEl = btnEl.querySelector('i');
              btnEl.classList.add('copied');
              if (textEl) textEl.textContent = 'Tersalin!';
              if (iconEl) iconEl.className = 'fa-solid fa-check';

              setTimeout(() => {
                btnEl.classList.remove('copied');
                if (textEl) textEl.textContent = 'Salin';
                if (iconEl) iconEl.className = 'fa-regular fa-copy';
              }, 2200);
            }

            const originalLabel = this.querySelector('.promo-coupon-label');
            if (originalLabel) {
              const oldText = originalLabel.textContent;
              originalLabel.textContent = 'Kode Disalin!';
              originalLabel.style.color = 'var(--accent)';
              setTimeout(() => {
                originalLabel.textContent = oldText;
                originalLabel.style.color = '';
              }, 2200);
            }
          });
        }
      });
    });

    // 8. Pre-select Booking from Portfolio Gallery URL Parameters (booking.html)
    if (window.location.pathname.includes('booking.html') || document.querySelector('.booking-wizard-card')) {
      const urlParams = new URLSearchParams(window.location.search);
      const galleryRef = urlParams.get('ref');
      const styleTitle = urlParams.get('styleTitle');
      const serviceParam = urlParams.get('service');
      const stylistParam = urlParams.get('stylist');
      const priceParam = urlParams.get('price');

      if (galleryRef === 'gallery' && (serviceParam || styleTitle)) {
        if (serviceParam) {
          const serviceCards = document.querySelectorAll('.service-select-card');
          serviceCards.forEach(c => {
            const cardName = c.getAttribute('data-name') || '';
            if (cardName.toLowerCase().includes(serviceParam.toLowerCase()) || serviceParam.toLowerCase().includes(cardName.toLowerCase())) {
              serviceCards.forEach(sc => { sc.classList.remove('selected'); sc.setAttribute('aria-pressed', 'false'); });
              c.classList.add('selected');
              c.setAttribute('aria-pressed', 'true');
              initBookingStateDefaults();
              window.bookingState.treatment = cardName;
              window.bookingState.basePriceNum = parseInt(c.getAttribute('data-base-price') || '1450000', 10);
              window.bookingState.duration = c.getAttribute('data-duration') || '2 jam';
            }
          });
        }

        if (stylistParam) {
          const stylistCards = document.querySelectorAll('.stylist-select-card');
          stylistCards.forEach(c => {
            const cardStylist = c.getAttribute('data-stylist') || '';
            if (cardStylist.toLowerCase().includes(stylistParam.toLowerCase())) {
              stylistCards.forEach(sc => { sc.classList.remove('selected'); sc.setAttribute('aria-pressed', 'false'); });
              c.classList.add('selected');
              c.setAttribute('aria-pressed', 'true');
              initBookingStateDefaults();
              window.bookingState.stylist = cardStylist;
            }
          });
        }
        recalculateBookingAIPrice();

        const wizardCard = document.querySelector('.booking-wizard-card');
        if (wizardCard && !document.getElementById('gallery-ref-banner')) {
          const banner = document.createElement('div');
          banner.id = 'gallery-ref-banner';
          banner.className = 'gallery-ref-banner';
          banner.innerHTML = `
            <div class="gallery-ref-banner-content">
              <div>
                <strong>Referensi Portofolio Terpilih: ${styleTitle || serviceParam}</strong>
                <p>Layanan (${serviceParam || ''}) dan Artis (${stylistParam || 'Artistic Team'}) telah dipilihkan otomatis. Anda tetap bebas memilih stylist lain atau opsi konsultasi. Estimasi: ${priceParam || '-'}</p>
              </div>
            </div>
            <button type="button" class="banner-close" onclick="this.parentElement.remove()" aria-label="Tutup Notifikasi">
              <i class="fa-solid fa-xmark"></i>
            </button>
          `;
          wizardCard.insertBefore(banner, wizardCard.firstChild);
        }
      }

      // Handle pre-filled promo voucher from promo.html
      const promoCode = urlParams.get('promo');
      if (promoCode) {
        const wizardCard = document.querySelector('.booking-wizard-card');
        if (wizardCard && !document.getElementById('promo-ref-banner')) {
          const banner = document.createElement('div');
          banner.id = 'promo-ref-banner';
          banner.className = 'gallery-ref-banner';
          banner.innerHTML = `
            <div class="gallery-ref-banner-content">
              <div>
                <strong>Voucher Promo Aktif: ${promoCode}</strong>
                <p>Kupon promo telah dikaitkan dengan sesi booking Anda. Diskon/benefit otomatis diterapkan saat konfirmasi kedatangan.</p>
              </div>
            </div>
            <button type="button" class="banner-close" onclick="this.parentElement.remove()" aria-label="Tutup Notifikasi">
              <i class="fa-solid fa-xmark"></i>
            </button>
          `;
          wizardCard.insertBefore(banner, wizardCard.firstChild);
        }
      }

      // Handle pre-filled date, time, location & stylist from schedule.html
      const locParam = urlParams.get('location');
      const dateParam = urlParams.get('date');
      const timeParam = urlParams.get('time');
      if (locParam || dateParam || timeParam || (!galleryRef && stylistParam)) {
        initBookingStateDefaults();

        if (locParam) {
          const targetLocId = locParam.toLowerCase().includes('sigura') ? 'loc-sigura-card' : 'loc-kedawung-card';
          const targetLocCard = document.getElementById(targetLocId);
          if (targetLocCard) targetLocCard.click();
        }

        if (stylistParam && !galleryRef) {
          const stylistCards = document.querySelectorAll('.stylist-select-card');
          stylistCards.forEach(c => {
            const cardStylist = c.getAttribute('data-stylist') || '';
            if (cardStylist.toLowerCase().includes(stylistParam.toLowerCase())) {
              c.click();
            }
          });
        }

        if (dateParam) {
          const bookDateEl = document.getElementById('book-date');
          if (bookDateEl) bookDateEl.value = dateParam;
          window.bookingState.date = dateParam;
        }

        if (timeParam) {
          const normalizedTime = timeParam.includes('WIB') ? timeParam : `${timeParam} WIB`;
          const matchingSlotBtn = document.querySelector(`.time-slot-btn[data-time="${normalizedTime}"]`);
          if (matchingSlotBtn) {
            matchingSlotBtn.click();
          } else {
            window.bookingState.time = normalizedTime;
          }
        }

        updateCheckoutCalculations();

        const wizardCard = document.querySelector('.booking-wizard-card');
        if (wizardCard && (dateParam || timeParam) && !document.getElementById('schedule-ref-banner')) {
          const banner = document.createElement('div');
          banner.id = 'schedule-ref-banner';
          banner.className = 'gallery-ref-banner';
          banner.innerHTML = `
            <div class="gallery-ref-banner-content">
              <div>
                <strong>Sesi Jadwal Terpilih: ${dateParam || ''}${timeParam ? ' · ' + timeParam + ' WIB' : ''}${stylistParam ? ' · ' + stylistParam : ''}</strong>
                <p>Cabang, tanggal, dan jam kedatangan telah diisi otomatis dari halaman jadwal. Lanjutkan memilih layanan untuk menyelesaikan reservasi.</p>
              </div>
            </div>
            <button type="button" class="banner-close" onclick="this.parentElement.remove()" aria-label="Tutup Notifikasi">
              <i class="fa-solid fa-xmark"></i>
            </button>
          `;
          wizardCard.insertBefore(banner, wizardCard.firstChild);
        }
      }

      // Handle pre-filled look from color-studio.html
      const studioRef = urlParams.get('ref');
      const studioColor = urlParams.get('color');
      const studioStyle = urlParams.get('style');
      const studioFormula = urlParams.get('formula');
      if (studioRef === 'color-studio' && studioColor) {
        const wizardCard = document.querySelector('.booking-wizard-card');
        if (wizardCard && !document.getElementById('studio-ref-banner')) {
          const banner = document.createElement('div');
          banner.id = 'studio-ref-banner';
          banner.className = 'gallery-ref-banner';
          banner.style.borderColor = 'var(--accent)';
          banner.innerHTML = `
            <div class="gallery-ref-banner-content">
              <div>
                <strong>Simulasi Color Studio: ${studioColor} (${studioStyle || 'Bespoke Hairstyle'})</strong>
                <p>Formula rujukan: ${studioFormula || 'Bespoke Mix'}. Preferensi warna ini telah disimpan sebagai catatan rujukan awal untuk sesi konsultasi Anda dengan Colorist.</p>
              </div>
            </div>
            <button type="button" class="banner-close" onclick="this.parentElement.remove()" aria-label="Tutup Notifikasi">
              <i class="fa-solid fa-xmark"></i>
            </button>
          `;
          wizardCard.insertBefore(banner, wizardCard.firstChild);
        }
      }
    }
  });

  // --- GUEST-FIRST AUTH STATE & DYNAMIC NAVIGATION CONTROLLER ---
  function initAuthStateAndNav() {
    const sessionRaw = localStorage.getItem('brunette_client_session');
    let currentUser = null;
    if (sessionRaw) {
      try {
        currentUser = JSON.parse(sessionRaw);
      } catch (e) {
        currentUser = null;
      }
    }

    // Dynamic right-side Nav Action (Login vs Profil)
    const userBtn = document.querySelector('.nav-actions a[href="account.html"], .nav-actions a[href="auth.html"]');
    if (userBtn) {
      if (currentUser && currentUser.name) {
        userBtn.href = 'account.html';
        userBtn.title = 'Profil Klien';
        userBtn.innerHTML = '<span>Profil</span>';
      } else {
        userBtn.href = 'auth.html';
        userBtn.title = 'Masuk Akun';
        userBtn.innerHTML = '<span>Login</span>';
      }
    }

    // Prefill booking contact fields if user is authenticated
    if (currentUser) {
      const bookNameInp = document.getElementById('book-name');
      const bookPhoneInp = document.getElementById('book-phone');
      const bookEmailInp = document.getElementById('book-email');
      if (bookNameInp && !bookNameInp.value && currentUser.name) bookNameInp.value = currentUser.name;
      if (bookPhoneInp && !bookPhoneInp.value && currentUser.phone) bookPhoneInp.value = currentUser.phone;
      if (bookEmailInp && !bookEmailInp.value && currentUser.email) bookEmailInp.value = currentUser.email;
    }

    // Intercept Booking Triggers for Guests
    if (!currentUser) {
      // If guest enters booking.html directly, intercept and gate to login
      if (window.location.pathname.endsWith('booking.html')) {
        const fullDest = window.location.pathname + window.location.search;
        sessionStorage.setItem('redirectAfterLogin', fullDest);
        window.location.href = `auth.html?redirect=booking&prompt=login_required`;
        return;
      }

      // Intercept clicks on links pointing to booking.html or schedule.html
      document.addEventListener('click', function (e) {
        const targetLink = e.target.closest('a[href*="booking.html"], a[href*="schedule.html"]');
        if (targetLink) {
          const href = targetLink.getAttribute('href');
          // If it's booking or schedule, gate guest to login
          if (href && (href.includes('booking.html') || href.includes('schedule.html'))) {
            e.preventDefault();
            sessionStorage.setItem('redirectAfterLogin', href);
            window.location.href = `auth.html?redirect=booking&prompt=login_required`;
          }
        }
      });
    }

    // Drawer Accordion Toggle for Explore / Studio
    const accordionTriggers = document.querySelectorAll('.drawer-accordion-trigger');
    accordionTriggers.forEach(trig => {
      trig.addEventListener('click', function () {
        const parent = trig.closest('.drawer-accordion');
        if (parent) {
          parent.classList.toggle('open');
        }
      });
    });

    // Render Dynamic Reviews in landing page testimonials if present
    renderDynamicCustomerReviews();

    // Dynamic Moving Navbar Active Underline
    initNavbarActiveUnderline();
  }

  function initNavbarActiveUnderline() {
    const navMenu = document.querySelector('.nav-menu');
    if (!navMenu) return;

    const navLinks = Array.from(navMenu.querySelectorAll('.nav-link'));
    const dropdownTrigger = navMenu.querySelector('.nav-dropdown-trigger');
    const dropdownParent = navMenu.querySelector('.nav-dropdown');
    const dropdownItems = Array.from(navMenu.querySelectorAll('.nav-dropdown-item'));
    const drawerLinks = Array.from(document.querySelectorAll('.drawer-nav-link'));

    let indicator = navMenu.querySelector('.nav-sliding-indicator');
    if (!indicator) {
      indicator = document.createElement('li');
      indicator.className = 'nav-sliding-indicator';
      indicator.setAttribute('aria-hidden', 'true');
      navMenu.appendChild(indicator);
    }
    navMenu.classList.add('has-sliding-indicator');

    function moveIndicatorTo(targetEl) {
      if (!targetEl || getComputedStyle(navMenu).display === 'none') {
        indicator.style.opacity = '0';
        return;
      }
      const menuRect = navMenu.getBoundingClientRect();
      const targetRect = targetEl.getBoundingClientRect();
      if (targetRect.width === 0) {
        indicator.style.opacity = '0';
        return;
      }
      const offsetX = targetRect.left - menuRect.left;
      const offsetBottom = menuRect.bottom - targetRect.bottom - 4;
      indicator.style.width = `${targetRect.width}px`;
      indicator.style.bottom = `${offsetBottom}px`;
      indicator.style.transform = `translateX(${offsetX}px)`;
      indicator.style.opacity = '1';
    }

    function setActiveKey(key) {
      navLinks.forEach(link => link.classList.remove('active'));
      if (dropdownTrigger) dropdownTrigger.classList.remove('active');
      if (dropdownParent) dropdownParent.classList.remove('active');
      dropdownItems.forEach(item => item.classList.remove('active'));
      drawerLinks.forEach(link => link.classList.remove('active'));

      let activeDesktopEl = null;

      if (key === 'home') {
        activeDesktopEl = navLinks.find(l => {
          const h = l.getAttribute('href') || '';
          return h === '#' || h === 'index.html';
        });
      } else if (key === 'about' || key === 'pricelist' || key === 'location') {
        activeDesktopEl = navLinks.find(l => (l.getAttribute('href') || '').includes('#' + key));
      } else if (key === 'schedule') {
        activeDesktopEl = navLinks.find(l => (l.getAttribute('href') || '').includes('schedule.html'));
      } else if (key === 'gallery' || key === 'promo') {
        activeDesktopEl = dropdownTrigger;
        if (dropdownParent) dropdownParent.classList.add('active');
        const subItem = dropdownItems.find(i => (i.getAttribute('href') || '').includes(key + '.html'));
        if (subItem) subItem.classList.add('active');
      }

      if (activeDesktopEl) {
        activeDesktopEl.classList.add('active');
      }
      moveIndicatorTo(activeDesktopEl);

      // Sync mobile drawer active link
      drawerLinks.forEach(link => {
        const h = link.getAttribute('href') || '';
        if (
          (key === 'home' && (h === '#' || h === 'index.html')) ||
          ((key === 'about' || key === 'pricelist' || key === 'location') && h.includes('#' + key)) ||
          (key === 'schedule' && h.includes('schedule.html')) ||
          ((key === 'gallery' || key === 'promo') && h.includes(key + '.html'))
        ) {
          link.classList.add('active');
        }
      });
    }

    const path = window.location.pathname.toLowerCase();
    const pageName = path.split('/').pop() || 'index.html';

    if (pageName === 'schedule.html') {
      setActiveKey('schedule');
    } else if (pageName === 'gallery.html') {
      setActiveKey('gallery');
    } else if (pageName === 'promo.html') {
      setActiveKey('promo');
    } else if (pageName === 'index.html' || pageName === '') {
      const sectionIds = ['about', 'pricelist', 'location'];
      let manualLockUntil = 0;

      function detectScrollSection() {
        if (Date.now() < manualLockUntil) return;
        const navbar = document.getElementById('navbar');
        const offset = (navbar ? navbar.offsetHeight : 80) + 120;
        const scrollPos = window.scrollY + offset;

        let currentKey = 'home';
        sectionIds.forEach(id => {
          const sec = document.getElementById(id);
          if (sec && scrollPos >= sec.offsetTop) {
            currentKey = id;
          }
        });

        // Highlight Lokasi when scrolled to the bottom of the page
        if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40 && document.getElementById('location')) {
          currentKey = 'location';
        }
        setActiveKey(currentKey);
      }

      // Initial state (respect URL hash if present)
      const initialHash = (window.location.hash || '').replace('#', '');
      if (sectionIds.includes(initialHash)) {
        manualLockUntil = Date.now() + 700;
        setActiveKey(initialHash);
      } else {
        detectScrollSection();
      }

      // Update immediately when clicking in-page nav links
      navLinks.forEach(link => {
        link.addEventListener('click', () => {
          const href = link.getAttribute('href') || '';
          if (href === '#' || href === 'index.html') {
            manualLockUntil = Date.now() + 700;
            setActiveKey('home');
          } else {
            const matched = sectionIds.find(id => href.includes('#' + id));
            if (matched) {
              manualLockUntil = Date.now() + 700;
              setActiveKey(matched);
            }
          }
        });
      });

      window.addEventListener('scroll', detectScrollSection, { passive: true });
      window.addEventListener('hashchange', () => {
        const h = (window.location.hash || '').replace('#', '');
        if (sectionIds.includes(h)) {
          manualLockUntil = Date.now() + 700;
          setActiveKey(h);
        } else if (!h) {
          setActiveKey('home');
        }
      });
    } else {
      // Other pages (booking.html, account.html, color-studio.html)
      setActiveKey(null);
    }

    // Re-align sliding underline on resize or font load
    window.addEventListener('resize', () => {
      const currentActive = navMenu.querySelector('.nav-link.active, .nav-dropdown-trigger.active');
      moveIndicatorTo(currentActive);
    });
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        const currentActive = navMenu.querySelector('.nav-link.active, .nav-dropdown-trigger.active');
        moveIndicatorTo(currentActive);
      });
    }
  }

  // Dynamic Customer Reviews Renderer
  function renderDynamicCustomerReviews() {
    const track = document.getElementById('testi-track');
    if (!track) return;

    try {
      const storedReviews = JSON.parse(localStorage.getItem('brunette_customer_reviews') || '[]');
      if (storedReviews && storedReviews.length > 0) {
        // Prepend user reviews to the front of testimonial track
        storedReviews.forEach((rev, idx) => {
          const slide = document.createElement('article');
          slide.className = 'testi-slide';
          const bgMod = idx % 2 === 0 ? 'testi-card-visual--terracotta' : 'testi-card-visual--honey';
          const visualInner = rev.photo
            ? `<img src="${rev.photo}" alt="Foto Hasil Rambut Klien">`
            : `<div class="testi-portrait-initial">${(rev.author || 'K').charAt(0)}</div>`;
          slide.innerHTML = `
            <div class="testi-card-visual ${bgMod}">
              <div class="testi-portrait-oval">${visualInner}</div>
              <svg class="testi-torn-edge" viewBox="0 0 24 300" preserveAspectRatio="none" aria-hidden="true">
                <path d="M24,0 L24,300 L8,300 C5,286 15,274 10,259 C4,244 17,232 9,215 C3,199 16,184 11,168 C5,152 18,138 9,122 C2,107 15,92 10,76 C4,60 17,45 8,29 C3,16 12,8 8,0 Z"/>
              </svg>
            </div>
            <div class="testi-card-body">
              <div>
                <div class="testi-card-top-row">
                  <div class="testi-quote-mark" aria-hidden="true">“</div>
                  <div class="testi-stars" aria-label="Rating ${rev.stars || 5} dari 5">
                    ${Array(rev.stars || 5).fill('<i class="fa-solid fa-star"></i>').join('')}
                  </div>
                </div>
                <p class="testimonial-text">${rev.text}</p>
              </div>
              <div class="testi-author-meta">
                <div class="client-name">${rev.author}</div>
                <div class="client-treatment">${rev.treatment} · Verified Visit</div>
              </div>
            </div>
          `;
          track.insertBefore(slide, track.firstChild);
        });
      }
    } catch (e) {}
  }

  // --- GLOBAL TOAST / ALERT SYSTEM ---
  const TOAST_META = {
    success: { title: 'Berhasil', icon: 'fa-solid fa-circle-check' },
    warning: { title: 'Peringatan', icon: 'fa-solid fa-triangle-exclamation' },
    error: { title: 'Terjadi Kesalahan', icon: 'fa-solid fa-circle-exclamation' },
    info: { title: 'Informasi Studio', icon: 'fa-solid fa-circle-info' }
  };

  function showBrunetteToast(message, type = 'info', duration = 4000) {
    if (!document.body || !message) return;
    const tone = TOAST_META[type] ? type : 'info';
    const meta = TOAST_META[tone];
    const safeDuration = Math.max(3000, Math.min(5000, Number(duration) || 4000));

    let stack = document.getElementById('brunette-toast-stack');
    if (!stack) {
      stack = document.createElement('div');
      stack.id = 'brunette-toast-stack';
      stack.className = 'brunette-toast-stack';
      stack.setAttribute('aria-live', 'polite');
      stack.setAttribute('aria-atomic', 'false');
      document.body.appendChild(stack);
    }

    // Keep maximum 3 concurrent notifications
    while (stack.children.length >= 3) {
      stack.firstElementChild.remove();
    }

    const toast = document.createElement('div');
    toast.className = `brunette-toast brunette-toast--${tone}`;
    toast.setAttribute('role', tone === 'error' || tone === 'warning' ? 'alert' : 'status');
    toast.style.setProperty('--toast-duration', `${safeDuration}ms`);

    const iconWrap = document.createElement('span');
    iconWrap.className = 'brunette-toast-icon';
    iconWrap.innerHTML = `<i class="${meta.icon}" aria-hidden="true"></i>`;

    const bodyWrap = document.createElement('div');
    bodyWrap.className = 'brunette-toast-body';
    const titleEl = document.createElement('span');
    titleEl.className = 'brunette-toast-title';
    titleEl.textContent = meta.title;
    const msgEl = document.createElement('p');
    msgEl.className = 'brunette-toast-msg';
    msgEl.textContent = message;
    bodyWrap.appendChild(titleEl);
    bodyWrap.appendChild(msgEl);

    const closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'brunette-toast-close';
    closeBtn.setAttribute('aria-label', 'Tutup notifikasi');
    closeBtn.innerHTML = '<i class="fa-solid fa-xmark" aria-hidden="true"></i>';

    const progressEl = document.createElement('div');
    progressEl.className = 'brunette-toast-progress';

    toast.appendChild(iconWrap);
    toast.appendChild(bodyWrap);
    toast.appendChild(closeBtn);
    toast.appendChild(progressEl);
    stack.appendChild(toast);

    requestAnimationFrame(() => toast.classList.add('is-open'));

    let remainingMs = safeDuration;
    let startedAt = Date.now();
    let dismissTimer = null;
    let dismissed = false;

    const dismiss = () => {
      if (dismissed) return;
      dismissed = true;
      clearTimeout(dismissTimer);
      toast.classList.remove('is-open');
      toast.classList.add('is-leaving');
      setTimeout(() => toast.remove(), 280);
    };

    const scheduleDismiss = (ms) => {
      startedAt = Date.now();
      dismissTimer = setTimeout(dismiss, ms);
    };

    scheduleDismiss(remainingMs);
    toast.addEventListener('mouseenter', () => {
      clearTimeout(dismissTimer);
      remainingMs = Math.max(400, remainingMs - (Date.now() - startedAt));
    });
    toast.addEventListener('mouseleave', () => {
      if (!dismissed) scheduleDismiss(remainingMs);
    });
    closeBtn.addEventListener('click', dismiss);
  }

  window.BrunetteToast = {
    show: showBrunetteToast,
    success: (msg, dur) => showBrunetteToast(msg, 'success', dur),
    warning: (msg, dur) => showBrunetteToast(msg, 'warning', dur),
    error: (msg, dur) => showBrunetteToast(msg, 'error', dur),
    info: (msg, dur) => showBrunetteToast(msg, 'info', dur)
  };
  if (!window.showToast) window.showToast = showBrunetteToast;

  // --- CUSTOM EDITORIAL CONFIRM / PROMPT / ALERT POP-UP ---
  function openCustomDialog(opts) {
    return new Promise((resolve) => {
      if (!document.body) {
        resolve(opts.mode === 'prompt' ? null : false);
        return;
      }

      const mode = opts.mode || 'confirm';
      const existing = document.getElementById('brunette-custom-dialog');
      if (existing) existing.remove();

      const backdrop = document.createElement('div');
      backdrop.id = 'brunette-custom-dialog';
      backdrop.className = 'welcome-modal-backdrop';
      backdrop.setAttribute('role', 'dialog');
      backdrop.setAttribute('aria-modal', 'true');
      backdrop.setAttribute('aria-labelledby', 'brunette-dialog-title');

      const confirmClass = opts.danger ? 'btn btn-danger-soft' : 'btn btn-primary';
      const showCancel = mode !== 'alert';

      backdrop.innerHTML = `
        <div class="welcome-modal-card">
          <button type="button" class="welcome-modal-close" aria-label="Tutup dialog">
            <i class="fa-solid fa-xmark" aria-hidden="true"></i>
          </button>
          <span class="welcome-modal-eyebrow">${opts.eyebrow || 'Konfirmasi Studio'}</span>
          <h2 class="welcome-modal-title" id="brunette-dialog-title"></h2>
          <p class="welcome-modal-desc" id="brunette-dialog-msg"></p>
          ${mode === 'prompt' ? '<input type="text" class="dialog-modal-input" id="brunette-dialog-input">' : ''}
          <div class="welcome-modal-actions" style="justify-content: flex-end;">
            ${showCancel ? `<button type="button" class="btn btn-outline" id="brunette-dialog-cancel"></button>` : ''}
            <button type="button" class="${confirmClass}" id="brunette-dialog-confirm"></button>
          </div>
        </div>
      `;

      backdrop.querySelector('#brunette-dialog-title').textContent = opts.title || 'Konfirmasi';
      backdrop.querySelector('#brunette-dialog-msg').textContent = opts.message || '';
      backdrop.querySelector('#brunette-dialog-confirm').textContent = opts.confirmText || 'OK';
      const cancelBtn = backdrop.querySelector('#brunette-dialog-cancel');
      if (cancelBtn) cancelBtn.textContent = opts.cancelText || 'Batal';

      const inputEl = backdrop.querySelector('#brunette-dialog-input');
      if (inputEl) {
        inputEl.value = opts.defaultValue || '';
        inputEl.placeholder = opts.placeholder || '';
      }

      document.body.appendChild(backdrop);
      requestAnimationFrame(() => {
        backdrop.classList.add('is-open');
        if (inputEl) {
          inputEl.focus();
          inputEl.select();
        } else {
          backdrop.querySelector('#brunette-dialog-confirm').focus();
        }
      });

      let settled = false;
      const finish = (value) => {
        if (settled) return;
        settled = true;
        window.removeEventListener('keydown', onKeyDown);
        backdrop.classList.remove('is-open');
        setTimeout(() => backdrop.remove(), 260);
        resolve(value);
      };

      const confirmAction = () => {
        if (mode === 'prompt') {
          const val = (inputEl ? inputEl.value : '').trim();
          finish(val || opts.defaultValue || '');
        } else {
          finish(true);
        }
      };

      const cancelValue = mode === 'prompt' ? null : false;
      const onKeyDown = (e) => {
        if (e.key === 'Escape') {
          finish(cancelValue);
        } else if (e.key === 'Enter' && mode === 'prompt' && document.activeElement === inputEl) {
          e.preventDefault();
          confirmAction();
        }
      };

      window.addEventListener('keydown', onKeyDown);
      backdrop.querySelector('#brunette-dialog-confirm').addEventListener('click', confirmAction);
      if (cancelBtn) cancelBtn.addEventListener('click', () => finish(cancelValue));
      backdrop.querySelector('.welcome-modal-close').addEventListener('click', () => finish(cancelValue));
      backdrop.addEventListener('click', (e) => {
        if (e.target === backdrop) finish(cancelValue);
      });
    });
  }

  window.BrunetteDialog = {
    confirm: (opts) => openCustomDialog({ ...(typeof opts === 'string' ? { message: opts } : opts), mode: 'confirm' }),
    prompt: (opts) => openCustomDialog({ ...(typeof opts === 'string' ? { message: opts } : opts), mode: 'prompt' }),
    alert: (opts) => openCustomDialog({ ...(typeof opts === 'string' ? { message: opts } : opts), mode: 'alert' })
  };

  // --- POST-LOGIN WELCOME MODAL (ONCE PER LOGIN SESSION) ---
  function initLoginWelcomeModal() {
    let pendingRaw = null;
    try {
      pendingRaw = sessionStorage.getItem('brunette_welcome_pending');
    } catch (e) {
      return;
    }
    if (!pendingRaw) return;

    let payload = null;
    try {
      payload = JSON.parse(pendingRaw);
    } catch (e) {
      sessionStorage.removeItem('brunette_welcome_pending');
      return;
    }
    if (!payload || !payload.name) return;

    const sessionKey = String(payload.key || payload.name);
    if (sessionStorage.getItem('brunette_welcome_shown') === sessionKey) {
      sessionStorage.removeItem('brunette_welcome_pending');
      return;
    }

    // Consume pending flag immediately so refreshes never repeat the modal
    sessionStorage.setItem('brunette_welcome_shown', sessionKey);
    sessionStorage.removeItem('brunette_welcome_pending');

    const firstName = payload.name.trim().split(/\s+/)[0] || payload.name;
    const headingText = payload.isNewUser
      ? `Selamat datang, ${payload.name}!`
      : `Selamat datang kembali, ${payload.name}!`;
    const tierLabel = payload.tier || 'Member Studio';

    const backdrop = document.createElement('div');
    backdrop.id = 'brunette-welcome-modal';
    backdrop.className = 'welcome-modal-backdrop';
    backdrop.setAttribute('role', 'dialog');
    backdrop.setAttribute('aria-modal', 'true');
    backdrop.setAttribute('aria-labelledby', 'welcome-modal-heading');

    backdrop.innerHTML = `
      <div class="welcome-modal-card">
        <button type="button" class="welcome-modal-close" aria-label="Tutup sambutan">
          <i class="fa-solid fa-xmark" aria-hidden="true"></i>
        </button>
        <span class="welcome-modal-eyebrow">${tierLabel} · Concierge</span>
        <h2 class="welcome-modal-title" id="welcome-modal-heading"></h2>
        <p class="welcome-modal-desc">
          Senang menyambut Anda kembali, ${firstName}. Jelajahi portofolio warna terbaru atau jadwalkan sesi perawatan pribadi Anda kapan saja.
        </p>
        <div class="welcome-modal-actions">
          <button type="button" class="btn btn-primary" id="welcome-explore-btn">Mulai Jelajahi</button>
          <a href="gallery.html" class="btn btn-outline">Lihat Portofolio</a>
        </div>
      </div>
    `;

    backdrop.querySelector('#welcome-modal-heading').textContent = headingText;
    document.body.appendChild(backdrop);

    const closeBtn = backdrop.querySelector('.welcome-modal-close');
    const exploreBtn = backdrop.querySelector('#welcome-explore-btn');

    const closeModal = () => {
      backdrop.classList.remove('is-open');
      setTimeout(() => backdrop.remove(), 300);
    };

    requestAnimationFrame(() => backdrop.classList.add('is-open'));

    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    if (exploreBtn) {
      exploreBtn.addEventListener('click', closeModal);
    }
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) closeModal();
    });
    window.addEventListener('keydown', function onEsc(e) {
      if (e.key === 'Escape' && document.body.contains(backdrop)) {
        closeModal();
        window.removeEventListener('keydown', onEsc);
      }
    });
  }

  function initOrganicReveal() {
    const targets = document.querySelectorAll(
      '.section-header, .about-grid, .price-card, .staff-card, .gallery-ed-item, .product-tool-card, .promo-featured, .promo-card, .schedule-card, .location-grid, .calendar-month-card, .promo-voucher-card, .membership-card'
    );
    if (!targets.length) return;

    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      targets.forEach(el => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.01, rootMargin: '0px 0px 40px 0px' });

    targets.forEach((el, idx) => {
      el.classList.add('reveal-up');
      el.style.transitionDelay = `${Math.min((idx % 4) * 40, 120)}ms`;
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.98) {
        el.classList.add('is-visible');
      } else {
        observer.observe(el);
      }
    });
  }

  function initEditorialInteractions() {
    // 1. Diagonal-tolerant hover (menu aim) for desktop dropdowns
    document.querySelectorAll('.nav-dropdown').forEach(dropdown => {
      let closeTimer = null;
      dropdown.addEventListener('mouseenter', () => {
        if (closeTimer) clearTimeout(closeTimer);
        dropdown.classList.add('open');
      });
      dropdown.addEventListener('mouseleave', () => {
        closeTimer = setTimeout(() => dropdown.classList.remove('open'), 180);
      });
    });

    // 2. Draggable horizontal carousels / lookbook tracks with inertial feel
    document.querySelectorAll('.gallery-lookbook-track, .is-draggable-track').forEach(track => {
      track.classList.add('is-draggable-track');
      let isDown = false;
      let startX = 0;
      let scrollLeft = 0;

      track.addEventListener('mousedown', (e) => {
        if (e.target.closest('a, button')) return;
        isDown = true;
        track.classList.add('is-dragging');
        startX = e.pageX - track.offsetLeft;
        scrollLeft = track.scrollLeft;
      });
      window.addEventListener('mouseup', () => {
        if (!isDown) return;
        isDown = false;
        track.classList.remove('is-dragging');
      });
      track.addEventListener('mousemove', (e) => {
        if (!isDown) return;
        e.preventDefault();
        const x = e.pageX - track.offsetLeft;
        const walk = (x - startX) * 1.35;
        track.scrollLeft = scrollLeft - walk;
      });
    });

    // 3. Authentic Home Client Notes (persisted in localStorage)
    const homeNotesGrid = document.getElementById('authentic-testimonials-list');
    const homeWriteBtn = document.getElementById('btn-home-write-testimonial');
    const HOME_NOTES_KEY = 'brunette_home_client_notes';

    function renderHomeNotes() {
      if (!homeNotesGrid) return;
      let notes = [];
      try { notes = JSON.parse(localStorage.getItem(HOME_NOTES_KEY) || '[]'); } catch (e) { notes = []; }
      if (!notes.length) {
        homeNotesGrid.innerHTML = '';
        return;
      }
      homeNotesGrid.innerHTML = notes.map(n =>
        `<article class="authentic-note-card">
          <p>"${n.text}"</p>
          <div class="authentic-note-meta">${n.author} — ${n.date}</div>
        </article>`
      ).join('');
    }

    if (homeNotesGrid) renderHomeNotes();

    if (homeWriteBtn) {
      homeWriteBtn.addEventListener('click', async () => {
        if (!window.BrunetteDialog || typeof window.BrunetteDialog.prompt !== 'function') return;
        const text = await window.BrunetteDialog.prompt({
          title: 'Bagikan Pengalaman Anda',
          message: 'Tuliskan catatan singkat mengenai sesi perawatan Anda di Brunette Studio:',
          placeholder: 'Contoh: Konsultasi warna sangat jelas dan hasilnya nyaman dirawat...'
        });
        if (text && text.trim()) {
          let notes = [];
          try { notes = JSON.parse(localStorage.getItem(HOME_NOTES_KEY) || '[]'); } catch (e) { notes = []; }
          notes.unshift({
            author: 'Klien Studio',
            date: new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' }),
            text: text.trim()
          });
          localStorage.setItem(HOME_NOTES_KEY, JSON.stringify(notes));
          renderHomeNotes();
          if (window.BrunetteToast) {
            window.BrunetteToast.show('Catatan klien Anda telah disimpan.', 'success');
          }
        }
      });
    }

    // 4. Booking 5-Star Rating Widget
    const bookingStarsGroup = document.getElementById('booking-stars-group');
    const submitBookingRatingBtn = document.getElementById('btn-submit-booking-rating');
    const bookingRatingSavedEl = document.getElementById('booking-rating-saved');
    let selectedBookingRating = 0;

    if (bookingStarsGroup) {
      bookingStarsGroup.addEventListener('click', (e) => {
        const starBtn = e.target.closest('.booking-star-btn');
        if (!starBtn) return;
        selectedBookingRating = parseInt(starBtn.getAttribute('data-rating'), 10) || 0;
        bookingStarsGroup.querySelectorAll('.booking-star-btn').forEach(btn => {
          const val = parseInt(btn.getAttribute('data-rating'), 10) || 0;
          btn.classList.toggle('active', val <= selectedBookingRating);
        });
      });
    }

    if (submitBookingRatingBtn) {
      submitBookingRatingBtn.addEventListener('click', () => {
        if (selectedBookingRating < 1) {
          if (window.BrunetteToast) window.BrunetteToast.show('Silakan pilih bintang 1 sampai 5 terlebih dahulu.', 'warning');
          return;
        }
        const noteInput = document.getElementById('booking-rating-note');
        const note = noteInput ? noteInput.value.trim() : '';
        const list = JSON.parse(localStorage.getItem('brunette_booking_ratings') || '[]');
        list.unshift({ rating: selectedBookingRating, note, createdAt: new Date().toISOString() });
        localStorage.setItem('brunette_booking_ratings', JSON.stringify(list));
        if (bookingRatingSavedEl) {
          bookingRatingSavedEl.style.display = 'block';
          bookingRatingSavedEl.textContent = `Terima kasih! Rating ${selectedBookingRating}/5 Anda telah tersimpan.`;
        }
        if (noteInput) noteInput.value = '';
        if (window.BrunetteToast) window.BrunetteToast.show('Terima kasih atas penilaian Anda!', 'success');
      });
    }
  }

  function bootBrunette() {
    initAuthStateAndNav();
    initOrganicReveal();
    initLoginWelcomeModal();
    initEditorialInteractions();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootBrunette);
  } else {
    bootBrunette();
  }

})();
