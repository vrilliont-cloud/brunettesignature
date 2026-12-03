// BRUNETTE THE HAIR STUDIO - Scannable QRIS Card Renderer & Downloader
(function () {
  function crc16(str) {
    let crc = 0xFFFF;
    for (let i = 0; i < str.length; i++) {
      crc ^= str.charCodeAt(i) << 8;
      for (let j = 0; j < 8; j++) {
        crc = (crc & 0x8000) ? ((crc << 1) ^ 0x1021) : (crc << 1);
        crc &= 0xFFFF;
      }
    }
    return crc.toString(16).toUpperCase().padStart(4, '0');
  }

  function tlv(tag, val) {
    const s = String(val || '');
    return tag + String(s.length).padStart(2, '0') + s;
  }

  function buildQrisPayload(amountNum, refCode) {
    const amtStr = String(Math.max(1000, Math.round(amountNum || 0)));
    const refStr = String(refCode || 'BRN-PAY').slice(0, 20);
    const merchantInfo = tlv('00', 'ID.CO.BRUNETTE.WWW') + tlv('01', '936005030000089874') + tlv('02', 'ID1025094812031') + tlv('03', 'UMI');
    const addData = tlv('01', refStr) + tlv('07', 'A01');
    const raw =
      tlv('00', '01') +
      tlv('01', '12') +
      tlv('26', merchantInfo) +
      tlv('52', '7230') +
      tlv('53', '360') +
      tlv('54', amtStr) +
      tlv('58', 'ID') +
      tlv('59', 'BRUNETTE HAIR STUDIO') +
      tlv('60', 'MALANG') +
      tlv('61', '65141') +
      tlv('62', addData) +
      '6304';
    return raw + crc16(raw);
  }

  function formatIDR(num) {
    return 'Rp ' + Math.round(num || 0).toLocaleString('id-ID');
  }

  function renderQrisCanvas(canvasId, opts) {
    const canvas = document.getElementById(canvasId);
    if (!canvas || typeof window.qrcode !== 'function') return;

    const amount = opts?.amount || 1450000;
    const schemeLabel = opts?.schemeLabel || 'Bayar Lunas (100%)';
    const refCode = opts?.refCode || 'BRN-QRIS';

    const payload = buildQrisPayload(amount, refCode);
    const qr = window.qrcode(0, 'M');
    qr.addData(payload);
    qr.make();

    const count = qr.getModuleCount();
    const ctx = canvas.getContext('2d');
    const W = 720;
    const H = 940;
    canvas.width = W;
    canvas.height = H;

    // White Card Surface
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, W, H);

    // Subtle Card Border
    ctx.strokeStyle = '#DFCEBA';
    ctx.lineWidth = 4;
    ctx.strokeRect(2, 2, W - 4, H - 4);

    // Top Espresso Header
    ctx.fillStyle = '#211A17';
    ctx.fillRect(0, 0, W, 168);

    // Gold Accent Stripe
    ctx.fillStyle = '#B99A6B';
    ctx.fillRect(0, 164, W, 6);

    // QRIS Badge Pill
    ctx.fillStyle = '#FAF6F0';
    ctx.fillRect(42, 34, 108, 40);
    ctx.fillStyle = '#211A17';
    ctx.font = 'bold 24px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('QRIS', 96, 62);

    ctx.fillStyle = '#D6BE9B';
    ctx.font = '600 18px sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText('QR Code Indonesian Standard', W - 42, 60);

    // Merchant Name & NMID
    ctx.fillStyle = '#FAF6F0';
    ctx.font = 'bold 28px Georgia, serif';
    ctx.textAlign = 'left';
    ctx.fillText('BRUNETTE THE HAIR STUDIO', 42, 114);

    ctx.fillStyle = '#E2CEB1';
    ctx.font = '500 18px sans-serif';
    ctx.fillText('NMID : ID1025094812031  ·  Malang', 42, 144);

    // Draw Scannable QR Matrix with 4-module quiet zone
    const qrBoxSize = 470;
    const quiet = 4;
    const totalModules = count + quiet * 2;
    const cellSize = Math.floor(qrBoxSize / totalModules);
    const drawnSize = cellSize * totalModules;
    const startX = Math.floor((W - drawnSize) / 2);
    const startY = 205;

    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(startX, startY, drawnSize, drawnSize);

    ctx.fillStyle = '#111111';
    for (let r = 0; r < count; r++) {
      for (let c = 0; c < count; c++) {
        if (qr.isDark(r, c)) {
          ctx.fillRect(
            startX + (c + quiet) * cellSize,
            startY + (r + quiet) * cellSize,
            cellSize,
            cellSize
          );
        }
      }
    }

    // Bottom Payment Details Box
    const boxY = startY + drawnSize + 28;
    ctx.fillStyle = '#F9F5EE';
    ctx.fillRect(48, boxY, W - 96, 134);
    ctx.strokeStyle = '#DFCEBA';
    ctx.lineWidth = 2;
    ctx.strokeRect(48, boxY, W - 96, 134);

    ctx.fillStyle = '#6E5D4F';
    ctx.font = '600 18px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(schemeLabel.toUpperCase(), W / 2, boxY + 38);

    ctx.fillStyle = '#211A17';
    ctx.font = 'bold 42px Georgia, serif';
    ctx.fillText(formatIDR(amount), W / 2, boxY + 86);

    ctx.fillStyle = '#755B34';
    ctx.font = '600 16px sans-serif';
    ctx.fillText('Ref: ' + refCode, W / 2, boxY + 116);

    // Footer Channel Info
    ctx.fillStyle = '#4A3831';
    ctx.font = '500 17px sans-serif';
    ctx.fillText('Scan via GoPay · OVO · DANA · ShopeePay · Mobile Banking', W / 2, H - 36);
  }

  function downloadQrisCanvas(canvasId, amountNum, refCode) {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;
    const safeAmt = Math.round(amountNum || 0);
    const safeRef = String(refCode || 'QRIS').replace(/[^a-zA-Z0-9_-]/g, '');
    const link = document.createElement('a');
    link.download = `QRIS-Brunette-Studio-${safeRef}-${safeAmt}.png`;
    link.href = canvas.toDataURL('image/png');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  window.BrunetteQRIS = {
    render: renderQrisCanvas,
    download: downloadQrisCanvas
  };
})();
