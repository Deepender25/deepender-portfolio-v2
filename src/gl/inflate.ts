import { type Lettering, walk, walkSpark } from "./lettering";

/** The word inflated into a height field. All lengths are in lettering units; heights are in pen radii. */
export type Balloon = {
  /** Rectangle the textures cover, in lettering units. */
  x0: number; y0: number; w: number; h: number;
  tw: number; th: number;
  /** r = squared height u, g/b = its gradient, a = which sparkle this is (0 = a letter), for its twinkle */
  /** as half floats, the way the graphics card keeps them */
  field: Uint16Array;
  /** soft silhouette for the shadow: r = tight blur, g = wide blur */
  soft: Uint8Array;
  /** extra room above the letters, which does not count towards the word's size */
  head: number;
  /** the squared height again, for finding out what is under the cursor */
  u: Float32Array; k: number;
};

/** Squared height at a point in lettering units; above 0 is inside the word. */
export function sampleU(b: Balloon, x: number, y: number) {
  const tx = Math.round((x - b.x0) * b.k), ty = Math.round((y - b.y0) * b.k);
  return tx < 0 || ty < 0 || tx >= b.tw || ty >= b.th ? 0 : b.u[ty * b.tw + tx];
}

const real = new Float32Array(1), bits = new Uint32Array(real.buffer);
function half(v: number) {
  real[0] = v;
  const b = bits[0], sign = (b >>> 16) & 0x8000, e = ((b >>> 23) & 0xff) - 112, m = b & 0x7fffff;
  if (e <= 0) return e < -10 ? sign : sign | (((m | 0x800000) >> (1 - e)) + 0x1000 >> 13);
  return e >= 31 ? sign | 0x7c00 : sign | ((e << 10) + ((m + 0x1000) >> 13));
}

const TW = 1536;
export const PAD = 78;

export function inflate(word: Lettering): Balloon {
  const R = word.pen / 2;
  let minX = 1e9, minY = 1e9, maxX = -1e9, maxY = -1e9;
  for (const s of word.strokes) for (const [x, y] of s) {
    minX = Math.min(minX, x); maxX = Math.max(maxX, x);
    minY = Math.min(minY, y); maxY = Math.max(maxY, y);
  }
  // A word without tall letters needs headroom for the sparkles above it
  const head = Math.max(0, minY - R - PAD - Math.min(...(word.sparks ?? []).map(([, y, arm]) => y - arm * 1.5 - 24)));
  const x0 = minX - R - PAD, y0 = minY - R - PAD - head;
  const w = maxX - minX + 2 * (R + PAD);
  const k = TW / w;
  const th = Math.ceil(((maxY - minY + 2 * (R + PAD) + head) * k) / 4) * 4;
  const h = th / k;

  // Every stroke is a round tube: u = R^2 - d^2 (in pen radii), d = distance to its centre line. Where
  // tubes meet the higher one wins, which leaves the crease a real script balloon has; three light
  // blurs then soften it, as if the skin were stretched over the joint.
  const rp = R * k, u = new Float32Array(TW * th).fill(-0.69);
  const stamp = (x: number, y: number, r = R) => {
    const top = (r / R) ** 2;
    const cx = (x - x0) * k, cy = (y - y0) * k, reach = rp * Math.sqrt(top + 0.69), per = 1 / (rp * rp);
    const left = Math.max(Math.ceil(cx - reach), 0), right = Math.min(Math.floor(cx + reach), TW - 1), low = Math.min(Math.floor(cy + reach), th - 1);
    for (let j = Math.max(Math.ceil(cy - reach), 0); j <= low; j++) {
      const row = j * TW, up = top - (j - cy) * (j - cy) * per;
      for (let i = left; i <= right; i++) {
        const v = up - (i - cx) * (i - cx) * per;
        if (v > u[row + i]) u[row + i] = v;
      }
    }
  };
  // The tube is some fifty texels wide, so a disc on every third one already leaves it smooth
  for (const s of word.strokes) walk(s, 3 / k, (x, y) => stamp(x, y));
  for (const s of word.sparks ?? []) walkSpark(s, 1 / k, stamp);
  blur(u, TW, th, 3); blur(u, TW, th, 3); blur(u, TW, th, 2);
  const m = u.map((v) => Math.min(Math.max(v * rp * 0.5 + 0.5, 0), 1));

  const field = new Float32Array(TW * th * 4);
  for (let i = 0; i < u.length; i++) field[i * 4] = u[i];
  for (let y = 1; y < th - 1; y++) for (let x = 1; x < TW - 1; x++) {
    const i = y * TW + x;
    field[i * 4 + 1] = (u[i + 1] - u[i - 1]) * 0.5 * rp;
    field[i * 4 + 2] = (u[i + TW] - u[i - TW]) * 0.5 * rp;
  }

  (word.sparks ?? []).forEach(([x, y, arm], s, all) => {
    const size = arm * 1.5 * k, cx = (x - x0) * k, cy = (y - y0) * k;
    for (let j = Math.max(0, Math.round(cy - size)); j < Math.min(th, cy + size); j++)
      for (let i = Math.max(0, Math.round(cx - size)); i < Math.min(TW, cx + size); i++)
        if (Math.hypot(i - cx, j - cy) < size) field[(j * TW + i) * 4 + 3] = (s + 1) / all.length;
  });

  const tight = m.slice(), wide = m;
  blur(tight, TW, th, 7); blur(tight, TW, th, 7);
  blur(wide, TW, th, 22); blur(wide, TW, th, 22);
  const soft = new Uint8Array(TW * th * 2);
  for (let i = 0; i < tight.length; i++) { soft[i * 2] = tight[i] * 255; soft[i * 2 + 1] = wide[i] * 255; }

  const packed = new Uint16Array(field.length);
  for (let i = 0; i < field.length; i++) if (field[i]) packed[i] = half(field[i]);
  return { head, x0, y0, w, h, tw: TW, th, field: packed, soft, u, k };
}

/** Box blur, run on rows, then on columns. The columns go side by side, row after row, the way they lie in memory. */
function blur(a: Float32Array, w: number, h: number, r: number) {
  const per = 1 / (2 * r + 1), line = new Float32Array(w);
  for (let y = 0; y < h; y++) {
    const at = y * w;
    for (let x = 0; x < w; x++) line[x] = a[at + x];
    let sum = 0;
    for (let x = -r; x <= r; x++) sum += line[x < 0 ? 0 : x];
    for (let x = 0; x < w; x++) {
      a[at + x] = sum * per;
      sum += line[x + r + 1 < w ? x + r + 1 : w - 1] - line[x > r ? x - r : 0];
    }
  }
  const from = a.slice(), sums = new Float64Array(w);
  for (let y = -r; y <= r; y++) { const at = (y < 0 ? 0 : y) * w; for (let x = 0; x < w; x++) sums[x] += from[at + x]; }
  for (let y = 0; y < h; y++) {
    const at = y * w, next = (y + r + 1 < h ? y + r + 1 : h - 1) * w, gone = (y > r ? y - r : 0) * w;
    for (let x = 0; x < w; x++) {
      a[at + x] = sums[x] * per;
      sums[x] += from[next + x] - from[gone + x];
    }
  }
}
