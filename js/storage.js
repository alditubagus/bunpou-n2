const Store = {
  get(key, fallback) { try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; } },
  set(key, value) { try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { console.warn('Penyimpanan lokal tidak tersedia', e); } },
  learned() { return this.get('bunpouN2.learned', []); },
  markLearned(id) { const ids = this.learned(); if (!ids.includes(id)) ids.push(id); this.set('bunpouN2.learned', ids); },
  bestScore() { return this.get('bunpouN2.bestScore', null); },
  saveScore(score) { const best = this.bestScore(); if (best === null || score > best) this.set('bunpouN2.bestScore', score); }
};
