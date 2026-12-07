/** 1.5 → "1u 30m" */
export const formatHours = (hours) => {
  const m = Math.round(hours * 60)
  return m % 60 ? `${Math.floor(m / 60)}u ${m % 60}m` : `${m / 60}u`
}

const pad = (n) => String(n).padStart(2, '0')

/** 1453 (seconds) → "00:24:13" */
export const formatClock = (total) =>
  [Math.floor(total / 3600), Math.floor((total % 3600) / 60), total % 60]
    .map(pad)
    .join(':')

/** Duration of a saved timer session: at least one minute. */
export const formatSession = (seconds) =>
  formatHours(Math.max(1, Math.round(seconds / 60)) / 60)

/** "Data & Statistiek" → "data-statistiek" (used in module URLs) */
export const slugify = (name) => name.toLowerCase().replace(/[^a-z0-9]+/g, '-')
