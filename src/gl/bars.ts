/** Points along a bar. The shader reads the same number. */
export const NODES = 16;

const clamp = (v: number, a: number, b: number) => Math.min(Math.max(v, a), b);

/**
 * A form field as a bar of the same jelly as the lettering, laid under an element of the page.
 * A row of springs along its length bends it (`d`) and fills or empties it (`s`), both in px.
 */
export class Bar {
  d = new Float32Array(NODES); s = new Float32Array(NODES);
  private vd = new Float32Array(NODES); private vs = new Float32Array(NODES);
  private fd = new Float32Array(NODES); private fs = new Float32Array(NODES);
  /** centre and half size in canvas px */
  x = 0; y = 0; hw = 1; hh = 1;
  /** the whole bar swinging sideways */
  sway = 0; private vSway = 0;
  focus = 0;
  readonly milk: boolean;
  readonly el: HTMLElement;
  private seed: number;

  constructor(el: HTMLElement, index: number) {
    this.el = el; this.seed = index * 1.9;
    this.milk = el.dataset.glass === 'milk';
  }

  measure(canvas: DOMRect) {
    const r = this.el.getBoundingClientRect();
    this.hw = r.width / 2; this.hh = r.height / 2;
    this.x = r.left - canvas.left + this.hw; this.y = r.top - canvas.top + this.hh;
  }
  has(x: number, y: number, pad = 0) { return Math.abs(x - this.x) < this.hw + pad && Math.abs(y - this.y) < this.hh + pad; }

  /** Pushes the bar near canvas `x`: `bend` moves it down, `swell` fills it. */
  push(x: number, bend: number, swell: number, wide = 70) {
    for (let i = 0; i < NODES; i++) {
      const off = (this.x - this.hw + (this.hw * 2 * i) / (NODES - 1) - x) / wide, g = Math.exp(-off * off);
      this.vd[i] += bend * g; this.vs[i] += swell * g;
    }
  }
  swing(v: number) { this.vSway += v; }

  step(dt: number, t: number) {
    const n = Math.ceil(Math.min(dt, 0.05) * 230), H = Math.min(dt, 0.05) / n, { d, s, vd, vs, fd, fs } = this;
    for (let k = 0; k < n; k++) {
      for (let i = 0; i < NODES; i++) {
        const l = Math.max(i - 1, 0), r = Math.min(i + 1, NODES - 1);
        fd[i] = (d[l] + d[r] - 2 * d[i]) * 1500 - d[i] * 95 + Math.sin(t * 1.25 + i * 0.42 + this.seed) * 95;
        fs[i] = (s[l] + s[r] - 2 * s[i]) * 1300 - s[i] * 170;
      }
      for (let i = 0; i < NODES; i++) {
        vd[i] += (fd[i] - vd[i] * 4.4) * H; vs[i] += (fs[i] - vs[i] * 5) * H;
        d[i] = clamp(d[i] + vd[i] * H, -7, 7); s[i] = clamp(s[i] + vs[i] * H, -7, 5);
      }
      this.vSway += (-this.sway * 120 - this.vSway * 4.5) * H;
      this.sway = clamp(this.sway + this.vSway * H, -8, 8);
    }
  }
}
