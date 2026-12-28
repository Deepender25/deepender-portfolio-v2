import type { Balloon } from "./inflate";

export const NX = 45, NY = 17;
const N = NX * NY;

/**
 * The word as a sheet of jelly: every node is tied to its own resting place and to its neighbours.
 * Positions are offsets in lettering units; `squeeze` is a local loss of air (0 = full).
 */
export class Jelly {
  dx = new Float32Array(N); dy = new Float32Array(N); sq = new Float32Array(N);
  private vx = new Float32Array(N); private vy = new Float32Array(N); private vs = new Float32Array(N);
  private rx = new Float32Array(N); private ry = new Float32Array(N);
  private fx = new Float32Array(N); private fy = new Float32Array(N);
  private ix = new Float32Array(NY); private iy = new Float32Array(NX);
  /** x, y, squeeze, then the inverse-transpose Jacobian (4), per node */
  out = new Float32Array(N * 7);
  grab: { x: number; y: number; tx: number; ty: number } | null = null;
  private sx: number; private sy: number;

  constructor(b: Balloon) {
    this.sx = b.w / (NX - 1); this.sy = b.h / (NY - 1);
    for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) {
      this.rx[j * NX + i] = b.x0 + i * this.sx;
      this.ry[j * NX + i] = b.y0 + j * this.sy;
    }
  }

  /** Push everything near (x, y) with a velocity, falling off over `r` units. */
  push(x: number, y: number, vx: number, vy: number, r: number) {
    for (let i = 0; i < N; i++) {
      const X = this.rx[i] + this.dx[i] - x, Y = this.ry[i] + this.dy[i] - y;
      const g = Math.exp(-(X * X + Y * Y) / (r * r));
      if (g < 0.003) continue;
      this.vx[i] += vx * g; this.vy[i] += vy * g;
    }
  }

  /** A finger poke: air rushes out from the point and comes back. */
  poke(x: number, y: number, force: number, r = 120) {
    for (let i = 0; i < N; i++) {
      const X = this.rx[i] + this.dx[i] - x, Y = this.ry[i] + this.dy[i] - y;
      const d2 = (X * X + Y * Y) / (r * r), g = Math.exp(-d2);
      if (g < 0.003) continue;
      this.vx[i] += (X / r) * g * force * 2.2; this.vy[i] += (Y / r) * g * force * 2.2;
      this.vs[i] += g * force * 0.016;
    }
  }

  shove(vx: number, vy: number) {
    for (let i = 0; i < N; i++) {
      // Ends lag more than the middle, so a shove bends the word.
      const e = 0.45 + 0.55 * Math.abs((i % NX) / (NX - 1) * 2 - 1);
      this.vx[i] += vx * e; this.vy[i] += vy * e;
    }
  }

  step(dt: number, t: number, idle: number) {
    // Every frame is split into equal steps: steps of a fixed length would give one frame two and the next one three, which shows as a tremble
    const n = Math.ceil(Math.min(dt, 0.05) * 230), H = Math.min(dt, 0.05) / n;
    this.idle(t, idle);
    for (let k = 0; k < n; k++) this.sub(H);
    this.write();
  }

  /** The slow sway of a word at rest. Its waves run along one side each, so they are worked out per row and per column. */
  private idle(t: number, idle: number) {
    for (let j = 0; j < NY; j++) this.ix[j] = Math.sin(t * 0.9 + this.ry[j * NX] * 0.012) * 260 * idle;
    for (let i = 0; i < NX; i++) this.iy[i] = Math.sin(t * 1.25 + this.rx[i] * 0.0066) * 620 * idle;
  }

  private sub(H: number) {
    const { dx, dy, sq, vx, vy, vs, rx, ry, fx, fy, ix, iy, grab } = this;
    const kHome = 72, kLink = 1900, damp = 3.1;
    for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) {
      const n = j * NX + i;
      const l = i ? n - 1 : n, r = i < NX - 1 ? n + 1 : n, u = j ? n - NX : n, d = j < NY - 1 ? n + NX : n;
      fx[n] = (dx[l] + dx[r] + dx[u] + dx[d] - 4 * dx[n]) * kLink - dx[n] * kHome + ix[j];
      fy[n] = (dy[l] + dy[r] + dy[u] + dy[d] - 4 * dy[n]) * kLink - dy[n] * kHome + iy[i];
      const s = (sq[l] + sq[r] + sq[u] + sq[d] - 4 * sq[n]) * 1500 - sq[n] * 150;
      vs[n] += (s - vs[n] * 7) * H;
      if (grab) {
        const X = rx[n] - grab.x, Y = ry[n] - grab.y;
        const g = Math.exp(-(X * X + Y * Y) / (105 * 105));
        fx[n] += (grab.tx - dx[n]) * 2600 * g; fy[n] += (grab.ty - dy[n]) * 2600 * g;
        vs[n] += (0.22 - sq[n]) * 500 * g * H;
      }
    }
    for (let n = 0; n < N; n++) {
      vx[n] += (fx[n] - vx[n] * damp) * H; vy[n] += (fy[n] - vy[n] * damp) * H;
      dx[n] += vx[n] * H; dy[n] += vy[n] * H; sq[n] += vs[n] * H;
      if (sq[n] > 0.62) { sq[n] = 0.62; vs[n] = 0; }
    }
  }

  private write() {
    const { dx, dy, sq, rx, ry, out, sx, sy } = this;
    for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) {
      const n = j * NX + i, o = n * 7;
      const l = i ? n - 1 : n, r = i < NX - 1 ? n + 1 : n, u = j ? n - NX : n, d = j < NY - 1 ? n + NX : n;
      const ax = sx * (r - l), ay = sy * ((d - u) / NX);
      const a = 1 + (dx[r] - dx[l]) / ax, b = (dx[d] - dx[u]) / ay;
      const c = (dy[r] - dy[l]) / ax, e = 1 + (dy[d] - dy[u]) / ay;
      const det = Math.max(a * e - b * c, 0.25);
      out[o] = rx[n] + dx[n]; out[o + 1] = ry[n] + dy[n]; out[o + 2] = sq[n];
      out[o + 3] = e / det; out[o + 4] = -b / det; out[o + 5] = -c / det; out[o + 6] = a / det;
    }
  }
}
