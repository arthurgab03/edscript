/* =====================
   search.js
===================== */

const Search = {

  HISTORY_KEY: 'eds_search_history',
  MAX_HISTORY: 8,

  TRENDING: [
    'NBA', 'UEFA', 'Prêmio diário', 'La Liga Espanha', 'BAC BO',
    'Brasileirão', 'Fortuna Tiger', 'Champions League'
  ],

  getHistory() {
    return JSON.parse(localStorage.getItem(this.HISTORY_KEY) || '[]');
  },

  addToHistory(term) {
    if (!term.trim()) return;
    let history = this.getHistory().filter(h => h.toLowerCase() !== term.toLowerCase());
    history.unshift(term.trim());
    if (history.length > this.MAX_HISTORY) history = history.slice(0, this.MAX_HISTORY);
    localStorage.setItem(this.HISTORY_KEY, JSON.stringify(history));
  },

  removeFromHistory(term) {
    const history = this.getHistory().filter(h => h !== term);
    localStorage.setItem(this.HISTORY_KEY, JSON.stringify(history));
    this.renderHistory();
  },

  // Abre a aba de pesquisa
  open() {
    const overlay = document.getElementById('searchOverlay');
    if (!overlay) return;
    overlay.classList.add('active');
    setTimeout(() => {
      document.getElementById('searchOverlayInput').focus();
    }, 100);
    this.renderHistory();
    this.renderTrending();
  },

  // Fecha a aba
  close() {
    const overlay = document.getElementById('searchOverlay');
    if (overlay) overlay.classList.remove('active');
  },

  renderHistory() {
    const container = document.getElementById('searchHistoryTags');
    const section   = document.getElementById('searchHistorySection');
    if (!container) return;

    const history = this.getHistory();

    if (history.length === 0) {
      section.style.display = 'none';
      return;
    }

    section.style.display = 'block';
    container.innerHTML = history.map(term => `
      <button class="search-tag search-tag--history" onclick="Search.fillInput('${term}')">
        ${term}
        <span class="search-tag-remove" onclick="event.stopPropagation(); Search.removeFromHistory('${term}')">✕</span>
      </button>
    `).join('');
  },

  renderTrending() {
    const container = document.getElementById('searchTrendingTags');
    if (!container) return;
    container.innerHTML = this.TRENDING.map(term => `
      <button class="search-tag" onclick="Search.fillInput('${term}')">${term}</button>
    `).join('');
  },

  fillInput(term) {
    const input = document.getElementById('searchOverlayInput');
    if (input) {
      input.value = term;
      input.focus();
    }
  },

  handleSearch(term) {
    if (!term.trim()) return;
    this.addToHistory(term.trim());
    // Futuramente: lógica de busca real
  }
};

// Inicializa após DOM pronto
document.addEventListener('DOMContentLoaded', () => {
  // Clique na search-bar do index abre a aba
  const searchBar = document.querySelector('.search-bar');
  if (searchBar) {
    searchBar.addEventListener('click', () => Search.open());
  }

  // Input — ao apertar Enter faz a busca
  const input = document.getElementById('searchOverlayInput');
  if (input) {
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && input.value.trim()) {
        Search.handleSearch(input.value.trim());
        Search.renderHistory();
      }
    });
  }
});