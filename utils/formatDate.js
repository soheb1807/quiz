/**
 * Formats a Date object into a human-readable string.
 * @param {Date} date
 * @returns {string} e.g. "12 Apr 2026, 8:02 PM"
 */
export function formatDate(date) {
  if (!(date instanceof Date) || isNaN(date)) return ''
  return date.toLocaleString('en-IN', {
    day:    '2-digit',
    month:  'short',
    year:   'numeric',
    hour:   '2-digit',
    minute: '2-digit',
    hour12: true,
  })
}
