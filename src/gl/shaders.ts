import { NODES } from './bars';

const HEAD = `#version 300 es
precision highp float;
`;

export const QUAD_VS = `${HEAD}
out vec2 v;
void main() {
  v = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
  gl_Position = vec4(v * 2.0 - 1.0, 0.0, 1.0);
}`;

/** The satin's colours: near black, the grey of a patch, and the paler grey in the middle of the lightest ones. */
export const SATIN = { a: [0.03, 0.03, 0.033], b: [0.19, 0.191, 0.198], c: [0.5, 0.503, 0.515] };

/**
 * Dark satin: soft patches of light scattered at random, faintly brushed along one diagonal. One cloth as long as the page, measured from its top, so the page's
 * background and the glass scenes that bend it always show the same patches. Drawn small and stretched up.
 */
export const SILK_FS = `${HEAD}
in vec2 v; out vec4 o;
uniform vec2 uRes; uniform float uTop;   // size of the piece to draw, and how far down the page it starts
uniform vec3 uA, uB, uC;
float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
// hash() lines up into stripes on whole pixels, which shows in the dark parts; this one does not
float grain(vec2 p) { vec3 q = fract(p.xyx * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p); f = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + 1.0), f.x), f.y);
}
void main() {
  float down = (uTop + (1.0 - v.y) * uRes.y) / 900.0;
  // The weave is sized for a wide screen; on a narrow one it shrinks with it, or a single patch would be larger than the whole screen.
  float weave = clamp(uRes.x, 380.0, 900.0);
  vec2 p = vec2(v.x * uRes.x / weave, 1.0 - down * 900.0 / weave);
  float a = 0.88;
  mat2 R = mat2(cos(a), -sin(a), sin(a), cos(a));
  vec2 q = R * p;                       // q.x runs along the brush, q.y across it
  q.y += (noise(q * vec2(0.9, 1.3) + 1.2) - 0.5) * 0.42;
  float broad = noise(vec2(q.x * 1.25 + 4.3, q.y * 2.0 + 7.7));   // the patches; the offsets pick where they fall
  float mid = noise(vec2(q.x * 0.9 + 2.4, q.y * 3.0 + 9.0));
  float fine = noise(vec2(q.x * 1.7 - 1.2, q.y * 17.0));
  float hair = noise(vec2(q.x * 2.6, q.y * 46.0));
  float s = broad * 0.72 + mid * 0.17 + fine * 0.08 + hair * 0.03;
  // Brightest on the first screen, calmer behind the text further down.
  // A narrow screen has text from edge to edge, so there it is calmer still.
  float level = mix(mix(0.5, 0.62, smoothstep(480.0, 900.0, uRes.x)), 1.0, smoothstep(1.2, 0.5, down));
  vec3 c = mix(uA, uB, smoothstep(0.36, 0.72, s) * level);
  c = mix(c, uC, smoothstep(0.56, 0.92, s) * 0.9 * level);
  c += (grain(gl_FragCoord.xy) - 0.5) / 255.0;
  o = vec4(c, 1.0);
}`;

export const COPY_FS = `${HEAD}
in vec2 v; out vec4 o; uniform sampler2D uTex;
void main() { o = vec4(texture(uTex, v).rgb, 1.0); }`;

/** Softens the top and bottom of what is drawn, so nothing is cut off sharply there. A CSS mask would cost a second copy of the screen every frame. */
export const FADE_FS = `${HEAD}
in vec2 v; out vec4 o; uniform vec2 uFade;   // height of the soft part at the top and at the bottom, 0..1
void main() { o = vec4(0.0, 0.0, 0.0, min(clamp((1.0 - v.y) / max(uFade.x, 1e-4), 0.0, 1.0), clamp(v.y / max(uFade.y, 1e-4), 0.0, 1.0))); }`;

/** A vinyl sticker: a small sheet that curls away from the direction it is dragged. */
export const STICKER_VS = `${HEAD}
layout(location = 0) in vec2 aCorner;   // 0..1
uniform vec2 uView, uPos, uCurl; uniform float uSize, uAngle, uScale, uShadow;
out vec2 vUv; out float vLift;
void main() {
  vUv = aCorner;
  vec2 c = aCorner - 0.5;
  float len = length(uCurl);
  vec2 dir = len > 0.001 ? uCurl / len : vec2(1.0, 0.0);
  float ca = cos(uAngle), sa = sin(uAngle);
  mat2 rot = mat2(ca, sa, -sa, ca);
  vec2 p = rot * c;
  // Trailing edge lifts and folds in.
  float back = max(-dot(p, dir) + 0.08, 0.0);
  float lift = back * back * len * 2.6;
  p += dir * lift * 0.62;
  vLift = lift;
  vec2 px = uPos + p * uSize * uScale * (1.0 + lift * 0.25);
  px += uShadow * vec2(0.035, 0.06) * uSize * (0.35 + lift * 4.0 + (uScale - 1.0) * 4.0);
  gl_Position = vec4(px.x / uView.x * 2.0 - 1.0, 1.0 - px.y / uView.y * 2.0, 0.0, 1.0);
}`;
export const STICKER_FS = `${HEAD}
in vec2 vUv; in float vLift; out vec4 o;
uniform sampler2D uTex; uniform float uAlpha, uShadow, uAngle, uSoft; uniform vec2 uLight; uniform vec3 uShade;
void main() {
  if (uShadow > 0.0) {
    float a = textureLod(uTex, vUv, uSoft).a * 0.6 + textureLod(uTex, vUv, uSoft + 1.2).a * 0.4;
    o = vec4(uShade, 1.0) * a * uAlpha * 0.42; return;
  }
  vec4 c = texture(uTex, vUv, -0.6);
  // Sheen that slides over the vinyl as the pointer moves.
  float ca = cos(uAngle), sa = sin(uAngle);
  vec2 q = mat2(ca, sa, -sa, ca) * (vUv - 0.5);
  float band = dot(q, normalize(vec2(0.8, -0.6))) - uLight.x * 0.75 + uLight.y * 0.35;
  float sheen = exp(-band * band * 60.0) * 0.20 + exp(-(band - 0.2) * (band - 0.2) * 420.0) * 0.12;
  c.rgb += sheen * c.a;
  c.rgb *= 1.0 - min(vLift * 0.9, 0.28);
  o = c * uAlpha;
}`;

export const WORD_VS = `${HEAD}
layout(location = 0) in vec2 aUv;
layout(location = 1) in vec3 aPos;      // lettering units + squeeze
layout(location = 2) in vec4 aJac;
uniform vec2 uView, uCentre, uOrigin, uShift, uTilt; uniform float uUnit, uRot;
out vec2 vUv; out vec4 vJac; out float vSq; out vec2 vPx;
void main() {
  vUv = aUv; vJac = aJac; vSq = aPos.z;
  vec2 p = (aPos.xy - uOrigin) * uUnit;
  float c = cos(uRot), s = sin(uRot);
  p = mat2(c, s, -s, c) * p;
  float w = 1.0 + dot(p, uTilt) / uView.x;   // cheap perspective from the pointer
  vec2 px = uCentre + p / w + uShift;
  vPx = px;
  gl_Position = vec4(px.x / uView.x * 2.0 - 1.0, 1.0 - px.y / uView.y * 2.0, 0.0, 1.0);
}`;

export const WORD_SHADOW_FS = `${HEAD}
in vec2 vUv; in float vSq; out vec4 o;
uniform sampler2D uSoft; uniform vec3 uShade; uniform float uAlpha, uWide; uniform vec2 uGrow;
void main() {
  vec2 s = texture(uSoft, vUv).rg;
  float g = smoothstep(uGrow.x, uGrow.x + uGrow.y, 1.0 - vUv.x);
  float a = mix(s.r * 0.75, s.g * 1.1, uWide) * uAlpha * g * (1.0 - vSq * 0.6);
  o = vec4(uShade, 1.0) * a;
}`;

/** The glass itself, shared by the lettering and the form bars: `n` is the surface, `h` its height (0..1). */
const GLASS = `
uniform sampler2D uScene;
uniform vec2 uView, uTilt; uniform float uRadius, uTime, uMilk, uPlain;
uniform vec3 uTint, uDeep, uGlow;

float box(vec2 p, vec2 c, vec2 r, float s) {
  vec2 d = smoothstep(r + s, r - s, abs(p - c));
  return d.x * d.y;
}
// A small photo studio: a big window above, a strip on each side, a low fill from the floor.
// aa widens every light by the pixel footprint, so small letters shimmer instead of sparkling.
vec2 bend(vec3 r) { return vec2(r.x, -r.y) / (0.55 + abs(r.z)); }
vec3 studio(vec3 r, float aa) {
  float y = -r.y;                                     // up on screen
  vec2 p = bend(r);
  float k = 1.0 / (1.0 + aa * 2.2);
  vec3 c = mix(uDeep * 0.55, uTint * 0.75, smoothstep(-1.0, 1.0, y));
  c += vec3(1.0) * 4.6 * k * box(p, vec2(-0.26, 0.72), vec2(0.60, 0.20), 0.14 + aa);
  c += vec3(1.0) * 2.4 * k * box(p, vec2(0.66, 0.58), vec2(0.13, 0.18), 0.10 + aa);
  c += vec3(0.97, 0.98, 1.0) * 2.0 * k * box(p, vec2(-1.10, 0.02), vec2(0.13, 0.55), 0.16 + aa);
  c += vec3(0.97, 0.98, 1.0) * 1.7 * k * box(p, vec2(1.12, -0.16), vec2(0.12, 0.50), 0.16 + aa);
  c += uGlow * 1.6 * k * box(p, vec2(0.08, -0.92), vec2(0.70, 0.15), 0.18 + aa);
  return c;
}
vec3 glass(vec3 n, float h, float along) {
  n = normalize(n + vec3(uTilt * 0.55, 0.0));
  float nz = clamp(n.z, 0.0, 1.0);
  float rim = 1.0 - nz;
  float fres = 0.045 + 0.955 * pow(rim, 4.2);

  // Refraction, split a little by colour.
  vec2 uv = vec2(vPx.x / uView.x, 1.0 - vPx.y / uView.y);
  float depth = uRadius * (0.8 + h * 1.9);
  vec3 col;
  for (int i = 0; i < 3; i++) {
    vec3 d = refract(vec3(0.0, 0.0, -1.0), n, 1.0 / (1.30 + float(i) * 0.035));
    vec2 off = d.xy / max(-d.z, 0.25) * depth;
    vec2 s = uv + vec2(off.x, -off.y) / uView;
    col[i] = texture(uScene, s)[i];
  }
  // Clear all the way through: only the very edge takes on a little depth, and the body is a touch brighter than the wall.
  col *= pow(uTint, vec3(mix(0.2, 1.3, rim)));
  // Thin letters have little room for highlights: a trace more light, mostly at the rim, so the body stays as clear as in big ones.
  float thin = smoothstep(16.0, 7.0, uRadius);
  col = col * 1.22 + uGlow * mix(0.022, 0.026, thin);
  col = mix(col, uDeep, pow(rim, 3.0) * 0.30);
  // The send button is filled with milk instead of air.
  col = mix(col, vec3(0.93, 0.933, 0.945) * (0.97 - n.y * 0.16) * mix(1.0, 0.8, rim * rim), uMilk);
  // Light gathers along the lower belly, as it does in a drop of water.
  float up = -n.y * 0.94 - n.x * 0.34;                  // 1 = faces the window
  float belly = smoothstep(0.30, 0.92, -up) * (1.0 - smoothstep(0.70, 0.99, rim));
  col = mix(col, uGlow, belly * mix(0.34, 0.20, thin));

  // Outer skin: a broad soft bloom of the window, then its crisp core.
  vec3 r = reflect(vec3(0.0, 0.0, -1.0), n);
  vec2 fw = fwidth(bend(r));
  float aa = clamp(max(fw.x, fw.y) * mix(0.8, 0.4, thin), 0.0, 0.9);
  vec3 env = studio(r, aa);
  // A long straight edge would draw the side lamps as a second outline, so the bars keep only the window and the floor.
  env = mix(env, min(env, vec3(0.62)), uPlain * smoothstep(0.35, 0.75, abs(n.x)));
  col = mix(col, env, clamp(fres, 0.0, 0.8));
  col += vec3(1.0) * box(bend(r), vec2(-0.20, 0.52), vec2(0.50, 0.16), 0.42) * 0.14;
  float lum = max(env.g - 1.05, 0.0);
  col += vec3(1.0) * lum * 0.55;
  // The far wall, seen through the body: the same lights upside down and dimmer.
  vec3 n2 = normalize(vec3(-n.xy * 0.78, n.z));
  col += max(studio(reflect(vec3(0.0, 0.0, -1.0), n2), aa + 0.10) - 1.0, 0.0) * mix(uGlow, vec3(1.0), 0.5) * 0.12 * (1.0 - uPlain);

  col += uGlow * smoothstep(0.45, 0.85, rim) * 0.26 * thin;

  // Soap-film shimmer, only on the rim: a faint hint of colour.
  float film = rim * 1.9 + along * 2.2 + n.y * 0.6 + uTime * 0.05;
  vec3 iri = 0.5 + 0.5 * cos(6.2831 * (film + vec3(0.02, 0.14, 0.26)));
  col += (iri - 0.42) * smoothstep(0.34, 0.8, rim) * 0.30;
  return clamp(col, 0.0, 1.0);
}`;

/** Clear jelly, shaded from the inflated height field. */
export const WORD_FS = `${HEAD}
in vec2 vUv; in vec4 vJac; in float vSq; in vec2 vPx; out vec4 o;
uniform sampler2D uField; uniform vec2 uGrow; uniform float uRot;
${GLASS}
void main() {
  vec4 f = texture(uField, vUv, -0.4);
  // The air level sweeps along the word as it is blown up, and drops where it is poked.
  float air = smoothstep(uGrow.x, uGrow.x + uGrow.y, 1.0 - vUv.x);
  float lose = 0.035 + (1.0 - air) * 2.0 + vSq * 0.62;
  float u = f.r - lose;
  float edge = clamp(u / max(fwidth(f.r), 1e-4) + 0.5, 0.0, 1.0);
  if (edge <= 0.0) discard;
  u = max(u, 0.0);
  vec2 g = vec2(vJac.x * f.g + vJac.z * f.b, vJac.y * f.g + vJac.w * f.b);
  float cr = cos(uRot), sr = sin(uRot);
  g = mat2(cr, sr, -sr, cr) * g;
  float h = sqrt(u);
  vec3 n = normalize(vec3(-g, 2.0 * h + 0.02));
  vec3 col = glass(n, h, vUv.x);
  // Sparkles are lit a little more than the letters, and each one twinkles in its own time.
  float twinkle = pow(0.5 + 0.5 * sin(uTime * 1.5 + f.a * 37.0), 5.0);
  col += uGlow * step(0.01, f.a) * (0.03 + twinkle * (0.08 + 0.26 * h * h));
  o = vec4(min(col, 1.0), 1.0) * edge;
}`;

/** A form bar: a rounded tube worked out on the spot, bent and filled by its row of springs. */
export const BAR_VS = `${HEAD}
uniform vec2 uView; uniform vec4 uBox;   // centre, half size
out vec2 vP; out vec2 vPx;
void main() {
  vec2 c = vec2(gl_VertexID & 1, gl_VertexID >> 1) * 2.0 - 1.0;
  vP = c * (uBox.zw + 56.0);
  vPx = uBox.xy + vP;
  gl_Position = vec4(vPx.x / uView.x * 2.0 - 1.0, 1.0 - vPx.y / uView.y * 2.0, 0.0, 1.0);
}`;
export const BAR_FS = `${HEAD}
in vec2 vP; in vec2 vPx; out vec4 o;
uniform vec4 uBox; uniform vec2 uGrow, uLean; uniform vec3 uShade;
uniform float uFocus, uBend[${NODES}], uFill[${NODES}];
${GLASS}
// Smooth curves through the springs: bend and fill at a place along the bar.
vec2 node(int i) { i = clamp(i, 0, ${NODES - 1}); return vec2(uBend[i], uFill[i]); }
vec2 springs(float x) {
  float f = clamp(x / uBox.z * 0.5 + 0.5, 0.0, 1.0) * ${NODES - 1}.0;
  int i = int(floor(f)); f -= float(i);
  float g = 1.0 - f, f2 = f * f, f3 = f2 * f;
  return (node(i - 1) * g * g * g + node(i) * (3.0 * f3 - 6.0 * f2 + 4.0) + node(i + 1) * (3.0 * (f + f2 - f3) + 1.0) + node(i + 2) * f3) / 6.0;
}
float shape(vec2 p, vec2 half_, float r) {
  vec2 q = abs(p) - half_ + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}
float outline(vec2 p) {
  vec2 s = springs(p.x);
  p.y -= s.x;
  vec2 b = uBox.zw + vec2(s.y * 0.5, s.y);
  return shape(p, b, min(b.y, 38.0));
}
void main() {
  float along = vP.x / uBox.z * 0.5 + 0.5;
  float air = smoothstep(uGrow.x, uGrow.x + uGrow.y, 1.0 - along);
  // Shadow on the satin: one wide and soft, one close.
  float wide = smoothstep(34.0, -22.0, outline(vP - uLean * 16.0 - vec2(7.0, 19.0)));
  float near = smoothstep(11.0, -9.0, outline(vP - uLean * 6.0 - vec2(3.0, 8.0)));
  float shadow = (1.0 - (1.0 - wide * 0.46) * (1.0 - near * 0.34)) * air;

  float e = -outline(vP);
  vec2 slope = vec2(outline(vP - vec2(0.75, 0.0)) - outline(vP + vec2(0.75, 0.0)), outline(vP - vec2(0.0, 0.75)) - outline(vP + vec2(0.0, 0.75))) / 1.5;
  float t = 1.0 - min(e / uRadius, 1.0);
  t *= mix(t, 1.0, 0.72);   // eases into the middle, so no line shows where the curve ends
  float u = 1.0 - t * t - 0.02 - (1.0 - air) * 2.0;
  float edge = clamp(u * uRadius * 0.5 + 0.5, 0.0, 1.0);
  vec3 col = vec3(0.0);
  if (edge > 0.0) {
    float h = sqrt(max(u, 0.0));
    // Full of air, so even the middle is a little round and the lights slide off towards the ends.
    vec2 q = clamp(vP / uBox.zw, -1.0, 1.0);
    vec2 round_ = vec2(q.x * 0.85, q.y * 0.3) - vec2((springs(vP.x + 3.0).x - springs(vP.x - 3.0).x) * 0.8, 0.0);
    vec3 n = normalize(vec3(-slope * 2.0 * t + round_ * h, 2.0 * h + 0.02));
    col = glass(n, h, along);
    float rim = 1.0 - clamp(n.z, 0.0, 1.0);
    col = mix(col, vec3(1.0), uFocus * (0.05 + smoothstep(0.25, 0.85, rim) * 0.55) * (1.0 - uMilk));
  }
  o = vec4(uShade, 1.0) * shadow * (1.0 - edge) + vec4(col, 1.0) * edge;
}`;
