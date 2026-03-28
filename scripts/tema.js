/* =====================
   tema.js — Gerenciador de temas
===================== */

const TemaService = {
  STORAGE_KEY: 'eds_tema',

  TEMAS: {
    dark:        { label: 'Escuro',      class: [] },
    light:       { label: 'Claro',       class: ['theme-light'] },
    daltonism:   { label: 'Daltonismo',  class: ['theme-daltonism'] },
    lightdalton: { label: 'Claro + Daltonismo', class: ['theme-light', 'theme-daltonism'] },
  },

  get() {
    return localStorage.getItem(this.STORAGE_KEY) || 'dark';
  },

  set(tema) {
    localStorage.setItem(this.STORAGE_KEY, tema);
    this.apply(tema);
  },

  apply(tema) {
    const html = document.documentElement;
    // Remove todas as classes de tema
    Object.values(this.TEMAS).forEach(t => t.class.forEach(c => html.classList.remove(c)));
    // Aplica as classes do tema escolhido
    const chosen = this.TEMAS[tema];
    if (chosen) chosen.class.forEach(c => html.classList.add(c));
  },

  init() {
    this.apply(this.get());
  }
};

// Aplica imediatamente ao carregar
TemaService.init();