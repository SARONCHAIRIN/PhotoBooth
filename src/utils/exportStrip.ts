import type { Member, PoseInfo, StripBackground } from '../types';

export interface ExportStripOptions {
  member: Member;
  userShots: (string | null)[];
  background: StripBackground;
  showCaption: boolean;
  dateLabel: string;
  withLabel?: string;
}

function loadImage(src: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

function drawCoverImage(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  x: number,
  y: number,
  w: number,
  h: number,
  alignX = 0.5,
  alignY = 0.5
) {
  const imgRatio = img.width / img.height;
  const targetRatio = w / h;
  let sx = 0;
  let sy = 0;
  let sw = img.width;
  let sh = img.height;

  if (imgRatio > targetRatio) {
    sw = img.height * targetRatio;
    sx = (img.width - sw) * alignX;
  } else {
    sh = img.width / targetRatio;
    sy = (img.height - sh) * alignY;
  }

  ctx.drawImage(img, sx, sy, sw, sh, x, y, w, h);
}

function paintCanvasBackground(
  ctx: CanvasRenderingContext2D,
  bg: StripBackground,
  width: number,
  height: number
) {
  switch (bg.id) {
    case 'teal-gradient': {
      const grad = ctx.createLinearGradient(0, 0, width * 0.25, height);
      grad.addColorStop(0, '#eff2f2');
      grad.addColorStop(0.52, '#c6dede');
      grad.addColorStop(1, '#8fb9bb');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);
      break;
    }
    case 'night-teal': {
      const grad = ctx.createLinearGradient(0, 0, width * 0.25, height);
      grad.addColorStop(0, '#0d1416');
      grad.addColorStop(0.55, '#103235');
      grad.addColorStop(1, '#165251');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);
      break;
    }
    case 'fine-stripes': {
      ctx.fillStyle = '#e5ecec';
      ctx.fillRect(0, 0, width, height);
      ctx.fillStyle = '#c8dbdd';
      for (let x = 0; x < width; x += 32) {
        ctx.fillRect(x + 26, 0, 5, height);
      }
      break;
    }
    case 'grid-paper': {
      ctx.fillStyle = '#eef3f3';
      ctx.fillRect(0, 0, width, height);
      ctx.strokeStyle = 'rgba(15, 107, 102, 0.16)';
      ctx.lineWidth = 2;
      const step = 38;
      for (let x = 0; x <= width; x += step) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y <= height; y += step) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }
      break;
    }
    case 'polka-dot': {
      ctx.fillStyle = '#132224';
      ctx.fillRect(0, 0, width, height);
      ctx.fillStyle = 'rgba(162, 212, 210, 0.26)';
      const step = 34;
      for (let y = step / 2; y < height; y += step) {
        for (let x = step / 2; x < width; x += step) {
          ctx.beginPath();
          ctx.arc(x, y, 4.2, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      break;
    }
    case 'checker': {
      const size = 28;
      for (let y = 0; y < height; y += size) {
        for (let x = 0; x < width; x += size) {
          const isAlt = ((x / size) + (y / size)) % 2 === 0;
          ctx.fillStyle = isAlt ? '#d3e2e3' : '#eff3f3';
          ctx.fillRect(x, y, size, size);
        }
      }
      break;
    }
    case 'diagonal-hatch': {
      ctx.fillStyle = '#121c1e';
      ctx.fillRect(0, 0, width, height);
      ctx.strokeStyle = '#1f3638';
      ctx.lineWidth = 7;
      for (let i = -height; i < width + height; i += 32) {
        ctx.beginPath();
        ctx.moveTo(i, 0);
        ctx.lineTo(i - height, height);
        ctx.stroke();
      }
      break;
    }
    case 'film-sprockets': {
      ctx.fillStyle = '#14181a';
      ctx.fillRect(0, 0, width, height);
      // Draw crisp 35mm film sprocket holes along both vertical edges
      const holeW = 24;
      const holeH = 38;
      const gap = 36;
      const leftX = 16;
      const rightX = width - 16 - holeW;
      ctx.fillStyle = '#dfe7e7';
      for (let y = 28; y < height - holeH; y += holeH + gap) {
        ctx.beginPath();
        ctx.roundRect(leftX, y, holeW, holeH, 5);
        ctx.fill();
        ctx.beginPath();
        ctx.roundRect(rightX, y, holeW, holeH, 5);
        ctx.fill();
      }
      break;
    }
    default: {
      ctx.fillStyle = bg.stripStyle.background;
      ctx.fillRect(0, 0, width, height);
      break;
    }
  }
}

function drawPlaceholderPose(
  ctx: CanvasRenderingContext2D,
  member: Member,
  pose: PoseInfo,
  x: number,
  y: number,
  w: number,
  h: number
) {
  const grad = ctx.createLinearGradient(x, y, x + w, y + h);
  grad.addColorStop(0, '#dde7e8');
  grad.addColorStop(1, '#b6ced0');
  ctx.fillStyle = grad;
  ctx.fillRect(x, y, w, h);

  // Subtle inner framing line
  ctx.strokeStyle = 'rgba(15, 107, 102, 0.22)';
  ctx.lineWidth = 2;
  ctx.strokeRect(x + 18, y + 18, w - 36, h - 36);

  const cx = x + w / 2;
  const cy = y + h * 0.44;

  // Minimal editorial silhouette/pose glyph
  ctx.strokeStyle = '#0f3f3d';
  ctx.fillStyle = '#0f3f3d';
  ctx.lineWidth = 5;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  // Head
  ctx.beginPath();
  ctx.arc(cx, cy - 36, 36, 0, Math.PI * 2);
  ctx.stroke();

  // Shoulders
  ctx.beginPath();
  ctx.moveTo(cx - 72, cy + 58);
  ctx.quadraticCurveTo(cx, cy + 2, cx + 72, cy + 58);
  ctx.stroke();

  // Pose-specific minimalist gesture accent
  if (pose.index === 1) {
    // Classic V peace sign
    ctx.beginPath();
    ctx.moveTo(cx + 58, cy - 2);
    ctx.lineTo(cx + 46, cy - 42);
    ctx.moveTo(cx + 58, cy - 2);
    ctx.lineTo(cx + 76, cy - 38);
    ctx.stroke();
  } else if (pose.index === 2) {
    // Cheek heart arc
    ctx.beginPath();
    ctx.moveTo(cx + 40, cy - 36);
    ctx.quadraticCurveTo(cx + 74, cy - 60, cx + 68, cy - 22);
    ctx.quadraticCurveTo(cx + 62, cy - 2, cx + 40, cy - 8);
    ctx.stroke();
  } else if (pose.index === 3) {
    // Small finger heart emblem
    ctx.fillStyle = '#0f6b66';
    const hx = cx + 62;
    const hy = cy - 12;
    ctx.beginPath();
    ctx.moveTo(hx, hy + 14);
    ctx.bezierCurveTo(hx - 20, hy, hx - 20, hy - 22, hx, hy - 8);
    ctx.bezierCurveTo(hx + 20, hy - 22, hx + 20, hy, hx, hy + 14);
    ctx.fill();
  } else {
    // Cool gaze frame corners
    ctx.strokeStyle = '#0f6b66';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(cx - 64, cy - 72);
    ctx.lineTo(cx - 46, cy - 72);
    ctx.moveTo(cx - 64, cy - 72);
    ctx.lineTo(cx - 64, cy - 54);
    ctx.moveTo(cx + 64, cy - 72);
    ctx.lineTo(cx + 46, cy - 72);
    ctx.moveTo(cx + 64, cy - 72);
    ctx.lineTo(cx + 64, cy - 54);
    ctx.stroke();
  }

  // Labels
  ctx.fillStyle = '#0f181a';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '700 22px "Unbounded", system-ui, sans-serif';
  ctx.fillText(member.name.toUpperCase(), cx, y + h - 86);

  ctx.fillStyle = '#2d4d50';
  ctx.font = '600 18px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText(`Pose 0${pose.index} · ${pose.label}`, cx, y + h - 50);
}

function drawEmptyUserCell(
  ctx: CanvasRenderingContext2D,
  slotNumber: number,
  x: number,
  y: number,
  w: number,
  h: number
) {
  ctx.fillStyle = '#e6ecec';
  ctx.fillRect(x, y, w, h);
  ctx.fillStyle = '#33464a';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '700 44px "Unbounded", system-ui, sans-serif';
  ctx.fillText(`0${slotNumber}`, x + w / 2, y + h / 2);
}

export async function renderStripToDataUrl(options: ExportStripOptions): Promise<string> {
  const { member, userShots, background, showCaption, dateLabel, withLabel = 'with' } = options;

  // Ensure web fonts are loaded before rendering caption text
  if (document.fonts && document.fonts.ready) {
    try {
      await document.fonts.ready;
    } catch {
      // ignore font loading failures
    }
  }

  const width = 1200;
  const isFilm = background.id === 'film-sprockets';
  const sidePadding = isFilm ? 72 : 56;
  const topPadding = 56;
  const bottomPadding = showCaption ? 168 : 56;
  const cellGap = 24;
  const rowGap = 24;
  const borderWidth = 5;

  const usableWidth = width - sidePadding * 2;
  const cellW = Math.floor((usableWidth - cellGap) / 2);
  const cellH = cellW; // 1:1 square frame proportions matching live strip

  const totalHeight = topPadding + cellH * 4 + rowGap * 3 + bottomPadding;

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = totalHeight;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Canvas context unavailable');
  }

  // Paint strip background color or pattern
  paintCanvasBackground(ctx, background, width, totalHeight);

  // Subtle outer strip border
  ctx.strokeStyle = background.frameBorderColor;
  ctx.lineWidth = 8;
  ctx.strokeRect(4, 4, width - 8, totalHeight - 8);

  // Load all user shots and member pose images (deduplicating shared strip sheets)
  const uniqueStripSrcs = Array.from(
    new Set(member.poses.map((p) => p.stripImage).filter((s): s is string => Boolean(s)))
  );
  const stripImgEntries = await Promise.all(
    uniqueStripSrcs.map(async (src) => [src, await loadImage(src)] as const)
  );
  const stripImgMap = new Map(stripImgEntries);

  const [loadedUserImgs, loadedPoseImgs] = await Promise.all([
    Promise.all(userShots.map((src) => (src ? loadImage(src) : Promise.resolve(null)))),
    Promise.all(
      member.poses.map((pose) => {
        if (pose.stripImage && stripImgMap.get(pose.stripImage)) {
          return Promise.resolve(null);
        }
        return loadImage(pose.imagePath);
      })
    ),
  ]);

  // Draw 4 rows: separate bordered cells for user shot (left) & member pose (right)
  for (let row = 0; row < 4; row++) {
    const y = topPadding + row * (cellH + rowGap);
    const leftX = sidePadding;
    const rightX = sidePadding + cellW + cellGap;

    // LEFT CELL: User shot
    ctx.save();
    ctx.beginPath();
    ctx.rect(leftX, y, cellW, cellH);
    ctx.clip();
    const userImg = loadedUserImgs[row];
    if (userImg) {
      drawCoverImage(ctx, userImg, leftX, y, cellW, cellH);
    } else {
      drawEmptyUserCell(ctx, row + 1, leftX, y, cellW, cellH);
    }
    ctx.restore();

    ctx.strokeStyle = background.cellBorderColor;
    ctx.lineWidth = borderWidth;
    ctx.strokeRect(leftX, y, cellW, cellH);

    // RIGHT CELL: Member pose image (never overlapping or merging with left cell)
    const pose = member.poses[row];
    ctx.save();
    ctx.beginPath();
    ctx.rect(rightX, y, cellW, cellH);
    ctx.clip();

    const stripImg = pose.stripImage ? stripImgMap.get(pose.stripImage) : null;
    if (stripImg && pose.stripCrop) {
      const { sx, sy, sw, sh } = pose.stripCrop;
      ctx.drawImage(stripImg, sx, sy, sw, sh, rightX, y, cellW, cellH);
    } else {
      const poseImg = loadedPoseImgs[row];
      if (poseImg) {
        drawCoverImage(
          ctx,
          poseImg,
          rightX,
          y,
          cellW,
          cellH,
          pose.cropAlignX ?? 0.5,
          pose.cropAlignY ?? 0.25
        );
      } else {
        drawPlaceholderPose(ctx, member, pose, rightX, y, cellW, cellH);
      }
    }
    ctx.restore();

    ctx.strokeStyle = background.cellBorderColor;
    ctx.lineWidth = borderWidth;
    ctx.strokeRect(rightX, y, cellW, cellH);
  }

  // Bottom strip branding caption (strictly inside bottom margin)
  if (showCaption) {
    const footerCenterY = totalHeight - bottomPadding / 2;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    ctx.fillStyle = background.textColor;
    ctx.font = '700 38px "Unbounded", system-ui, sans-serif';
    ctx.fillText('BIAS FRAME', width / 2, footerCenterY - 22);

    ctx.fillStyle = background.mutedTextColor;
    ctx.font = '600 22px "Plus Jakarta Sans", "Noto Sans Khmer", system-ui, sans-serif';
    ctx.fillText(`${withLabel} ${member.name}  ·  ${dateLabel}`, width / 2, footerCenterY + 26);
  }

  return canvas.toDataURL('image/png');
}

function dataUrlToPngFile(dataUrl: string, fileName: string): File {
  const [header, base64 = ''] = dataUrl.split(',');
  const mimeMatch = header.match(/data:(.*?);base64/);
  const mimeType = mimeMatch?.[1] || 'image/png';
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return new File([bytes], fileName, { type: mimeType });
}

export async function createStripFile(options: ExportStripOptions): Promise<File> {
  const dataUrl = await renderStripToDataUrl(options);
  const safeName = options.member.slug;
  const dateToken = new Date().toISOString().slice(0, 10);
  const fileName = `bias-frame-${safeName}-${dateToken}.png`;
  return dataUrlToPngFile(dataUrl, fileName);
}

export function downloadStripFile(file: File): void {
  const objectUrl = URL.createObjectURL(file);
  const link = document.createElement('a');
  link.href = objectUrl;
  link.download = file.name;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => {
    URL.revokeObjectURL(objectUrl);
  }, 1500);
}

export async function downloadStripPng(options: ExportStripOptions): Promise<void> {
  const file = await createStripFile(options);
  downloadStripFile(file);
}
