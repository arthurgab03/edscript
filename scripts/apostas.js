/* =====================
   apostas.js — Sistema central de apostas
   - Gerencia seleção de odds
   - Bloqueia apostas sem login
   - Redireciona para login se necessário
   - Atualiza badge do bilhete
   - Bloqueia acesso a cassinos sem login
===================== */

const Apostas = {

  slip: {},

  // Caminho para a tela de login (relativo à página atual)
  _loginPath() {
    // Se estiver em /pages/, sobe um nível; se for index, vai direto
    const path = window.location.pathname;
    if (path.includes('/pages/')) return 'entrar.html';
    return 'pages/entrar.html';
  },

  // Mostra modal de login rápido ou redireciona
  _pedirLogin() {
    // Tenta usar modal se existir, senão redireciona
    const modal = document.getElementById('loginRequiredModal');
    if (modal) {
      modal.classList.add('active');
    } else {
      // Salva URL atual para voltar depois do login
      sessionStorage.setItem('eds_redirect_after_login', window.location.href);
      window.location.href = this._loginPath();
    }
  },

  // Toggle de odd — único ponto de entrada para apostas
  toggle(gameId, type, val, label, league) {
    if (!AuthService.isLoggedIn()) {
      this._pedirLogin();
      return;
    }

    const key = `${gameId}_${type}`;

    // Se já está selecionado, remove
    if (this.slip[key]) {
      delete this.slip[key];
    } else {
      // Remove outras odds do mesmo jogo
      Object.keys(this.slip).forEach(k => {
        if (k.startsWith(gameId + '_')) delete this.slip[k];
      });
      this.slip[key] = {
        gameId,
        type,
        odd: parseFloat(val),
        label,
        league
      };
    }

    this._renderBadge();
    this._renderAllOdds();
  },

  // Atualiza badge do bottom nav
  _renderBadge() {
    const cnt = Object.keys(this.slip).length;
    document.querySelectorAll('.bottom-nav__badge').forEach(b => {
      b.textContent = cnt;
    });
  },

  // Atualiza estado visual de todos os botões de odd na página
  _renderAllOdds() {
    // match-odd-btn (index / ao-vivo)
    document.querySelectorAll('[data-game-id][data-type]').forEach(btn => {
      const key = `${btn.dataset.gameId}_${btn.dataset.type}`;
      btn.classList.toggle('selected', !!this.slip[key]);
    });
  },

  // Inicializa delegação de clique em cassinos (cards que requerem login)
  initCassinoGuard() {
    // Guarda cliques em cards de cassino
    document.addEventListener('click', e => {
      const card = e.target.closest('.game-card, .casino-card, .cas-game-card');
      if (!card) return;

      if (!AuthService.isLoggedIn()) {
        e.stopImmediatePropagation();
        e.preventDefault();
        this._pedirLogin();
      }
      // Se logado, deixa o evento seguir normalmente
    }, true); // capture = true para interceptar antes dos handlers existentes
  },

  // Zera slip (chamado no logout)
  clear() {
    this.slip = {};
    this._renderBadge();
    this._renderAllOdds();
  }
};

/* =====================
   MODAL DE LOGIN REQUERIDO
   Injeta automaticamente se não existir
===================== */
(function injectLoginModal() {
  if (document.getElementById('loginRequiredModal')) return;

  const modal = document.createElement('div');
  modal.id = 'loginRequiredModal';
  modal.className = 'lrm-overlay';
  modal.innerHTML = `
    <div class="lrm-box">
      <button class="lrm-close" onclick="Apostas._closeModal()">
        <i class="ph ph-x"></i>
      </button>
      <div class="lrm-icon">
        <i class="ph ph-lock-key"></i>
      </div>
      <h3 class="lrm-title">Faça login para apostar</h3>
      <p class="lrm-desc">Você precisa estar logado para realizar apostas e acessar jogos de cassino.</p>
      <button class="lrm-btn-primary" onclick="Apostas._goLogin()">Entrar</button>
      <button class="lrm-btn-secondary" onclick="Apostas._goRegister()">Criar conta</button>
    </div>
  `;

  document.body.appendChild(modal);

  // Fecha ao clicar fora
  modal.addEventListener('click', e => {
    if (e.target === modal) Apostas._closeModal();
  });
})();

Apostas._closeModal = function () {
  const modal = document.getElementById('loginRequiredModal');
  if (modal) modal.classList.remove('active');
};

Apostas._goLogin = function () {
  sessionStorage.setItem('eds_redirect_after_login', window.location.href);
  window.location.href = this._loginPath();
};

Apostas._goRegister = function () {
  const path = window.location.pathname.includes('/pages/')
    ? 'registrar.html'
    : 'pages/registrar.html';
  window.location.href = path;
};

/* =====================
   INIT AUTOMÁTICO
===================== */
document.addEventListener('DOMContentLoaded', () => {
  Apostas.initCassinoGuard();
  Apostas._renderBadge();
  Apostas._renderAllOdds();
});