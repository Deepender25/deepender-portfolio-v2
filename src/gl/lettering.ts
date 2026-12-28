// "Deepender" drawn as single-line script: every stroke is a run of points joined by a smooth curve.
// Units: baseline y = 0, x-height about -120, ascender about -280, descender about 120, all stretched by 1.17 in `at`. The pen width is set when it is rasterised.
export type Pt = [number, number];

const at = (x: number, pts: Pt[]): Pt[] => pts.map(([a, b]) => [a + x, b * 1.17]);

const D: Pt[] = [[62, -196], [54, -130], [42, -60], [34, -8], [70, 2], [128, -8], [176, -58], [190, -132], [160, -204], [92, -238], [18, -224], [-28, -178], [-22, -136], [6, -128]];
const e: Pt[] = [[4, -26], [38, -44], [76, -76], [78, -114], [46, -128], [14, -100], [6, -50], [28, -8], [66, -2], [100, -22]];
const p: Pt[] = [[-6, -28], [14, -70], [28, -116], [20, -50], [8, 40], [-6, 106], [-38, 126], [-62, 92], [-34, 34], [14, -18], [30, -78], [62, -120], [98, -108], [108, -62], [86, -14], [50, -4], [28, -22]];
const n: Pt[] = [[-6, -26], [12, -70], [24, -116], [20, -60], [14, -4], [26, -60], [54, -110], [84, -116], [94, -80], [88, -30], [104, -2], [134, -26]];
const d: Pt[] = [[92, -96], [58, -122], [22, -100], [8, -50], [28, -6], [62, -14], [94, -66], [126, -150], [144, -226], [120, -276], [86, -246], [80, -150], [86, -60], [100, -8], [128, -2], [156, -26]];
const r: Pt[] = [[-6, -26], [12, -70], [24, -118], [20, -60], [14, -4], [26, -62], [52, -108], [82, -124], [110, -112], [112, -84]];

/** Letters joined in one breath: each entry stroke replaces nothing but the point where the last letter let go. */
const join = (...parts: Pt[][]) => parts.flatMap((l, i) => (i ? l.slice(1) : l));

/** An e that opens a stroke starts inside its own bowl, so no loose end shows. */
const start: Pt[] = [[20, -36], ...e.slice(1)];

const strokes: Pt[][] = [
  at(0, D),
  join(at(238, start), at(358, e), at(481, p)),
  join(at(606, start), at(724, n), at(872, d), at(1045, e), at(1164, r)),
];

/** A four-pointed sparkle: its centre and the length of an arm. */
export type Spark = [x: number, y: number, arm: number];
export type Lettering = {
  strokes: Pt[][]; pen: number;
  /** blown from the same sheet as the letters, so they jiggle with them; they do not count towards the word's size */
  sparks?: Spark[];
};
export const WORD: Lettering = { strokes, pen: 48 };

// The contact word needs a few more letters.
const s: Pt[] = [[90, -98], [62, -124], [26, -114], [16, -84], [48, -63], [84, -42], [82, -10], [46, 4], [6, -12]];
const a: Pt[] = [[86, -100], [52, -124], [18, -100], [6, -52], [24, -6], [58, -12], [86, -60], [96, -112], [90, -50], [100, -8], [126, -4], [150, -26]];
const y: Pt[] = [[-6, -26], [10, -72], [22, -114], [20, -58], [38, -10], [72, -18], [96, -64], [104, -112], [98, -40], [88, 50], [62, 112], [20, 116], [4, 78], [40, 30], [100, -2], [138, -30]];
const h: Pt[] = [[14, -104], [48, -144], [76, -196], [84, -246], [56, -276], [22, -244], [10, -150], [8, -4], [20, -60], [48, -110], [78, -116], [90, -80], [84, -30], [100, -2], [130, -26]];
const l: Pt[] = [[-6, -26], [40, -90], [78, -180], [84, -246], [56, -276], [24, -244], [14, -150], [20, -40], [48, -2], [84, -26]];
const o: Pt[] = [[-6, -26], [16, -84], [58, -122], [22, -104], [6, -54], [26, -6], [64, -6], [92, -52], [82, -104], [54, -122], [66, -88], [104, -84], [132, -104]];

export const HELLO: Lettering = {
  strokes: [at(0, s), join(at(122, a), at(278, y)), join(at(500, h), at(636, e), at(742, l), at(838, l), at(928, o))],
  pen: 48,
  // They fill the corners the letters leave open: above "say", past the "o", and under "hello".
  sparks: [
    [232, -272, 78], [104, -226, 44], [376, -322, 38],
    [1066, -258, 60], [984, -340, 34],
    [612, 114, 60], [752, 156, 34], [902, 92, 46],
    [112, 108, 48], [214, 156, 32],
  ],
};

// "about me"
const b: Pt[] = [[-6, -26], [40, -90], [78, -180], [84, -246], [56, -276], [24, -244], [14, -150], [14, -50], [36, -4], [74, -10], [96, -54], [86, -102], [60, -100], [72, -76], [104, -78], [130, -92]];
const u: Pt[] = [[0, -104], [18, -112], [12, -52], [30, -6], [64, -12], [92, -58], [100, -112], [94, -50], [104, -6], [130, -6], [150, -26]];
const t: Pt[] = [[-6, -26], [26, -90], [52, -180], [58, -240], [44, -150], [38, -50], [54, -6], [84, -8], [112, -34]];
const bar: Pt[] = [[-2, -160], [50, -166], [112, -176]];
const m: Pt[] = [[8, -92], [24, -116], [20, -60], [14, -4], [26, -60], [52, -110], [78, -114], [86, -72], [80, -4], [92, -60], [118, -110], [146, -114], [154, -76], [150, -30], [164, -2], [194, -26]];

export const ABOUT: Lettering = {
  strokes: [join(at(0, a), at(156, b), at(278, o), at(404, u), at(560, t)), at(560, bar), join(at(756, m), at(952, e))],
  pen: 48,
  sparks: [[930, -262, 72], [820, -214, 36], [1044, -224, 42], [22, -232, 46], [104, -298, 30]],
};

// "experience"
const x: Pt[] = [[-6, -60], [12, -106], [36, -114], [56, -72], [76, -20], [100, -2], [132, -24]];
const cross: Pt[] = [[116, -120], [80, -80], [40, -38], [0, 2]];
const i: Pt[] = [[-6, -26], [10, -70], [24, -116], [18, -54], [28, -8], [52, -6], [78, -28]];
const c: Pt[] = [[-6, -26], [20, -88], [60, -122], [88, -100], [58, -120], [22, -98], [6, -50], [26, -6], [62, -4], [98, -28]];

export const EXPERIENCE: Lettering = {
  strokes: [
    join(at(0, start), at(130, x), at(286, p)), at(130, cross),
    join(at(411, start), at(529, r), at(656, i), at(738, e), at(856, n), at(998, c), at(1100, e)),
  ],
  pen: 45,
  // The first one dots the i
  sparks: [[682, -206, 40], [1108, -246, 66], [1010, -212, 34], [1206, -200, 36], [84, -226, 46], [166, -272, 28]],
};

// "my work"
const w: Pt[] = [[0, -104], [16, -114], [12, -50], [30, -6], [58, -14], [80, -60], [88, -112], [84, -50], [100, -6], [128, -14], [150, -62], [154, -114], [164, -94], [192, -98]];
const k: Pt[] = [[-6, -26], [40, -90], [78, -180], [84, -246], [56, -276], [24, -244], [14, -150], [8, -4], [20, -62], [56, -114], [88, -106], [78, -70], [34, -58], [70, -34], [96, -4], [130, -24]];

export const WORK: Lettering = {
  strokes: [join(at(0, m), at(186, y)), join(at(396, w), at(576, o), at(706, r), at(826, k))],
  pen: 48,
  sparks: [[640, -262, 66], [738, -216, 34], [530, -226, 40], [70, -238, 48], [148, -286, 28]],
};

/** Walk along the four arms of a sparkle, each thinning out to a point: calls back with a place and the radius there. */
export function walkSpark([x, y, arm]: Spark, step: number, visit: (x: number, y: number, r: number) => void) {
  const n = Math.ceil(arm / step);
  for (let q = 0; q <= n; q++) {
    const t = q / n, r = arm * (0.4 * (1 - t) ** 1.45 + 0.1);
    for (const [i, j] of [[1, 0], [-1, 0], [0, 1.18], [0, -1.18]]) visit(x + i * arm * t, y + j * arm * t, r);
  }
}

/** Walk along the smooth curve through the points (Catmull-Rom), calling back about every `step` units. */
export function walk(pts: Pt[], step: number, visit: (x: number, y: number) => void) {
  for (let i = 0; i < pts.length - 1; i++) {
    const a = pts[Math.max(i - 1, 0)], b = pts[i], c = pts[i + 1], d = pts[Math.min(i + 2, pts.length - 1)];
    const n = Math.ceil((Math.hypot(c[0] - b[0], c[1] - b[1]) * 1.2) / step);
    for (let q = 0; q <= n; q++) {
      const t = q / n, t2 = t * t, t3 = t2 * t;
      const f = (k: 0 | 1) => 0.5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t2 + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t3);
      visit(f(0), f(1));
    }
  }
}
