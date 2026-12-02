/**
 * Pendulum model for the hanging ID pass. Pure functions, no DOM, so the
 * behaviour can be tested on its own.
 *
 *   theta  strap angle from vertical (rad, positive = clip swings right)
 *   len    strap length from anchor to clip (px), springs back to rest
 *   tilt   the card's own lag around the clip (rad), driven by the swing
 */
export interface LanyardState {
  theta: number;
  omega: number;
  len: number;
  lenVel: number;
  tilt: number;
  tiltVel: number;
}

export interface LanyardParams {
  restLen: number;
  /** Swing stiffness, g / restLen. Kept constant so every size swings at the same pace. */
  swingRate: number;
  swingDamping: number;
  lenStiffness: number;
  lenDamping: number;
  tiltStiffness: number;
  tiltDamping: number;
  /** How strongly the swing's acceleration kicks the card's tilt */
  tiltCoupling: number;
  maxTheta: number;
  maxTilt: number;
}

export const lanyardParams = (restLen: number): LanyardParams => ({
  restLen,
  swingRate: 11,
  swingDamping: 0.8,
  lenStiffness: 140,
  lenDamping: 14,
  tiltStiffness: 140,
  tiltDamping: 10,
  tiltCoupling: 1,
  maxTheta: 1.1,
  maxTilt: 0.6,
});

export const restState = (restLen: number): LanyardState => ({
  theta: 0,
  omega: 0,
  len: restLen,
  lenVel: 0,
  tilt: 0,
  tiltVel: 0,
});

const SUBSTEP = 1 / 120;
const MAX_FRAME = 1 / 30;

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

function integrateTilt(s: LanyardState, p: LanyardParams, alpha: number, dt: number) {
  const tiltAcc = -p.tiltStiffness * s.tilt - p.tiltDamping * s.tiltVel - p.tiltCoupling * alpha;
  s.tiltVel += tiltAcc * dt;
  s.tilt = clamp(s.tilt + s.tiltVel * dt, -p.maxTilt, p.maxTilt);
}

/** Free swing for one frame. Long frames (a background tab) are capped, then sub-stepped. */
export function stepFree(state: LanyardState, p: LanyardParams, frame: number): LanyardState {
  const s = { ...state };
  let remaining = clamp(frame, 0, MAX_FRAME);
  while (remaining > 1e-6) {
    const dt = Math.min(SUBSTEP, remaining);
    remaining -= dt;

    const g = p.swingRate * p.restLen;
    const alpha = -(g / Math.max(s.len, 1)) * Math.sin(s.theta) - p.swingDamping * s.omega;
    s.omega += alpha * dt;
    s.theta += s.omega * dt;
    if (Math.abs(s.theta) > p.maxTheta) {
      s.theta = Math.sign(s.theta) * p.maxTheta;
      s.omega *= -0.3;
    }

    const lenAcc = p.lenStiffness * (p.restLen - s.len) - p.lenDamping * s.lenVel;
    s.lenVel += lenAcc * dt;
    s.len += s.lenVel * dt;

    integrateTilt(s, p, alpha, dt);
  }
  return s;
}

/**
 * One frame while the pointer holds the card: angle and length follow the
 * pointer, velocities are measured from that motion (so a release keeps its
 * momentum), and the card's tilt keeps reacting.
 */
export function stepDriven(
  state: LanyardState,
  p: LanyardParams,
  frame: number,
  targetTheta: number,
  targetLen: number,
): LanyardState {
  const dt = clamp(frame, 1 / 240, MAX_FRAME);
  const s = { ...state };
  const theta = clamp(targetTheta, -p.maxTheta, p.maxTheta);
  const omega = (theta - s.theta) / dt;
  // Smoothed so a single jittery pointer event can't fling the card
  const smoothed = clamp(s.omega * 0.6 + omega * 0.4, -8, 8);
  const alpha = clamp((smoothed - s.omega) / dt, -60, 60);

  s.theta = theta;
  s.omega = smoothed;
  s.lenVel = clamp(s.lenVel * 0.6 + ((targetLen - s.len) / dt) * 0.4, -1500, 1500);
  s.len = targetLen;
  integrateTilt(s, p, alpha, dt);
  return s;
}

/** True once the swing is below a pixel, so the animation loop can stop. */
export const isSettled = (s: LanyardState, p: LanyardParams) =>
  Math.abs(s.theta) < 0.004 &&
  Math.abs(s.omega) < 0.02 &&
  Math.abs(s.len - p.restLen) < 0.5 &&
  Math.abs(s.lenVel) < 1 &&
  Math.abs(s.tilt) < 0.004 &&
  Math.abs(s.tiltVel) < 0.02;
