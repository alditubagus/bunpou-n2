let grammarData = { groups: [], items: [] };
let activeGroup = 'Semua';
async function loadGrammar() {
  const response = await fetch('data/bunpou.json');
  if (!response.ok) throw new Error('Gagal memuat data Bunpou');
  grammarData = await response.json();
  renderFilters(); renderGrammar();
}
function renderFilters() {
  const host = document.getElementById('groupFilters');
  const groups = ['Semua', ...grammarData.groups];
  host.innerHTML = groups.map(g => `<button class="filter ${g === activeGroup ? 'active' : ''}" data-group="${escapeHtml(g)}">${escapeHtml(g)}</button>`).join('');
  host.querySelectorAll('button').forEach(b => b.addEventListener('click', () => { activeGroup = b.dataset.group; renderFilters(); renderGrammar(); }));
}
function renderGrammar() {
  const term = document.getElementById('searchInput').value.trim().toLowerCase();
  const learned = Store.learned();
  const items = grammarData.items.filter(x => (activeGroup === 'Semua' || x.group === activeGroup) && [x.pattern,x.meaning,x.explanation].join(' ').toLowerCase().includes(term));
  document.getElementById('grammarList').innerHTML = items.length ? items.map(x => `<article class="grammar-card" data-id="${x.id}"><div class="card-top"><span class="pattern">${escapeHtml(x.pattern)}</span><span class="group-tag">${escapeHtml(x.group)}</span></div><div class="meaning">${escapeHtml(x.meaning)}</div><p class="explain">${escapeHtml(x.explanation)}</p><div class="card-bottom"><span>${escapeHtml(x.formation)}</span><span class="${learned.includes(x.id) ? 'learned' : ''}">${learned.includes(x.id) ? '✓ Dipelajari' : 'Lihat materi →'}</span></div></article>`).join('') : '<p>Materi tidak ditemukan.</p>';
  document.querySelectorAll('.grammar-card').forEach(card => card.addEventListener('click', () => showGrammar(card.dataset.id)));
  document.getElementById('totalCount').textContent = grammarData.items.length;
  document.getElementById('learnedCount').textContent = learned.length;
  document.getElementById('bestScore').textContent = Store.bestScore() === null ? '—' : `${Store.bestScore()}%`;
}
function showGrammar(id) {
  const x = grammarData.items.find(item => item.id === id); if (!x) return;
  document.getElementById('detailContent').innerHTML = `<span class="group-tag">${escapeHtml(x.group)}</span><h2>${escapeHtml(x.pattern)}</h2><p><b>${escapeHtml(x.meaning)}</b></p><h4>Penjelasan</h4><p>${escapeHtml(x.explanation)}</p><h4>Pola pembentukan</h4><p>${escapeHtml(x.formation)}</p><h4>Contoh kalimat</h4><p class="jp-example">${escapeHtml(x.example)}</p><p class="furigana">${escapeHtml(x.furigana)}</p><p>Terjemahan: ${escapeHtml(x.translation)}</p><button class="primary-btn" id="markLearned">Tandai sudah dipelajari</button>`;
  document.getElementById('detailDialog').showModal();
  document.getElementById('markLearned').addEventListener('click', () => { Store.markLearned(id); renderGrammar(); document.getElementById('detailDialog').close(); });
}
function escapeHtml(s='') { return String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
