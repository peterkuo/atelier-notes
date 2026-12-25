// Generates minimalist sketchbook-card PNG icons for Atelier Notes (zero external dependencies).
import { deflateSync, crc32 } from 'node:zlib';
import { mkdirSync, writeFileSync } from 'node:fs';

function u32(n) {
  const b = Buffer.alloc(4);
  b.writeUInt32BE(n);
  return b;
}

function chunk(type, data) {
  const input = Buffer.concat([Buffer.from(type), data]);
  return Buffer.concat([u32(data.length), input, u32(crc32(input))]);
}

function blend(bg, fg, alpha) {
  const a = Math.max(0, Math.min(1, alpha));
  return [
    Math.round(bg[0] * (1 - a) + fg[0] * a),
    Math.round(bg[1] * (1 - a) + fg[1] * a),
    Math.round(bg[2] * (1 - a) + fg[2] * a)
  ];
}

function sdRoundedBox(px, py, bx, by, r) {
  const qx = Math.abs(px) - bx + r;
  const qy = Math.abs(py) - by + r;
  return Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) + Math.min(Math.max(qx, qy), 0) - r;
}

function sdSegment(px, py, ax, ay, bx, by) {
  const pax = px - ax, pay = py - ay;
  const bax = bx - ax, bay = by - ay;
  const h = Math.max(0, Math.min(1, (pax * bax + pay * bay) / (bax * bax + bay * bay)));
  return Math.hypot(pax - bax * h, pay - bay * h);
}

const bgSienna = [0x6e, 0x3b, 0x28]; // burnt sienna studio cloth cover
const pageCream = [0xf8, 0xf3, 0xe8]; // unbleached cold-press rag paper
const pageBack = [0xe5, 0xdd, 0xce];
const charcoal = [0x26, 0x22, 0x1e];
const ochre = [0xb3, 0x7d, 0x34];

mkdirSync('icons', { recursive: true });
for (const n of [180, 192, 512]) {
  const raw = Buffer.alloc((n * 3 + 1) * n);
  const aa = 1.6 / n;
  for (let y = 0; y < n; y++) {
    const rowOffset = y * (n * 3 + 1);
    raw[rowOffset] = 0;
    for (let x = 0; x < n; x++) {
      const u = (x + 0.5) / n - 0.5;
      const v = (y + 0.5) / n - 0.5;
      let col = bgSienna;

      // Subtle rotated back sheet
      const cos = Math.cos(-0.085), sin = Math.sin(-0.085);
      const bu = u * cos - v * sin + 0.018;
      const bv = u * sin + v * cos + 0.01;
      const dBack = sdRoundedBox(bu, bv, 0.255, 0.315, 0.036);
      if (dBack < aa) col = blend(col, pageBack, 0.52 * Math.min(1, 0.5 - dBack / aa));

      // Front sketchbook sheet
      const dCard = sdRoundedBox(u, v, 0.255, 0.315, 0.036);
      if (dCard < aa) {
        col = blend(col, pageCream, 0.5 - dCard / (aa * 1.15));
      }

      // Subtle ochre studio bookmark ribbon along top-right of sheet
      const dRibbon = sdRoundedBox(u - 0.145, v + 0.255, 0.026, 0.068, 0.004);
      if (dCard < 0 && dRibbon < aa) {
        col = blend(col, ochre, 0.92 * Math.min(1, 0.5 - dRibbon / aa));
      }

      // Subtle left folio margin line
      const dMargin = sdSegment(u, v, -0.17, -0.23, -0.17, 0.23) - 0.0045;
      if (dMargin < aa) col = blend(col, ochre, 0.32 * Math.min(1, 0.5 - dMargin / aa));

      // Minimalist diagonal drafting pencil / nib silhouette
      const dBody = sdSegment(u, v, -0.07, 0.02, 0.085, -0.135) - 0.021;
      const dTip = sdSegment(u, v, -0.105, 0.055, -0.07, 0.02) - 0.009;
      if (dBody < aa) col = blend(col, charcoal, 0.9 * Math.min(1, 0.5 - dBody / aa));
      if (dTip < aa) col = blend(col, ochre, 0.92 * Math.min(1, 0.5 - dTip / aa));

      // Minimalist graphite sketch lines below nib
      const dLine1 = sdSegment(u, v, -0.115, 0.125, 0.135, 0.125) - 0.011;
      const dLine2 = sdSegment(u, v, -0.115, 0.185, 0.065, 0.185) - 0.009;
      const dLine3 = sdSegment(u, v, -0.115, 0.235, 0.01, 0.235) - 0.007;
      if (dLine1 < aa) col = blend(col, charcoal, 0.82 * Math.min(1, 0.5 - dLine1 / aa));
      if (dLine2 < aa) col = blend(col, charcoal, 0.5 * Math.min(1, 0.5 - dLine2 / aa));
      if (dLine3 < aa) col = blend(col, ochre, 0.65 * Math.min(1, 0.5 - dLine3 / aa));

      const px = rowOffset + 1 + x * 3;
      raw[px] = col[0];
      raw[px + 1] = col[1];
      raw[px + 2] = col[2];
    }
  }
  const png = Buffer.concat([
    Buffer.from('89504e470d0a1a0a', 'hex'),
    chunk('IHDR', Buffer.concat([u32(n), u32(n), Buffer.from([8, 2, 0, 0, 0])])),
    chunk('IDAT', deflateSync(raw)),
    chunk('IEND', Buffer.alloc(0))
  ]);
  writeFileSync(`icons/app-${n}.png`, png);
}
console.log('Generated icons/app-180.png, app-192.png, app-512.png');
