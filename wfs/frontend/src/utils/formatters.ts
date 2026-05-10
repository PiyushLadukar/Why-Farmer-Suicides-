/** Format a number as Indian currency (₹1,23,456) */
export const formatINR = (n: number): string =>
  '₹' + n.toLocaleString('en-IN')

/** Format thousands as k (1200 → 1.2k) */
export const formatK = (n: number): string =>
  n >= 1000 ? `${(n / 1000).toFixed(1)}k` : String(n)

/** Format as ₹Xk */
export const formatDebt = (n: number): string =>
  `₹${Math.round(n / 1000)}k`

/** Percentage with 1 decimal */
export const formatPct = (n: number): string => `${n.toFixed(1)}%`

/** Year range label */
export const yearRange = (from: number, to: number): string => `${from}–${to}`

/** Clamp a value between min and max */
export const clamp = (val: number, min: number, max: number): number =>
  Math.max(min, Math.min(max, val))

/** Normalize value to 0–1 range */
export const normalize = (val: number, min: number, max: number): number =>
  max === min ? 0 : (val - min) / (max - min)
