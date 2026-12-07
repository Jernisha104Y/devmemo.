export const dateLabel = value => value ? new Date(`${value.slice(0, 10)}T12:00:00`).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' }) : '—';
export const relativeTime = value => {
  const days = Math.floor((Date.now() - new Date(value).getTime()) / 86400000);
  if (!Number.isFinite(days) || days < 1) return 'Today'; if (days === 1) return 'Yesterday'; if (days < 7) return `${days} days ago`; return dateLabel(value);
};
export const countsBy = (records, key) => records.reduce((acc, r) => { const val = r[key]; (Array.isArray(val) ? val : [val]).filter(Boolean).forEach(v => acc[v] = (acc[v] || 0) + 1); return acc; }, {});

