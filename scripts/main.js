/* =====================
   EDScript - main.js
===================== */

// =====================
// BANNER CAROUSEL
// =====================
(function initBannerCarousel() {
  const track = document.getElementById('bannerTrack');
  const dotsContainer = document.getElementById('bannerDots');
  if (!track) return;

  const items = track.querySelectorAll('.carousel__item');
  let current = 0;
  let autoplay;

  dotsContainer.innerHTML = '';

  items.forEach((_, i) => {
    const dot = document.createElement('div');
    dot.classList.add('carousel__dot');
    if (i === 0) dot.classList.add('active');
    dot.addEventListener('click', () => goTo(i));
    dotsContainer.appendChild(dot);
  });

  function goTo(index) {
    current = index;
    track.style.transform = `translateX(-${current * 100}%)`;
    dotsContainer.querySelectorAll('.carousel__dot').forEach((d, i) => {
      d.classList.toggle('active', i === current);
    });
  }

  function next() { goTo((current + 1) % items.length); }
  function startAutoplay() { autoplay = setInterval(next, 3500); }
  function stopAutoplay()  { clearInterval(autoplay); }

  let startX = 0;
  track.addEventListener('touchstart', e => { startX = e.touches[0].clientX; stopAutoplay(); }, { passive: true });
  track.addEventListener('touchend',   e => {
    const diff = startX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) diff > 0 ? next() : goTo((current - 1 + items.length) % items.length);
    startAutoplay();
  }, { passive: true });

  startAutoplay();
})();


// =====================
// SPORT TABS
// =====================
document.querySelectorAll('.sport-tabs').forEach(tabGroup => {
  tabGroup.querySelectorAll('.sport-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      tabGroup.querySelectorAll('.sport-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
    });
  });
});


// =====================
// PARTIDAS ICONS
// =====================
document.querySelectorAll('.partida-icon-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.partida-icon-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
  });
});


// =====================
// LEAGUES
// =====================
document.querySelectorAll('.league-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.league-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
  });
});


// =====================
// BOTTOM NAV
// =====================
document.querySelectorAll('.bottom-nav__item').forEach(item => {
  item.addEventListener('click', e => {
    if (item.getAttribute('href') === '#') e.preventDefault();
    document.querySelectorAll('.bottom-nav__item').forEach(i => i.classList.remove('active'));
    item.classList.add('active');
  });
});


// =====================
// THESPORTSDB — FETCH MATCHES
// Botões de odd gerados com data-game-id e data-type
// para o Apostas.toggle() funcionar via delegação
// =====================
async function loadMatches() {
  const matchesList = document.getElementById('matchesList');
  if (!matchesList) return;

  try {
    const res  = await fetch('https://www.thesportsdb.com/api/v1/json/3/eventspastleague.php?id=4351');
    const data = await res.json();
    if (!data.events || data.events.length === 0) throw new Error('Sem dados');

    const events = data.events.slice(0, 5);
    matchesList.innerHTML = '';

    events.forEach((event, idx) => {
      const homeScore = event.intHomeScore ?? '-';
      const awayScore = event.intAwayScore ?? '-';
      const homeBadge = event.strHomeTeamBadge || '';
      const awayBadge = event.strAwayTeamBadge || '';
      const gid       = `api_${idx}`;

      let dateLabel = '';
      if (event.dateEvent) {
        const [y, m, d] = event.dateEvent.split('-');
        dateLabel = `${d}/${m} ${event.strTime ? event.strTime.substring(0, 5) : ''}`;
      }

      const oddH = (1.5 + Math.random() * 2).toFixed(2);
      const oddD = (2.8 + Math.random() * 1.5).toFixed(2);
      const oddA = (1.5 + Math.random() * 2).toFixed(2);
      const league = event.strLeague || 'Brasileirão';

      const card = document.createElement('div');
      card.classList.add('match-card');
      card.innerHTML = `
        <div class="match-card__time">
          <span class="live-dot"></span>
          ${dateLabel || 'Recente'}
        </div>
        <div class="match-card__teams">
          <div class="match-team">
            <div class="match-team__info">
              ${homeBadge
                ? `<img src="${homeBadge}" class="match-team__flag" alt="${event.strHomeTeam}" onerror="this.style.display='none'">`
                : `<div class="match-team__flag" style="background:var(--border-color)"></div>`}
              <span class="match-team__name">${event.strHomeTeam}</span>
            </div>
            <span class="match-team__score">${homeScore}</span>
          </div>
          <div class="match-team">
            <div class="match-team__info">
              ${awayBadge
                ? `<img src="${awayBadge}" class="match-team__flag" alt="${event.strAwayTeam}" onerror="this.style.display='none'">`
                : `<div class="match-team__flag" style="background:var(--border-color)"></div>`}
              <span class="match-team__name">${event.strAwayTeam}</span>
            </div>
            <span class="match-team__score">${awayScore}</span>
          </div>
        </div>
        <div class="match-odds">
          <button class="match-odd-btn" data-game-id="${gid}" data-type="h"
            onclick="Apostas.toggle('${gid}','h','${oddH}','${event.strHomeTeam} — ${event.strHomeTeam} x ${event.strAwayTeam}','${league}')">
            <span>1</span><span>${oddH}</span>
          </button>
          <button class="match-odd-btn" data-game-id="${gid}" data-type="d"
            onclick="Apostas.toggle('${gid}','d','${oddD}','Empate — ${event.strHomeTeam} x ${event.strAwayTeam}','${league}')">
            <span>X</span><span>${oddD}</span>
          </button>
          <button class="match-odd-btn" data-game-id="${gid}" data-type="a"
            onclick="Apostas.toggle('${gid}','a','${oddA}','${event.strAwayTeam} — ${event.strHomeTeam} x ${event.strAwayTeam}','${league}')">
            <span>2</span><span>${oddA}</span>
          </button>
        </div>
      `;
      matchesList.appendChild(card);
    });

  } catch (err) {
    // Fallback estático
    const fallback = [
      { id:'fb1', home:'Fluminense', away:'São Paulo',  hScore:2, aScore:0, time:'47:51', oddH:'1.45', oddD:'3.20', oddA:'6.50' },
      { id:'fb2', home:'Flamengo',   away:'Palmeiras',  hScore:1, aScore:1, time:'32:00', oddH:'2.10', oddD:'3.40', oddA:'2.80' },
    ];

    matchesList.innerHTML = fallback.map(g => `
      <div class="match-card">
        <div class="match-card__time"><span class="live-dot"></span> ${g.time}</div>
        <div class="match-card__teams">
          <div class="match-team">
            <div class="match-team__info">
              <div class="match-team__flag" style="background:#1a6b3c"></div>
              <span class="match-team__name">${g.home}</span>
            </div>
            <span class="match-team__score">${g.hScore}</span>
          </div>
          <div class="match-team">
            <div class="match-team__info">
              <div class="match-team__flag" style="background:#c8102e"></div>
              <span class="match-team__name">${g.away}</span>
            </div>
            <span class="match-team__score">${g.aScore}</span>
          </div>
        </div>
        <div class="match-odds">
          <button class="match-odd-btn" data-game-id="${g.id}" data-type="h"
            onclick="Apostas.toggle('${g.id}','h','${g.oddH}','${g.home}','Brasileirão')">
            <span>1</span><span>${g.oddH}</span>
          </button>
          <button class="match-odd-btn" data-game-id="${g.id}" data-type="d"
            onclick="Apostas.toggle('${g.id}','d','${g.oddD}','Empate','Brasileirão')">
            <span>X</span><span>${g.oddD}</span>
          </button>
          <button class="match-odd-btn" data-game-id="${g.id}" data-type="a"
            onclick="Apostas.toggle('${g.id}','a','${g.oddA}','${g.away}','Brasileirão')">
            <span>2</span><span>${g.oddA}</span>
          </button>
        </div>
      </div>
    `).join('');
  }
}

loadMatches();


// =====================
// APOSTAS POPULARES & SUPER ODDS
// Delegação de clique nos .odd-btn da index
// =====================
document.addEventListener('click', e => {
  const btn = e.target.closest('.odd-btn');
  if (!btn) return;

  // Já tem data-game-id? Deixa o Apostas.toggle() inline tratar
  if (btn.dataset.gameId) return;

  // Botões sem data-game-id (HTML estático): gera id único e trata
  const card  = btn.closest('.super-odd-card, .aposta-card');
  if (!card) return;

  const gid   = card.dataset.gid || ('static_' + Math.random().toString(36).slice(2, 7));
  card.dataset.gid = gid;
  const type  = btn.classList.contains('odd-btn--green') ? 'main' : 'ghost';
  const val   = btn.textContent.trim();
  const label = card.querySelector('.super-odd-title, .aposta-teams span')?.textContent || '';

  Apostas.toggle(gid, type, val, label, '');
});


// =====================
// GAMES CAROUSEL — drag to scroll
// =====================
(function initDragScroll() {
  const tracks = document.querySelectorAll(
    '.games-carousel .carousel__track, .casino-carousel__track, .quick-categories__track, .matches-list, .super-odds-list, .apostas-list'
  );

  tracks.forEach(track => {
    let isDown = false, startX, scrollLeft;

    track.addEventListener('mousedown', e => {
      isDown = true;
      track.style.cursor = 'grabbing';
      startX = e.pageX - track.offsetLeft;
      scrollLeft = track.scrollLeft;
    });

    track.addEventListener('mouseleave', () => { isDown = false; track.style.cursor = ''; });
    track.addEventListener('mouseup',    () => { isDown = false; track.style.cursor = ''; });

    track.addEventListener('mousemove', e => {
      if (!isDown) return;
      e.preventDefault();
      track.scrollLeft = scrollLeft - (e.pageX - track.offsetLeft - startX) * 1.5;
    });
  });
})();


// =====================
// AUTH STATE — index.html
// =====================
function _fmtBRL(v) {
  return 'R$ ' + parseFloat(v || 0).toFixed(2).replace('.', ',');
}

(function initAuthState() {
  const headerGuest  = document.getElementById('headerGuest');
  const headerLogged = document.getElementById('headerLogged');
  if (!headerGuest) return;

  const user = AuthService.getCurrentUser();
  if (user) {
    headerGuest.classList.add('hidden');
    headerLogged.classList.remove('hidden');

    const displayName = user.username || user.name || 'Usuário';
    const balance = _fmtBRL(localStorage.getItem('eds_balance'));

    document.getElementById('panelName').textContent     = displayName;
    document.getElementById('panelEmail').textContent    = user.email;
    document.getElementById('walletBalance').textContent = balance;
    document.getElementById('panelBalance').textContent  = balance;

    // Carteira → Minha Conta
    const btnWallet = document.querySelector('.btn-wallet');
    if (btnWallet) {
      btnWallet.addEventListener('click', () => {
        window.location.href = 'pages/minha-conta.html';
      });
    }

    // Saldo na sidebar → Minha Conta
    const btnDeposit = document.querySelector('.btn-deposit');
    if (btnDeposit) {
      btnDeposit.addEventListener('click', () => {
        window.location.href = 'pages/minha-conta.html?action=depositar';
      });
    }

    const avatarCircle    = document.getElementById('avatarCircle');
    const panelAvatarWrap = document.getElementById('panelAvatarWrap');

    if (user.avatar) {
      if (avatarCircle)    avatarCircle.innerHTML    = `<img src="${user.avatar}" style="width:100%;height:100%;border-radius:50%;object-fit:cover;" alt="Avatar">`;
      if (panelAvatarWrap) panelAvatarWrap.innerHTML = `<img src="${user.avatar}" style="width:48px;height:48px;border-radius:50%;object-fit:cover;border:2px solid var(--accent-green);" alt="Avatar">`;
    } else {
      const initial = displayName.charAt(0).toUpperCase();
      if (avatarCircle) avatarCircle.innerHTML = `<span style="font-size:1rem;font-weight:700;">${initial}</span>`;
    }
  }
})();


// =====================
// PAINEL DE PERFIL
// =====================
function toggleProfilePanel() {
  document.getElementById('profilePanel').classList.toggle('active');
  document.getElementById('profileOverlay').classList.toggle('active');
}

function closeProfilePanel() {
  document.getElementById('profilePanel').classList.remove('active');
  document.getElementById('profileOverlay').classList.remove('active');
}

// LOGOUT — limpa slip de apostas também
function handleLogout(e) {
  e.preventDefault();
  AuthService.logout();
  if (typeof Apostas !== 'undefined') Apostas.clear();
  closeProfilePanel();
  window.location.reload();
}


// =====================
// SIDEBAR: "Meus bilhetes" abre modal, "Histórico" vai para minha-conta
// =====================
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.profile-nav-item').forEach(item => {
    const span = item.querySelector('span');
    if (!span) return;
    const txt = span.textContent.trim();

    if (txt === 'Meus bilhetes') {
      item.addEventListener('click', e => {
        e.preventDefault();
        closeProfilePanel();
        if (typeof Apostas !== 'undefined') Apostas.openSlipModal();
      });
    }

    if (txt === 'Histórico') {
      item.setAttribute('href', 'pages/minha-conta.html');
    }
  });
});

// =====================
// TOUR — dispara após login
// =====================
(function initTour() {
  const user = AuthService.getCurrentUser();
  if (user && Tour.shouldShow()) {
    setTimeout(() => Tour.start(), 600);
  }
})();