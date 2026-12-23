import {
  AnimationStep,
  IndicatorState,
  VehicleKeyframe,
} from '../types/scenario';

export interface InterpolatedVehicleState {
  x: number;
  y: number;
  angle: number;
  indicator: IndicatorState;
  braking: boolean;
  headlight: 'off' | 'low' | 'high';
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function easeInOut(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function isStationarySegment(a: VehicleKeyframe, b: VehicleKeyframe): boolean {
  return Math.hypot(b.x - a.x, b.y - a.y) < 1.5;
}

export function normalizeAngle(deg: number): number {
  return ((((deg % 360) + 540) % 360) - 180);
}

function lerpAngle(a: number, b: number, t: number): number {
  const diff = normalizeAngle(b - a);
  return a + diff * t;
}

export function interpolateVehicle(
  keyframes: VehicleKeyframe[],
  currentTime: number
): InterpolatedVehicleState {
  if (keyframes.length === 0) {
    return {
      x: 0,
      y: 0,
      angle: 0,
      indicator: 'none',
      braking: false,
      headlight: 'off',
    };
  }

  const sorted = [...keyframes].sort((a, b) => a.time - b.time);

  if (currentTime <= sorted[0].time) {
    const first = sorted[0];
    return {
      x: first.x,
      y: first.y,
      angle: first.angle ?? 0,
      indicator: first.indicator ?? 'none',
      braking: Boolean(first.braking),
      headlight: first.headlight ?? 'off',
    };
  }

  const last = sorted[sorted.length - 1];
  if (currentTime >= last.time) {
    return {
      x: last.x,
      y: last.y,
      angle: last.angle ?? 0,
      indicator: last.indicator ?? 'none',
      braking: Boolean(last.braking),
      headlight: last.headlight ?? 'off',
    };
  }

  for (let i = 0; i < sorted.length - 1; i++) {
    const prev = sorted[i];
    const next = sorted[i + 1];
    if (currentTime >= prev.time && currentTime <= next.time) {
      const span = next.time - prev.time;
      const rawT = span > 0 ? (currentTime - prev.time) / span : 0;

      // For dense curve-sampled paths (>=12 waypoints), cruise smoothly instead of pulsing every chord
      let moveT = easeInOut(rawT);
      if (sorted.length >= 12) {
        if (isStationarySegment(prev, next)) {
          moveT = rawT;
        } else {
          const startingFromStop = i > 0 && isStationarySegment(sorted[i - 1], prev);
          const comingToStop =
            i + 2 < sorted.length && isStationarySegment(next, sorted[i + 2]);
          if (startingFromStop && comingToStop) {
            moveT = easeInOut(rawT);
          } else if (startingFromStop) {
            moveT = rawT * rawT;
          } else if (comingToStop) {
            moveT = 1 - (1 - rawT) * (1 - rawT);
          } else {
            moveT = rawT;
          }
        }
      }

      return {
        x: lerp(prev.x, next.x, moveT),
        y: lerp(prev.y, next.y, moveT),
        angle: lerpAngle(prev.angle ?? 0, next.angle ?? 0, moveT),
        indicator: prev.indicator ?? 'none',
        braking: Boolean(prev.braking),
        headlight: prev.headlight ?? 'off',
      };
    }
  }

  return {
    x: last.x,
    y: last.y,
    angle: last.angle ?? 0,
    indicator: last.indicator ?? 'none',
    braking: Boolean(last.braking),
    headlight: last.headlight ?? 'off',
  };
}

export function getActiveStep(
  steps: AnimationStep[],
  currentTime: number
): AnimationStep | undefined {
  if (steps.length === 0) return undefined;
  const found = steps.find(
    (step) => currentTime >= step.startTime && currentTime <= step.endTime
  );
  if (found) return found;
  if (currentTime < steps[0].startTime) return steps[0];
  return steps[steps.length - 1];
}
