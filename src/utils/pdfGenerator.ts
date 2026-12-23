import { jsPDF } from 'jspdf';
import { Lesson } from '../types';
import { getLevelById } from '../data/levels';

// Renders Persian RTL + German LTR formatted pages via browser's native Canvas shaping (HarfBuzz)
// and packages them into a real multi-page downloadable PDF that works 100% offline with zero broken glyphs!

function wrapLines(ctx: CanvasRenderingContext2D, text: string, maxWidth: number): string[] {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let current = '';
  for (const w of words) {
    const next = current ? `${current} ${w}` : w;
    if (ctx.measureText(next).width > maxWidth && current) {
      lines.push(current);
      current = w;
    } else {
      current = next;
    }
  }
  if (current) lines.push(current);
  return lines;
}

export async function generateLessonPdfBlob(lesson: Lesson): Promise<Blob> {
  if (document.fonts && document.fonts.ready) {
    await document.fonts.ready;
  }

  const level = getLevelById(lesson.level);
  const W = 1240;
  const H = 1754; // A4 @ ~150dpi
  const margin = 80;
  const contentW = W - margin * 2;

  const pages: HTMLCanvasElement[] = [];
  let canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  let ctx = canvas.getContext('2d')!;
  let y = margin;

  const startPage = () => {
    canvas = document.createElement('canvas');
    canvas.width = W;
    canvas.height = H;
    ctx = canvas.getContext('2d')!;
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, W, H);

    // Subtle header rule
    ctx.fillStyle = '#1E3A8A';
    ctx.fillRect(0, 0, W, 10);

    // Page header
    ctx.direction = 'rtl';
    ctx.textAlign = 'right';
    ctx.fillStyle = '#6B7280';
    ctx.font = '500 20px "Vazirmatn", sans-serif';
    ctx.fillText(`کیاشا Germany  ·  جزوه آموزشی ${level.labelFa} (${level.code})`, W - margin, 52);

    ctx.direction = 'ltr';
    ctx.textAlign = 'left';
    ctx.font = '600 18px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(lesson.titleDe, margin, 52);

    ctx.strokeStyle = '#E5E7EB';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(margin, 72);
    ctx.lineTo(W - margin, 72);
    ctx.stroke();

    y = 112;
  };

  const finishPage = () => {
    const pageNum = pages.length + 1;
    ctx.strokeStyle = '#E5E7EB';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(margin, H - 64);
    ctx.lineTo(W - margin, H - 64);
    ctx.stroke();

    ctx.direction = 'rtl';
    ctx.textAlign = 'right';
    ctx.fillStyle = '#9CA3AF';
    ctx.font = '400 18px "Vazirmatn", sans-serif';
    ctx.fillText('تولیدشده به صورت آفلاین در کیاشا Germany', W - margin, H - 32);

    ctx.direction = 'ltr';
    ctx.textAlign = 'left';
    ctx.font = '500 18px "IBM Plex Mono", monospace';
    ctx.fillText(`Page ${pageNum}`, margin, H - 32);

    pages.push(canvas);
  };

  const ensureSpace = (needed: number) => {
    if (y + needed > H - 96) {
      finishPage();
      startPage();
    }
  };

  const drawSectionTitle = (titleFa: string) => {
    ensureSpace(70);
    y += 18;
    ctx.fillStyle = '#EEF2FF';
    ctx.fillRect(margin, y - 28, contentW, 44);
    ctx.direction = 'rtl';
    ctx.textAlign = 'right';
    ctx.fillStyle = '#1E3A8A';
    ctx.font = '700 25px "Vazirmatn", sans-serif';
    ctx.fillText(titleFa, W - margin - 18, y + 3);
    y += 40;
  };

  const drawParagraphFa = (text: string, size = 21, color = '#1F2937', lineH = 36) => {
    ctx.direction = 'rtl';
    ctx.textAlign = 'right';
    ctx.fillStyle = color;
    ctx.font = `400 ${size}px "Vazirmatn", sans-serif`;
    const lines = wrapLines(ctx, text, contentW - 12);
    for (const ln of lines) {
      ensureSpace(lineH);
      ctx.fillText(ln, W - margin, y);
      y += lineH;
    }
    y += 8;
  };

  const drawParagraphDe = (text: string, size = 20, color = '#111827', lineH = 32) => {
    ctx.direction = 'ltr';
    ctx.textAlign = 'left';
    ctx.fillStyle = color;
    ctx.font = `500 ${size}px "Plus Jakarta Sans", sans-serif`;
    const lines = wrapLines(ctx, text, contentW - 12);
    for (const ln of lines) {
      ensureSpace(lineH);
      ctx.fillText(ln, margin, y);
      y += lineH;
    }
    y += 8;
  };

  // Start page 1
  startPage();

  // Title block
  ctx.direction = 'rtl';
  ctx.textAlign = 'right';
  ctx.fillStyle = '#111827';
  ctx.font = '700 38px "Vazirmatn", sans-serif';
  const titleLines = wrapLines(ctx, `درس ${lesson.order}: ${lesson.titleFa}`, contentW);
  for (const ln of titleLines) {
    ctx.fillText(ln, W - margin, y + 12);
    y += 52;
  }

  ctx.direction = 'ltr';
  ctx.textAlign = 'left';
  ctx.fillStyle = '#1D4ED8';
  ctx.font = '600 24px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(lesson.titleDe, margin, y + 8);
  y += 42;

  drawParagraphFa(lesson.summaryFa, 22, '#374151', 38);

  // Objectives
  drawSectionTitle('اهداف این درس');
  for (const obj of lesson.objectivesFa) {
    drawParagraphFa(`•  ${obj}`, 20, '#1F2937', 34);
  }

  // Vocabulary
  drawSectionTitle('واژگان کلیدی و مثال‌ها');
  for (const v of lesson.vocabulary) {
    ensureSpace(110);
    ctx.strokeStyle = '#E5E7EB';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(margin, y + 2);
    ctx.lineTo(W - margin, y + 2);
    ctx.stroke();
    y += 28;

    const fullDe = `${v.article ? v.article + ' ' : ''}${v.de}${v.plural ? `  (Pl: ${v.plural})` : ''}`;
    ctx.direction = 'ltr';
    ctx.textAlign = 'left';
    ctx.fillStyle = v.article === 'der' ? '#1D4ED8' : v.article === 'die' ? '#B91C1C' : v.article === 'das' ? '#047857' : '#111827';
    ctx.font = '700 22px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(fullDe, margin, y);

    ctx.direction = 'rtl';
    ctx.textAlign = 'right';
    ctx.fillStyle = '#111827';
    ctx.font = '600 22px "Vazirmatn", sans-serif';
    ctx.fillText(`${v.fa}  —  (${v.phonetic})`, W - margin, y);
    y += 30;

    if (v.examples[0]) {
      drawParagraphDe(v.examples[0].de, 18, '#374151', 26);
      drawParagraphFa(v.examples[0].fa, 18, '#4B5563', 28);
    }
  }

  // Grammar
  drawSectionTitle('نکات گرامری و ساختار');
  for (const gp of lesson.grammarPoints) {
    ensureSpace(90);
    ctx.direction = 'rtl';
    ctx.textAlign = 'right';
    ctx.fillStyle = '#111827';
    ctx.font = '700 23px "Vazirmatn", sans-serif';
    ctx.fillText(`${gp.title}  (${gp.tier})`, W - margin, y);
    y += 34;
    drawParagraphFa(gp.summaryFa, 20, '#374151', 34);
    for (const ex of gp.examples) {
      drawParagraphDe(`→ ${ex.de}`, 19, '#1E3A8A', 28);
      drawParagraphFa(ex.fa, 19, '#4B5563', 30);
    }
    if (gp.commonMistake) {
      drawParagraphFa(`اشتباه رایج: ${gp.commonMistake.wrong}   |   صحیح: ${gp.commonMistake.right}`, 18, '#B91C1C', 30);
      drawParagraphFa(`دلیل: ${gp.commonMistake.reasonFa}`, 18, '#374151', 30);
    }
  }

  // Dialogue
  drawSectionTitle('مکالمه کاربردی درس');
  for (const line of lesson.dialogue) {
    ensureSpace(90);
    ctx.direction = 'ltr';
    ctx.textAlign = 'left';
    ctx.fillStyle = '#1E3A8A';
    ctx.font = '700 20px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(`${line.speaker}:  ${line.de}`, margin, y);
    y += 28;
    drawParagraphFa(`${line.fa}  (${line.phonetic})`, 19, '#4B5563', 30);
  }

  // Reading
  drawSectionTitle(`خواندن: ${lesson.reading.titleFa}`);
  drawParagraphDe(lesson.reading.textDe, 20, '#111827', 32);
  y += 6;
  drawParagraphFa(lesson.reading.textFa, 20, '#374151', 34);

  // Writing
  drawSectionTitle('تمرین نوشتن و پاسخ نمونه');
  drawParagraphFa(lesson.writing.promptFa, 20, '#111827', 34);
  drawParagraphDe(lesson.writing.sampleAnswerDe, 19, '#047857', 30);
  drawParagraphFa(lesson.writing.sampleAnswerFa, 19, '#374151', 32);

  finishPage();

  // Assemble real PDF
  const pdf = new jsPDF({ orientation: 'portrait', unit: 'pt', format: 'a4' });
  const pdfW = pdf.internal.pageSize.getWidth();
  const pdfH = pdf.internal.pageSize.getHeight();

  pages.forEach((pCanvas, idx) => {
    if (idx > 0) pdf.addPage();
    const imgData = pCanvas.toDataURL('image/jpeg', 0.88);
    pdf.addImage(imgData, 'JPEG', 0, 0, pdfW, pdfH);
  });

  return pdf.output('blob');
}

export async function downloadLessonPdf(lesson: Lesson): Promise<void> {
  const blob = await generateLessonPdfBlob(lesson);
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `Kiasha-Germany-${lesson.level.toUpperCase()}-Lesson-${lesson.order}.pdf`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 5000);
}

// Clean illustrated flashcard PDF generator for each Gallery item (DE + EN + visual, no examples)
export async function generateGalleryClipPdfBlob(clip: import('../types').GalleryClip): Promise<Blob> {
  if (document.fonts && document.fonts.ready) {
    await document.fonts.ready;
  }

  const W = 1240;
  const H = 1754;
  const margin = 84;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d')!;

  // Soft card background
  ctx.fillStyle = '#FFFDF9';
  ctx.fillRect(0, 0, W, H);

  // Colored top stripe
  ctx.fillStyle = clip.accentHex;
  ctx.fillRect(0, 0, W, 24);

  // Header
  ctx.direction = 'rtl';
  ctx.textAlign = 'right';
  ctx.fillStyle = '#475569';
  ctx.font = '600 24px "Vazirmatn", sans-serif';
  ctx.fillText(`کیاشا Germany  ·  گالری مصور (${clip.categoryFa})`, W - margin, 74);

  ctx.direction = 'ltr';
  ctx.textAlign = 'left';
  ctx.font = '600 22px "IBM Plex Mono", monospace';
  ctx.fillText(`#${clip.order}`, margin, 74);

  // Big visual frame
  ctx.fillStyle = '#F8FAFC';
  ctx.strokeStyle = clip.accentHex;
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.roundRect(margin, 140, W - margin * 2, 680, 36);
  ctx.fill();
  ctx.stroke();

  if (clip.category === 'colors' && clip.swatchHex) {
    // Solid color swatch circle
    ctx.fillStyle = clip.swatchHex;
    ctx.beginPath();
    ctx.arc(W / 2, 480, 210, 0, Math.PI * 2);
    ctx.fill();
    ctx.lineWidth = 14;
    ctx.strokeStyle = '#FFFFFF';
    ctx.stroke();
    ctx.textAlign = 'center';
    ctx.direction = 'ltr';
    ctx.font = '120px "Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji", sans-serif';
    ctx.fillText(clip.emoji, W / 2, 520);
  } else if (clip.category === 'numbers' && clip.numberValue !== undefined) {
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.arc(W / 2, 480, 220, 0, Math.PI * 2);
    ctx.fill();
    ctx.lineWidth = 10;
    ctx.strokeStyle = clip.accentHex;
    ctx.stroke();
    ctx.fillStyle = clip.accentHex;
    ctx.textAlign = 'center';
    ctx.direction = 'ltr';
    ctx.font = '800 220px "IBM Plex Mono", monospace';
    ctx.fillText(String(clip.numberValue), W / 2, 555);
  } else {
    ctx.textAlign = 'center';
    ctx.direction = 'ltr';
    ctx.font = '320px "Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji", sans-serif';
    ctx.fillText(clip.emoji, W / 2, 585);
  }

  const fullDe = clip.article ? `${clip.article} ${clip.wordDe}` : clip.wordDe;

  // Big German Word
  ctx.textAlign = 'center';
  ctx.direction = 'ltr';
  ctx.fillStyle = clip.accentHex;
  ctx.font = '800 96px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(fullDe, W / 2, 990);

  // Persian label
  ctx.direction = 'rtl';
  ctx.fillStyle = '#0F172A';
  ctx.font = '700 68px "Vazirmatn", sans-serif';
  ctx.fillText(clip.wordFa, W / 2, 1120);

  // Phonetic guide
  ctx.fillStyle = '#475569';
  ctx.font = '600 38px "Vazirmatn", sans-serif';
  ctx.fillText(clip.phoneticFa, W / 2, 1210);

  // English box
  ctx.fillStyle = '#EEF2FF';
  ctx.beginPath();
  ctx.roundRect(margin + 120, 1290, W - (margin + 120) * 2, 150, 26);
  ctx.fill();

  ctx.direction = 'ltr';
  ctx.fillStyle = '#1D4ED8';
  ctx.font = '700 54px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(`English: ${clip.wordEn}`, W / 2, 1384);

  // Footer
  ctx.direction = 'rtl';
  ctx.fillStyle = '#94A3B8';
  ctx.font = '500 22px "Vazirmatn", sans-serif';
  ctx.fillText('کیاشا Germany — کارت آموزشی آفلاین (آلمانی و انگلیسی)', W / 2, H - 64);

  const pdf = new jsPDF({ orientation: 'portrait', unit: 'pt', format: 'a4' });
  const imgData = canvas.toDataURL('image/jpeg', 0.9);
  pdf.addImage(imgData, 'JPEG', 0, 0, pdf.internal.pageSize.getWidth(), pdf.internal.pageSize.getHeight());
  return pdf.output('blob');
}

export async function downloadGalleryClipPdf(clip: import('../types').GalleryClip): Promise<void> {
  const blob = await generateGalleryClipPdfBlob(clip);
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `Kiasha-Gallery-${clip.order}-${clip.wordDe.replace(/[^a-zA-Z0-9]/g, '')}.pdf`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 5000);
}

// Bulk category PDF booklet generator — renders 12 illustrated trilingual cards per A4 page (3x4 grid)
export async function generateGalleryCategoryPdfBlob(
  clips: import('../types').GalleryClip[],
  categoryLabelFa: string,
  onProgress?: (percent: number) => void
): Promise<Blob> {
  if (document.fonts && document.fonts.ready) {
    await document.fonts.ready;
  }

  const W = 1240;
  const H = 1754; // A4 portrait
  const marginX = 54;
  const headerH = 112;
  const footerH = 64;
  const cols = 3;
  const rows = 4;
  const perPage = cols * rows;
  const gapX = 22;
  const gapY = 22;
  const cellW = (W - marginX * 2 - gapX * (cols - 1)) / cols;
  const cellH = (H - headerH - footerH - gapY * (rows - 1)) / rows;

  const totalPages = Math.max(1, Math.ceil(clips.length / perPage));
  const pdf = new jsPDF({ orientation: 'portrait', unit: 'pt', format: 'a4' });
  const pdfW = pdf.internal.pageSize.getWidth();
  const pdfH = pdf.internal.pageSize.getHeight();

  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d')!;

  const fitText = (text: string, maxW: number): string => {
    if (ctx.measureText(text).width <= maxW) return text;
    let out = text;
    while (out.length > 2 && ctx.measureText(out + '…').width > maxW) {
      out = out.slice(0, -1);
    }
    return out + '…';
  };

  for (let p = 0; p < totalPages; p++) {
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, W, H);

    // Top bar
    ctx.fillStyle = '#1E3A8A';
    ctx.fillRect(0, 0, W, 12);

    ctx.direction = 'rtl';
    ctx.textAlign = 'right';
    ctx.fillStyle = '#0F172A';
    ctx.font = '700 28px "Vazirmatn", sans-serif';
    ctx.fillText(`کیاشا Germany — مجموعه کامل «${categoryLabelFa}» (${clips.length} آیتم)`, W - marginX, 60);

    ctx.direction = 'ltr';
    ctx.textAlign = 'left';
    ctx.fillStyle = '#475569';
    ctx.font = '600 20px "IBM Plex Mono", monospace';
    ctx.fillText(`${p + 1} / ${totalPages}`, marginX, 58);

    ctx.strokeStyle = '#E2E8F0';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(marginX, 84);
    ctx.lineTo(W - marginX, 84);
    ctx.stroke();

    const slice = clips.slice(p * perPage, (p + 1) * perPage);
    slice.forEach((clip, idx) => {
      const col = idx % cols;
      const row = Math.floor(idx / cols);
      const x = marginX + col * (cellW + gapX);
      const y = headerH + row * (cellH + gapY);
      const cx = x + cellW / 2;

      // Card surface
      ctx.fillStyle = '#F8FAFC';
      ctx.strokeStyle = '#CBD5E1';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(x, y, cellW, cellH, 18);
      ctx.fill();
      ctx.stroke();

      // Accent top strip
      ctx.fillStyle = clip.accentHex;
      ctx.beginPath();
      ctx.roundRect(x, y, cellW, 8, [18, 18, 0, 0]);
      ctx.fill();

      // Order badge
      ctx.direction = 'ltr';
      ctx.textAlign = 'left';
      ctx.fillStyle = '#64748B';
      ctx.font = '600 17px "IBM Plex Mono", monospace';
      ctx.fillText(`#${clip.order}`, x + 14, y + 32);

      // Visual
      const visualY = y + 114;
      if (clip.category === 'colors' && clip.swatchHex) {
        ctx.fillStyle = clip.swatchHex;
        ctx.beginPath();
        ctx.arc(cx, visualY - 12, 54, 0, Math.PI * 2);
        ctx.fill();
        ctx.lineWidth = 5;
        ctx.strokeStyle = '#FFFFFF';
        ctx.stroke();
        ctx.textAlign = 'center';
        ctx.font = '46px "Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji", sans-serif';
        ctx.fillText(clip.emoji, cx, visualY + 4);
      } else if (clip.category === 'numbers' && clip.numberValue !== undefined) {
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(cx, visualY - 12, 56, 0, Math.PI * 2);
        ctx.fill();
        ctx.lineWidth = 5;
        ctx.strokeStyle = clip.accentHex;
        ctx.stroke();
        ctx.fillStyle = clip.accentHex;
        ctx.textAlign = 'center';
        ctx.font = '800 54px "IBM Plex Mono", monospace';
        ctx.fillText(String(clip.numberValue), cx, visualY + 7);
      } else {
        ctx.textAlign = 'center';
        ctx.font = '82px "Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji", sans-serif';
        ctx.fillText(clip.emoji, cx, visualY + 14);
      }

      // German word
      const fullDe = clip.article ? `${clip.article} ${clip.wordDe}` : clip.wordDe;
      ctx.direction = 'ltr';
      ctx.textAlign = 'center';
      ctx.fillStyle = clip.accentHex;
      ctx.font = '700 26px "Plus Jakarta Sans", sans-serif';
      ctx.fillText(fitText(fullDe, cellW - 26), cx, y + 214);

      // Persian word
      ctx.direction = 'rtl';
      ctx.fillStyle = '#0F172A';
      ctx.font = '700 24px "Vazirmatn", sans-serif';
      ctx.fillText(fitText(clip.wordFa, cellW - 26), cx, y + 258);

      // Phonetic
      ctx.fillStyle = '#64748B';
      ctx.font = '500 18px "Vazirmatn", sans-serif';
      ctx.fillText(fitText(clip.phoneticFa, cellW - 26), cx, y + 292);

      // English bar
      ctx.fillStyle = '#EEF2FF';
      ctx.beginPath();
      ctx.roundRect(x + 16, y + 312, cellW - 32, 42, 10);
      ctx.fill();
      ctx.direction = 'ltr';
      ctx.fillStyle = '#1D4ED8';
      ctx.font = '600 19px "Plus Jakarta Sans", sans-serif';
      ctx.fillText(fitText(clip.wordEn, cellW - 48), cx, y + 340);
    });

    // Footer
    ctx.direction = 'rtl';
    ctx.textAlign = 'right';
    ctx.fillStyle = '#94A3B8';
    ctx.font = '400 17px "Vazirmatn", sans-serif';
    ctx.fillText('کیاشا Germany — کتابچه آفلاین آلمانی، فارسی و انگلیسی', W - marginX, H - 24);

    if (p > 0) pdf.addPage();
    pdf.addImage(canvas.toDataURL('image/jpeg', 0.84), 'JPEG', 0, 0, pdfW, pdfH);

    onProgress?.(Math.round(((p + 1) / totalPages) * 100));
    // Yield to browser UI so progress bar updates smoothly on large categories
    await new Promise((r) => setTimeout(r, 0));
  }

  return pdf.output('blob');
}

export async function downloadGalleryCategoryPdf(
  clips: import('../types').GalleryClip[],
  categoryId: string,
  categoryLabelFa: string,
  onProgress?: (percent: number) => void
): Promise<void> {
  const blob = await generateGalleryCategoryPdfBlob(clips, categoryLabelFa, onProgress);
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `Kiasha-Gallery-${categoryId}-${clips.length}-items.pdf`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 5000);
}
