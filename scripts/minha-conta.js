/* =====================
   minha-conta.js
===================== */

// Redireciona se não estiver logado
if (!AuthService.isLoggedIn()) {
  window.location.href = '../index.html';
}

// Preenche dados do usuário
const user = AuthService.getCurrentUser();

if (user) {
  // Username e ID
  const displayName = user.username || user.name || 'Usuário';
  document.getElementById('mcUsername').textContent = displayName;
  document.getElementById('mcUserId').textContent   = 'ID: ' + user.id;

  // Avatar salvo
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
  // Salva no usuário atual
  const current = AuthService.getCurrentUser();
  if (!current) return;
  current.avatar = dataUrl;
  localStorage.setItem('eds_current_user', JSON.stringify(current));

  // Atualiza na lista de usuários
  const users = AuthService.getUsers();
  const idx = users.findIndex(u => u.id === current.id);
  if (idx !== -1) {
    users[idx].avatar = dataUrl;
    AuthService.saveUsers(users);
  }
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
document.querySelectorAll('.mc-game-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.mc-game-tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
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