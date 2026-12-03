import { encode } from 'uqr';

const VERIFIED_SHARE_QR_QUIET_MODULES = 2.5;

export function verifiedShareQrModules(url: string): boolean[][] {
  return encode(url, { ecc: 'M', border: 0 }).data;
}

export function drawVerifiedShareQr(
  ctx: CanvasRenderingContext2D,
  modules: boolean[][],
  x: number,
  y: number,
  size: number
): void {
  const count = modules.length;
  const cell = size / (count + VERIFIED_SHARE_QR_QUIET_MODULES * 2);
  const inset = VERIFIED_SHARE_QR_QUIET_MODULES * cell;
  ctx.save();
  ctx.shadowColor = 'transparent';
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.roundRect(x, y, size, size, size * 0.08);
  ctx.fill();
  ctx.fillStyle = '#07080a';
  modules.forEach((row, r) => {
    row.forEach((dark, c) => {
      if (dark) {
        ctx.fillRect(
          x + inset + c * cell,
          y + inset + r * cell,
          cell + 0.5,
          cell + 0.5
        );
      }
    });
  });
  ctx.restore();
}

export function verifiedShareQrSvg(modules: boolean[][]): {
  viewBox: number;
  path: string;
} {
  const quiet = VERIFIED_SHARE_QR_QUIET_MODULES;
  const parts: string[] = [];
  modules.forEach((row, r) => {
    row.forEach((dark, c) => {
      if (dark) parts.push(`M${c + quiet} ${r + quiet}h1v1h-1z`);
    });
  });
  return { viewBox: modules.length + quiet * 2, path: parts.join('') };
}
