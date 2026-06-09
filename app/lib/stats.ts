export function getLatestEntry() {
  if (typeof window === "undefined") return null;

  const saved = localStorage.getItem("journalEntries");

  if (!saved) return null;

  const entries = JSON.parse(saved);

  if (entries.length === 0) return null;

  const sorted = [...entries].sort(
    (a, b) =>
      new Date(b.date).getTime() -
      new Date(a.date).getTime()
  );

  return sorted[0];
}

export function getTotalDays() {
  if (typeof window === "undefined") return 0;

  const saved = localStorage.getItem("journalEntries");

  if (!saved) return 0;

  return JSON.parse(saved).length;
}