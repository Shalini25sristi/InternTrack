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

// Moves a date forward, or back when "days" is negative.
export function addDays(isoDate, days) {
  return new Date(Date.parse(isoDate) + days * 86400000).toISOString().slice(0, 10)
}

// Today in the student's own time zone, such as "2026-12-29".
export function todayIso() {
  return new Date().toLocaleDateString('en-CA')
}

// Internships posted more than 60 days ago may already be closed.
export function isOldListing(postedDate) {
  return daysBetween(postedDate, todayIso()) > 60
}

// Turns a number of days into words.
export function daysAway(days) {
  if (days === 0) return 'Today'
  if (days === 1) return 'Tomorrow'
  return `In ${days} days`
}
