
/* =====================
   configuracoes.js
===================== */

// Redireciona se não estiver logado
if (!AuthService.isLoggedIn()) {
  window.location.href = '../index.html';
}

// Preenche e-mail do usuário logado
const user = AuthService.getCurrentUser();
if (user) {
  const cfgEmail = document.getElementById('cfgEmail');
  if (cfgEmail) cfgEmail.textContent = user.email || '—';
}

// ========================
// ACORDEÃO
// ========================
function toggleGroup(name) {
  const sub   = document.getElementById('sub'   + capitalize(name));
  const arrow = document.getElementById('arrow' + capitalize(name));
  if (!sub) return;

  const isOpen = sub.classList.contains('open');
  // Fecha todos
  document.querySelectorAll('.cfg-subgroup').forEach(s => s.classList.remove('open'));
  document.querySelectorAll('.cfg-item__arrow').forEach(a => a.classList.remove('open'));

  // Abre o clicado (se estava fechado)
  if (!isOpen) {
    sub.classList.add('open');
    if (arrow) arrow.classList.add('open');
  }
}

function capitalize(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

// ========================
// PESQUISA
// ========================
document.getElementById('cfgSearchInput').addEventListener('input', function () {
  const query = this.value.toLowerCase().trim();

  document.querySelectorAll('.cfg-group').forEach(group => {
    const label = group.querySelector('.cfg-item__label');
    const subitems = group.querySelectorAll('.cfg-subitem span');

    const groupMatch = label && label.textContent.toLowerCase().includes(query);
    const subMatch = [...subitems].some(s => s.textContent.toLowerCase().includes(query));

    if (!query || groupMatch || subMatch) {
      group.classList.remove('cfg-group--hidden');
      // Se subMatch mas não groupMatch, abre o grupo automaticamente
      if (query && subMatch) {
        const groupName = group.dataset.group;
        const sub   = document.getElementById('sub'   + capitalize(groupName));
        const arrow = document.getElementById('arrow' + capitalize(groupName));
        if (sub)   sub.classList.add('open');
        if (arrow) arrow.classList.add('open');
      }
    } else {
      group.classList.add('cfg-group--hidden');
    }
  });
});

// ========================
// LOGOUT
// ========================
function handleLogout() {
  AuthService.logout();
  window.location.href = '../index.html';
}

// ========================
// SELETOR DE TEMA
// ========================
function atualizarLabelTema() {
  const tema = TemaService.get();
  const label = TemaService.TEMAS[tema]?.label || 'Escuro';
  const el = document.getElementById('cfgTemaLabel');
  if (el) el.textContent = label;

  // Marca o selecionado
  document.querySelectorAll('.tema-option').forEach(btn => {
    btn.classList.toggle('selected', btn.dataset.tema === tema);
  });
}

function abrirSeletorTema() {
  document.getElementById('temaOverlay').classList.add('active');
  document.getElementById('temaModal').classList.add('active');
  atualizarLabelTema();
}

function fecharSeletorTema() {
  document.getElementById('temaOverlay').classList.remove('active');
  document.getElementById('temaModal').classList.remove('active');
}

function selecionarTema(tema) {
  TemaService.set(tema);
  atualizarLabelTema();
  setTimeout(fecharSeletorTema, 300);
}

// Inicializa label
atualizarLabelTema();