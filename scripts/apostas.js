/* =====================
   apostas.js — Sistema central de apostas
   - Slip persiste entre páginas (localStorage)
   - Histórico de apostas confirmadas salvo
   - "Meus bilhetes" da sidebar abre modal
   - Bloqueia apostas sem login
===================== */

const SLIP_KEY    = 'eds_slip';
const HISTORY_KEY = 'eds_bet_history';

const Apostas = {

  slip: {},

  // Carrega slip salvo do localStorage
  _loadSlip() {
    try {
      const raw = localStorage.getItem(SLIP_KEY);
      this.slip = raw ? JSON.parse(raw) : {};
    } catch(e) { this.slip = {}; }
  },

  // Persiste slip no localStorage
  _saveSlip() {
    localStorage.setItem(SLIP_KEY, JSON.stringify(this.slip));
  },

  _loginPath() {
    return window.location.pathname.includes('/pages/') ? 'entrar.html' : 'pages/entrar.html';
  },

  _pedirLogin() {
    const modal = document.getElementById('loginRequiredModal');
    if (modal) {
      modal.classList.add('active');
    } else {
      sessionStorage.setItem('eds_redirect_after_login', window.location.href);
      window.location.href = this._loginPath();
    }
  },

  // toggle() — partidas (match-odd-btn com data-game-id)
  toggle(gameId, type, val, label, league, teams) {
    if (!AuthService.isLoggedIn()) { this._pedirLogin(); return; }

    const key = gameId + '_' + type;

    if (this.slip[key]) {
      delete this.slip[key];
    } else {
      Object.keys(this.slip).forEach(k => {
        if (k.startsWith(gameId + '_')) delete this.slip[k];
      });
      this.slip[key] = {
        gameId, type,
        odd:    parseFloat(val),
        label,
        league: league || '',
        teams:  teams || label,
        addedAt: Date.now()
      };
    }

    this._saveSlip();
    this._renderBadge();
    this._renderAllOdds();
    if (document.getElementById('slipModal')?.classList.contains('active')) {
      this._renderSlipModal();
    }
  },

  // toggleStatic() — super odds e apostas populares
  toggleStatic(slipId, odd, label, teams) {
    if (!AuthService.isLoggedIn()) { this._pedirLogin(); return; }

    const key = 'static_' + slipId;

    if (this.slip[key]) {
      delete this.slip[key];
    } else {
      this.slip[key] = {
        gameId: key,
        type:   'bet',
        odd:    parseFloat(odd),
        label,
        league: '',
        teams:  teams || label,
        addedAt: Date.now()
      };
    }

    const btn = document.querySelector('[data-slip-id="' + slipId + '"]');
    if (btn) btn.classList.toggle('selected', !!this.slip[key]);

    this._saveSlip();
    this._renderBadge();
    if (document.getElementById('slipModal')?.classList.contains('active')) {
      this._renderSlipModal();
    }
  },

  // Badge do bottom nav
  _renderBadge() {
    const cnt = Object.keys(this.slip).length;
    document.querySelectorAll('.bottom-nav__badge').forEach(b => { b.textContent = cnt; });
  },

  // Estado visual de todos os botoes
  _renderAllOdds() {
    document.querySelectorAll('[data-game-id][data-type]').forEach(btn => {
      const key = btn.dataset.gameId + '_' + btn.dataset.type;
      btn.classList.toggle('selected', !!this.slip[key]);
    });
    document.querySelectorAll('[data-slip-id]').forEach(btn => {
      const key = 'static_' + btn.dataset.slipId;
      btn.classList.toggle('selected', !!this.slip[key]);
    });
  },

  // ========================
  // MODAL DE BILHETE
  // ========================
  openSlipModal() {
    const modal = document.getElementById('slipModal');
    if (!modal) return;
    this._renderSlipModal();
    modal.classList.add('active');
    document.getElementById('slipOverlay').classList.add('active');
  },

  closeSlipModal() {
    document.getElementById('slipModal')?.classList.remove('active');
    document.getElementById('slipOverlay')?.classList.remove('active');
  },

  _renderSlipModal() {
    const list     = document.getElementById('slipList');
    const footer   = document.getElementById('slipFooter');
    const emptyMsg = document.getElementById('slipEmpty');
    if (!list) return;

    const items = Object.entries(this.slip);

    if (items.length === 0) {
      list.innerHTML = '';
      if (emptyMsg) emptyMsg.style.display = 'flex';
      if (footer)   footer.style.display   = 'none';
      document.getElementById('slipCount').textContent = 0;
      return;
    }

    if (emptyMsg) emptyMsg.style.display = 'none';
    if (footer)   footer.style.display   = 'flex';

    const totalOdd = items.reduce((acc, [, i]) => acc * i.odd, 1);

    list.innerHTML = items.map(([key, item]) => {
      const typeLabel = item.type === 'h' ? '1' : item.type === 'd' ? 'X' : item.type === 'a' ? '2' : '•';
      const teamsLine = (item.teams && item.teams !== item.label) ? item.teams : '';
      return '<div class="slip-item">'
        + '<div class="slip-item__top">'
        +   '<div class="slip-item__info">'
        +     '<span class="slip-item__league">' + (item.league || 'Aposta') + '</span>'
        +     '<span class="slip-item__label">'  + item.label + '</span>'
        +     (teamsLine ? '<span class="slip-item__teams">' + teamsLine + '</span>' : '')
        +   '</div>'
        +   '<div class="slip-item__right">'
        +     '<span class="slip-item__type">' + typeLabel + '</span>'
        +     '<span class="slip-item__odd">'  + item.odd.toFixed(2) + '</span>'
        +     '<button class="slip-item__remove" onclick="Apostas._removeItem(\'' + key + '\')">'
        +       '<i class="ph ph-x"></i>'
        +     '</button>'
        +   '</div>'
        + '</div>'
        + '</div>';
    }).join('');

    const stake = parseFloat(document.getElementById('slipStakeInput')?.value) || 0;
    document.getElementById('slipTotalOdd').textContent  = totalOdd.toFixed(2);
    document.getElementById('slipPotencial').textContent = 'R$ ' + (stake * totalOdd).toFixed(2);
    document.getElementById('slipCount').textContent     = items.length;
  },

  _removeItem(key) {
    delete this.slip[key];
    if (key.startsWith('static_')) {
      const slipId = key.replace('static_', '');
      const btn = document.querySelector('[data-slip-id="' + slipId + '"]');
      if (btn) btn.classList.remove('selected');
    }
    this._saveSlip();
    this._renderBadge();
    this._renderAllOdds();
    this._renderSlipModal();
  },

  _calcPotencial() {
    const items    = Object.values(this.slip);
    const totalOdd = items.reduce((acc, i) => acc * i.odd, 1);
    const stake    = parseFloat(document.getElementById('slipStakeInput')?.value) || 0;
    const totEl    = document.getElementById('slipTotalOdd');
    const potEl    = document.getElementById('slipPotencial');
    if (totEl) totEl.textContent = totalOdd.toFixed(2);
    if (potEl) potEl.textContent = 'R$ ' + (stake * totalOdd).toFixed(2);
  },

  _setStake(val) {
    const input = document.getElementById('slipStakeInput');
    if (input) { input.value = val; this._calcPotencial(); }
  },

  // ========================
  // CONFIRMAR APOSTA — salva no histórico
  // ========================
  _confirmarAposta() {
    const items = Object.entries(this.slip);
    if (items.length === 0) return;
    const stake = parseFloat(document.getElementById('slipStakeInput')?.value) || 0;
    if (stake <= 0) {
      alert('Informe o valor da aposta.');
      return;
    }

    const totalOdd = items.reduce((acc, [, i]) => acc * i.odd, 1);
    const potencial = stake * totalOdd;

    // Salva no histórico
    const history = this._getHistory();
    const ticket = {
      id: 'B' + Date.now(),
      date: new Date().toLocaleString('pt-BR', { day:'2-digit', month:'2-digit', hour:'2-digit', minute:'2-digit' }),
      stake,
      totalOdd: parseFloat(totalOdd.toFixed(2)),
      potencial: parseFloat(potencial.toFixed(2)),
      status: 'pendente',
      items: items.map(([, item]) => ({
        label: item.label,
        league: item.league,
        teams: item.teams,
        odd: item.odd,
        type: item.type
      }))
    };
    history.unshift(ticket);
    localStorage.setItem(HISTORY_KEY, JSON.stringify(history));

    // Limpa slip
    this.slip = {};
    this._saveSlip();
    this._renderBadge();
    this._renderAllOdds();

    // Feedback visual
    const footer = document.getElementById('slipFooter');
    const list   = document.getElementById('slipList');
    const empty  = document.getElementById('slipEmpty');
    if (footer) footer.style.display = 'none';
    if (list)   list.innerHTML = '';
    if (empty) {
      empty.style.display = 'flex';
      empty.innerHTML = '<div style="text-align:center;padding:24px 0">'
        + '<i class="ph ph-check-circle" style="font-size:3rem;color:var(--accent-green);margin-bottom:12px;display:block"></i>'
        + '<p style="font-weight:700;color:var(--text-primary);font-size:1rem">Aposta confirmada!</p>'
        + '<p style="color:var(--text-secondary);font-size:0.82rem;margin-top:6px">Bilhete #' + ticket.id + '</p>'
        + '<p style="color:var(--accent-green);font-weight:700;font-size:0.95rem;margin-top:8px">R$ ' + potencial.toFixed(2) + ' potencial</p>'
        + '</div>';
      setTimeout(() => {
        empty.innerHTML = '<i class="ph ph-ticket slip-empty__icon"></i>'
          + '<p class="slip-empty__text">Nenhuma aposta selecionada.</p>'
          + '<p class="slip-empty__sub">Clique em uma odd para adicionar ao bilhete.</p>';
      }, 3000);
    }
    document.getElementById('slipCount').textContent = 0;
  },

  _getHistory() {
    try {
      return JSON.parse(localStorage.getItem(HISTORY_KEY) || '[]');
    } catch(e) { return []; }
  },

  initCassinoGuard() {
    document.addEventListener('click', e => {
      const card = e.target.closest('.game-card, .casino-card, .cas-game-card');
      if (!card) return;
      if (!AuthService.isLoggedIn()) {
        e.stopImmediatePropagation();
        e.preventDefault();
        this._pedirLogin();
      }
    }, true);
  },

  clear() {
    this.slip = {};
    this._saveSlip();
    this._renderBadge();
    this._renderAllOdds();
    this.closeSlipModal();
  }
};

/* =====================
   MODAL DE LOGIN REQUERIDO
===================== */
(function injectLoginModal() {
  if (document.getElementById('loginRequiredModal')) return;
  const modal = document.createElement('div');
  modal.id = 'loginRequiredModal';
  modal.className = 'lrm-overlay';
  modal.innerHTML = '<div class="lrm-box">'
    + '<button class="lrm-close" onclick="Apostas._closeModal()"><i class="ph ph-x"></i></button>'
    + '<div class="lrm-icon"><i class="ph ph-lock-key"></i></div>'
    + '<h3 class="lrm-title">Faça login para apostar</h3>'
    + '<p class="lrm-desc">Você precisa estar logado para realizar apostas e acessar jogos de cassino.</p>'
    + '<button class="lrm-btn-primary" onclick="Apostas._goLogin()">Entrar</button>'
    + '<button class="lrm-btn-secondary" onclick="Apostas._goRegister()">Criar conta</button>'
    + '</div>';
  document.body.appendChild(modal);
  modal.addEventListener('click', e => { if (e.target === modal) Apostas._closeModal(); });
})();

Apostas._closeModal = function() {
  document.getElementById('loginRequiredModal')?.classList.remove('active');
};
Apostas._goLogin = function() {
  sessionStorage.setItem('eds_redirect_after_login', window.location.href);
  window.location.href = this._loginPath();
};
Apostas._goRegister = function() {
  window.location.href = window.location.pathname.includes('/pages/') ? 'registrar.html' : 'pages/registrar.html';
};

/* =====================
   MODAL DE BILHETE
===================== */
(function injectSlipModal() {
  if (document.getElementById('slipModal')) return;

  const overlay = document.createElement('div');
  overlay.id = 'slipOverlay';
  overlay.className = 'slip-overlay';
  overlay.onclick = () => Apostas.closeSlipModal();
  document.body.appendChild(overlay);

  const modal = document.createElement('div');
  modal.id = 'slipModal';
  modal.className = 'slip-modal';
  modal.innerHTML =
    '<div class="slip-modal__handle"></div>'
    + '<div class="slip-modal__header">'
    +   '<div class="slip-modal__title-wrap">'
    +     '<i class="ph ph-ticket slip-modal__icon"></i>'
    +     '<span class="slip-modal__title">Meu Bilhete</span>'
    +     '<span class="slip-modal__count" id="slipCount">0</span>'
    +   '</div>'
    +   '<button class="slip-modal__close" onclick="Apostas.closeSlipModal()"><i class="ph ph-x"></i></button>'
    + '</div>'
    + '<div class="slip-list" id="slipList"></div>'
    + '<div class="slip-empty" id="slipEmpty">'
    +   '<i class="ph ph-ticket slip-empty__icon"></i>'
    +   '<p class="slip-empty__text">Nenhuma aposta selecionada.</p>'
    +   '<p class="slip-empty__sub">Clique em uma odd para adicionar ao bilhete.</p>'
    + '</div>'
    + '<div class="slip-footer" id="slipFooter" style="display:none">'
    +   '<div class="slip-summary">'
    +     '<div class="slip-summary__row"><span>Odd total</span><span class="slip-summary__val" id="slipTotalOdd">1.00</span></div>'
    +     '<div class="slip-summary__row"><span>Retorno potencial</span><span class="slip-summary__val slip-summary__val--green" id="slipPotencial">R$ 0,00</span></div>'
    +   '</div>'
    +   '<div class="slip-stake-wrap">'
    +     '<span class="slip-stake-label">Valor da aposta</span>'
    +     '<div class="slip-stake-input-wrap">'
    +       '<span class="slip-stake-prefix">R$</span>'
    +       '<input type="number" id="slipStakeInput" class="slip-stake-input" placeholder="0,00" min="0" step="0.50" oninput="Apostas._calcPotencial()" />'
    +     '</div>'
    +   '</div>'
    +   '<div class="slip-quick-values">'
    +     '<button class="slip-qv-btn" onclick="Apostas._setStake(5)">R$ 5</button>'
    +     '<button class="slip-qv-btn" onclick="Apostas._setStake(10)">R$ 10</button>'
    +     '<button class="slip-qv-btn" onclick="Apostas._setStake(25)">R$ 25</button>'
    +     '<button class="slip-qv-btn" onclick="Apostas._setStake(50)">R$ 50</button>'
    +   '</div>'
    +   '<button class="slip-btn-confirm" onclick="Apostas._confirmarAposta()">Confirmar aposta</button>'
    + '</div>';
  document.body.appendChild(modal);
})();

/* =====================
   INIT
===================== */
document.addEventListener('DOMContentLoaded', () => {
  // Carrega slip persistido
  Apostas._loadSlip();
  Apostas.initCassinoGuard();
  Apostas._renderBadge();
  Apostas._renderAllOdds();

  // Botão Bilhetes (bottom nav) abre modal
  document.querySelectorAll('.bottom-nav__item--center').forEach(btn => {
    btn.addEventListener('click', e => { e.preventDefault(); Apostas.openSlipModal(); });
  });

  // "Meus bilhetes" na sidebar também abre o modal
  document.querySelectorAll('.profile-nav-item').forEach(item => {
    const span = item.querySelector('span');
    if (span && span.textContent.trim() === 'Meus bilhetes') {
      item.addEventListener('click', e => {
        e.preventDefault();
        // fecha painel de perfil e abre modal de bilhetes
        document.getElementById('profilePanel')?.classList.remove('active');
        document.getElementById('profileOverlay')?.classList.remove('active');
        Apostas.openSlipModal();
      });
    }
  });

  // Atribui data-slip-id único a cada odd-btn estático
  document.querySelectorAll('.odd-btn:not([data-game-id])').forEach(btn => {
    if (!btn.dataset.slipId) {
      btn.dataset.slipId = Math.random().toString(36).slice(2, 10);
    }
  });

  // Delegação: cliques em botões estáticos
  document.addEventListener('click', e => {
    const btn = e.target.closest('.odd-btn');
    if (!btn || btn.dataset.gameId) return;

    const card = btn.closest('.super-odd-card, .aposta-card');
    if (!card) return;

    if (!btn.dataset.slipId) {
      btn.dataset.slipId = Math.random().toString(36).slice(2, 10);
    }

    const odd     = parseFloat(btn.textContent.trim()) || 1;
    const titleEl = card.querySelector('.super-odd-title, .aposta-teams span');
    const label   = titleEl ? titleEl.textContent.trim() : 'Aposta';
    const descEl  = card.querySelector('.super-odd-desc, .aposta-result');
    const teams   = descEl ? descEl.textContent.trim() : label;

    Apostas.toggleStatic(btn.dataset.slipId, odd, label, teams);
  });
});