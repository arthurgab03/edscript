/* =====================
   cassino.js
===================== */

// =====================
// DADOS DOS JOGOS
// =====================

const JOGOS = [
  { id:1,  nome:'JetX',               provider:'SMART SOFTWARE',         cat:'crash',  tags:['Crash','R$ 1,00','5'],  novo:true,  popular:true,  img:'../img/jetx.png',           cor:'linear-gradient(135deg,#1a1a2e,#16213e,#0f3460)' },
  { id:2,  nome:"Genie's Arabian R.", provider:'NEON VALLEY STUDIOS',    cat:'slots',  tags:['Slots','R$ 0,50','97'], novo:true,  popular:true,  img:'genies.png', cor:'linear-gradient(135deg,#0d0d2b,#1a0533,#2d1b69)' },
  { id:3,  nome:'Wacky Panda Po.',    provider:'SLINGSHOT STUDIOS',      cat:'slots',  tags:['Slots','R$ 0,10','94'], novo:true,  popular:true,  img:'wackypanda.png',    cor:'linear-gradient(135deg,#1b4332,#2d6a4f,#52b788)' },
  { id:4,  nome:'Tigre Sortudo',      provider:'PG SOFT', cat:'slots',  tags:['Slots','R$ 1,00','96'], novo:true,  popular:true,  img:'tigre.png',  cor:'linear-gradient(135deg,#7b2d00,#c44b00,#ff6d00)' },
  { id:5,  nome:'Breezin Riches',     provider:'PEARFICTION STUDIOS',    cat:'slots',  tags:['Slots','R$ 0,20','95'], novo:true,  popular:true,  img:'riches.png', cor:'linear-gradient(135deg,#0a1628,#163566,#1e4d99)' },
  { id:6,  nome:'Fortune Dragon',     provider:'PG SOFT',                cat:'slots',  tags:['Slots','R$ 1,00','96'], novo:true,  popular:true,  img:'dragon.png', cor:'linear-gradient(135deg,#1a0000,#5c0000,#9b0000)' },
  { id:7,  nome:'Jetman',             provider:'ESPORTESDASORTE',        cat:'crash',  tags:['Crash','R$ 1,00','5'],  novo:true,  popular:true,  img:'jetman.png',         cor:'linear-gradient(135deg,#001529,#003052,#005c8a)' },
  { id:8,  nome:'Fortune Tiger',            provider:'PG SOFT',        cat:'crash',  tags:['Crash','R$ 0,50','5'],  novo:true,  popular:true,  img:'tigrinho.png',    cor:'linear-gradient(135deg,#0d0d0d,#1a1a1a,#2d2d2d)' },
  { id:9,  nome:'Reel Love',          provider:'PG SOFT',                cat:'slots',  tags:['Slots','R$ 0,10','95'], novo:true,  popular:true,  img:'love.png',      cor:'linear-gradient(135deg,#2d0036,#5c0066,#8000cc)' },
  { id:10, nome:'Aviatrix',           provider:'AVIATRIX',               cat:'crash',  tags:['Crash','R$ 0,50','5'],  novo:true,  popular:true,  img:'aviatrix.png',       cor:'linear-gradient(135deg,#001a1a,#003333,#005555)' },
  { id:11, nome:'Gold Blitz™',        provider:'FORTUNE FACTORY STUDIOS',cat:'slots',  tags:['Slots','R$ 0,20','94'], novo:true,  popular:true,  img:'gold.png',     cor:'linear-gradient(135deg,#1a1200,#4d3800,#806000)' },
  { id:12, nome:'Queen of Alexan.',   provider:'NEON VALLEY STUDIOS',    cat:'slots',  tags:['Slots','R$ 0,50','96'], novo:true,  popular:true,  img:'queen.png',   cor:'linear-gradient(135deg,#1a0d00,#4d2900,#804500)' },
  { id:13, nome:'FORTUNE OX', provider:'PG SOFT',      cat:'aovivo', tags:['Ao Vivo','R$ 1,00'],    novo:false, popular:true,  img:'touro.png',         cor:'linear-gradient(135deg,#001a0d,#003d1f,#006633)' },
  { id:14, nome:'Lightning Roulette', provider:'EVOLUTION',              cat:'aovivo', tags:['Ao Vivo','R$ 0,50'],    novo:false, popular:true,  img:'oliympus.png', cor:'linear-gradient(135deg,#1a1200,#4d3800,#8a6500)' },
  
];

// =====================
// ESTADO
// =====================
let filtroAtivo = { tipo:[], tema:[], aposta:[], volatilidade:[], provedor:[], retorno:[] };
let categoriaAtiva = 'todos';
let ordenacaoAtiva = 'populares';
let jogoAberto = null;

// =====================
// RENDER GRID
// =====================
function renderGrid() {
  const grid = document.getElementById('casGrid');
  if (!grid) return;

  let lista = [...JOGOS];

  if (categoriaAtiva !== 'todos')
    lista = lista.filter(j => j.cat === categoriaAtiva);

  if (filtroAtivo.provedor.length)
    lista = lista.filter(j => filtroAtivo.provedor.some(p => j.provider.toLowerCase().includes(p)));

  if (ordenacaoAtiva === 'az')        lista.sort((a,b) => a.nome.localeCompare(b.nome));
  else if (ordenacaoAtiva === 'recentes') lista.sort((a,b) => b.id - a.id);
  else if (ordenacaoAtiva === 'populares')
    lista = lista.filter(j => j.popular).concat(lista.filter(j => !j.popular));

  grid.innerHTML = lista.map(jogo => `
    <div class="cas-game-card" onclick="abrirJogo(${jogo.id})">

      <!-- Imagem local; se falhar, mostra o gradiente como fallback -->
      <img
        class="cas-game-card__img"
        src="../img/${jogo.img}"
        alt="${jogo.nome}"
        onerror="this.style.display='none'; this.nextElementSibling.style.display='block';"
      />

      <!-- Fallback: gradiente colorido (oculto por padrão) -->
      <div class="cas-game-card__bg--fallback" style="display:none; background:${jogo.cor}"></div>

      <!-- Overlay escuro + textos -->
      <div class="cas-game-card__overlay">
        <div class="cas-game-card__badges">
          ${jogo.novo    ? '<span class="cas-badge cas-badge--novo">NOVO</span>'      : ''}
          ${jogo.popular ? '<span class="cas-badge cas-badge--popular">POPULAR</span>' : ''}
        </div>
        <div class="cas-game-card__bottom">
          <span class="cas-game-card__name">${jogo.nome}</span>
          <span class="cas-game-card__provider">${jogo.provider}</span>
        </div>
      </div>

    </div>
  `).join('');
}

// =====================
// CATEGORIAS
// =====================
document.querySelectorAll('.cas-cat').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.cas-cat').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    categoriaAtiva = btn.dataset.cat;

    const titles = {
      todos: 'Todos os jogos', novidades: 'Novidades',
      aovivo: 'Ao Vivo', slots: 'Slots', crash: 'Crash', mesa: 'Mesa'
    };
    document.querySelector('.cas-controls__title').textContent = titles[categoriaAtiva] || 'Todos os jogos';
    renderGrid();
  });
});

// =====================
// ORDENAR
// =====================
function toggleSort() {
  document.getElementById('sortDropdown').classList.toggle('open');
}

function setSort(tipo) {
  ordenacaoAtiva = tipo;
  document.querySelectorAll('.cas-sort-item').forEach(i => {
    const isActive = i.dataset.sort === tipo;
    i.classList.toggle('active', isActive);
    let icon = i.querySelector('.cas-sort-check');
    if (!icon && isActive) {
      icon = document.createElement('i');
      icon.className = 'ph ph-check cas-sort-check';
      i.prepend(icon);
    } else if (icon && !isActive) {
      icon.remove();
    }
  });
  document.getElementById('sortDropdown').classList.remove('open');
  renderGrid();
}

// Fecha dropdown ao clicar fora
document.addEventListener('click', e => {
  if (!e.target.closest('.cas-sort-wrap')) {
    document.getElementById('sortDropdown').classList.remove('open');
  }
});

// =====================
// FILTROS
// =====================
function abrirFiltros() {
  document.getElementById('casOverlay').classList.add('active');
  document.getElementById('casFilterSheet').classList.add('open');
}

function fecharFiltros() {
  document.getElementById('casOverlay').classList.remove('active');
  document.getElementById('casFilterSheet').classList.remove('open');
}

function toggleFilter(nome) {
  const body  = document.getElementById('fb' + nome);
  const caret = document.getElementById('caret' + nome);
  if (!body) return;
  body.classList.toggle('open');
  if (caret) caret.classList.toggle('open');
}

// Toggle tags de filtro
document.querySelectorAll('.cas-ftag').forEach(tag => {
  tag.addEventListener('click', () => {
    tag.classList.toggle('active');
    atualizarContadorFiltros();
  });
});

function atualizarContadorFiltros() {
  const total = document.querySelectorAll('.cas-ftag.active').length;
  const badge = document.getElementById('filterBadge');
  badge.textContent = total;
  badge.classList.toggle('hidden', total === 0);
}

function limparFiltros() {
  document.querySelectorAll('.cas-ftag').forEach(t => t.classList.remove('active'));
  filtroAtivo = { tipo:[], tema:[], aposta:[], volatilidade:[], provedor:[], retorno:[] };
  atualizarContadorFiltros();
}

function confirmarFiltros() {
  // Lê filtros ativos por grupo
  filtroAtivo.provedor = [...document.querySelectorAll('.cas-ftag.active[data-group="provedor"]')]
    .map(t => t.dataset.val);
  fecharFiltros();
  renderGrid();
}

// =====================
// JANELA DO JOGO
// =====================
function abrirJogo(id) {
  const jogo = JOGOS.find(j => j.id === id);
  if (!jogo) return;
  jogoAberto = jogo;

  // Preenche imagem do bottom sheet
  const imgEl = document.getElementById('gameSheetImg');
  imgEl.innerHTML = `
    <img
      src="../img/${jogo.img}"
      alt="${jogo.nome}"
      style="width:100%;height:100%;object-fit:cover;border-radius:20px 20px 0 0;"
      onerror="this.style.display='none'; this.parentElement.style.background='${jogo.cor}';"
    />
  `;
  imgEl.style.background = 'transparent';

  // Badges
  document.getElementById('gameSheetBadges').innerHTML = `
    ${jogo.novo    ? '<span class="cas-badge cas-badge--novo">NOVO</span>'      : ''}
    ${jogo.popular ? '<span class="cas-badge cas-badge--popular">POPULAR</span>' : ''}
  `;

  document.getElementById('gameSheetName').textContent     = jogo.nome;
  document.getElementById('gameSheetProvider').textContent = jogo.provider;

  // Tags
  document.getElementById('gameSheetTags').innerHTML = jogo.tags
    .map(t => `<span class="cas-game-tag">${t}</span>`).join('');

  // Reset favorito
  const btnFav = document.getElementById('btnFavorite');
  btnFav.classList.remove('favorited');
  btnFav.querySelector('i').className = 'ph ph-star';

  document.getElementById('gameOverlay').classList.add('active');
  document.getElementById('casGameSheet').classList.add('open');
}

function fecharJogo() {
  document.getElementById('gameOverlay').classList.remove('active');
  document.getElementById('casGameSheet').classList.remove('open');
}

function toggleFavorite(btn) {
  btn.classList.toggle('favorited');
  const icon = btn.querySelector('i');
  icon.className = btn.classList.contains('favorited') ? 'ph ph-star-fill' : 'ph ph-star';
}

// =====================
// AUTH STATE
// =====================
(function initAuth() {
  const guest  = document.getElementById('headerGuest');
  const logged = document.getElementById('headerLogged');
  if (!guest) return;

  const user = AuthService.getCurrentUser();
  if (user) {
    guest.classList.add('hidden');
    logged.classList.remove('hidden');

    const name = user.username || user.name || 'U';
    const avatarCircle   = document.getElementById('avatarCircle');
    const panelAvatarWrap = document.getElementById('panelAvatarWrap');

    if (user.avatar) {
      avatarCircle.innerHTML = `<img src="${user.avatar}" style="width:100%;height:100%;border-radius:50%;object-fit:cover;">`;
      panelAvatarWrap.innerHTML = `<img src="${user.avatar}" style="width:48px;height:48px;border-radius:50%;object-fit:cover;border:2px solid var(--accent-green);">`;
    } else {
      const initial = name.charAt(0).toUpperCase();
      avatarCircle.innerHTML = `<span style="font-size:1rem;font-weight:700;">${initial}</span>`;
    }

    document.getElementById('walletBalance').textContent = 'R$ 0,00';
    document.getElementById('panelName').textContent     = name;
    document.getElementById('panelEmail').textContent    = user.email || '';
    document.getElementById('panelBalance').textContent  = 'R$ 0,00';
  }
})();

function toggleProfilePanel() {
  document.getElementById('profilePanel').classList.toggle('active');
  document.getElementById('profileOverlay').classList.toggle('active');
}

function closeProfilePanel() {
  document.getElementById('profilePanel').classList.remove('active');
  document.getElementById('profileOverlay').classList.remove('active');
}

function handleLogout(e) {
  e.preventDefault();
  AuthService.logout();
  closeProfilePanel();
  window.location.href = '../index.html';
}

// =====================
// INIT
// =====================
renderGrid();