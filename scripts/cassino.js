/* =====================
   cassino.js
===================== */

const CAS_FAV_KEY = 'eds_cas_favoritos';

// =====================
// DADOS DOS JOGOS
// =====================
const JOGOS = [
  {
    id:1,  nome:'JetX',               provider:'SMART SOFTWARE',          cat:'crash',  tags:['Crash','R$ 1,00','5'],  novo:true,  popular:true,  img:'../img/jetx.png',
    cor:'linear-gradient(135deg,#1a1a2e,#16213e,#0f3460)',
    desc:'JetX é um jogo de crash emocionante onde você aposta em um avião que decola e precisa sacar antes que ele exploda. Quanto mais tempo esperar, maior o multiplicador — mas o risco também aumenta!'
  },
  {
    id:2,  nome:"Genie's Arabian R.", provider:'NEON VALLEY STUDIOS',     cat:'slots',  tags:['Slots','R$ 0,50','97%'], novo:true,  popular:true,  img:'genies.png',
    cor:'linear-gradient(135deg,#0d0d2b,#1a0533,#2d1b69)',
    desc:'Entre no mundo mágico das mil e uma noites! Genie\'s Arabian Riches é uma slot com tema árabe, repleta de joias e genios que concedem riquezas. RTP de 97%, perfeito para quem busca alto retorno.'
  },
  {
    id:3,  nome:'Wacky Panda Po.',    provider:'SLINGSHOT STUDIOS',       cat:'slots',  tags:['Slots','R$ 0,10','94%'], novo:true,  popular:true,  img:'wackypanda.png',
    cor:'linear-gradient(135deg,#1b4332,#2d6a4f,#52b788)',
    desc:'Wacky Panda é uma slot divertida com pandas animados e volatilidade baixa. Ideal para quem quer diversão sem grandes riscos, com apostas a partir de R$ 0,10.'
  },
  {
    id:4,  nome:'Tigre Sortudo',      provider:'PG SOFT',                 cat:'slots',  tags:['Slots','R$ 1,00','96%'], novo:true,  popular:true,  img:'tigre.png',
    cor:'linear-gradient(135deg,#7b2d00,#c44b00,#ff6d00)',
    desc:'Tigre Sortudo é a versão clássica de Fortune Tiger, trazendo o poderoso tigre asiático como símbolo da sorte. Com mecânicas simples e multiplicadores especiais, este jogo da PG Soft encanta milhões.'
  },
  {
    id:5,  nome:'Breezin Riches',     provider:'PEARFICTION STUDIOS',     cat:'slots',  tags:['Slots','R$ 0,20','95%'], novo:true,  popular:true,  img:'riches.png',
    cor:'linear-gradient(135deg,#0a1628,#163566,#1e4d99)',
    desc:'Breezin Riches leva você a uma aventura tropical repleta de tesouros. Com giros grátis e multiplicadores em cascata, cada rodada pode trazer grandes surpresas.'
  },
  {
    id:6,  nome:'Fortune Dragon',     provider:'PG SOFT',                 cat:'slots',  tags:['Slots','R$ 1,00','96%'], novo:true,  popular:true,  img:'dragon.png',
    cor:'linear-gradient(135deg,#1a0000,#5c0000,#9b0000)',
    desc:'Fortune Dragon é um slot da PG Soft ambientado na mitologia chinesa. O dragão da fortuna guia os jogadores por rolos cheios de símbolos de sorte, bônus generosos e free spins ilimitados.'
  },
  {
    id:7,  nome:'Jetman',             provider:'ESPORTESDASORTE',         cat:'crash',  tags:['Crash','R$ 1,00','5'],  novo:true,  popular:true,  img:'jetman.png',
    cor:'linear-gradient(135deg,#001529,#003052,#005c8a)',
    desc:'Jetman é o jogo exclusivo de crash da EDScript. Acompanhe o herói voador e saque no momento certo para multiplicar seus ganhos. Simples, rápido e viciante!'
  },
  {
    id:8,  nome:'Fortune Tiger',      provider:'PG SOFT',                 cat:'crash',  tags:['Crash','R$ 0,50','5'],  novo:true,  popular:true,  img:'tigrinho.png',
    cor:'linear-gradient(135deg,#0d0d0d,#1a1a1a,#2d2d2d)',
    desc:'Fortune Tiger, o famoso "Tigrinho", é um dos jogos mais populares do Brasil. Com mecânica simples de crash e o icônico tigre da sorte, oferece partidas rápidas e emocionantes com grande potencial de ganho.'
  },
  {
    id:9,  nome:'Reel Love',          provider:'PG SOFT',                 cat:'slots',  tags:['Slots','R$ 0,10','95%'], novo:true,  popular:true,  img:'love.png',
    cor:'linear-gradient(135deg,#2d0036,#5c0066,#8000cc)',
    desc:'Reel Love é uma slot romântica da PG Soft com tema de amor e casamento. Com recursos de wilds em cascata e bônus especiais, cada giro pode resultar em uma combinação apaixonante e lucrativa.'
  },
  {
    id:10, nome:'Aviatrix',           provider:'AVIATRIX',                cat:'crash',  tags:['Crash','R$ 0,50','5'],  novo:true,  popular:true,  img:'aviatrix.png',
    cor:'linear-gradient(135deg,#001a1a,#003333,#005555)',
    desc:'Aviatrix é um jogo de crash com uma piloto de avião como protagonista. Com gráficos modernos e mecânica de apostas duplas, você pode sacar em dois momentos diferentes para maximizar seus lucros.'
  },
  {
    id:11, nome:'Gold Blitz™',        provider:'FORTUNE FACTORY STUDIOS', cat:'slots',  tags:['Slots','R$ 0,20','94%'], novo:true,  popular:true,  img:'gold.png',
    cor:'linear-gradient(135deg,#1a1200,#4d3800,#806000)',
    desc:'Gold Blitz™ é uma slot clássica com tema de ouro e riqueza. Os cofres dourados escondem multiplicadores surpresa e o recurso Blitz pode ativar giros extras a qualquer momento.'
  },
  {
    id:12, nome:'Queen of Alexan.',   provider:'NEON VALLEY STUDIOS',     cat:'slots',  tags:['Slots','R$ 0,50','96%'], novo:true,  popular:true,  img:'queen.png',
    cor:'linear-gradient(135deg,#1a0d00,#4d2900,#804500)',
    desc:'Queen of Alexandria leva você ao antigo Egito, onde Cleópatra reina sobre tesouros inimagináveis. Com bônus de free spins e multiplicadores crescentes, cada sessão é uma expedição arqueológica lucrativa.'
  },
  {
    id:13, nome:'FORTUNE OX',         provider:'PG SOFT',                 cat:'aovivo', tags:['Ao Vivo','R$ 1,00'],    novo:false, popular:true,  img:'touro.png',
    cor:'linear-gradient(135deg,#001a0d,#003d1f,#006633)',
    desc:'Fortune Ox celebra o Ano do Boi na cultura chinesa. Com um dealer ao vivo e atmosfera festiva, este jogo combina elementos de sorte oriental com a emoção do cassino ao vivo em tempo real.'
  },
  {
    id:14, nome:'Lightning Roulette', provider:'EVOLUTION',               cat:'aovivo', tags:['Ao Vivo','R$ 0,50'],    novo:false, popular:true,  img:'oliympus.png',
    cor:'linear-gradient(135deg,#1a1200,#4d3800,#8a6500)',
    desc:'Lightning Roulette da Evolution é a roleta mais emocionante do mundo. A cada rodada, raios atingem números aleatórios multiplicando os ganhos em até 500x. Com dealer ao vivo e transmissão em HD.'
  },
];

// =====================
// FAVORITOS (localStorage)
// =====================
function getFavoritos() {
  try {
    return JSON.parse(localStorage.getItem(CAS_FAV_KEY) || '[]');
  } catch(e) { return []; }
}

function saveFavoritos(favs) {
  localStorage.setItem(CAS_FAV_KEY, JSON.stringify(favs));
}

function isFavorito(id) {
  return getFavoritos().includes(id);
}

function toggleFavoritoJogo(id) {
  const favs = getFavoritos();
  const idx  = favs.indexOf(id);
  if (idx === -1) {
    favs.push(id);
  } else {
    favs.splice(idx, 1);
  }
  saveFavoritos(favs);
  return idx === -1; // true = foi adicionado
}

// =====================
// ESTADO
// =====================
let filtroAtivo    = { tipo:[], tema:[], aposta:[], volatilidade:[], provedor:[], retorno:[] };
let categoriaAtiva = 'todos';
let ordenacaoAtiva = 'populares';
let jogoAberto     = null;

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

  if (ordenacaoAtiva === 'az')         lista.sort((a,b) => a.nome.localeCompare(b.nome));
  else if (ordenacaoAtiva === 'recentes') lista.sort((a,b) => b.id - a.id);
  else if (ordenacaoAtiva === 'populares')
    lista = lista.filter(j => j.popular).concat(lista.filter(j => !j.popular));

  grid.innerHTML = lista.map(jogo => `
    <div class="cas-game-card" onclick="abrirJogo(${jogo.id})">
      <img
        class="cas-game-card__img"
        src="../img/${jogo.img}"
        alt="${jogo.nome}"
        onerror="this.style.display='none'; this.nextElementSibling.style.display='block';"
      />
      <div class="cas-game-card__bg--fallback" style="display:none; background:${jogo.cor}"></div>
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

  document.getElementById('gameSheetBadges').innerHTML = `
    ${jogo.novo    ? '<span class="cas-badge cas-badge--novo">NOVO</span>'      : ''}
    ${jogo.popular ? '<span class="cas-badge cas-badge--popular">POPULAR</span>' : ''}
  `;

  document.getElementById('gameSheetName').textContent     = jogo.nome;
  document.getElementById('gameSheetProvider').textContent = jogo.provider;

  document.getElementById('gameSheetTags').innerHTML = jogo.tags
    .map(t => `<span class="cas-game-tag">${t}</span>`).join('');

  // Botão favoritar — estado real do localStorage
  const btnFav  = document.getElementById('btnFavorite');
  const favAtivo = isFavorito(jogo.id);
  btnFav.classList.toggle('favorited', favAtivo);
  const iconFav = btnFav.querySelector('i');
  iconFav.className = favAtivo ? 'ph ph-star-fill' : 'ph ph-star';

  // Guarda id no botão para usar no toggleFavorite
  btnFav.dataset.jogoId = jogo.id;

  document.getElementById('gameOverlay').classList.add('active');
  document.getElementById('casGameSheet').classList.add('open');
}

function fecharJogo() {
  document.getElementById('gameOverlay').classList.remove('active');
  document.getElementById('casGameSheet').classList.remove('open');
}

// Favoritar / desfavoritar com persistência
function toggleFavorite(btn) {
  const jogoId = parseInt(btn.dataset.jogoId);
  if (!jogoId) return;

  const agora = toggleFavoritoJogo(jogoId);
  btn.classList.toggle('favorited', agora);
  const icon = btn.querySelector('i');
  icon.className = agora ? 'ph ph-star-fill' : 'ph ph-star';
}

// Abrir modal de informações do jogo
function abrirInfoJogo() {
  const jogo = jogoAberto;
  if (!jogo) return;

  // Cria modal de info se não existir
  if (!document.getElementById('casInfoOverlay')) {
    const ov = document.createElement('div');
    ov.id = 'casInfoOverlay';
    ov.className = 'cas-overlay';
    ov.style.zIndex = '600';
    ov.onclick = fecharInfoJogo;
    document.body.appendChild(ov);

    const sheet = document.createElement('div');
    sheet.id = 'casInfoSheet';
    sheet.className = 'cas-filter-sheet';
    sheet.style.zIndex = '700';
    sheet.style.maxHeight = '60vh';
    sheet.innerHTML = `
      <div class="cas-sheet__handle"></div>
      <div style="padding:20px 20px 32px">
        <div style="display:flex;align-items:center;gap:12px;margin-bottom:16px">
          <div id="infoSheetImg" style="width:60px;height:60px;border-radius:10px;overflow:hidden;flex-shrink:0;background:#003"></div>
          <div>
            <h3 id="infoSheetName" style="font-size:1rem;font-weight:800;color:var(--text-primary);margin-bottom:2px"></h3>
            <p id="infoSheetProvider" style="font-size:0.72rem;color:var(--text-secondary);text-transform:uppercase;letter-spacing:0.3px"></p>
          </div>
        </div>
        <p id="infoSheetDesc" style="font-size:0.88rem;color:var(--text-secondary);line-height:1.65;"></p>
        <div id="infoSheetTags" style="display:flex;gap:8px;flex-wrap:wrap;margin-top:14px"></div>
        <button onclick="fecharInfoJogo()" style="width:100%;margin-top:20px;padding:14px;border-radius:var(--radius-sm);background:var(--bg-primary);border:1.5px solid var(--border-color);color:var(--text-primary);font-size:0.92rem;font-weight:700;font-family:var(--font);cursor:pointer">Fechar</button>
      </div>
    `;
    document.body.appendChild(sheet);
  }

  // Preenche com dados do jogo
  const imgWrap = document.getElementById('infoSheetImg');
  imgWrap.innerHTML = `<img src="../img/${jogo.img}" alt="${jogo.nome}" style="width:100%;height:100%;object-fit:cover;" onerror="this.style.display='none';this.parentElement.style.background='${jogo.cor}'">`;
  document.getElementById('infoSheetName').textContent     = jogo.nome;
  document.getElementById('infoSheetProvider').textContent = jogo.provider;
  document.getElementById('infoSheetDesc').textContent     = jogo.desc || 'Sem descrição disponível.';
  document.getElementById('infoSheetTags').innerHTML = jogo.tags
    .map(t => `<span class="cas-game-tag">${t}</span>`).join('');

  document.getElementById('casInfoOverlay').classList.add('active');
  document.getElementById('casInfoSheet').classList.add('open');
}

function fecharInfoJogo() {
  document.getElementById('casInfoOverlay')?.classList.remove('active');
  document.getElementById('casInfoSheet')?.classList.remove('open');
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
    const avatarCircle    = document.getElementById('avatarCircle');
    const panelAvatarWrap = document.getElementById('panelAvatarWrap');

    if (user.avatar) {
      avatarCircle.innerHTML    = `<img src="${user.avatar}" style="width:100%;height:100%;border-radius:50%;object-fit:cover;">`;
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

// Salva mapa de jogos no localStorage para que minha-conta.js possa ler
(function saveJogosData() {
  const map = {};
  JOGOS.forEach(j => { map[j.id] = { id: j.id, nome: j.nome, provider: j.provider, img: j.img, cor: j.cor, cat: j.cat }; });
  localStorage.setItem('eds_jogos_data', JSON.stringify(map));
})();

renderGrid();

// Liga botão de info ao ícone "i" do bottom sheet do jogo
document.addEventListener('DOMContentLoaded', () => {
  const actionBtns = document.querySelectorAll('.cas-game-sheet__icon-btn');
  if (actionBtns[0]) {
    actionBtns[0].addEventListener('click', abrirInfoJogo);
  }
});