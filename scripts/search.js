/* =====================
   search.js — Pesquisa funcional
===================== */

const Search = {

  HISTORY_KEY: 'eds_search_history',
  MAX_HISTORY: 8,

  TRENDING: [
    'NBA', 'UEFA', 'Prêmio diário', 'La Liga Espanha', 'BAC BO',
    'Brasileirão', 'Fortuna Tiger', 'Champions League'
  ],

  _index: [],

  buildIndex() {
    this._index = [];

    document.querySelectorAll('.match-card').forEach(card => {
      const names = [...card.querySelectorAll('.match-team__name')].map(el => el.textContent.trim());
      const time  = card.querySelector('.match-card__time')?.textContent.trim() || '';
      this._index.push({ el: card, text: names.join(' ') + ' ' + time, type: 'match' });
    });

    document.querySelectorAll('.av-match-card').forEach(card => {
      const names = [...card.querySelectorAll('.av-match-card__team-name')].map(el => el.textContent.trim());
      this._index.push({ el: card, text: names.join(' '), type: 'av-match' });
    });

    document.querySelectorAll('.av-group-card').forEach(card => {
      const nome = card.querySelector('.av-group-name')?.textContent.trim() || '';
      const partidas = [...card.querySelectorAll('.av-match-card__team-name')].map(el => el.textContent.trim()).join(' ');
      this._index.push({ el: card, text: nome + ' ' + partidas, type: 'av-group' });
    });

    document.querySelectorAll('.cas-game-card').forEach(card => {
      const nome = card.querySelector('.cas-game-card__name')?.textContent.trim() || '';
      const prov = card.querySelector('.cas-game-card__provider')?.textContent.trim() || '';
      this._index.push({ el: card, text: nome + ' ' + prov, type: 'cas-game' });
    });

    document.querySelectorAll('.game-card').forEach(card => {
      const nome = card.querySelector('.game-card__name')?.textContent.trim() || '';
      const prov = card.querySelector('.game-card__provider')?.textContent.trim() || '';
      this._index.push({ el: card, text: nome + ' ' + prov, type: 'game-card' });
    });

    document.querySelectorAll('.league-btn').forEach(btn => {
      this._index.push({ el: btn, text: btn.textContent.trim(), type: 'league' });
    });

    document.querySelectorAll('.esp-pais-item').forEach(item => {
      const nome = item.querySelector('.esp-pais-name')?.textContent.trim() || '';
      const ligas = [...item.querySelectorAll('.esp-liga-name')].map(el => el.textContent.trim()).join(' ');
      this._index.push({ el: item, text: nome + ' ' + ligas, type: 'esp-pais' });
    });

    document.querySelectorAll('.super-odd-card').forEach(card => {
      const title = card.querySelector('.super-odd-title')?.textContent.trim() || '';
      const desc  = card.querySelector('.super-odd-desc')?.textContent.trim() || '';
      this._index.push({ el: card, text: title + ' ' + desc, type: 'super-odd' });
    });

    document.querySelectorAll('.aposta-card').forEach(card => {
      const teams  = card.querySelector('.aposta-teams span')?.textContent.trim() || '';
      const result = card.querySelector('.aposta-result')?.textContent.trim() || '';
      this._index.push({ el: card, text: teams + ' ' + result, type: 'aposta' });
    });
  },

  search(term) {
    if (!term || !term.trim()) {
      this._resetVisibility();
      document.getElementById('searchResultsSection')?.remove();
      return;
    }
    const words = term.toLowerCase().trim().split(/\s+/);
    const anyResult = this._index.length > 0 ? this._applyFilter(words) : false;
    this._renderSearchResults(term, anyResult);
  },

  _applyFilter(words) {
    let anyMatch = false;
    this._index.forEach(({ el, text, type }) => {
      const match = words.every(w => text.toLowerCase().includes(w));
      if (match) anyMatch = true;

      if (['match','av-match','cas-game','game-card','super-odd','aposta','league'].includes(type)) {
        el.style.display = match ? '' : 'none';
      } else if (type === 'av-group') {
        el.style.display = match ? '' : 'none';
        if (match) {
          el.querySelector('.av-group-matches')?.classList.add('open');
          el.querySelector('.av-group-caret')?.classList.add('open');
        }
      } else if (type === 'esp-pais') {
        el.style.display = match ? '' : 'none';
        if (match) {
          el.querySelector('.esp-ligas-list')?.classList.add('open');
          el.querySelector('.esp-pais-caret')?.classList.add('open');
        }
      }
    });
    return anyMatch;
  },

  _resetVisibility() {
    this._index.forEach(({ el }) => { el.style.display = ''; });
  },

  _getPageSuggestions(q) {
    const isPages = window.location.pathname.includes('/pages/');
    const base    = isPages ? '' : 'pages/';
    const pages = [
      { label: 'Ao Vivo',           icon: 'ph-broadcast',      href: base + 'ao-vivo.html',   keywords: ['futebol','ao vivo','live','partida','jogo'] },
      { label: 'Cassino',           icon: 'ph-poker-chip',     href: base + 'cassino.html',   keywords: ['cassino','slot','crash','mesa','jogo'] },
      { label: 'Esportes',          icon: 'ph-trophy',         href: base + 'esportes.html',  keywords: ['esporte','liga','campeonato','copa','torneio'] },
      { label: 'Fortuna Tiger',     icon: 'ph-game-controller',href: base + 'cassino.html',   keywords: ['tiger','tigrinho','fortuna','pg'] },
      { label: 'JetX',              icon: 'ph-rocket-launch',  href: base + 'cassino.html',   keywords: ['jetx','jet','crash'] },
      { label: 'Aviatrix',          icon: 'ph-airplane',       href: base + 'cassino.html',   keywords: ['aviatrix','crash'] },
      { label: 'NBA',               icon: 'ph-basketball',     href: base + 'ao-vivo.html',   keywords: ['nba','basquete','basketball'] },
      { label: 'Champions League',  icon: 'ph-soccer-ball',    href: base + 'esportes.html',  keywords: ['champions','uefa','europa','ucl'] },
      { label: 'Brasileirão',       icon: 'ph-soccer-ball',    href: base + 'esportes.html',  keywords: ['brasileirao','serie a','brasil','copa nordeste'] },
      { label: 'La Liga',           icon: 'ph-soccer-ball',    href: base + 'esportes.html',  keywords: ['la liga','espanha','spain'] },
      { label: 'Minha Conta',       icon: 'ph-user-circle',    href: base + 'minha-conta.html', keywords: ['conta','perfil','saldo','depositar','sacar'] },
    ];
    return pages.filter(p => p.keywords.some(k => q.includes(k) || k.includes(q)));
  },

  _renderSearchResults(q, anyResult) {
    document.getElementById('searchResultsSection')?.remove();
    const body = document.querySelector('.search-overlay__body');
    if (!body) return;

    const section = document.createElement('div');
    section.id = 'searchResultsSection';
    section.className = 'search-section';
    section.style.cssText = 'border-top:1px solid var(--border-color);padding-top:16px;';

    if (anyResult) {
      section.innerHTML = `
        <h2 class="search-section__title">Resultados para "${q}"</h2>
        <p style="font-size:0.82rem;color:var(--text-secondary);margin-top:4px;">
          <i class="ph ph-arrow-left" style="vertical-align:middle;"></i>
          Feche a busca para ver os resultados filtrados na página.
        </p>`;
    } else {
      const suggestions = this._getPageSuggestions(q.toLowerCase());
      if (suggestions.length > 0) {
        section.innerHTML = `<h2 class="search-section__title">Resultados para "${q}"</h2>`;
        const tags = document.createElement('div');
        tags.className = 'search-tags';
        suggestions.forEach(p => {
          const btn = document.createElement('button');
          btn.className = 'search-tag';
          btn.innerHTML = `<i class="ph ${p.icon}" style="font-size:1rem;"></i> ${p.label}`;
          btn.onclick = () => { window.location.href = p.href; };
          tags.appendChild(btn);
        });
        section.appendChild(tags);
      } else {
        section.innerHTML = `
          <h2 class="search-section__title">Resultados para "${q}"</h2>
          <p class="search-section__empty">Nenhum resultado encontrado.</p>`;
      }
    }

    body.prepend(section);
  },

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

  open() {
    const overlay = document.getElementById('searchOverlay');
    if (!overlay) return;
    overlay.classList.add('active');
    setTimeout(() => {
      this.buildIndex();
      document.getElementById('searchOverlayInput')?.focus();
    }, 120);
    this.renderHistory();
    this.renderTrending();
  },

  close() {
    document.getElementById('searchOverlay')?.classList.remove('active');
    this._resetVisibility();
    document.getElementById('searchResultsSection')?.remove();
    const input = document.getElementById('searchOverlayInput');
    if (input) input.value = '';
  },

  renderHistory() {
    const container = document.getElementById('searchHistoryTags');
    const section   = document.getElementById('searchHistorySection');
    if (!container) return;
    const history = this.getHistory();
    if (history.length === 0) { section.style.display = 'none'; return; }
    section.style.display = 'block';
    container.innerHTML = history.map(term => `
      <button class="search-tag search-tag--history" onclick="Search.fillInput('${term.replace(/'/g,"\\'")}')">
        ${term}
        <span class="search-tag-remove" onclick="event.stopPropagation();Search.removeFromHistory('${term.replace(/'/g,"\\'")}')">✕</span>
      </button>`).join('');
  },

  renderTrending() {
    const container = document.getElementById('searchTrendingTags');
    if (!container) return;
    container.innerHTML = this.TRENDING.map(term =>
      `<button class="search-tag" onclick="Search.fillInput('${term}')">${term}</button>`
    ).join('');
  },

  fillInput(term) {
    const input = document.getElementById('searchOverlayInput');
    if (input) {
      input.value = term;
      input.dispatchEvent(new Event('input'));
      input.focus();
    }
  },

  handleSearch(term) {
    if (!term.trim()) return;
    this.addToHistory(term.trim());
    this.search(term.trim());
    this.renderHistory();
  }
};

document.addEventListener('DOMContentLoaded', () => {
  const searchBar = document.querySelector('.search-bar');
  if (searchBar) searchBar.addEventListener('click', () => Search.open());

  const trigger = document.getElementById('searchBarTrigger');
  if (trigger && trigger !== searchBar) trigger.addEventListener('click', () => Search.open());

  const input = document.getElementById('searchOverlayInput');
  if (input) {
    let debounce;
    input.addEventListener('input', () => {
      clearTimeout(debounce);
      debounce = setTimeout(() => Search.search(input.value.trim()), 280);
    });
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && input.value.trim()) {
        clearTimeout(debounce);
        Search.handleSearch(input.value.trim());
      }
      if (e.key === 'Escape') Search.close();
    });
  }
});