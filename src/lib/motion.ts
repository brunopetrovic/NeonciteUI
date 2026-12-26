/** A single damped spring drives the graph, CSS exports and the browser timeline. */
export type Physics = { stiffness: number; damping: number; mass: number };
export const springs = {
  Crisp: { stiffness: 400, damping: 30, mass: 1 },
  Soft: { stiffness: 180, damping: 24, mass: 1.3 },
  Bounce: { stiffness: 320, damping: 14, mass: 1 },
} satisfies Record<string, Physics>;

export const motionRanges = {
  stiffness: [160, 500, 10],
  damping: [10, 48, 1],
  mass: [0.5, 2, 0.1],
  duration: [200, 2000, 10],
} as const;
export type Settings = Physics & { duration: number };
export function clampSettings(input: Record<string, unknown>, defaults: Settings) {
  const values = { ...defaults };
  for (const key of Object.keys(motionRanges) as (keyof Settings)[]) {
    const [min, max, step] = motionRanges[key];
    const raw = Number(input[key]);
    if (Number.isFinite(raw))
      values[key] = Number(Math.min(max, Math.max(min, Math.round(raw / step) * step)).toFixed(1));
  }
  return values;
}

// Unit step response. Normalize the time axis to the slowest decay mode so the
// last frame is at rest even for very soft, overdamped springs.
export function springSamples({ stiffness, damping, mass }: Physics) {
  const decay = damping / (2 * mass);
  const delta = stiffness / mass - decay ** 2;
  const w = Math.sqrt(Math.abs(delta));
  const settle = 7 / (delta < 0 ? decay - w : decay);
  return Array.from({ length: 81 }, (_, i) => {
    if (i === 0 || i === 80) return i / 80;
    const t = (i / 80) * settle;
    const displacement =
      w < 1e-6
        ? 1 + decay * t
        : delta > 0
          ? Math.cos(w * t) + (decay / w) * Math.sin(w * t)
          : Math.cosh(w * t) + (decay / w) * Math.sinh(w * t);
    return Number((1 - Math.exp(-decay * t) * displacement).toFixed(4));
  });
}
