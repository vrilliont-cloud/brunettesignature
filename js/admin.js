/**
 * BRUNETTE The Hair Studio & Barbershop - Admin Panel Engine
 * Multi-Module Navigation, 2 Interactive Charts, Staff Management & Zero Emojis
 */

(function () {
  'use strict';

  // --- FORCE LIGHT EDITORIAL THEME (PRODEX STYLE) ---
  document.documentElement.setAttribute('data-theme', 'clean-minimalist');

  // --- STATE & DUMMY DATA ---
  const state = {
    currentBranch: 'all',
    activeModule: 'dashboard',
    chartRange: '7d',
    chartType: 'line',
    chartData: {
      '7d': [
        { label: 'Sen', fullDate: '15 Nov 2026', rev: 2800000, clients: 7 },
        { label: 'Sel', fullDate: '16 Nov 2026', rev: 3400000, clients: 9 },
        { label: 'Rab', fullDate: '17 Nov 2026', rev: 3900000, clients: 11 },
        { label: 'Kam', fullDate: '18 Nov 2026', rev: 4100000, clients: 12 },
        { label: 'Jum', fullDate: '19 Nov 2026', rev: 4800000, clients: 14 },
        { label: 'Sab', fullDate: '20 Nov 2026', rev: 6200000, clients: 18 },
        { label: 'Min', fullDate: '21 Nov 2026', rev: 4280000, clients: 13 }
      ],
      '30d': [
        { label: 'Mgg 1', fullDate: '1 - 7 Nov 2026', rev: 22400000, clients: 68 },
        { label: 'Mgg 2', fullDate: '8 - 14 Nov 2026', rev: 26800000, clients: 79 },
        { label: 'Mgg 3', fullDate: '15 - 21 Nov 2026', rev: 29480000, clients: 84 },
        { label: 'Mgg 4 (Est)', fullDate: '22 - 28 Nov 2026', rev: 31200000, clients: 90 }
      ]
    },
    donutData: [
      { category: 'Coloring & Balayage', percent: 42, rev: 38500000, color: '#8C5E3C' },
      { category: 'Hair Treatment & Spa', percent: 28, rev: 25600000, color: '#A67954' },
      { category: 'Barbershop & Fade', percent: 20, rev: 18300000, color: '#5E7A65' },
      { category: 'Smoothing & Texture', percent: 10, rev: 9150000, color: '#B9505C' }
    ],
    reservations: [
      { id: 'BK-1082', client: 'Clarissa Hartono', phone: '081234567890', branch: 'kedawung', service: 'Signature Balayage & Glossing', stylist: 'Fery', date: '2026-11-21', time: '13:00', total: 650000, status: 'in-service' },
      { id: 'BK-1081', client: 'Jessica Natalie', phone: '082198765432', branch: 'kedawung', service: 'French Babylights & Cut', stylist: 'Aris', date: '2026-11-21', time: '14:30', total: 550000, status: 'confirmed' },
      { id: 'BK-1080', client: 'Kevin Sanjaya', phone: '081377889900', branch: 'sigura-gura', service: 'Gentlemen Fade & Scalp Spa', stylist: 'Master Rendy', date: '2026-11-21', time: '15:00', total: 180000, status: 'pending' },
      { id: 'BK-1079', client: 'Amanda Stefani', phone: '081765432109', branch: 'kedawung', service: 'Liquid Keratin Silk Infusion', stylist: 'Maya', date: '2026-11-21', time: '11:00', total: 480000, status: 'completed' },
      { id: 'BK-1078', client: 'Dimas Anggara', phone: '081923456781', branch: 'sigura-gura', service: 'Classic Taper & Beard Line-Up', stylist: 'Master Rendy', date: '2026-11-20', time: '17:30', total: 150000, status: 'completed' },
      { id: 'BK-1077', client: 'Siti Rahmawati', phone: '085611223344', branch: 'kedawung', service: 'Balayage Bleach Correction', stylist: 'Fery', date: '2026-11-20', time: '13:30', total: 850000, status: 'cancelled' }
    ],
    staff: [
      { id: 'STF-01', name: 'Fery Siswanto', role: 'Artistic Director & Color Specialist', branch: 'Kedawung', shift: 'Full Day (10:00 - 20:00)', rating: 5.0, clientsMonth: 48, status: 'Bertugas', avatar: 'images/stylist-fery.jpg' },
      { id: 'STF-02', name: 'Aris Setiawan', role: 'Senior Colorist & Babylights', branch: 'Kedawung', shift: 'Pagi (10:00 - 16:30)', rating: 4.9, clientsMonth: 39, status: 'Siaga', avatar: 'images/stylist-aris.jpg' },
      { id: 'STF-03', name: 'Maya', role: 'Keratin Specialist & Scalp Therapist', branch: 'Kedawung', shift: 'Sore (13:30 - 20:00)', rating: 5.0, clientsMonth: 34, status: 'Bertugas', avatar: 'images/stylist-maya.jpg' },
      { id: 'STF-04', name: 'Master Rendy', role: 'Lead Barber & Beard Stylist', branch: 'Sigura-gura', shift: 'Full Day (10:00 - 21:00)', rating: 4.9, clientsMonth: 56, status: 'Bertugas', avatar: 'images/stylist-rendy.jpg' }
    ],
    services: [
      { id: 'SRV-01', name: 'Signature French Balayage', category: 'Coloring', branch: 'Kedawung', duration: '180 menit', price: 650000, status: 'active' },
      { id: 'SRV-02', name: 'Dimensional Babylights', category: 'Coloring', branch: 'Kedawung', duration: '150 menit', price: 550000, status: 'active' },
      { id: 'SRV-03', name: 'Liquid Keratin Silk Infusion', category: 'Treatment', branch: 'Kedawung', duration: '120 menit', price: 480000, status: 'active' },
      { id: 'SRV-04', name: 'Spa Detox & Stem Cell Therapy', category: 'Treatment', branch: 'Kedawung', duration: '90 menit', price: 450000, status: 'active' },
      { id: 'SRV-05', name: 'Executive Fade & Scalp Spa', category: 'Barbershop', branch: 'Sigura-gura', duration: '60 menit', price: 180000, status: 'active' },
      { id: 'SRV-06', name: 'Classic Taper & Hot Towel Shave', category: 'Barbershop', branch: 'Sigura-gura', duration: '45 menit', price: 150000, status: 'active' }
    ],
    customers: [
      { id: 'CST-01', name: 'Clarissa Hartono', phone: '081234567890', email: 'clarissa.h@gmail.com', visits: 8, spend: 5200000, tier: 'VIP Black', branch: 'Kedawung' },
      { id: 'CST-02', name: 'Jessica Natalie', phone: '082198765432', email: 'jess.natalie@yahoo.com', visits: 4, spend: 2350000, tier: 'Gold', branch: 'Kedawung' },
      { id: 'CST-03', name: 'Kevin Sanjaya', phone: '081377889900', email: 'kevin.s@office.com', visits: 6, spend: 1100000, tier: 'Gold', branch: 'Sigura-gura' },
      { id: 'CST-04', name: 'Amanda Stefani', phone: '081765432109', email: 'amanda.s@outlook.com', visits: 2, spend: 960000, tier: 'Silver', branch: 'Kedawung' },
      { id: 'CST-05', name: 'Dimas Anggara', phone: '081923456781', email: 'dimas.angga@gmail.com', visits: 11, spend: 1750000, tier: 'VIP Black', branch: 'Sigura-gura' }
    ],
    users: [
      { id: 'USR-01', name: 'Fery Siswanto', email: 'fery@brunette.id', role: 'Owner & Artistic Director', branch: 'Semua Cabang', status: 'Active' },
      { id: 'USR-02', name: 'Nadia Pratama', email: 'nadia.m@brunette.id', role: 'Studio Manager', branch: 'Kedawung', status: 'Active' },
      { id: 'USR-03', name: 'Master Rendy', email: 'rendy.barber@brunette.id', role: 'Lead Barber Supervisor', branch: 'Sigura-gura', status: 'Active' },
      { id: 'USR-04', name: 'Dewi Anggraeni', email: 'dewi.cashier@brunette.id', role: 'Finance & Receptionist', branch: 'Kedawung', status: 'Active' },
      { id: 'USR-05', name: 'Aris Setiawan', email: 'aris.color@brunette.id', role: 'Senior Colorist', branch: 'Kedawung', status: 'Active' }
    ],
    transactions: [
      { inv: 'INV-202611-094', client: 'Clarissa Hartono', method: 'BCA QRIS', amount: 650000, status: 'Paid', time: '21 Nov 2026, 12:45' },
      { inv: 'INV-202611-093', client: 'Amanda Stefani', method: 'Kartu Debit Mandiri', amount: 480000, status: 'Paid', time: '21 Nov 2026, 12:10' },
      { inv: 'INV-202611-092', client: 'Dimas Anggara', method: 'Cash / Tunai', amount: 150000, status: 'Paid', time: '20 Nov 2026, 18:20' },
      { inv: 'INV-202611-091', client: 'Jessica Natalie', method: 'BCA Virtual Account', amount: 550000, status: 'Paid', time: '20 Nov 2026, 16:05' },
      { inv: 'INV-202611-090', client: 'Siti Rahmawati', method: 'Manual Transfer', amount: 850000, status: 'Refunded', time: '20 Nov 2026, 14:15' }
    ],
    logs: [
      { time: '13:10 WIB', user: 'Fery Siswanto', event: 'Mengubah status reservasi BK-1082 (Clarissa Hartono) menjadi In Service', type: 'info' },
      { time: '12:45 WIB', user: 'Dewi Anggraeni', event: 'Penerimaan pembayaran INV-202611-094 via BCA QRIS Rp 650.000', type: 'success' },
      { time: '11:30 WIB', user: 'Nadia Pratama', event: 'Menambahkan slot operasional Weekend cabang Kedawung', type: 'info' },
      { time: '09:40 WIB', user: 'System Bot', event: 'Pengiriman reminder WhatsApp H-1 ke 12 calon pelanggan', type: 'warning' },
      { time: '08:00 WIB', user: 'Fery Siswanto', event: 'Otentikasi Login Admin berhasil dari IP 114.124.201.88', type: 'success' }
    ],
    calendarYear: 2026,
    calendarMonth: 10, // 0-indexed: 10 = November
    calendarSelectedDate: '2026-11-21'
  };

  // --- INITIALIZATION ---
  document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    initBranchFilter();
    renderInteractiveLineChart('7d');
    renderInteractiveDonutChart();
    renderReservations();
    initAdminCalendarControls();
    renderAdminCalendar();
    renderAdminCalendarDetail();
    renderStaff();
    renderServices();
    renderCustomers();
    renderUsers();
    renderTransactions();
    renderLogs();
    initModalHandlers();
    initServiceForm();
    initStaffForm();
    initThemeSwitchers();
  });

  // --- CHART 1: INTERACTIVE LINE & BAR CHART WITH MONETARY LABELS ---
  function renderInteractiveLineChart(range) {
    state.chartRange = range;
    const container = document.getElementById('line-chart-box');
    if (!container) return;

    // Update range buttons
    const btn7d = document.getElementById('btn-chart-7d');
    const btn30d = document.getElementById('btn-chart-30d');
    if (btn7d && btn30d) {
      if (range === '7d') {
        btn7d.className = 'btn btn-primary btn-sm';
        btn30d.className = 'btn btn-outline btn-sm';
      } else {
        btn30d.className = 'btn btn-primary btn-sm';
        btn7d.className = 'btn btn-outline btn-sm';
      }
    }

    const data = state.chartData[range];
    const width = 520;
    const height = 190;
    const padX = 42;
    const padY = 32;

    const maxRev = Math.max(...data.map(d => d.rev)) * 1.2;
    const minRev = 0;

    function formatShortMoney(val) {
      if (val >= 1000000) {
        return 'Rp ' + (val / 1000000).toFixed(1).replace('.0', '').replace('.', ',') + 'jt';
      }
      return 'Rp ' + (val / 1000).toLocaleString('id-ID') + 'rb';
    }

    let chartContentHtml = '';

    if (state.chartType === 'line') {
      const pts = data.map((d, i) => {
        const x = padX + (i * ((width - (padX * 2)) / (data.length - 1)));
        const y = height - padY - (((d.rev - minRev) / (maxRev - minRev)) * (height - (padY * 2)));
        return { x, y, data: d };
      });

      // Segments: Green (#2E7D32) if trend rises, Red (#C62828) if drops
      let segmentsHtml = '';
      for (let i = 1; i < pts.length; i++) {
        const isUp = pts[i].data.rev >= pts[i - 1].data.rev;
        const segColor = isUp ? '#2E7D32' : '#C62828';
        segmentsHtml += `<line x1="${pts[i - 1].x}" y1="${pts[i - 1].y}" x2="${pts[i].x}" y2="${pts[i].y}" stroke="${segColor}" stroke-width="3" stroke-linecap="round" />`;
      }

      // Points and Monetary Labels
      const pointsHtml = pts.map((pt, i) => {
        const isUp = i === 0 ? true : pt.data.rev >= pts[i - 1].data.rev;
        const trendColor = isUp ? '#2E7D32' : '#C62828';
        const labelMoney = formatShortMoney(pt.data.rev);

        return `
          <g>
            <text x="${pt.x}" y="${pt.y - 10}" font-size="9" font-weight="700" fill="${trendColor}" text-anchor="middle">${labelMoney}</text>
            <circle class="chart-point" cx="${pt.x}" cy="${pt.y}" r="4.5" fill="${trendColor}" stroke="var(--bg-surface)" stroke-width="2"
              data-label="${pt.data.label}"
              data-date="${pt.data.fullDate}"
              data-rev="Rp ${pt.data.rev.toLocaleString('id-ID')}"
              data-clients="${pt.data.clients} Klien"
              data-cx="${pt.x}" data-cy="${pt.y}"
            />
            <text x="${pt.x}" y="${height - 8}" font-size="10" fill="var(--text-muted)" text-anchor="middle" font-weight="600">${pt.data.label}</text>
          </g>
        `;
      }).join('');

      chartContentHtml = segmentsHtml + pointsHtml;
    } else {
      // Bar Chart Mode
      const barW = range === '7d' ? 32 : 56;
      chartContentHtml = data.map((d, i) => {
        const isUp = i === 0 ? true : d.rev >= data[i - 1].rev;
        const trendColor = isUp ? '#2E7D32' : '#C62828';
        const labelMoney = formatShortMoney(d.rev);

        const x = padX + (i * ((width - (padX * 2)) / (data.length - 1)));
        const barH = Math.max(10, ((d.rev - minRev) / (maxRev - minRev)) * (height - (padY * 2)));
        const y = height - padY - barH;

        return `
          <g>
            <text x="${x}" y="${y - 8}" font-size="9" font-weight="700" fill="${trendColor}" text-anchor="middle">${labelMoney}</text>
            <rect class="chart-point" x="${x - (barW / 2)}" y="${y}" width="${barW}" height="${barH}" rx="4" fill="${trendColor}" opacity="0.88"
              data-label="${d.label}"
              data-date="${d.fullDate}"
              data-rev="Rp ${d.rev.toLocaleString('id-ID')}"
              data-clients="${d.clients} Klien"
              data-cx="${x}" data-cy="${y}"
            />
            <text x="${x}" y="${height - 8}" font-size="10" fill="var(--text-muted)" text-anchor="middle" font-weight="600">${d.label}</text>
          </g>
        `;
      }).join('');
    }

    const svgHtml = `
      <svg viewBox="0 0 ${width} ${height}" style="width: 100%; height: 100%; overflow: visible;">
        <!-- Horizontal Guides -->
        <line x1="${padX}" y1="${padY}" x2="${width - padX}" y2="${padY}" stroke="var(--border-color)" stroke-dasharray="3,3" />
        <line x1="${padX}" y1="${padY + ((height - (padY * 2)) / 2)}" x2="${width - padX}" y2="${padY + ((height - (padY * 2)) / 2)}" stroke="var(--border-color)" stroke-dasharray="3,3" />
        <line x1="${padX}" y1="${height - padY}" x2="${width - padX}" y2="${height - padY}" stroke="var(--border-color)" />

        <!-- Chart Graphic Elements -->
        ${chartContentHtml}
      </svg>
    `;

    // Preserve tooltip element
    container.innerHTML = `<div class="chart-tooltip" id="chart-tooltip"></div>` + svgHtml;

    // Attach hover listeners to points / bars
    const newTooltip = document.getElementById('chart-tooltip');
    container.querySelectorAll('.chart-point').forEach(el => {
      el.addEventListener('mouseenter', () => {
        const date = el.getAttribute('data-date');
        const rev = el.getAttribute('data-rev');
        const clients = el.getAttribute('data-clients');
        const cx = parseFloat(el.getAttribute('data-cx'));
        const cy = parseFloat(el.getAttribute('data-cy'));

        // Calculate relative position inside container
        const rect = container.getBoundingClientRect();
        const posX = (cx / width) * rect.width;
        const posY = (cy / height) * rect.height;

        newTooltip.innerHTML = `<strong>${date}</strong><br><span style="color: var(--accent); font-weight: 700;">${rev}</span> • ${clients}`;
        newTooltip.style.left = `${posX}px`;
        newTooltip.style.top = `${posY}px`;
        newTooltip.classList.add('visible');
      });

      el.addEventListener('mouseleave', () => {
        newTooltip.classList.remove('visible');
      });
    });
  }

  window.switchChartRange = function(range) {
    renderInteractiveLineChart(range);
  };

  window.switchChartType = function(type) {
    state.chartType = type;
    const btnLine = document.getElementById('btn-chart-type-line');
    const btnBar = document.getElementById('btn-chart-type-bar');
    if (btnLine && btnBar) {
      if (type === 'line') {
        btnLine.className = 'btn btn-primary btn-sm';
        btnBar.className = 'btn btn-outline btn-sm';
      } else {
        btnBar.className = 'btn btn-primary btn-sm';
        btnLine.className = 'btn btn-outline btn-sm';
      }
    }
    renderInteractiveLineChart(state.chartRange);
  };

  // --- CHART 2: INTERACTIVE DONUT MIX CHART ---
  function renderInteractiveDonutChart() {
    const svg = document.getElementById('donut-chart-svg');
    const legend = document.getElementById('donut-legend');
    const hoverInfo = document.getElementById('donut-hover-info');
    if (!svg || !legend) return;

    let cumulativePercent = 0;
    const radius = 15.91549430918954; // circumference = 100

    let svgSegments = '';
    let legendItems = '';

    state.donutData.forEach(item => {
      const strokeDash = `${item.percent} ${100 - item.percent}`;
      const strokeOffset = 100 - cumulativePercent;
      cumulativePercent += item.percent;

      svgSegments += `
        <circle class="donut-segment" cx="50" cy="50" r="${radius}"
          fill="transparent"
          stroke="${item.color}"
          stroke-width="24"
          stroke-dasharray="${strokeDash}"
          stroke-dashoffset="${strokeOffset}"
          data-category="${item.category}"
          data-percent="${item.percent}%"
          data-rev="Rp ${item.rev.toLocaleString('id-ID')}"
        />
      `;

      legendItems += `
        <div style="display: flex; align-items: center; justify-content: space-between; gap: 1rem; cursor: pointer;"
             onmouseenter="window.highlightDonut('${item.category}', '${item.percent}%', 'Rp ${item.rev.toLocaleString('id-ID')}')">
          <div style="display: flex; align-items: center; gap: 0.5rem;">
            <span style="width: 10px; height: 10px; border-radius: 50%; background-color: ${item.color}; display: inline-block;"></span>
            <span style="color: var(--text-primary); font-weight: 500;">${item.category}</span>
          </div>
          <strong style="color: var(--text-primary);">${item.percent}%</strong>
        </div>
      `;
    });

    svg.innerHTML = svgSegments;
    legend.innerHTML = legendItems;

    // Attach segment hover listeners
    svg.querySelectorAll('.donut-segment').forEach(seg => {
      seg.addEventListener('mouseenter', () => {
        const cat = seg.getAttribute('data-category');
        const pct = seg.getAttribute('data-percent');
        const rev = seg.getAttribute('data-rev');
        window.highlightDonut(cat, pct, rev);
      });
    });
  }

  window.highlightDonut = function(cat, pct, rev) {
    const hoverInfo = document.getElementById('donut-hover-info');
    if (hoverInfo) {
      hoverInfo.innerHTML = `<strong>${cat}</strong>: <span style="color: var(--accent); font-weight: 700;">${pct}</span> (${rev})`;
    }
  };

  // --- MODULE NAVIGATION ---
  function initNavigation() {
    const navLinks = document.querySelectorAll('.sidebar-link[data-module]');
    const sections = document.querySelectorAll('.module-section');
    const breadcrumbCurrent = document.getElementById('topbar-module-name');

    navLinks.forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetModule = link.getAttribute('data-module');

        navLinks.forEach(l => l.classList.remove('active'));
        link.classList.add('active');

        sections.forEach(sec => {
          if (sec.id === `module-${targetModule}`) {
            sec.classList.add('active');
          } else {
            sec.classList.remove('active');
          }
        });

        if (breadcrumbCurrent) {
          breadcrumbCurrent.textContent = link.querySelector('span').textContent;
        }

        state.activeModule = targetModule;
        if (targetModule === 'calendar') {
          renderAdminCalendar();
          renderAdminCalendarDetail();
        }

        // Auto close mobile sidebar
        const sidebar = document.getElementById('admin-sidebar');
        if (sidebar && sidebar.classList.contains('show')) {
          sidebar.classList.remove('show');
        }
      });
    });

    // Mobile sidebar toggle
    const toggleBtn = document.getElementById('sidebar-toggle');
    const sidebar = document.getElementById('admin-sidebar');
    if (toggleBtn && sidebar) {
      toggleBtn.addEventListener('click', () => {
        sidebar.classList.toggle('show');
      });
    }
  }

  // --- BRANCH FILTER ---
  function initBranchFilter() {
    const branchSelector = document.getElementById('global-branch-selector');
    if (branchSelector) {
      branchSelector.addEventListener('change', (e) => {
        state.currentBranch = e.target.value;
        renderReservations();
        renderAdminCalendar();
        renderAdminCalendarDetail();
        renderStaff();
        showToast(`Filter cabang aktif: ${e.target.options[e.target.selectedIndex].text}`);
      });
    }
  }

  // --- RENDER RESERVATIONS TABLE ---
  function renderStatusBadge(statusKey, customLabel) {
    const map = {
      'pending':    { cls: 'status-pending',    label: 'On hold' },
      'confirmed':  { cls: 'status-confirmed',  label: 'Terkonfirmasi' },
      'in-service': { cls: 'status-in-service', label: 'In progress' },
      'completed':  { cls: 'status-completed',  label: 'Done' },
      'cancelled':  { cls: 'status-cancelled',  label: 'Batal' },
      'paid':       { cls: 'status-paid',       label: 'Done' },
      'vip':        { cls: 'status-in-service', label: customLabel || 'VIP' }
    };
    const cfg = map[statusKey] || map['pending'];
    const text = customLabel || cfg.label;
    return `<span class="badge-status ${cfg.cls}"><span class="status-dot-indicator" aria-hidden="true"></span><span>${text}</span></span>`;
  }

  function renderBoxGridForTable(tbodyId, cardsHtml, emptyText) {
    const tbody = document.getElementById(tbodyId);
    if (!tbody) return;
    const table = tbody.closest('table');
    const wrap = tbody.closest('.table-responsive') || (table ? table.parentElement : null);
    if (!wrap) return;
    if (table) table.style.display = 'none';
    let grid = wrap.querySelector(`[data-box-for="${tbodyId}"]`);
    if (!grid) {
      grid = document.createElement('div');
      grid.className = 'admin-box-grid';
      grid.setAttribute('data-box-for', tbodyId);
      wrap.appendChild(grid);
    }
    grid.innerHTML = cardsHtml || `<div style="grid-column:1/-1;text-align:center;padding:2rem;color:var(--text-muted);">${emptyText || 'Tidak ada data.'}</div>`;
  }

  function renderReservations() {
    const tbody = document.getElementById('table-reservations-body');
    if (!tbody) return;

    let filtered = state.reservations;
    if (state.currentBranch !== 'all') {
      filtered = filtered.filter(r => r.branch === state.currentBranch);
    }

    const statusFilter = document.getElementById('filter-res-status');
    if (statusFilter && statusFilter.value !== 'all') {
      filtered = filtered.filter(r => r.status === statusFilter.value);
    }

    const cardsHtml = filtered.map(r => `
      <article class="admin-data-box">
        <div class="admin-box-head">
          <div>
            <span class="admin-box-id">#${r.id}</span>
            <h4 class="admin-box-title">${r.client}</h4>
          </div>
          ${renderStatusBadge(r.status)}
        </div>
        <div class="admin-box-primary">
          <span>${r.service}</span>
          <strong>Rp ${r.total.toLocaleString('id-ID')}</strong>
        </div>
        <details class="admin-more-box">
          <summary>Click More</summary>
          <div class="admin-more-content">
            <div class="admin-more-row"><span>Jadwal</span><strong>${r.date} · ${r.time} WIB</strong></div>
            <div class="admin-more-row"><span>Stylist</span><strong>${r.stylist}</strong></div>
            <div class="admin-more-row"><span>Cabang</span><strong style="text-transform:capitalize;">${r.branch}</strong></div>
            <div class="admin-more-row"><span>Telepon</span><strong>${r.phone}</strong></div>
            <div class="admin-more-row">
              <span>Ubah Status</span>
              <select class="filter-select" style="font-size: 0.78rem; padding: 3px 6px;" onchange="window.updateResStatus('${r.id}', this.value)">
                <option value="pending" ${r.status === 'pending' ? 'selected' : ''}>Pending</option>
                <option value="confirmed" ${r.status === 'confirmed' ? 'selected' : ''}>Confirmed</option>
                <option value="in-service" ${r.status === 'in-service' ? 'selected' : ''}>In Service</option>
                <option value="completed" ${r.status === 'completed' ? 'selected' : ''}>Completed</option>
                <option value="cancelled" ${r.status === 'cancelled' ? 'selected' : ''}>Cancelled</option>
              </select>
            </div>
          </div>
        </details>
      </article>
    `).join('');

    renderBoxGridForTable('table-reservations-body', cardsHtml, 'Tidak ada reservasi yang cocok dengan filter saat ini.');
  }

  window.updateResStatus = function(id, newStatus) {
    const item = state.reservations.find(r => r.id === id);
    if (item) {
      item.status = newStatus;
      showToast(`Status #${id} (${item.client}) diubah menjadi ${newStatus.toUpperCase()}`);
      state.logs.unshift({
        time: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }) + ' WIB',
        user: 'Admin In-Charge',
        event: `Mengubah status reservasi #${id} (${item.client}) menjadi ${newStatus}`,
        type: 'info'
      });
      renderLogs();
    }
  };

  // --- MODUL KALENDER JADWAL RESERVASI ADMIN ---
  const calMonthNames = [
    'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
    'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
  ];

  const calDayNames = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];

  function initAdminCalendarControls() {
    const prevBtn = document.getElementById('btn-admin-cal-prev');
    const nextBtn = document.getElementById('btn-admin-cal-next');
    const todayBtn = document.getElementById('btn-admin-cal-today');

    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        state.calendarMonth--;
        if (state.calendarMonth < 0) {
          state.calendarMonth = 11;
          state.calendarYear--;
        }
        renderAdminCalendar();
        renderAdminCalendarDetail();
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        state.calendarMonth++;
        if (state.calendarMonth > 11) {
          state.calendarMonth = 0;
          state.calendarYear++;
        }
        renderAdminCalendar();
        renderAdminCalendarDetail();
      });
    }

    if (todayBtn) {
      todayBtn.addEventListener('click', () => {
        state.calendarYear = 2026;
        state.calendarMonth = 10;
        state.calendarSelectedDate = '2026-11-21';
        renderAdminCalendar();
        renderAdminCalendarDetail();
        showToast('Kalender disetel ke Hari Ini (21 Nov 2026)');
      });
    }
  }

  function renderAdminCalendar() {
    const titleEl = document.getElementById('admin-cal-month-title');
    const badgeEl = document.getElementById('badge-calendar-count');
    const container = document.getElementById('admin-cal-days-container');

    const monthStr = calMonthNames[state.calendarMonth] + ' ' + state.calendarYear;
    if (titleEl) titleEl.textContent = monthStr;
    if (badgeEl) badgeEl.textContent = calMonthNames[state.calendarMonth].substring(0, 3);

    if (!container) return;
    container.innerHTML = '';

    const firstDay = new Date(state.calendarYear, state.calendarMonth, 1).getDay(); // 0 is Sun
    const totalDays = new Date(state.calendarYear, state.calendarMonth + 1, 0).getDate();

    // Empty cells before 1st of month
    for (let i = 0; i < firstDay; i++) {
      const empty = document.createElement('div');
      empty.className = 'admin-cal-day-cell cell-empty';
      container.appendChild(empty);
    }

    // Filter reservations by branch
    let relevantRes = state.reservations;
    if (state.currentBranch !== 'all') {
      relevantRes = relevantRes.filter(r => r.branch === state.currentBranch);
    }

    const todayStr = '2026-11-21';

    for (let day = 1; day <= totalDays; day++) {
      const dayStr = day < 10 ? '0' + day : '' + day;
      const mStr = (state.calendarMonth + 1) < 10 ? '0' + (state.calendarMonth + 1) : '' + (state.calendarMonth + 1);
      const fullDate = `${state.calendarYear}-${mStr}-${dayStr}`;

      const cellDate = new Date(state.calendarYear, state.calendarMonth, day);
      const isMonday = cellDate.getDay() === 1;
      const isToday = fullDate === todayStr;
      const isSelected = fullDate === state.calendarSelectedDate;

      // Find bookings for this day
      const dayBookings = relevantRes.filter(r => r.date === fullDate);

      const cell = document.createElement('div');
      let cellClasses = 'admin-cal-day-cell';
      if (isSelected) cellClasses += ' active-selected';
      if (isToday) cellClasses += ' is-today';
      if (isMonday) cellClasses += ' is-monday';
      cell.className = cellClasses;

      let chipHtml = '';
      if (isMonday) {
        chipHtml = '<span style="font-size: 0.65rem; color: #E74C3C; font-weight: 600;">Tutup</span>';
      } else if (dayBookings.length > 0) {
        chipHtml = `<span class="admin-cal-booking-chip">${dayBookings.length} Booking</span>`;
      }

      cell.innerHTML = `
        <div class="admin-cal-day-num">
          <span>${day}</span>
          ${isToday ? '<span style="font-size: 0.65rem; background: var(--accent); color: #fff; padding: 1px 4px; border-radius: 4px;">Hari Ini</span>' : ''}
        </div>
        <div style="display: flex; justify-content: flex-end;">
          ${chipHtml}
        </div>
      `;

      cell.addEventListener('click', () => {
        state.calendarSelectedDate = fullDate;
        renderAdminCalendar();
        renderAdminCalendarDetail();
      });

      container.appendChild(cell);
    }
  }

  function renderAdminCalendarDetail() {
    const titleEl = document.getElementById('admin-cal-selected-date-text');
    const badgeEl = document.getElementById('admin-cal-booking-count-badge');
    const listEl = document.getElementById('admin-cal-agenda-list');

    if (!titleEl || !listEl) return;

    const parts = state.calendarSelectedDate.split('-');
    const dObj = new Date(parseInt(parts[0], 10), parseInt(parts[1], 10) - 1, parseInt(parts[2], 10));
    const dayName = calDayNames[dObj.getDay()];
    const dateFormatted = `${dayName}, ${parseInt(parts[2], 10)} ${calMonthNames[dObj.getMonth()]} ${parts[0]}`;
    titleEl.textContent = dateFormatted;

    let relevantRes = state.reservations.filter(r => r.date === state.calendarSelectedDate);
    if (state.currentBranch !== 'all') {
      relevantRes = relevantRes.filter(r => r.branch === state.currentBranch);
    }

    if (badgeEl) {
      badgeEl.textContent = `${relevantRes.length} Reservasi`;
    }

    const isMonday = dObj.getDay() === 1;

    if (isMonday) {
      listEl.innerHTML = `
        <div style="background: rgba(231, 76, 60, 0.05); border: 1px solid rgba(231, 76, 60, 0.2); border-radius: var(--radius-md); padding: 1.5rem; text-align: center; color: var(--text-muted);">
          <strong style="color: var(--text-primary); display: block; margin-bottom: 0.25rem;">Studio Tutup Operasional</strong>
          <span style="font-size: 0.82rem;">Setiap hari Senin studio libur untuk pemeliharaan alat & pelatihan tim artistik.</span>
        </div>
      `;
      return;
    }

    if (relevantRes.length === 0) {
      listEl.innerHTML = `
        <div style="background: var(--bg-surface); border: 1px dashed var(--border-color); border-radius: var(--radius-md); padding: 1.5rem; text-align: center; color: var(--text-muted);">
          <strong style="color: var(--text-primary); display: block; margin-bottom: 0.25rem;">Tidak Ada Reservasi Terjadwal</strong>
          <span style="font-size: 0.82rem;">Seluruh kursi masih terbuka untuk booking baru atau walk-in.</span>
          <div style="margin-top: 1rem;">
            <a href="booking.html" target="_blank" class="btn btn-outline btn-sm">
              Tambah Booking Baru
            </a>
          </div>
        </div>
      `;
      return;
    }

    listEl.innerHTML = relevantRes.map(res => {
      const isKedawung = res.branch === 'kedawung';
      const branchBadge = isKedawung 
        ? '<span class="badge" style="background: rgba(185, 154, 107, 0.15); color: var(--accent); font-size: 0.7rem; border-radius: 999px; padding: 2px 8px;">Salon Kedawung</span>' 
        : '<span class="badge" style="background: rgba(21, 101, 192, 0.15); color: #1565C0; font-size: 0.7rem; border-radius: 999px; padding: 2px 8px;">Barbershop Sigura</span>';

      return `
        <div class="admin-cal-agenda-card">
          <div style="display: flex; justify-content: space-between; align-items: flex-start; gap: 0.5rem;">
            <div>
              <div style="display: flex; align-items: center; gap: 0.4rem; margin-bottom: 0.2rem;">
                <strong style="font-size: 0.95rem; color: var(--text-primary);">${res.client}</strong>
                ${branchBadge}
              </div>
              <div style="font-size: 0.78rem; color: var(--text-muted);">
                ${res.phone} • ID: ${res.id}
              </div>
            </div>
            <div style="text-align: right;">
              <span class="status-pill status-${res.status}">${res.status.toUpperCase()}</span>
            </div>
          </div>

          <div style="background: var(--bg-surface); border-radius: var(--radius-sm); padding: 0.5rem 0.75rem; display: flex; justify-content: space-between; align-items: center; margin-top: 0.25rem; font-size: 0.82rem;">
            <div>
              <strong style="color: var(--text-primary);">${res.service}</strong>
              <div style="font-size: 0.75rem; color: var(--text-muted); margin-top: 2px;">Stylist: <strong>${res.stylist}</strong></div>
            </div>
            <div style="text-align: right; font-weight: 700; color: var(--accent);">
              ${res.time} WIB
            </div>
          </div>
        </div>
      `;
    }).join('');
  }

  // --- RENDER DATA & JADWAL STAFF ---
  function renderStaff() {
    let filtered = state.staff;
    if (state.currentBranch !== 'all') {
      const matchName = state.currentBranch === 'kedawung' ? 'Kedawung' : 'Sigura-gura';
      filtered = filtered.filter(s => s.branch === matchName);
    }

    const cardsHtml = filtered.map(s => `
      <article class="admin-data-box">
        <div class="admin-box-head">
          <div style="display:flex;align-items:center;gap:0.75rem;">
            <img src="${s.avatar}" alt="${s.name}" style="width:40px;height:40px;border-radius:50%;object-fit:cover;border:1px solid var(--border-color);">
            <div>
              <span class="admin-box-id">${s.id}</span>
              <h4 class="admin-box-title">${s.name}</h4>
            </div>
          </div>
          ${renderStatusBadge(s.status === 'Bertugas' ? 'in-service' : 'pending', s.status)}
        </div>
        <div class="admin-box-primary">
          <span>${s.branch}</span>
          <strong>${s.clientsMonth} Sesi</strong>
        </div>
        <details class="admin-more-box">
          <summary>Click More</summary>
          <div class="admin-more-content">
            <div class="admin-more-row"><span>Spesialisasi</span><strong>${s.role}</strong></div>
            <div class="admin-more-row"><span>Shift</span><strong>${s.shift}</strong></div>
            <div class="admin-more-row"><span>Rating</span><strong>${s.rating.toFixed(1)} / 5.0</strong></div>
            <button type="button" class="btn btn-outline btn-sm" style="margin-top:4px;" onclick="window.toggleStaffStatus('${s.id}')">Ubah Status Bertugas</button>
          </div>
        </details>
      </article>
    `).join('');

    renderBoxGridForTable('table-staff-body', cardsHtml, 'Tidak ada data stylist untuk cabang ini.');
  }

  window.toggleStaffStatus = function(id) {
    const stf = state.staff.find(s => s.id === id);
    if (stf) {
      stf.status = stf.status === 'Bertugas' ? 'Siaga' : 'Bertugas';
      renderStaff();
      showToast(`Status kehadiran ${stf.name} diubah menjadi ${stf.status}`);
    }
  };

  // --- RENDER SERVICES BOXES ---
  function renderServices() {
    const cardsHtml = state.services.map(s => `
      <article class="admin-data-box">
        <div class="admin-box-head">
          <div>
            <span class="admin-box-id">${s.id}</span>
            <h4 class="admin-box-title">${s.name}</h4>
          </div>
          ${renderStatusBadge('completed', 'Aktif')}
        </div>
        <div class="admin-box-primary">
          <span>${s.category}</span>
          <strong>Rp ${s.price.toLocaleString('id-ID')}</strong>
        </div>
        <details class="admin-more-box">
          <summary>Click More</summary>
          <div class="admin-more-content">
            <div class="admin-more-row"><span>Cabang</span><strong>${s.branch}</strong></div>
            <div class="admin-more-row"><span>Durasi</span><strong>${s.duration}</strong></div>
            <button type="button" class="btn btn-outline btn-sm" style="margin-top:4px;color:#C62828;" onclick="window.deleteService('${s.id}')">Hapus Layanan</button>
          </div>
        </details>
      </article>
    `).join('');

    renderBoxGridForTable('table-services-body', cardsHtml, 'Belum ada layanan terdaftar.');
  }

  window.deleteService = async function(id) {
    const confirmed = window.BrunetteDialog
      ? await window.BrunetteDialog.confirm({
          eyebrow: 'Katalog Layanan',
          title: 'Hapus Layanan?',
          message: `Yakin ingin menghapus katalog layanan ${id}? Tindakan ini tidak dapat dibatalkan.`,
          confirmText: 'Ya, Hapus',
          cancelText: 'Batal',
          danger: true
        })
      : true;
    if (confirmed) {
      state.services = state.services.filter(s => s.id !== id);
      renderServices();
      showToast(`Layanan ${id} berhasil dihapus.`);
    }
  };

  // --- RENDER CUSTOMERS BOXES ---
  function renderCustomers() {
    const cardsHtml = state.customers.map(c => `
      <article class="admin-data-box">
        <div class="admin-box-head">
          <div>
            <span class="admin-box-id">${c.id}</span>
            <h4 class="admin-box-title">${c.name}</h4>
          </div>
          ${renderStatusBadge(c.tier === 'VIP Black' ? 'vip' : 'confirmed', c.tier)}
        </div>
        <div class="admin-box-primary">
          <span>${c.visits} Kunjungan</span>
          <strong>Rp ${c.spend.toLocaleString('id-ID')}</strong>
        </div>
        <details class="admin-more-box">
          <summary>Click More</summary>
          <div class="admin-more-content">
            <div class="admin-more-row"><span>Email</span><strong>${c.email}</strong></div>
            <div class="admin-more-row"><span>WhatsApp</span><strong>${c.phone}</strong></div>
            <div class="admin-more-row"><span>Cabang</span><strong>${c.branch}</strong></div>
          </div>
        </details>
      </article>
    `).join('');

    renderBoxGridForTable('table-customers-body', cardsHtml, 'Belum ada data pelanggan.');
  }

  // --- RENDER USERS / RBAC BOXES ---
  function renderUsers() {
    const cardsHtml = state.users.map(u => `
      <article class="admin-data-box">
        <div class="admin-box-head">
          <div>
            <span class="admin-box-id">${u.id}</span>
            <h4 class="admin-box-title">${u.name}</h4>
          </div>
          ${renderStatusBadge('completed', u.status)}
        </div>
        <div class="admin-box-primary">
          <span>Role</span>
          <strong>${u.role}</strong>
        </div>
        <details class="admin-more-box">
          <summary>Click More</summary>
          <div class="admin-more-content">
            <div class="admin-more-row"><span>Email Staf</span><strong>${u.email}</strong></div>
            <div class="admin-more-row"><span>Cabang Akses</span><strong>${u.branch}</strong></div>
          </div>
        </details>
      </article>
    `).join('');

    renderBoxGridForTable('table-users-body', cardsHtml, 'Belum ada akun staf.');
  }

  // --- RENDER TRANSACTIONS BOXES ---
  function renderTransactions() {
    const cardsHtml = state.transactions.map(t => `
      <article class="admin-data-box">
        <div class="admin-box-head">
          <div>
            <span class="admin-box-id">${t.inv}</span>
            <h4 class="admin-box-title">${t.client}</h4>
          </div>
          ${renderStatusBadge(t.status === 'Paid' ? 'paid' : 'cancelled', t.status === 'Paid' ? 'Lunas' : 'Refund')}
        </div>
        <div class="admin-box-primary">
          <span>${t.method}</span>
          <strong>Rp ${t.amount.toLocaleString('id-ID')}</strong>
        </div>
        <details class="admin-more-box">
          <summary>Click More</summary>
          <div class="admin-more-content">
            <div class="admin-more-row"><span>Waktu Transaksi</span><strong>${t.time}</strong></div>
            <div class="admin-more-row"><span>Invoice</span><strong>${t.inv}</strong></div>
          </div>
        </details>
      </article>
    `).join('');

    renderBoxGridForTable('table-transactions-body', cardsHtml, 'Belum ada riwayat transaksi.');
  }

  // --- RENDER LOGS BOXES ---
  function renderLogs() {
    const container = document.getElementById('admin-activity-logs');
    if (!container) return;

    container.innerHTML = `<div class="admin-box-grid">` + state.logs.map(l => `
      <article class="admin-data-box">
        <div class="admin-box-head">
          <div>
            <span class="admin-box-id">${l.time}</span>
            <h4 class="admin-box-title">${l.user}</h4>
          </div>
          ${renderStatusBadge(l.type === 'success' ? 'completed' : (l.type === 'warning' ? 'pending' : 'confirmed'), l.type === 'success' ? 'Sukses' : (l.type === 'warning' ? 'Pengingat' : 'Info'))}
        </div>
        <details class="admin-more-box">
          <summary>Click More</summary>
          <div class="admin-more-content">
            <div>${l.event}</div>
          </div>
        </details>
      </article>
    `).join('') + `</div>`;
  }

  // --- MODAL CONTROLS ---
  function initModalHandlers() {
    document.querySelectorAll('[data-open-modal]').forEach(btn => {
      btn.addEventListener('click', () => {
        const modalId = btn.getAttribute('data-open-modal');
        const modal = document.getElementById(modalId);
        if (modal) modal.classList.add('active');
      });
    });

    document.querySelectorAll('[data-close-modal]').forEach(btn => {
      btn.addEventListener('click', () => {
        const modal = btn.closest('.admin-modal-overlay');
        if (modal) modal.classList.remove('active');
      });
    });
  }

  // --- SERVICE FORM SUBMIT ---
  function initServiceForm() {
    const form = document.getElementById('form-add-service');
    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const submitBtn = form.querySelector('button[type="submit"]');
        if (submitBtn) {
          submitBtn.classList.add('is-loading');
          setTimeout(() => submitBtn.classList.remove('is-loading'), 400);
        }
        const name = document.getElementById('input-srv-name').value;
        const category = document.getElementById('input-srv-category').value;
        const branch = document.getElementById('input-srv-branch').value;
        const duration = document.getElementById('input-srv-duration').value;
        const price = parseInt(document.getElementById('input-srv-price').value, 10);

        const newId = `SRV-0${state.services.length + 1}`;
        state.services.push({ id: newId, name, category, branch, duration, price, status: 'active' });
        renderServices();

        form.reset();
        document.getElementById('modal-add-service').classList.remove('active');
        showToast(`Layanan "${name}" berhasil ditambahkan ke katalog.`);
      });
    }
  }

  // --- STAFF FORM SUBMIT ---
  function initStaffForm() {
    const form = document.getElementById('form-add-staff');
    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const submitBtn = form.querySelector('button[type="submit"]');
        if (submitBtn) {
          submitBtn.classList.add('is-loading');
          setTimeout(() => submitBtn.classList.remove('is-loading'), 400);
        }
        const name = document.getElementById('input-staff-name').value;
        const role = document.getElementById('input-staff-role').value;
        const branch = document.getElementById('input-staff-branch').value;
        const shift = document.getElementById('input-staff-shift').value;
        const avatar = document.getElementById('input-staff-avatar').value || 'images/stylist-fery.jpg';

        const newId = `STF-0${state.staff.length + 1}`;
        state.staff.push({ id: newId, name, role, branch, shift, rating: 5.0, clientsMonth: 0, status: 'Bertugas', avatar });
        renderStaff();

        form.reset();
        document.getElementById('modal-add-staff').classList.remove('active');
        showToast(`Profil staff "${name}" berhasil ditambahkan.`);
      });
    }
  }

  // --- THEME SWITCHER SYNC ---
  function initThemeSwitchers() {
    const themeSelect = document.getElementById('admin-theme-switch');
    if (themeSelect) {
      themeSelect.value = savedTheme;
      themeSelect.addEventListener('change', (e) => {
        const t = e.target.value;
        document.documentElement.setAttribute('data-theme', t);
        localStorage.setItem('brunette_theme', t);
        showToast(`Tema admin diubah ke ${t.toUpperCase()}`);
      });
    }
  }

  // --- EXPORT SIMULATION ---
  window.exportReport = function(format) {
    showToast(`Laporan analitik ${format.toUpperCase()} sedang digenerate dan diunduh...`);
  };

  // --- TOAST UTILITY ---
  window.showToast = function(msg) {
    let container = document.getElementById('admin-toast-container');
    if (!container) {
      container = document.createElement('div');
      container.id = 'admin-toast-container';
      container.className = 'toast-container';
      document.body.appendChild(container);
    }

    const toast = document.createElement('div');
    toast.className = 'admin-toast';
    toast.innerHTML = `<span>${msg}</span>`;
    container.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(10px)';
      toast.style.transition = 'all 0.3s ease';
      setTimeout(() => toast.remove(), 300);
    }, 3200);
  };

})();
