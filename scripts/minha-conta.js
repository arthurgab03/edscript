/* =====================
   minha-conta.js
===================== */

const BET_HISTORY_KEY = 'eds_bet_history';
const CAS_FAV_KEY     = 'eds_cas_favoritos';

// Redireciona se não estiver logado
if (!AuthService.isLoggedIn()) {
  window.location.href = '../index.html';
}

const user = AuthService.getCurrentUser();

if (user) {
  const displayName = user.username || user.name || 'Usuário';
  document.getElementById('mcUsername').textContent = displayName;
  document.getElementById('mcUserId').textContent   = 'ID: ' + user.id;

  if (user.avatar) {
    setAvatar(user.avatar);
  }
}

// ========================
// UPLOAD DE FOTO
// ========================
document.getElementById('mcFileInput').addEventListener('change', function () {
  const file = this.files[0];
  if (!file || !file.type.startsWith('image/')) return;

  const reader = new FileReader();
  reader.onload = (e) => {
    const dataUrl = e.target.result;
    setAvatar(dataUrl);
    saveAvatar(dataUrl);
  };
  reader.readAsDataURL(file);
});

function setAvatar(dataUrl) {
  const avatarEl = document.getElementById('mcAvatar');
  avatarEl.innerHTML = `<img src="${dataUrl}" alt="Avatar" />`;
}

function saveAvatar(dataUrl) {
  const current = AuthService.getCurrentUser();
  if (!current) return;
  current.avatar = dataUrl;
  localStorage.setItem('eds_current_user', JSON.stringify(current));

  const users = AuthService.getUsers();
  const idx = users.findIndex(u => u.id === current.id);
  if (idx !== -1) {
    users[idx].avatar = dataUrl;
    AuthService.saveUsers(users);
  }
}

// ========================
// EDITAR NOME DE USUÁRIO
// ========================
const mcEditBtn = document.getElementById('mcEditBtn');
const mcUsernameEl = document.getElementById('mcUsername');

if (mcEditBtn) {
  mcEditBtn.addEventListener('click', () => {
    const current = AuthService.getCurrentUser();
    const currentName = current?.username || current?.name || 'Usuário';

    // Se já existe input aberto, cancela
    const existingInput = document.getElementById('mcUsernameInput');
    if (existingInput) {
      mcUsernameEl.textContent = currentName;
      mcUsernameEl.style.display = '';
      existingInput.remove();
      const saveBtn = document.getElementById('mcSaveNameBtn');
      if (saveBtn) saveBtn.remove();
      mcEditBtn.innerHTML = '<i class="ph ph-pencil-simple"></i>';
      return;
    }

    // Cria input inline
    mcUsernameEl.style.display = 'none';
    const input = document.createElement('input');
    input.id = 'mcUsernameInput';
    input.type = 'text';
    input.value = currentName;
    input.maxLength = 20;
    input.style.cssText = 'background:var(--bg-primary);border:1.5px solid var(--accent-green);border-radius:6px;padding:4px 10px;color:var(--text-primary);font-size:1rem;font-weight:700;font-family:var(--font);outline:none;width:140px';
    mcUsernameEl.parentNode.insertBefore(input, mcUsernameEl);
    input.focus();
    input.select();

    // Botão salvar
    const saveBtn = document.createElement('button');
    saveBtn.id = 'mcSaveNameBtn';
    saveBtn.innerHTML = '<i class="ph ph-check"></i>';
    saveBtn.style.cssText = 'background:var(--accent-green);border:none;border-radius:6px;padding:4px 8px;color:#000;cursor:pointer;font-size:0.9rem;';
    mcEditBtn.parentNode.insertBefore(saveBtn, mcEditBtn.nextSibling);

    mcEditBtn.innerHTML = '<i class="ph ph-x"></i>';

    function salvarNome() {
      const novoNome = input.value.trim().replace(/[^a-zA-Z0-9_\u00C0-\u00FF ]/g, '');
      if (!novoNome) return;

      // Atualiza no currentUser
      const cur = AuthService.getCurrentUser();
      if (!cur) return;
      cur.username = novoNome;
      localStorage.setItem('eds_current_user', JSON.stringify(cur));

      // Atualiza na lista
      const users = AuthService.getUsers();
      const idx = users.findIndex(u => u.id === cur.id);
      if (idx !== -1) {
        users[idx].username = novoNome;
        AuthService.saveUsers(users);
      }

      // Atualiza UI
      mcUsernameEl.textContent = novoNome;
      mcUsernameEl.style.display = '';
      input.remove();
      saveBtn.remove();
      mcEditBtn.innerHTML = '<i class="ph ph-pencil-simple"></i>';
    }

    saveBtn.addEventListener('click', salvarNome);
    input.addEventListener('keydown', e => {
      if (e.key === 'Enter') salvarNome();
      if (e.key === 'Escape') mcEditBtn.click();
    });
  });
}

// ========================
// TABS ATIVIDADE
// ========================
document.querySelectorAll('.mc-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.mc-tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');

    const tabName = tab.dataset.tab;
    document.querySelectorAll('.mc-tab-content').forEach(c => c.classList.add('hidden'));
    document.getElementById('tab' + tabName.charAt(0).toUpperCase() + tabName.slice(1))
            .classList.remove('hidden');
  });
});

// ========================
// TABS JOGOS
// ========================
const mcGameTabs = document.querySelectorAll('.mc-game-tab');
mcGameTabs.forEach((tab, idx) => {
  tab.addEventListener('click', () => {
    mcGameTabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    // Mostra favoritos de cassino se aba "Cassino" selecionada
    if (idx === 1) renderFavoritosCassino();
    else renderFavoritosEsportes();
  });
});

// ========================
// SPORT CATS
// ========================
document.querySelectorAll('.mc-sport-cat').forEach(cat => {
  cat.addEventListener('click', () => {
    document.querySelectorAll('.mc-sport-cat').forEach(c => c.classList.remove('active'));
    cat.classList.add('active');
  });
});

// ========================
// HISTÓRICO DE APOSTAS
// ========================
function getBetHistory() {
  try {
    return JSON.parse(localStorage.getItem(BET_HISTORY_KEY) || '[]');
  } catch(e) { return []; }
}

function renderHistorico() {
  const el = document.getElementById('tabHistorico');
  if (!el) return;
  const history = getBetHistory();

  if (history.length === 0) {
    el.innerHTML = '<p class="mc-empty">Nenhum histórico ainda.</p>';
    return;
  }

  el.innerHTML = history.map(ticket => `
    <div class="mc-aposta-card" style="flex-direction:column;align-items:flex-start;gap:8px">
      <div style="display:flex;justify-content:space-between;width:100%;align-items:center">
        <span style="font-size:0.7rem;color:var(--text-muted)">Bilhete ${ticket.id} · ${ticket.date}</span>
        <span style="font-size:0.72rem;font-weight:700;color:${ticket.status==='pendente'?'#ffd54f':ticket.status==='ganhou'?'var(--accent-green)':'#ef5350'};text-transform:uppercase">${ticket.status}</span>
      </div>
      ${ticket.items.map(item => `
        <div style="display:flex;justify-content:space-between;width:100%;align-items:center">
          <div>
            <p style="font-size:0.82rem;font-weight:600;color:var(--text-primary)">${item.label}</p>
            <p style="font-size:0.72rem;color:var(--text-secondary)">${item.league || ''}</p>
          </div>
          <span style="font-size:0.85rem;font-weight:700;color:var(--accent-green)">${item.odd.toFixed(2)}</span>
        </div>
      `).join('')}
      <div style="display:flex;justify-content:space-between;width:100%;padding-top:6px;border-top:1px solid var(--border-color)">
        <span style="font-size:0.78rem;color:var(--text-secondary)">Aposta: R$ ${ticket.stake.toFixed(2)}</span>
        <span style="font-size:0.78rem;font-weight:700;color:var(--accent-green)">Potencial: R$ ${ticket.potencial.toFixed(2)}</span>
      </div>
    </div>
  `).join('');
}

function renderBilhetes() {
  const el = document.getElementById('tabBilhetes');
  if (!el) return;
  const history = getBetHistory().filter(t => t.status === 'pendente');

  if (history.length === 0) {
    el.innerHTML = '<p class="mc-empty">Nenhum bilhete ativo.</p>';
    return;
  }

  el.innerHTML = history.map(ticket => `
    <div class="mc-aposta-card">
      <div class="mc-aposta-left">
        <div class="mc-aposta-teams" style="flex-wrap:wrap;gap:4px">
          <span style="font-size:0.7rem;color:var(--text-muted)">Bilhete ${ticket.id}</span>
        </div>
        ${ticket.items.slice(0,1).map(item => `
          <p class="mc-aposta-result"><i class="ph ph-soccer-ball"></i> ${item.label}</p>
        `).join('')}
        ${ticket.items.length > 1 ? `<p style="font-size:0.7rem;color:var(--text-muted)">+${ticket.items.length-1} seleção(ões)</p>` : ''}
        <span class="mc-aposta-date">${ticket.date}</span>
      </div>
      <div style="text-align:right">
        <div class="mc-odd-btn">${ticket.totalOdd.toFixed(2)}</div>
        <p style="font-size:0.68rem;color:var(--accent-green);margin-top:4px;font-weight:600">R$ ${ticket.potencial.toFixed(2)}</p>
      </div>
    </div>
  `).join('');
}

// ========================
// FAVORITOS CASSINO
// ========================
function renderFavoritosCassino() {
  const leaguesEl = document.getElementById('mcLeagues') || document.querySelector('.mc-leagues');
  if (!leaguesEl) return;

  // Importa dados dos jogos (disponíveis via localStorage)
  const favIds = JSON.parse(localStorage.getItem(CAS_FAV_KEY) || '[]');

  if (favIds.length === 0) {
    leaguesEl.innerHTML = '<p class="mc-empty" style="padding:16px 0">Nenhum jogo favorito ainda.<br><small>Favorite jogos no cassino para vê-los aqui.</small></p>';
    return;
  }

  // Busca dados dos jogos pelo id nos dados mockados do cassino
  // Como não temos acesso direto ao array JOGOS aqui, usamos um mapeamento salvo
  const jogosMap = JSON.parse(localStorage.getItem('eds_jogos_data') || '{}');

  leaguesEl.innerHTML = favIds.map(id => {
    const jogo = jogosMap[id];
    if (!jogo) return '';
    return `
      <div class="mc-league-item">
        <div style="width:36px;height:28px;border-radius:6px;overflow:hidden;flex-shrink:0;background:${jogo.cor}">
          <img src="../img/${jogo.img}" style="width:100%;height:100%;object-fit:cover" onerror="this.style.display='none'">
        </div>
        <span>${jogo.nome}</span>
        <div class="mc-league-actions">
          <i class="ph ph-star-fill mc-star"></i>
          <i class="ph ph-caret-right mc-caret"></i>
        </div>
      </div>
    `;
  }).filter(Boolean).join('') || '<p class="mc-empty">Nenhum jogo favorito encontrado.</p>';
}

function renderFavoritosEsportes() {
  const leaguesEl = document.getElementById('mcLeagues') || document.querySelector('.mc-leagues');
  if (!leaguesEl) return;
  // Liga favoritos esportivos — por ora sem dados reais, mostra vazio limpo
  leaguesEl.innerHTML = '<p class="mc-empty" style="padding:16px 0">Nenhuma liga favorita ainda.</p>';
}

// ========================
// SALDO
// ========================
function getBalance() {
  return parseFloat(localStorage.getItem('eds_balance') || '0');
}

function setBalance(val) {
  localStorage.setItem('eds_balance', val.toFixed(2));
}

function formatBRL(val) {
  return 'R$ ' + val.toFixed(2).replace('.', ',');
}

function refreshBalanceUI() {
  const b = getBalance();
  const fmt = formatBRL(b);
  const mcVal = document.querySelector('.mc-balance-value');
  if (mcVal) mcVal.textContent = fmt;
  const wb = document.getElementById('walletBalance');
  if (wb) wb.textContent = fmt;
  const pb = document.getElementById('panelBalance');
  if (pb) pb.textContent = fmt;
}

refreshBalanceUI();

// ========================
// MODAL FINANCEIRO
// ========================
function injectFinModal() {
  if (document.getElementById('finOverlay')) return;

  const overlay = document.createElement('div');
  overlay.id = 'finOverlay';
  overlay.className = 'fin-overlay';
  overlay.onclick = (e) => { if (e.target === overlay) closeFinModal(); };

  const sheet = document.createElement('div');
  sheet.id = 'finSheet';
  sheet.className = 'fin-sheet';
  sheet.innerHTML = `
    <div class="fin-sheet__handle"></div>
    <div class="fin-sheet__header">
      <span class="fin-sheet__title" id="finTitle">Depositar</span>
      <button class="fin-sheet__close" onclick="closeFinModal()"><i class="ph ph-x"></i></button>
    </div>
    <div class="fin-sheet__body" id="finBody">
      <div class="fin-balance-display">
        <span>Saldo atual</span>
        <span id="finBalanceDisplay">R$ 0,00</span>
      </div>
      <div class="fin-input-wrap">
        <label class="fin-input-label">Valor</label>
        <div class="fin-input-row">
          <span class="fin-input-prefix">R$</span>
          <input type="number" id="finValueInput" class="fin-input" placeholder="0,00" min="0" step="0.01" oninput="updateFinBtn()" />
        </div>
      </div>
      <div class="fin-quick-values">
        <button class="fin-qv-btn" onclick="setFinValue(10)">R$ 10</button>
        <button class="fin-qv-btn" onclick="setFinValue(25)">R$ 25</button>
        <button class="fin-qv-btn" onclick="setFinValue(50)">R$ 50</button>
        <button class="fin-qv-btn" onclick="setFinValue(100)">R$ 100</button>
      </div>
      <div class="fin-pix-section">
        <label class="fin-pix-label">Método de pagamento</label>
        <div class="fin-pix-options">
          <button class="fin-pix-btn active" onclick="selectPix(this)">
            <i class="ph ph-qr-code"></i>PIX
          </button>
          <button class="fin-pix-btn" onclick="selectPix(this)">
            <i class="ph ph-credit-card"></i>Cartão
          </button>
          <button class="fin-pix-btn" onclick="selectPix(this)">
            <i class="ph ph-bank"></i>Boleto
          </button>
        </div>
      </div>
      <button class="fin-btn-confirm" id="finConfirmBtn" disabled onclick="confirmFin()">Confirmar</button>
    </div>
    <div class="fin-success" id="finSuccess">
      <div class="fin-success__icon"><i class="ph ph-check-circle"></i></div>
      <p class="fin-success__title" id="finSuccessTitle">Depósito realizado!</p>
      <p class="fin-success__desc" id="finSuccessDesc">Seu saldo foi atualizado.</p>
      <button class="fin-btn-confirm" onclick="closeFinModal()" style="margin-top:8px">Fechar</button>
    </div>
  `;

  document.body.appendChild(overlay);
  document.body.appendChild(sheet);
}

let _finMode = 'depositar';

function openFinModal(mode) {
  injectFinModal();
  _finMode = mode;
  document.getElementById('finTitle').textContent = mode === 'depositar' ? 'Depositar' : 'Sacar';
  document.getElementById('finBalanceDisplay').textContent = formatBRL(getBalance());
  document.getElementById('finValueInput').value = '';
  document.getElementById('finConfirmBtn').textContent = mode === 'depositar' ? 'Depositar' : 'Sacar';
  document.getElementById('finConfirmBtn').disabled = true;
  document.getElementById('finBody').style.display = 'flex';
  document.getElementById('finSuccess').classList.remove('active');
  document.getElementById('finOverlay').classList.add('active');
  requestAnimationFrame(() => document.getElementById('finSheet').classList.add('active'));
}

function closeFinModal() {
  const sheet = document.getElementById('finSheet');
  const overlay = document.getElementById('finOverlay');
  if (sheet) sheet.classList.remove('active');
  if (overlay) overlay.classList.remove('active');
}

function setFinValue(val) {
  const input = document.getElementById('finValueInput');
  if (input) { input.value = val; updateFinBtn(); }
}

function selectPix(btn) {
  document.querySelectorAll('.fin-pix-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
}

function updateFinBtn() {
  const val = parseFloat(document.getElementById('finValueInput').value) || 0;
  const btn = document.getElementById('finConfirmBtn');
  if (_finMode === 'sacar') {
    btn.disabled = val <= 0 || val > getBalance();
  } else {
    btn.disabled = val <= 0;
  }
}

function confirmFin() {
  const val = parseFloat(document.getElementById('finValueInput').value) || 0;
  if (val <= 0) return;
  let newBal = getBalance();
  if (_finMode === 'depositar') {
    newBal += val;
  } else {
    if (val > newBal) return;
    newBal -= val;
  }
  setBalance(newBal);
  refreshBalanceUI();

  document.getElementById('finBody').style.display = 'none';
  const suc = document.getElementById('finSuccess');
  suc.classList.add('active');
  document.getElementById('finSuccessTitle').textContent = _finMode === 'depositar' ? 'Depósito realizado!' : 'Saque solicitado!';
  document.getElementById('finSuccessDesc').textContent = (_finMode === 'depositar'
    ? 'Seu saldo foi creditado: '
    : 'Valor solicitado: ') + formatBRL(val);
}

// ========================
// INIT
// ========================
document.addEventListener('DOMContentLoaded', () => {
  const btnDep = document.querySelector('.mc-btn-deposit');
  const btnSaq = document.querySelector('.mc-btn-withdraw');
  if (btnDep) btnDep.addEventListener('click', () => openFinModal('depositar'));
  if (btnSaq) btnSaq.addEventListener('click', () => openFinModal('sacar'));

  // Renderiza bilhetes e histórico reais
  renderBilhetes();
  renderHistorico();
  renderFavoritosEsportes();
});

// Auto-abrir modal se veio com ?action=
(function checkAutoOpen() {
  const params = new URLSearchParams(window.location.search);
  const action = params.get('action');
  if (action === 'depositar' || action === 'sacar') {
    setTimeout(() => openFinModal(action), 400);
  }
})();