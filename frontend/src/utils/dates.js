// Turns "2026-12-29" into "29 December" (or "29 Dec" when short is true).
export function formatDate(isoDate, short = false) {
  return new Date(`${isoDate}T00:00`).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: short ? 'short' : 'long',
  })
}

// Counts the days from one date to another.
export function daysBetween(start, end) {
  return Math.round((Date.parse(end) - Date.parse(start)) / 86400000)
}
