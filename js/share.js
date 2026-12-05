import { getCurrentResult } from './results.js';

export async function generateShareCard(format = 'story') {
  const { type, vector, favArtist } = getCurrentResult();
  const w = 1080;
  const h = format === 'story' ? 1920 : 1080;

  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');

  // Background gradient
  const bg = ctx.createLinearGradient(0, 0, 0, h);
  bg.addColorStop(0, '#0a0a0a');
  bg.addColorStop(1, '#1a1a2e');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  // Subtle radial glow
  const glow = ctx.createRadialGradient(w / 2, h * 0.35, 0, w / 2, h * 0.35, 400);
  glow.addColorStop(0, type.color + '22');
  glow.addColorStop(1, 'transparent');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, w, h);

  const cy = format === 'story' ? h * 0.08 : h * 0.06;

  // Logo text
  ctx.fillStyle = '#9e9e9e';
  ctx.font = '600 32px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('🎵 MuziekTwin', w / 2, cy);

  // Emoji
  const emojiY = format === 'story' ? h * 0.22 : h * 0.25;
  ctx.font = '160px system-ui';
  ctx.fillText(type.emoji, w / 2, emojiY);

  // "Je bent..."
  const subtitleY = emojiY + 80;
  ctx.fillStyle = type.color + 'cc';
  ctx.font = '600 36px system-ui, sans-serif';
  ctx.fillText('you are giving...', w / 2, subtitleY);

  // Type name
  const nameY = subtitleY + 70;
  ctx.fillStyle = type.color;
  ctx.font = '800 72px system-ui, sans-serif';
  ctx.fillText(type.name, w / 2, nameY);

  // Description (word-wrapped)
  const descY = nameY + 50;
  ctx.fillStyle = '#9e9e9e';
  ctx.font = '400 28px system-ui, sans-serif';
  wrapText(ctx, type.description, w / 2, descY, w - 160, 40);

  // Fav artist (if provided)
  if (favArtist) {
    const artistY = format === 'story' ? h * 0.54 : h * 0.62;
    ctx.fillStyle = '#616161';
    ctx.font = '400 24px system-ui, sans-serif';
    ctx.fillText('Favoriete artiest', w / 2, artistY);
    ctx.fillStyle = '#ffffff';
    ctx.font = '700 32px system-ui, sans-serif';
    ctx.fillText(favArtist.length > 30 ? favArtist.slice(0, 28) + '...' : favArtist, w / 2, artistY + 42);
  }

  // Trait badges
  const traitsY = format === 'story' ? (favArtist ? h * 0.63 : h * 0.58) : (favArtist ? h * 0.73 : h * 0.68);
  drawTraitBadges(ctx, type.traits, w / 2, traitsY, type.color);

  // Footer
  const footerY = format === 'story' ? h * 0.92 : h * 0.9;
  ctx.fillStyle = '#616161';
  ctx.font = '400 26px system-ui, sans-serif';
  ctx.fillText('Doe de vibe check', w / 2, footerY);
  ctx.fillStyle = type.color + '99';
  ctx.font = '600 28px system-ui, sans-serif';
  ctx.fillText('muziektwin.nl', w / 2, footerY + 40);

  return new Promise(resolve => canvas.toBlob(resolve, 'image/png'));
}

export async function shareOrDownload() {
  const blob = await generateShareCard('story');
  const file = new File([blob], 'mijn-muziektwin.png', { type: 'image/png' });

  if (navigator.canShare && navigator.canShare({ files: [file] })) {
    try {
      await navigator.share({ files: [file], title: 'Mijn MuziekTwin' });
      return;
    } catch (e) {
      if (e.name === 'AbortError') return;
    }
  }

  downloadBlob(blob, 'mijn-muziektwin.png');
}

function downloadBlob(blob, filename) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function wrapText(ctx, text, x, y, maxWidth, lineHeight) {
  const words = text.split(' ');
  let line = '';
  let currentY = y;

  for (const word of words) {
    const test = line + (line ? ' ' : '') + word;
    if (ctx.measureText(test).width > maxWidth && line) {
      ctx.fillText(line, x, currentY);
      line = word;
      currentY += lineHeight;
    } else {
      line = test;
    }
  }
  if (line) ctx.fillText(line, x, currentY);
}

function drawTraitBadges(ctx, traits, cx, y, color) {
  ctx.font = '600 26px system-ui, sans-serif';
  const padding = 32;
  const gap = 16;
  const height = 48;
  const radius = 24;

  const widths = traits.map(t => ctx.measureText(t).width + padding * 2);
  const totalWidth = widths.reduce((a, b) => a + b, 0) + gap * (traits.length - 1);
  let startX = cx - totalWidth / 2;

  traits.forEach((trait, i) => {
    const w = widths[i];
    const x = startX;

    ctx.fillStyle = color + '1a';
    ctx.strokeStyle = color + '44';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(x, y - height / 2, w, height, radius);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.fillText(trait, x + w / 2, y + 9);

    startX += w + gap;
  });

  ctx.textAlign = 'center';
}
