// Курс сертификаты: canvas-та салынып, JPEG ретінде PDF-ке салынады (кітапханасыз).
(() => {
  'use strict';

  function drawCertificate(name, courseTitle) {
    const canvas = document.createElement('canvas');
    canvas.width = 1754;
    canvas.height = 1240;
    const g = canvas.getContext('2d');
    g.fillStyle = '#f6f8f6';
    g.fillRect(0, 0, 1754, 1240);
    g.strokeStyle = 'rgba(23,50,77,.06)';
    for (let x = 0; x < 1754; x += 32) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 1240); g.stroke(); }
    for (let y = 0; y < 1240; y += 32) { g.beginPath(); g.moveTo(0, y); g.lineTo(1754, y); g.stroke(); }
    g.strokeStyle = '#17324d';
    g.lineWidth = 10;
    g.strokeRect(60, 60, 1634, 1120);
    g.strokeStyle = '#f5c542';
    g.lineWidth = 4;
    g.strokeRect(84, 84, 1586, 1072);
    g.textAlign = 'center';
    g.fillStyle = '#0b7454';
    g.font = '600 34px "Golos Text", sans-serif';
    g.fillText('FinPath KZ', 877, 210);
    g.fillStyle = '#17324d';
    g.font = '600 92px Unbounded, sans-serif';
    g.fillText('СЕРТИФИКАТ', 877, 340);
    g.font = '400 38px "Golos Text", sans-serif';
    g.fillStyle = '#56676f';
    g.fillText('Осы сертификат мынаған беріледі:', 877, 450);
    g.fillStyle = '#17324d';
    g.font = '600 84px Unbounded, sans-serif';
    g.fillText(name, 877, 580, 1500);
    g.fillStyle = '#f5c542';
    g.fillRect(577, 620, 600, 8);
    g.fillStyle = '#1d2b33';
    g.font = '400 40px "Golos Text", sans-serif';
    g.fillText('Құттықтаймыз! Сіз мына курсты толық аяқтадыңыз:', 877, 720);
    g.font = '600 52px "Golos Text", sans-serif';
    g.fillStyle = '#0b7454';
    g.fillText(`«${courseTitle}»`, 877, 800, 1500);
    g.fillStyle = '#56676f';
    g.font = '400 32px "Golos Text", sans-serif';
    g.fillText('Видеосабақтар, теория және квиздер сәтті өтілді.', 877, 870);
    const date = new Date();
    const months = ['қаңтар', 'ақпан', 'наурыз', 'сәуір', 'мамыр', 'маусым', 'шілде', 'тамыз', 'қыркүйек', 'қазан', 'қараша', 'желтоқсан'];
    g.font = '400 30px "Golos Text", sans-serif';
    g.textAlign = 'left';
    g.fillText(`Берілген күні: ${date.getFullYear()} ж. ${date.getDate()} ${months[date.getMonth()]}`, 180, 1060);
    g.textAlign = 'right';
    g.fillText('ansargalymzan8-source.github.io/finpath-kz', 1574, 1060);
    // Мөр
    g.beginPath();
    g.arc(1460, 300, 110, 0, Math.PI * 2);
    g.fillStyle = '#f5c542';
    g.fill();
    g.fillStyle = '#17324d';
    g.textAlign = 'center';
    g.font = '600 30px Unbounded, sans-serif';
    g.fillText('FinPath', 1460, 292);
    g.font = '600 24px "Golos Text", sans-serif';
    g.fillText('ӨТТІ ✓', 1460, 332);
    return canvas;
  }

  function jpegToPdf(jpegBytes, width, height) {
    // A4 альбомдық бет (842×595 pt), сурет бетке толық созылады.
    const pageW = 842;
    const pageH = 595;
    const encoder = new TextEncoder();
    const parts = [];
    const offsets = [];
    let length = 0;
    const push = (chunk) => {
      const bytes = typeof chunk === 'string' ? encoder.encode(chunk) : chunk;
      parts.push(bytes);
      length += bytes.length;
    };
    const object = (id, body) => {
      offsets[id] = length;
      push(`${id} 0 obj\n${body}\nendobj\n`);
    };
    push('%PDF-1.4\n');
    object(1, '<< /Type /Catalog /Pages 2 0 R >>');
    object(2, '<< /Type /Pages /Kids [3 0 R] /Count 1 >>');
    object(3, `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pageW} ${pageH}] /Resources << /XObject << /Im0 4 0 R >> >> /Contents 5 0 R >>`);
    offsets[4] = length;
    push(`4 0 obj\n<< /Type /XObject /Subtype /Image /Width ${width} /Height ${height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpegBytes.length} >>\nstream\n`);
    push(jpegBytes);
    push('\nendstream\nendobj\n');
    const content = `q ${pageW} 0 0 ${pageH} 0 0 cm /Im0 Do Q`;
    object(5, `<< /Length ${content.length} >>\nstream\n${content}\nendstream`);
    const xref = length;
    push(`xref\n0 6\n0000000000 65535 f \n${[1, 2, 3, 4, 5].map((id) => `${String(offsets[id]).padStart(10, '0')} 00000 n \n`).join('')}`);
    push(`trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF`);
    return new Blob(parts, { type: 'application/pdf' });
  }

  async function download(name, courseTitle) {
    await document.fonts.ready;
    const canvas = drawCertificate(name, courseTitle);
    const blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/jpeg', 0.92));
    const bytes = new Uint8Array(await blob.arrayBuffer());
    const pdf = jpegToPdf(bytes, canvas.width, canvas.height);
    const link = document.createElement('a');
    link.href = URL.createObjectURL(pdf);
    link.download = `FinPath-sertifikat-${name.replace(/[^\p{L}\p{N}]+/gu, '-')}.pdf`;
    document.body.append(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(link.href), 2000);
  }

  window.FinPathCertificate = Object.freeze({ download });
})();
