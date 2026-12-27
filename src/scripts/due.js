// How many of a deck's cards are due today, read straight from what schedule.js saves (no scheduling library needed).
export function dueCount(key, total, legacyKey = '') {
  let cards = null;
  try { cards = JSON.parse(localStorage.getItem(key) || 'null'); } catch {}
  if (!cards) { let started = false; try { started = !!localStorage.getItem(legacyKey); } catch {} return { due: total, started }; }
  const end = new Date(); end.setHours(23, 59, 59, 999);
  let due = 0;
  for (let i = 0; i < total; i++) { const c = cards[String(i)]; if (!c || new Date(c.due) <= end) due++; }
  return { due, started: Object.keys(cards).length > 0 };
}
