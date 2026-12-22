/** Dates are stored as UTC timestamps, so format them in UTC to keep the day stable. */
export function formatDate(date: string, month: 'long' | 'short' = 'long'): string {
  return new Date(date).toLocaleDateString('en-CA', {
    year: 'numeric',
    month,
    day: 'numeric',
    timeZone: 'UTC',
  });
}
