/* =====================
   ao-vivo.js
===================== */

// =====================
// CDN HELPERS
// =====================
const TEAM_LOGO   = id => `https://media.api-sports.io/football/teams/${id}.png`;
const ESPN_NBA    = id => `https://a.espncdn.com/i/teamlogos/nba/500/${id}.png`;

// =====================
// BILHETE DE APOSTAS
// =====================
let slip = {};

function toggleOdd(gameId, type, val, label, league) {
  const key = `${gameId}_${type}`;
  if (slip[key]) {
    delete slip[key];
  } else {
    Object.keys(slip).forEach(k => { if (k.startsWith(gameId + '_')) delete slip[k]; });
    slip[key] = { gameId, type, odd: parseFloat(val), label, league };
  }
  renderSlipBadge();
  renderAllOdds();
}

function renderSlipBadge() {
  const cnt = Object.keys(slip).length;
  const badge = document.querySelector('.bottom-nav__badge');
  if (badge) badge.textContent = cnt;
}

function renderAllOdds() {
  document.querySelectorAll('.av-odd-btn[data-game-id][data-type]').forEach(btn => {
    const key = `${btn.dataset.gameId}_${btn.dataset.type}`;
    btn.classList.toggle('selected', !!slip[key]);
  });
}

// =====================
// DADOS MOCKADOS — PARTIDAS AO VIVO
// =====================
const PARTIDAS_POPULARES = [
  {
    id: 'lv1', time: "47'",
    leagueFlag: 'https://media.api-sports.io/flags/br.svg',
    home: 'Fluminense',  homeImg: TEAM_LOGO(119), homeScore: 2,
    away: 'São Paulo',   awayImg: TEAM_LOGO(126), awayScore: 0,
    odds: { h: 1.45, d: 3.20, a: 6.50 }
  },
  {
    id: 'lv2', time: "31'",
    leagueFlag: 'https://media.api-sports.io/flags/eu.svg',
    home: 'Real Madrid', homeImg: TEAM_LOGO(541), homeScore: 1,
    away: 'Arsenal',     awayImg: TEAM_LOGO(42),  awayScore: 0,
    odds: { h: 1.65, d: 3.60, a: 4.80 }
  },
  {
    id: 'lv3', time: "67'",
    leagueFlag: 'https://media.api-sports.io/flags/br.svg',
    home: 'Flamengo',    homeImg: TEAM_LOGO(127), homeScore: 2,
    away: 'Corinthians', awayImg: TEAM_LOGO(131), awayScore: 1,
    odds: { h: 1.45, d: 4.20, a: 5.80 }
  },
  {
    id: 'lv4', time: "52'",
    leagueFlag: 'https://media.api-sports.io/flags/gb.svg',
    home: 'Liverpool', homeImg: TEAM_LOGO(40), homeScore: 1,
    away: 'Chelsea',   awayImg: TEAM_LOGO(49), awayScore: 1,
    odds: { h: 2.00, d: 3.30, a: 3.60 }
  },
];

// Grupos por competição — cada um com suas partidas ao vivo
const GRUPOS_AO_VIVO = [
  {
    id: 'g1',
    nome: 'Clubes Internacionais',
    flag: 'https://media.api-sports.io/flags/eu.svg',
    favorito: true,
    aberto: true,
    partidas: [
      {
        id: 'g1p1', time: "47'",
        home: 'Fluminense',  homeImg: TEAM_LOGO(119), homeScore: 2,
        away: 'São Paulo',   awayImg: TEAM_LOGO(126), awayScore: 0,
        odds: { h: 1.45, d: 3.20, a: 6.50 }
      },
    ]
  },
  {
    id: 'g2',
    nome: 'Clubes Internacionais',
    flag: 'https://media.api-sports.io/flags/eu.svg',
    favorito: false,
    aberto: false,
    partidas: [
      {
        id: 'g2p1', time: "31'",
        home: 'Real Madrid', homeImg: TEAM_LOGO(541), homeScore: 1,
        away: 'Arsenal',     awayImg: TEAM_LOGO(42),  awayScore: 0,
        odds: { h: 1.65, d: 3.60, a: 4.80 }
      },
    ]
  },
  {
    id: 'g3',
    nome: 'Clubes Internacionais',
    flag: 'https://media.api-sports.io/flags/eu.svg',
    favorito: false,
    aberto: false,
    partidas: [
      {
        id: 'g3p1', time: "67'",
        home: 'Flamengo',    homeImg: TEAM_LOGO(127), homeScore: 2,
        away: 'Corinthians', awayImg: TEAM_LOGO(131), awayScore: 1,
        odds: { h: 1.45, d: 4.20, a: 5.80 }
      },
    ]
  },
];

// =====================
// ESTADO
// =====================
let viewAtivo   = 'todos';
let sortAtivo   = 'competicao';
let sportAtivo  = 'futebol';

// =====================
// RENDER PARTIDAS POPULARES
// =====================
function renderPartidasPopulares() {
  return `
    <h2 class="av-section-title">Partidas Populares</h2>
    ${PARTIDAS_POPULARES.map(g => renderMatchCard(g)).join('')}
  `;
}

// =====================
// RENDER GRUPOS (ordenação por competição)
// =====================
function renderGrupos() {
  return GRUPOS_AO_VIVO.map((grupo, gi) => `
    <div class="av-group-card" id="avGroup${gi}">
      <div class="av-group-header" onclick="toggleGrupo(${gi})">
        <img src="${grupo.flag}" class="av-group-flag" alt="${grupo.nome}"
          onerror="this.style.display='none'" />
        <span class="av-group-name">${grupo.nome}</span>
        <i class="ph ${grupo.favorito ? 'ph-star-fill av-group-star' : 'ph-star av-group-star av-group-star--empty'}"></i>
        <i class="ph ph-caret-right av-group-caret ${grupo.aberto ? 'open' : ''}"
           id="avGroupCaret${gi}"></i>
      </div>
      <div class="av-group-matches ${grupo.aberto ? 'open' : ''}" id="avGroupMatches${gi}">
        ${grupo.partidas.map(p => `
          <div class="av-group-match">
            ${renderMatchCard(p)}
          </div>
        `).join('')}
      </div>
    </div>
  `).join('');
}

// =====================
// CARD DE PARTIDA (reutilizável)
// =====================
function renderMatchCard(g) {
  return `
    <div class="av-match-card">
      <div class="av-match-card__header">
        <div class="av-match-card__time">
          <span class="av-live-dot"></span>
          ${g.time}
        </div>
      </div>
      <div class="av-match-card__teams">
        <div class="av-match-card__team">
          <div class="av-match-card__team-info">
            <img src="${g.homeImg}" class="av-match-card__flag" alt="${g.home}"
              onerror="this.style.display='none'" />
            <span class="av-match-card__team-name">${g.home}</span>
          </div>
          <span class="av-match-card__score">${g.homeScore}</span>
        </div>
        <div class="av-match-card__team">
          <div class="av-match-card__team-info">
            <img src="${g.awayImg}" class="av-match-card__flag" alt="${g.away}"
              onerror="this.style.display='none'" />
            <span class="av-match-card__team-name">${g.away}</span>
          </div>
          <span class="av-match-card__score">${g.awayScore}</span>
        </div>
      </div>
      <div class="av-match-card__odds">
        <button class="av-odd-btn" data-game-id="${g.id}" data-type="h"
          onclick="toggleOdd('${g.id}','h',${g.odds.h},'${g.home}','')">
          <span>1</span><span>${g.odds.h.toFixed(2)}</span>
        </button>
        <button class="av-odd-btn" data-game-id="${g.id}" data-type="d"
          onclick="toggleOdd('${g.id}','d',${g.odds.d},'Empate','')">
          <span>X</span><span>${g.odds.d.toFixed(2)}</span>
        </button>
        <button class="av-odd-btn" data-game-id="${g.id}" data-type="a"
          onclick="toggleOdd('${g.id}','a',${g.odds.a},'${g.away}','')">
          <span>2</span><span>${g.odds.a.toFixed(2)}</span>
        </button>
      </div>
    </div>
  `;
}

// =====================
// RENDER PRINCIPAL
// =====================
function renderContent() {
  const el = document.getElementById('avContent');
  if (!el) return;

  if (sportAtivo !== 'futebol') {
    const nomes = { basquete:'Basquete', tenis:'Tênis', americano:'Futebol Americano', esports:'E-Sports', volei:'Vôlei' };
    const icons = { basquete:'ph-basketball', tenis:'ph-tennis-ball', esports:'ph-game-controller', volei:'ph-volleyball' };
    el.innerHTML = `
      <div class="av-empty">
        <i class="ph ${icons[sportAtivo] || 'ph-broadcast'}"></i>
        <p class="av-empty__title">${nomes[sportAtivo] || sportAtivo}</p>
        <p class="av-empty__sub">Nenhuma partida ao vivo no momento.</p>
      </div>`;
    return;
  }

  if (sortAtivo === 'competicao') {
    el.innerHTML = renderPartidasPopulares() + renderGrupos();
  } else {
    // Para outros sorts, exibe lista plana ordenada
    let lista = [...PARTIDAS_POPULARES];
    if (sortAtivo === 'hora-inicio')   lista.sort((a, b) => parseInt(a.time) - parseInt(b.time));
    if (sortAtivo === 'hora-termino')  lista.sort((a, b) => parseInt(b.time) - parseInt(a.time));

    el.innerHTML = `
      <h2 class="av-section-title">Partidas Ao Vivo</h2>
      ${lista.map(g => renderMatchCard(g)).join('')}
    `;
  }
  renderAllOdds();
}

// =====================
// TOGGLE GRUPO
// =====================
function toggleGrupo(gi) {
  GRUPOS_AO_VIVO[gi].aberto = !GRUPOS_AO_VIVO[gi].aberto;
  const matches = document.getElementById('avGroupMatches' + gi);
  const caret   = document.getElementById('avGroupCaret'   + gi);
  if (matches) matches.classList.toggle('open', GRUPOS_AO_VIVO[gi].aberto);
  if (caret)   caret.classList.toggle('open',   GRUPOS_AO_VIVO[gi].aberto);
}

// =====================
// VIEW: TODOS / VÍDEO
// =====================
function setView(view, btn) {
  viewAtivo = view;
  document.querySelectorAll('.av-view-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderContent();
}

// =====================
// SORT
// =====================
function toggleSortDropdown() {
  document.getElementById('avSortDropdown').classList.toggle('open');
}

function setSort(sort, btn) {
  sortAtivo = sort;
  document.querySelectorAll('.av-sort-item').forEach(i => {
    const isActive = i.dataset.sort === sort;
    i.classList.toggle('active', isActive);
    let icon = i.querySelector('.av-sort-check');
    if (!icon && isActive) {
      icon = document.createElement('i');
      icon.className = 'ph ph-check av-sort-check';
      i.prepend(icon);
    } else if (icon && !isActive) {
      icon.remove();
    }
  });
  document.getElementById('avSortDropdown').classList.remove('open');
  renderContent();
}

// Fecha dropdown ao clicar fora
document.addEventListener('click', e => {
  if (!e.target.closest('.av-sort-wrap')) {
    const dd = document.getElementById('avSortDropdown');
    if (dd) dd.classList.remove('open');
  }
});

// =====================
// SPORT TABS
// =====================
document.querySelectorAll('.esp-sport-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.esp-sport-tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    sportAtivo = tab.dataset.sport;
    renderContent();
  });
});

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
    const avatarCircle    = document.getElementById('avatarCircle');
    const panelAvatarWrap = document.getElementById('panelAvatarWrap');
    if (user.avatar) {
      avatarCircle.innerHTML    = `<img src="${user.avatar}" style="width:100%;height:100%;border-radius:50%;object-fit:cover;">`;
      panelAvatarWrap.innerHTML = `<img src="${user.avatar}" style="width:48px;height:48px;border-radius:50%;object-fit:cover;border:2px solid var(--accent-green);">`;
    } else {
      avatarCircle.innerHTML = `<span style="font-size:1rem;font-weight:700;">${name.charAt(0).toUpperCase()}</span>`;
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
// SEARCH
// =====================
document.addEventListener('DOMContentLoaded', () => {
  const bar = document.getElementById('searchBarTrigger');
  if (bar) bar.addEventListener('click', () => Search.open());
});

// =====================
// INIT
// =====================
renderContent();