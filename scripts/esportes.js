/* =====================
   esportes.js — integrado com dados mockados
===================== */

// =====================
// CDN HELPERS
// =====================
const TEAM_LOGO   = id => `https://media.api-sports.io/football/teams/${id}.png`;
const LEAGUE_LOGO = id => `https://media.api-sports.io/football/leagues/${id}.png`;
const ESPN_NBA    = id => `https://a.espncdn.com/i/teamlogos/nba/500/${id}.png`;

// Apostas gerenciadas pelo apostas.js central

function renderSlipBadge() {
  const cnt = Object.keys(slip).length;
  const badge = document.querySelector('.bottom-nav__badge');
  if (badge) badge.textContent = cnt;
}

function renderAllOdds() {
  document.querySelectorAll('[data-game-id][data-type]').forEach(btn => {
    const key = `${btn.dataset.gameId}_${btn.dataset.type}`;
    btn.classList.toggle('selected', !!slip[key]);
  });
}

// =====================
// APOSTAS POPULARES (mock)
// =====================
const APOSTAS_POPULARES = [
  {
    flag: 'https://media.api-sports.io/flags/br.svg', flagAlt: 'BR',
    teams: 'Flamengo x Corinthians',
    market: 'Resultado: Flamengo',
    date: 'Hoje 16:00',
    odd: '1.85', gameId: 'p1', type: 'h',
    league: 'Brasileirão Série A'
  },
  {
    flag: 'https://media.api-sports.io/flags/eu.svg', flagAlt: 'UEFA',
    teams: 'Real Madrid x Arsenal',
    market: 'Resultado: Real Madrid',
    date: 'Hoje 21:00',
    odd: '2.10', gameId: 'p2', type: 'h',
    league: 'Champions League'
  },
  {
    flag: 'https://media.api-sports.io/flags/ar.svg', flagAlt: 'AR',
    teams: 'Boca Juniors x River Plate',
    market: 'Resultado: Empate',
    date: '24/03 19:00',
    odd: '3.20', gameId: 'p3', type: 'd',
    league: 'Primera División'
  },
  {
    flag: 'https://media.api-sports.io/flags/es.svg', flagAlt: 'ES',
    teams: 'Barcelona x Atlético Madrid',
    market: 'Resultado: Barcelona',
    date: 'Amanhã 17:00',
    odd: '1.65', gameId: 'p4', type: 'h',
    league: 'La Liga'
  },
  {
    flag: 'https://media.api-sports.io/flags/us.svg', flagAlt: 'US',
    teams: 'LA Lakers x Boston Celtics',
    market: 'Resultado: Celtics',
    date: 'Amanhã 01:00',
    odd: '1.70', gameId: 'p5', type: 'a',
    league: 'NBA'
  },
];

function renderApostasPopulares() {
  const el = document.getElementById('apostasPopulares');
  if (!el) return;
  el.innerHTML = APOSTAS_POPULARES.map(a => `
    <div class="aposta-card">
      <div class="aposta-card__left">
        <div class="aposta-teams">
          <img src="${a.flag}" class="esp-flag-sm" alt="${a.flagAlt}" onerror="this.style.display='none'" />
          <span>${a.teams}</span>
        </div>
        <p class="aposta-result"><i class="ph ph-soccer-ball"></i> ${a.market}</p>
        <span class="aposta-date">${a.date}</span>
      </div>
      <button
        class="odd-btn odd-btn--green"
        data-game-id="${a.gameId}"
        data-type="${a.type}"
        onclick="Apostas.toggle('${a.gameId}','${a.type}',${a.odd},'${a.teams}','${a.league}')"
      >${a.odd}</button>
    </div>
  `).join('');
}

// =====================
// PARTIDAS EM DESTAQUE (mock rico)
// =====================
const PARTIDAS_DESTAQUE = [
  {
    id: 'm1', live: true, time: "67'",
    league: 'Brasileirão Série A', leagueFlag: 'https://media.api-sports.io/flags/br.svg',
    home: 'Flamengo',   homeImg: TEAM_LOGO(127), homeScore: 2,
    away: 'Corinthians',awayImg: TEAM_LOGO(131), awayScore: 1,
    odds: { h: 1.45, d: 4.20, a: 5.80 }
  },
  {
    id: 'm2', live: true, time: "34'",
    league: 'Champions League', leagueFlag: 'https://media.api-sports.io/flags/eu.svg',
    home: 'PSG',    homeImg: TEAM_LOGO(85),  homeScore: 1,
    away: 'Arsenal',awayImg: TEAM_LOGO(42),  awayScore: 0,
    odds: { h: 1.90, d: 3.50, a: 3.80 }
  },
  {
    id: 'm3', live: false, time: 'Hoje 20:00',
    league: 'Brasileirão Série A', leagueFlag: 'https://media.api-sports.io/flags/br.svg',
    home: 'Palmeiras', homeImg: TEAM_LOGO(121), homeScore: null,
    away: 'São Paulo', awayImg: TEAM_LOGO(126), awayScore: null,
    odds: { h: 1.80, d: 3.30, a: 4.10 }
  },
  {
    id: 'm4', live: false, time: 'Amanhã 17:00',
    league: 'Premier League', leagueFlag: 'https://media.api-sports.io/flags/gb.svg',
    home: 'Man City', homeImg: TEAM_LOGO(50),  homeScore: null,
    away: 'Arsenal',  awayImg: TEAM_LOGO(42),  awayScore: null,
    odds: { h: 1.75, d: 3.60, a: 4.40 }
  },
  {
    id: 'm5', live: true, time: 'Q3',
    league: 'NBA', leagueFlag: 'https://media.api-sports.io/flags/us.svg',
    home: 'LA Lakers', homeImg: ESPN_NBA('lal'), homeScore: 89,
    away: 'Celtics',   awayImg: ESPN_NBA('bos'), awayScore: 92,
    odds: { h: 2.20, d: null, a: 1.70 }
  },
  {
    id: 'm6', live: false, time: 'Hoje 21:30',
    league: 'Copa do Brasil', leagueFlag: 'https://media.api-sports.io/flags/br.svg',
    home: 'Athletico-PR', homeImg: TEAM_LOGO(118), homeScore: null,
    away: 'Fortaleza',    awayImg: TEAM_LOGO(119), awayScore: null,
    odds: { h: 2.05, d: 3.15, a: 3.50 }
  },
  {
    id: 'm7', live: false, time: 'Sáb 21:00',
    league: 'La Liga', leagueFlag: 'https://media.api-sports.io/flags/es.svg',
    home: 'Barcelona',       homeImg: TEAM_LOGO(529), homeScore: null,
    away: 'Atlético Madrid', awayImg: TEAM_LOGO(530), awayScore: null,
    odds: { h: 1.65, d: 3.80, a: 4.80 }
  },
  {
    id: 'm8', live: true, time: "52'",
    league: 'Premier League', leagueFlag: 'https://media.api-sports.io/flags/gb.svg',
    home: 'Liverpool', homeImg: TEAM_LOGO(40), homeScore: 1,
    away: 'Chelsea',   awayImg: TEAM_LOGO(49), awayScore: 1,
    odds: { h: 2.00, d: 3.30, a: 3.60 }
  },
];

function renderPartidasDestaque() {
  const el = document.getElementById('matchesList');
  if (!el) return;

  el.innerHTML = PARTIDAS_DESTAQUE.map(g => {
    const live = g.live;
    const oddD = g.odds.d !== null
      ? `<button class="match-odd-btn" data-game-id="${g.id}" data-type="d"
           onclick="Apostas.toggle('${g.id}','d',${g.odds.d},'Empate — ${g.home} x ${g.away}','${g.league}')">
           <span>X</span><span>${g.odds.d.toFixed(2)}</span>
         </button>`
      : `<button class="match-odd-btn" style="opacity:.3;pointer-events:none"><span>X</span><span>—</span></button>`;

    return `
      <div class="match-card">
        <div class="match-card__time">
          ${live ? '<span class="live-dot"></span>' : '<i class="ph ph-clock"></i>'}
          <img src="${g.leagueFlag}" style="width:14px;height:10px;object-fit:cover;border-radius:2px;margin-left:4px;" onerror="this.style.display='none'" />
          <span style="margin-left:4px;font-size:0.7rem;color:var(--text-secondary)">${g.league}</span>
          <span style="margin-left:auto">${g.time}</span>
        </div>
        <div class="match-card__teams">
          <div class="match-team">
            <div class="match-team__info">
              <img src="${g.homeImg}" class="match-team__flag" alt="${g.home}" onerror="this.style.display='none'">
              <span class="match-team__name">${g.home}</span>
            </div>
            ${live ? `<span class="match-team__score">${g.homeScore}</span>` : ''}
          </div>
          <div class="match-team">
            <div class="match-team__info">
              <img src="${g.awayImg}" class="match-team__flag" alt="${g.away}" onerror="this.style.display='none'">
              <span class="match-team__name">${g.away}</span>
            </div>
            ${live ? `<span class="match-team__score">${g.awayScore}</span>` : ''}
          </div>
        </div>
        <div class="match-odds">
          <button class="match-odd-btn" data-game-id="${g.id}" data-type="h"
            onclick="Apostas.toggle('${g.id}','h',${g.odds.h},'${g.home} — ${g.home} x ${g.away}','${g.league}')">
            <span>1</span><span>${g.odds.h.toFixed(2)}</span>
          </button>
          ${oddD}
          <button class="match-odd-btn" data-game-id="${g.id}" data-type="a"
            onclick="Apostas.toggle('${g.id}','a',${g.odds.a},'${g.away} — ${g.home} x ${g.away}','${g.league}')">
            <span>2</span><span>${g.odds.a.toFixed(2)}</span>
          </button>
        </div>
      </div>
    `;
  }).join('');
}

// =====================
// DADOS — PAÍSES E LIGAS (enriquecidos)
// =====================
const PAISES = [
  {
    nome: 'Brasil', flag: 'https://media.api-sports.io/flags/br.svg', aberto: true,
    ligas: [
      {
        nome: 'Brasileirão Série A', aberta: true,
        partidas: [
          { casa: 'Flamengo',    fora: 'Corinthians', data: 'Hoje 16:00',   odds: ['1.45','4.20','5.80'], id:'br1' },
          { casa: 'Palmeiras',   fora: 'São Paulo',   data: 'Hoje 20:00',   odds: ['1.80','3.30','4.10'], id:'br2' },
          { casa: 'Botafogo',    fora: 'Fluminense',  data: 'Amanhã 18:00', odds: ['2.20','3.10','3.40'], id:'br3' },
          { casa: 'Athletico-PR',fora: 'Fortaleza',   data: 'Amanhã 21:30', odds: ['2.05','3.15','3.50'], id:'br4' },
        ]
      },
      {
        nome: 'Copa do Brasil', aberta: false,
        partidas: [
          { casa: 'Grêmio',  fora: 'Cruzeiro',  data: 'Sáb 21:00', odds: ['2.10','3.20','3.40'], id:'cb1' },
          { casa: 'Vasco',   fora: 'Santos',    data: 'Dom 16:00', odds: ['2.30','3.00','3.10'], id:'cb2' },
        ]
      },
      {
        nome: 'Copa do Nordeste', aberta: false,
        partidas: [
          { casa: 'Ceará',    fora: 'Sport Recife', data: 'Qua 20:00', odds: ['2.00','3.20','3.60'], id:'cn1' },
          { casa: 'Fortaleza',fora: 'Bahia',        data: 'Sex 19:00', odds: ['1.70','3.40','4.50'], id:'cn2' },
        ]
      },
    ]
  },
  {
    nome: 'Inglaterra', flag: 'https://media.api-sports.io/flags/gb.svg', aberto: false,
    ligas: [
      {
        nome: 'Premier League', aberta: false,
        partidas: [
          { casa: 'Man City',  fora: 'Arsenal',  data: 'Amanhã 17:00', odds: ['1.75','3.60','4.40'], id:'pl1' },
          { casa: 'Liverpool', fora: 'Chelsea',  data: 'Hoje 16:30',   odds: ['2.00','3.30','3.60'], id:'pl2' },
          { casa: 'Man United',fora: 'Tottenham',data: 'Dom 14:00',    odds: ['2.50','3.20','2.90'], id:'pl3' },
        ]
      },
    ]
  },
  {
    nome: 'Clubes Internacionais', flag: 'https://media.api-sports.io/flags/eu.svg', aberto: false,
    ligas: [
      {
        nome: 'UEFA Champions League', aberta: false,
        partidas: [
          { casa: 'Real Madrid', fora: 'Man City',      data: 'Hoje 21:00',   odds: ['2.10','3.40','3.20'], id:'ucl1' },
          { casa: 'PSG',         fora: 'Arsenal',       data: 'Hoje 21:00',   odds: ['1.90','3.50','3.80'], id:'ucl2' },
          { casa: 'Bayern',      fora: 'Inter de Milão',data: 'Amanhã 21:00', odds: ['1.80','3.60','4.00'], id:'ucl3' },
        ]
      },
    ]
  },
  {
    nome: 'Espanha', flag: 'https://media.api-sports.io/flags/es.svg', aberto: false,
    ligas: [
      {
        nome: 'La Liga', aberta: false,
        partidas: [
          { casa: 'Barcelona',       fora: 'Atlético Madrid', data: 'Sáb 17:00', odds: ['1.65','3.80','4.80'], id:'ll1' },
          { casa: 'Real Madrid',     fora: 'Sevilla',         data: 'Dom 16:00', odds: ['1.40','4.50','7.00'], id:'ll2' },
          { casa: 'Real Sociedad',   fora: 'Villarreal',      data: 'Sáb 21:00', odds: ['2.20','3.10','3.30'], id:'ll3' },
        ]
      },
    ]
  },
  {
    nome: 'Argentina', flag: 'https://media.api-sports.io/flags/ar.svg', aberto: false,
    ligas: [
      {
        nome: 'Primera División', aberta: false,
        partidas: [
          { casa: 'Boca Juniors', fora: 'River Plate', data: '24/03 19:00', odds: ['2.80','3.20','2.50'], id:'arg1' },
          { casa: 'Racing Club', fora: 'San Lorenzo',  data: '25/03 21:00', odds: ['2.10','3.00','3.40'], id:'arg2' },
        ]
      },
    ]
  },
  {
    nome: 'França', flag: 'https://media.api-sports.io/flags/fr.svg', aberto: false,
    ligas: [
      {
        nome: 'Ligue 1', aberta: false,
        partidas: [
          { casa: 'PSG',       fora: 'Lyon',      data: 'Dom 16:00', odds: ['1.35','5.00','7.50'], id:'l11' },
          { casa: 'Marseille', fora: 'Monaco',    data: 'Sáb 21:00', odds: ['2.30','3.10','3.20'], id:'l12' },
        ]
      },
    ]
  },
  { nome: 'Portugal',       flag: 'https://media.api-sports.io/flags/pt.svg',  aberto: false, ligas: [{ nome: 'Primeira Liga',    aberta: false, partidas: [{ casa: 'Benfica', fora: 'Porto', data: 'Dom 19:00', odds: ['2.20','3.30','3.10'], id:'pt1' }] }] },
  { nome: 'Itália',         flag: 'https://media.api-sports.io/flags/it.svg',  aberto: false, ligas: [{ nome: 'Série A',          aberta: false, partidas: [{ casa: 'Inter',  fora: 'Juventus', data: 'Sáb 21:45', odds: ['1.95','3.40','3.80'], id:'it1' }] }] },
  { nome: 'Alemanha',       flag: 'https://media.api-sports.io/flags/de.svg',  aberto: false, ligas: [{ nome: 'Bundesliga',       aberta: false, partidas: [{ casa: 'Bayern', fora: 'Dortmund', data: 'Sáb 16:30', odds: ['1.55','4.20','5.50'], id:'de1' }] }] },
  { nome: 'Estados Unidos', flag: 'https://media.api-sports.io/flags/us.svg',  aberto: false, ligas: [{ nome: 'MLS',              aberta: false, partidas: [{ casa: 'LA Galaxy', fora: 'Inter Miami', data: 'Sáb 22:00', odds: ['2.30','3.10','3.20'], id:'us1' }] }] },
  { nome: 'México',         flag: 'https://media.api-sports.io/flags/mx.svg',  aberto: false, ligas: [{ nome: 'Liga MX',          aberta: false, partidas: [] }] },
  { nome: 'Colômbia',       flag: 'https://media.api-sports.io/flags/co.svg',  aberto: false, ligas: [{ nome: 'Categoría Primera A', aberta: false, partidas: [] }] },
  { nome: 'Uruguai',        flag: 'https://media.api-sports.io/flags/uy.svg',  aberto: false, ligas: [{ nome: 'Primera División', aberta: false, partidas: [] }] },
  { nome: 'Paraguai',       flag: 'https://media.api-sports.io/flags/py.svg',  aberto: false, ligas: [{ nome: 'División Profesional', aberta: false, partidas: [] }] },
  { nome: 'Japão',          flag: 'https://media.api-sports.io/flags/jp.svg',  aberto: false, ligas: [{ nome: 'J-League',         aberta: false, partidas: [] }] },
  { nome: 'Holanda',        flag: 'https://media.api-sports.io/flags/nl.svg',  aberto: false, ligas: [{ nome: 'Eredivisie',        aberta: false, partidas: [] }] },
];

// =====================
// SPORT TABS — filtragem de sport
// =====================
const SPORT_ICONS = {
  futebol:    'ph-soccer-ball',
  basquete:   'ph-basketball',
  tenis:      'ph-tennis-ball',
  americano:  'ph-football',
  esports:    'ph-game-controller',
  volei:      'ph-volleyball',
};

let sportAtivo = 'futebol';

document.querySelectorAll('.esp-sport-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.esp-sport-tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    sportAtivo = tab.dataset.sport;
    // Para futebol mostra tudo; outros mostram mensagem amigável
    if (sportAtivo === 'futebol') {
      renderPartidasDestaque();
      renderPaises();
    } else {
      renderSportVazio(sportAtivo);
    }
  });
});

function renderSportVazio(sport) {
  const nomes = { basquete:'Basquete', tenis:'Tênis', americano:'Futebol Americano', esports:'E-Sports', volei:'Vôlei' };
  const el = document.getElementById('matchesList');
  if (el) el.innerHTML = `
    <div style="text-align:center;padding:32px 20px;color:var(--text-secondary)">
      <i class="ph ${SPORT_ICONS[sport] || 'ph-trophy'}" style="font-size:2.5rem;color:var(--accent-green);display:block;margin-bottom:12px"></i>
      <p style="font-size:0.9rem;font-weight:600;color:var(--text-primary)">${nomes[sport] || sport}</p>
      <p style="font-size:0.8rem;margin-top:6px">Partidas ao vivo em breve.</p>
    </div>`;
  const el2 = document.getElementById('paisesListEl');
  if (el2) el2.innerHTML = '';
}

// =====================
// RENDER PAÍSES
// =====================
function renderPaises() {
  const el = document.getElementById('paisesListEl');
  if (!el) return;

  el.innerHTML = PAISES.map((pais, pi) => `
    <div class="esp-pais-item">
      <div class="esp-pais-header" onclick="togglePais(${pi})">
        <img src="${pais.flag}" class="esp-pais-flag" alt="${pais.nome}" onerror="this.style.display='none'" />
        <span class="esp-pais-name">${pais.nome}</span>
        <span style="margin-left:auto;font-size:0.7rem;color:var(--text-muted);margin-right:6px">${pais.ligas.reduce((acc,l)=>acc+l.partidas.length,0)} jogos</span>
        <i class="ph ph-caret-right esp-pais-caret ${pais.aberto ? 'open' : ''}" id="caretPais${pi}"></i>
      </div>
      <div class="esp-ligas-list ${pais.aberto ? 'open' : ''}" id="ligasPais${pi}">
        ${pais.ligas.map((liga, li) => `
          <div class="esp-liga-item" onclick="toggleLiga(${pi}, ${li})">
            <div class="esp-liga-header">
              <span class="esp-liga-name">${liga.nome}</span>
              <span style="font-size:0.68rem;color:var(--text-muted);margin-right:6px">${liga.partidas.length} jogos</span>
              <i class="ph ph-caret-right esp-liga-caret ${liga.aberta ? 'open' : ''}" id="caretLiga${pi}_${li}"></i>
            </div>
            <div class="esp-partidas ${liga.aberta ? 'open' : ''}" id="partidas${pi}_${li}">
              ${liga.partidas.length === 0
                ? `<p style="font-size:0.75rem;color:var(--text-muted);padding:8px 0;">Nenhuma partida disponível</p>`
                : liga.partidas.map(p => `
                    <div class="esp-partida-card">
                      <div class="esp-partida-info">
                        <i class="ph ph-soccer-ball" style="color:var(--accent-green)"></i>
                        <span>${p.data}</span>
                      </div>
                      <div class="esp-partida-teams">
                        <span class="esp-partida-team">${p.casa}</span>
                        <span class="esp-partida-vs">X</span>
                        <span class="esp-partida-team">${p.fora}</span>
                      </div>
                      <div class="esp-partida-odds">
                        <button class="esp-odd-btn" data-game-id="${p.id}" data-type="h"
                          onclick="Apostas.toggle('${p.id}','h','${p.odds[0]}','${p.casa} — ${p.casa} x ${p.fora}','${liga.nome}')">
                          <span>1</span><span>${p.odds[0]}</span>
                        </button>
                        <button class="esp-odd-btn" data-game-id="${p.id}" data-type="d"
                          onclick="Apostas.toggle('${p.id}','d','${p.odds[1]}','Empate — ${p.casa} x ${p.fora}','${liga.nome}')">
                          <span>X</span><span>${p.odds[1]}</span>
                        </button>
                        <button class="esp-odd-btn" data-game-id="${p.id}" data-type="a"
                          onclick="Apostas.toggle('${p.id}','a','${p.odds[2]}','${p.fora} — ${p.casa} x ${p.fora}','${liga.nome}')">
                          <span>2</span><span>${p.odds[2]}</span>
                        </button>
                      </div>
                    </div>
                  `).join('')
              }
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `).join('');
}

function togglePais(pi) {
  PAISES[pi].aberto = !PAISES[pi].aberto;
  document.getElementById('ligasPais' + pi).classList.toggle('open', PAISES[pi].aberto);
  document.getElementById('caretPais' + pi).classList.toggle('open', PAISES[pi].aberto);
}

function toggleLiga(pi, li) {
  PAISES[pi].ligas[li].aberta = !PAISES[pi].ligas[li].aberta;
  document.getElementById(`partidas${pi}_${li}`).classList.toggle('open', PAISES[pi].ligas[li].aberta);
  document.getElementById(`caretLiga${pi}_${li}`).classList.toggle('open', PAISES[pi].ligas[li].aberta);
}

// =====================
// LIGAS POPULARES
// =====================
document.querySelectorAll('.league-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.league-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
  });
});

// =====================
// FILTROS
// =====================
function abrirFiltros() {
  document.getElementById('espOverlay').classList.add('active');
  document.getElementById('espFilterSheet').classList.add('open');
  atualizarContadorFiltros();
}

function fecharFiltros() {
  document.getElementById('espOverlay').classList.remove('active');
  document.getElementById('espFilterSheet').classList.remove('open');
}

function toggleFiltroGrupo(nome) {
  const body  = document.getElementById('fb' + nome);
  const caret = document.getElementById('caret' + nome);
  if (!body) return;
  body.classList.toggle('open');
  if (caret) caret.classList.toggle('open');
}

document.querySelectorAll('.esp-ftag').forEach(tag => {
  tag.addEventListener('click', () => {
    tag.classList.toggle('active');
    atualizarContadorFiltros();
    const countEl = document.getElementById('countVolatilidade');
    if (countEl) {
      const n = document.querySelectorAll('.esp-ftag.active[data-group="volatilidade"]').length;
      countEl.textContent = n;
      countEl.classList.toggle('hidden', n === 0);
    }
  });
});

function atualizarContadorFiltros() {
  const total = document.querySelectorAll('.esp-ftag.active').length;
  const badge = document.getElementById('filterBadge');
  if (badge) { badge.textContent = total; badge.classList.toggle('hidden', total === 0); }
}

function limparFiltros() {
  document.querySelectorAll('.esp-ftag').forEach(t => t.classList.remove('active'));
  atualizarContadorFiltros();
  const countEl = document.getElementById('countVolatilidade');
  if (countEl) { countEl.textContent = '0'; countEl.classList.add('hidden'); }
}

function confirmarFiltros() { fecharFiltros(); }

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
  atualizarContadorFiltros();
});

// =====================
// INIT
// =====================
renderApostasPopulares();
renderPartidasDestaque();
renderPaises();