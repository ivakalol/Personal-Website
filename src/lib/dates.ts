export function formatDate(value: string) {
  if (/^\d{4}$/.test(value)) return value;
  const date = new Date(`${value.length === 7 ? `${value}-01` : value}T00:00:00Z`);
  return Number.isNaN(date.getTime())
    ? value
    : new Intl.DateTimeFormat('en', { month: 'short', year: 'numeric', timeZone: 'UTC' }).format(
        date,
      );
}

export function formatRange(entry: {
  startDate?: string;
  endDate?: string;
  current?: boolean;
  expectedEnd?: boolean;
}) {
  if (!entry.startDate) return undefined;
  const start = formatDate(entry.startDate);
  if (entry.expectedEnd && entry.endDate)
    return `${start} – ${formatDate(entry.endDate)} (expected)`;
  if (entry.current) return `${start} – Present`;
  if (entry.endDate) return `${start} – ${formatDate(entry.endDate)}`;
  return start;
}
