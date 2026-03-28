/* =====================
   tour.js — Onboarding / Highlights
===================== */

const Tour = {

  STORAGE_KEY: 'eds_tour_done',

  steps: [
    {
      // Etapa 1 — aponta para o header (área de navegação)
      targetSelector: '.header',
      title: 'Configure seu perfil',
      desc: 'Acesse seus prêmios diários, veja seu saldo e personalize o seu perfil!',
    },
    {
      // Etapa 2 — aponta para quick categories (prêmio diário, baú...)
      targetSelector: '.quick-categories',
      title: 'Ganhe recompensas todos os dias',
      desc: 'Entre diariamente para resgatar seu prêmio',
    },
    {
      // Etapa 3 — aponta para bottom nav (bilhetes)
      targetSelector: '.bottom-nav__item--center',
      title: 'Suas apostas ficam aqui',
      desc: 'Revise e finalize seu jogo em um só lugar',
    },
    {
      // Etapa 4 — aponta para seção de partidas
      targetSelector: '.sport-tabs',
      title: 'Explore tudo por aqui',
      desc: 'Acesse esportes, ao vivo e muito mais',
    },
  ],

  currentStep: 0,

  // Verifica se deve mostrar o tour
  shouldShow() {
    return !localStorage.getItem(this.STORAGE_KEY);
  },

  // Marca como concluído
  markDone() {
    localStorage.setItem(this.STORAGE_KEY, '1');
  },

  // Reseta (para testes via botão de presente)
  reset() {
    localStorage.removeItem(this.STORAGE_KEY);
  },

  // Inicia o fluxo completo (popup -> highlights)
  start() {
    this.currentStep = 0;
    this.showPopup();
  },

  // ========================
  // POP-UP INICIAL
  // ========================
  showPopup() {
    this._removeAll();

    const overlay = document.createElement('div');
    overlay.id = 'tourOverlay';
    overlay.className = 'tour-overlay';

    const popup = document.createElement('div');
    popup.id = 'tourPopup';
    popup.className = 'tour-popup';
    popup.innerHTML = `
      <button class="tour-popup__close" id="tourPopupClose">
        <i class="ph ph-x"></i>
      </button>
      <p class="tour-popup__question">Escolha como você quer começar:</p>
      <div class="tour-popup__options">
        <button class="tour-option-btn">Apostar Ao Vivo</button>
        <button class="tour-option-btn">Explorar cassinos</button>
        <button class="tour-option-btn">Ver melhores odds</button>
      </div>
      <button class="tour-popup__cta" id="tourPopupCta">Começar agora</button>
    `;

    document.body.appendChild(overlay);
    document.body.appendChild(popup);

    // Anima entrada
    requestAnimationFrame(() => {
      overlay.classList.add('active');
      popup.classList.add('active');
    });

    document.getElementById('tourPopupClose').addEventListener('click', () => this.finish());
    document.getElementById('tourPopupCta').addEventListener('click', () => {
      this._removeAll();
      this.currentStep = 0;
      this.showStep(this.currentStep);
    });
  },

  // ========================
  // HIGHLIGHT STEPS
  // ========================
  showStep(index) {
  this._removeAll();

  const step = this.steps[index];
  const target = document.querySelector(step.targetSelector);

  // Garante que o elemento está visível na viewport antes de calcular
  if (target) {
    target.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  // Aguarda o scroll terminar antes de posicionar
  setTimeout(() => {
    const rect = target ? target.getBoundingClientRect() : null;

    // Overlay escuro
    const overlay = document.createElement('div');
    overlay.id = 'tourOverlay';
    overlay.className = 'tour-overlay tour-overlay--spotlight';
    document.body.appendChild(overlay);

    // Spotlight via clip-path
    if (rect) {
      const pad = 6;
      const t = rect.top    - pad;
      const l = rect.left   - pad;
      const r = rect.right  + pad;
      const b = rect.bottom + pad;

      overlay.style.clipPath = `polygon(
        0% 0%, 100% 0%, 100% 100%, 0% 100%, 0% 0%,
        ${l}px ${t}px, ${l}px ${b}px, ${r}px ${b}px, ${r}px ${t}px, ${l}px ${t}px
      )`;

      const spotlight = document.createElement('div');
      spotlight.id = 'tourSpotlight';
      spotlight.className = 'tour-spotlight';
      spotlight.style.top    = `${t}px`;
      spotlight.style.left   = `${l}px`;
      spotlight.style.width  = `${rect.width  + pad * 2}px`;
      spotlight.style.height = `${rect.height + pad * 2}px`;
      document.body.appendChild(spotlight);
    }

    // Tooltip
    const tooltip = document.createElement('div');
    tooltip.id = 'tourTooltip';
    tooltip.className = 'tour-tooltip';

    const isLast  = index === this.steps.length - 1;
    const isFirst = index === 0;
    const total   = this.steps.length;

    tooltip.innerHTML = `
      <h3 class="tour-tooltip__title">${step.title}</h3>
      <p class="tour-tooltip__desc">${step.desc}</p>
      <div class="tour-tooltip__footer">
        <span class="tour-tooltip__step">Etapa<br>${index + 1} de ${total}</span>
        <div class="tour-tooltip__btns">
          ${!isFirst ? `<button class="tour-btn tour-btn--ghost" id="tourBack">Voltar</button>` : ''}
          <button class="tour-btn tour-btn--green" id="tourNext">
            ${isLast ? 'Concluir' : 'Próximo'}
          </button>
        </div>
      </div>
    `;
    document.body.appendChild(tooltip);

    // Posiciona tooltip
    if (rect) {
      const pad = 6;
      const tooltipTopBelow = rect.bottom + pad + 12;
      const spaceBelow = window.innerHeight - tooltipTopBelow;
      if (spaceBelow >= 140) {
        tooltip.style.top = `${tooltipTopBelow}px`;
      } else {
        tooltip.style.top = `${Math.max(8, rect.top - pad - 152)}px`;
      }
    } else {
      tooltip.style.top = '40%';
    }

    // Anima
    requestAnimationFrame(() => {
      overlay.classList.add('active');
      tooltip.classList.add('active');
    });

    // Botões
    document.getElementById('tourNext').addEventListener('click', () => {
      if (isLast) {
        this.finish();
      } else {
        this.currentStep++;
        this.showStep(this.currentStep);
      }
    });

    const backBtn = document.getElementById('tourBack');
    if (backBtn) {
      backBtn.addEventListener('click', () => {
        this.currentStep--;
        this.showStep(this.currentStep);
      });
    }

  }, target ? 400 : 0); // 400ms para o scroll suave terminar
},

  // ========================
  // FINALIZAR
  // ========================
  finish() {
    this._removeAll();
    this.markDone();
  },

  // Remove todos os elementos do tour
  _removeAll() {
    ['tourOverlay', 'tourSpotlight', 'tourTooltip', 'tourPopup'].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.remove();
    });
  }
};