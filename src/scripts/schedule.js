// Flashcard scheduling. Each card comes back on a date worked out by the FSRS algorithm (ts-fsrs, MIT licence)
// from how well it was known, and never later than just before the first exam. Saved per deck in the browser.
import { createEmptyCard, fsrs, generatorParameters, Rating } from 'ts-fsrs';
const DAY = 86400000;
const endOfToday = () => { const d = new Date(); d.setHours(23, 59, 59, 999); return d; };

export function scheduler(key, { examDate = '', legacyKey = '' } = {}) {
  let cards = null;
  try { cards = JSON.parse(localStorage.getItem(key) || 'null'); } catch {}
  const save = () => { try { localStorage.setItem(key, JSON.stringify(cards)); } catch {} };
  // Nothing is scheduled for after the exam: the longest gap shrinks as the first paper gets closer.
  const engine = () => {
    let max = 365;
    if (examDate) { const left = Math.floor((new Date(examDate + 'T09:00:00').getTime() - Date.now()) / DAY) - 2; if (left >= 1) max = Math.min(max, left); else if (left > -3) max = 1; }
    return fsrs(generatorParameters({ enable_fuzz: false, enable_short_term: false, maximum_interval: max }));
  };
  if (!cards) {
    cards = {};
    // First visit since the old "boxes" system: keep what the student had already learned.
    if (legacyKey) {
      let box = {}; try { box = JSON.parse(localStorage.getItem(legacyKey) || '{}'); } catch {}
      const f = engine(), now = new Date();
      for (const [id, b] of Object.entries(box)) if (b > 1) cards[id] = f.next(createEmptyCard(now), now, b > 2 ? Rating.Easy : Rating.Good).card;
      if (Object.keys(cards).length) save();
    }
  }
  const dueAt = (id) => (cards[id] ? new Date(cards[id].due) : null);
  return {
    /** Cards to see today: new ones and any whose date has come. */
    due: (ids) => { const end = endOfToday(); return ids.filter((id) => !cards[id] || dueAt(id) <= end); },
    answer: (id, knew) => { const now = new Date(); cards[id] = engine().next(cards[id] || createEmptyCard(now), now, knew ? Rating.Good : Rating.Again).card; save(); },
    reset: () => { cards = {}; save(); },
    counts: (ids) => ids.reduce((c, id) => { const k = !cards[id] ? 'fresh' : cards[id].scheduled_days >= 7 ? 'known' : 'learning'; c[k]++; return c; }, { fresh: 0, learning: 0, known: 0 }),
    /** The next date a card comes back, or null when everything is due now. */
    nextDue: (ids) => { const end = endOfToday(); const later = ids.map(dueAt).filter((d) => d && d > end).sort((a, b) => a - b); return later[0] || null; },
  };
}
