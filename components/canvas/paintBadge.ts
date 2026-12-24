import { PORTFOLIO } from '@/data/portfolio';

export const BADGE_W = 640;
export const BADGE_H = 960;

function token(name: string, fallback: string): string {
  if (typeof document === 'undefined') return fallback;
  const v = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  return v || fallback;
}

function roundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

const SANS = '"Space Grotesk", "Inter", system-ui, sans-serif';
const MONO = '"JetBrains Mono", ui-monospace, monospace';
const SERIF = '"Instrument Serif", Georgia, serif';

async function fontsReady() {
  try {
    await Promise.all([
      document.fonts.load(`700 40px ${SANS}`),
      document.fonts.load(`400 20px ${MONO}`),
      document.fonts.load(`italic 400 40px ${SERIF}`),
    ]);
  } catch {
    // proceed with system fonts
  }
}

export async function paintBadgeFront(): Promise<HTMLCanvasElement> {
  await fontsReady();
  const c = document.createElement('canvas');
  c.width = BADGE_W;
  c.height = BADGE_H;
  const ctx = c.getContext('2d')!;

  const ink = token('--fg-primary', '#121a2e');
  const surface = token('--bg-surface', '#fbf8f2');
  const muted = token('--fg-muted', '#58554f');
  const line = token('--border-subtle', '#ddd5c6');
  const onInk = token('--on-ink-color', '#f8f5ee');
  const green = token('--accent-lime', '#32604e');
  const gold = token('--accent-gold', '#8a6d46');

  roundRect(ctx, 0, 0, BADGE_W, BADGE_H, 44);
  ctx.save();
  ctx.clip();

  ctx.fillStyle = surface;
  ctx.fillRect(0, 0, BADGE_W, BADGE_H);

  // Top navy band
  ctx.fillStyle = ink;
  ctx.fillRect(0, 0, BADGE_W, 186);

  // Lanyard slot cutout
  ctx.fillStyle = surface;
  roundRect(ctx, BADGE_W / 2 - 54, 30, 108, 22, 11);
  ctx.fill();

  ctx.fillStyle = onInk;
  ctx.font = `600 20px ${MONO}`;
  ctx.textBaseline = 'alphabetic';
  ctx.fillText(PORTFOLIO.brand.labName, 48, 112);

  ctx.globalAlpha = 0.7;
  ctx.font = `400 16px ${MONO}`;
  ctx.fillText('AI & SOFTWARE ENGINEERING', 48, 144);
  ctx.globalAlpha = 1;

  // VP circular monogram
  ctx.strokeStyle = gold;
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.arc(BADGE_W - 88, 118, 34, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = onInk;
  ctx.font = `italic 400 32px ${SERIF}`;
  ctx.textAlign = 'center';
  ctx.fillText(PORTFOLIO.studio.monogram, BADGE_W - 88, 129);
  ctx.textAlign = 'left';

  // Approved portrait frame
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';
  const px = 148;
  const py = 232;
  const pw = BADGE_W - px * 2;
  const ph = 398;
  try {
    const img = await loadImage(`${basePath}/portrait.jpg`);
    ctx.save();
    roundRect(ctx, px, py, pw, ph, 28);
    ctx.clip();
    const scale = Math.max(pw / img.width, ph / img.height);
    const dw = img.width * scale;
    const dh = img.height * scale;
    ctx.drawImage(img, px + (pw - dw) / 2, py + (ph - dh) * 0.2, dw, dh);
    ctx.restore();
  } catch {
    ctx.fillStyle = line;
    roundRect(ctx, px, py, pw, ph, 28);
    ctx.fill();
  }
  ctx.strokeStyle = gold;
  ctx.lineWidth = 3;
  roundRect(ctx, px, py, pw, ph, 28);
  ctx.stroke();

  // Name & role
  ctx.textAlign = 'center';
  ctx.fillStyle = ink;
  ctx.font = `700 46px ${SANS}`;
  ctx.fillText(PORTFOLIO.brand.ownerName, BADGE_W / 2, 704);

  ctx.fillStyle = green;
  ctx.font = `italic 400 34px ${SERIF}`;
  ctx.fillText(PORTFOLIO.brand.title, BADGE_W / 2, 752);

  ctx.fillStyle = muted;
  ctx.font = `500 18px ${MONO}`;
  ctx.fillText(PORTFOLIO.brand.location.toUpperCase(), BADGE_W / 2, 796);
  ctx.textAlign = 'left';

  // Divider & subtle embossed footer (no private registration IDs)
  ctx.strokeStyle = line;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(48, 840);
  ctx.lineTo(BADGE_W - 48, 840);
  ctx.stroke();

  ctx.fillStyle = muted;
  ctx.font = `500 16px ${MONO}`;
  ctx.fillText('OPEN TO OPPORTUNITIES', 48, 888);

  ctx.fillStyle = green;
  ctx.beginPath();
  ctx.arc(BADGE_W - 60, 882, 8, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = ink;
  ctx.font = `500 15px ${MONO}`;
  ctx.textAlign = 'right';
  ctx.fillText('ACTIVE', BADGE_W - 80, 888);
  ctx.textAlign = 'left';

  // Outer hairline border
  ctx.strokeStyle = line;
  ctx.lineWidth = 4;
  roundRect(ctx, 2, 2, BADGE_W - 4, BADGE_H - 4, 42);
  ctx.stroke();

  ctx.restore();
  return c;
}

export async function paintBadgeBack(): Promise<HTMLCanvasElement> {
  await fontsReady();
  const c = document.createElement('canvas');
  c.width = BADGE_W;
  c.height = BADGE_H;
  const ctx = c.getContext('2d')!;

  const ink = token('--fg-primary', '#121a2e');
  const onInk = token('--on-ink-color', '#f8f5ee');
  const gold = token('--accent-gold', '#c8a97e');

  roundRect(ctx, 0, 0, BADGE_W, BADGE_H, 44);
  ctx.save();
  ctx.clip();

  ctx.fillStyle = ink;
  ctx.fillRect(0, 0, BADGE_W, BADGE_H);

  // Subtle architectural dot grid
  ctx.fillStyle = onInk;
  ctx.globalAlpha = 0.08;
  for (let gy = 32; gy < BADGE_H; gy += 36) {
    for (let gx = 32; gx < BADGE_W; gx += 36) {
      ctx.beginPath();
      ctx.arc(gx, gy, 1.6, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.globalAlpha = 1;

  // Slot cutout hint
  ctx.fillStyle = onInk;
  ctx.globalAlpha = 0.18;
  roundRect(ctx, BADGE_W / 2 - 54, 30, 108, 22, 11);
  ctx.fill();
  ctx.globalAlpha = 1;

  // Monogram mark
  ctx.fillStyle = onInk;
  ctx.textAlign = 'center';
  ctx.font = `italic 400 132px ${SERIF}`;
  ctx.fillText('vp.', BADGE_W / 2, 210);

  ctx.fillStyle = gold;
  ctx.font = `500 18px ${MONO}`;
  ctx.fillText('CORE CAPABILITIES', BADGE_W / 2, 272);

  // Capabilities list
  ctx.textAlign = 'left';
  ctx.font = `500 22px ${SANS}`;
  PORTFOLIO.identityCard.backCapabilities.forEach((cap, idx) => {
    const y = 340 + idx * 54;
    ctx.fillStyle = gold;
    ctx.font = `500 17px ${MONO}`;
    ctx.fillText(`0${idx + 1}`, 76, y);
    ctx.fillStyle = onInk;
    ctx.font = `500 24px ${SANS}`;
    ctx.fillText(cap, 128, y);
    ctx.strokeStyle = onInk;
    ctx.globalAlpha = 0.12;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(76, y + 18);
    ctx.lineTo(BADGE_W - 76, y + 18);
    ctx.stroke();
    ctx.globalAlpha = 1;
  });

  // Education & profiles
  ctx.textAlign = 'center';
  ctx.fillStyle = gold;
  ctx.font = `500 15px ${MONO}`;
  ctx.fillText('MCA (ONGOING) · B.SC. CS', BADGE_W / 2, 728);
  ctx.fillStyle = onInk;
  ctx.globalAlpha = 0.85;
  ctx.font = `400 19px ${SANS}`;
  ctx.fillText('Gandhigram Rural Institute', BADGE_W / 2, 762);

  ctx.globalAlpha = 0.7;
  ctx.font = `400 16px ${MONO}`;
  ctx.fillText('github.com/vijaymahes9080', BADGE_W / 2, 826);
  ctx.fillText('linkedin.com/in/vijaypradhaps', BADGE_W / 2, 856);

  ctx.globalAlpha = 0.45;
  ctx.font = `400 14px ${MONO}`;
  ctx.fillText('CLICK TO FLIP  ·  DRAG TO SWING', BADGE_W / 2, 912);
  ctx.globalAlpha = 1;

  ctx.restore();
  return c;
}

export function paintStrapTexture(): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 64;
  const ctx = c.getContext('2d')!;

  const ink = token('--fg-primary', '#121a2e');
  const onInk = token('--on-ink-color', '#f8f5ee');

  ctx.fillStyle = ink;
  ctx.fillRect(0, 0, c.width, c.height);

  // Subtle woven twill diagonal lines
  ctx.strokeStyle = onInk;
  ctx.globalAlpha = 0.06;
  ctx.lineWidth = 2;
  for (let x = -64; x < c.width + 64; x += 12) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x + 32, c.height);
    ctx.stroke();
  }

  ctx.globalAlpha = 0.85;
  ctx.fillStyle = onInk;
  ctx.font = `600 22px ${MONO}`;
  ctx.textBaseline = 'middle';
  ctx.fillText('THE INTELLIGENCE LAB  ·  VP  ·', 18, 33);

  return c;
}
