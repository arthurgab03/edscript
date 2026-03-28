/* =====================
   auth.js — Serviço de autenticação
===================== */

const AuthService = {

  // Retorna todos os usuários cadastrados
  getUsers() {
    return JSON.parse(localStorage.getItem('eds_users') || '[]');
  },

  // Salva lista de usuários
  saveUsers(users) {
    localStorage.setItem('eds_users', JSON.stringify(users));
  },

  // Usuário logado no momento
  getCurrentUser() {
    return JSON.parse(localStorage.getItem('eds_current_user') || 'null');
  },

  // Faz login — verifica email ou CPF + senha
  login(identifier, password) {
    const users = this.getUsers();
    const user = users.find(u =>
      (u.email === identifier.toLowerCase().trim() ||
       u.cpf === identifier.replace(/\D/g, '')) &&
      u.password === password
    );
    if (!user) return { ok: false, message: 'E-mail/CPF ou senha incorretos.' };
    const { password: _, ...safeUser } = user;
    localStorage.setItem('eds_current_user', JSON.stringify(safeUser));
    return { ok: true, user: safeUser };
  },

  // Registra novo usuário (dados do fluxo de cadastro)
  register(data) {
    const users = this.getUsers();
    const emailExists = users.some(u => u.email === data.email.toLowerCase().trim());
    if (emailExists) return { ok: false, message: 'Este e-mail já está cadastrado.' };
    const cpfClean = data.cpf.replace(/\D/g, '');
    const cpfExists = users.some(u => u.cpf === cpfClean);
    if (cpfExists) return { ok: false, message: 'Este CPF já está cadastrado.' };

    const newUser = {
      id: Date.now(),
      email: data.email.toLowerCase().trim(),
      cpf: cpfClean,
      name: data.name || '',
      username: data.username || '',
      phone: data.phone || '',
      password: data.password,
      avatar: null,
      createdAt: new Date().toISOString()
    };

    users.push(newUser);
    this.saveUsers(users);

    const { password: _, ...safeUser } = newUser;
    localStorage.setItem('eds_current_user', JSON.stringify(safeUser));
    return { ok: true, user: safeUser };
  },

  // Logout
  logout() {
    localStorage.removeItem('eds_current_user');
  },

  // Verifica se está logado
  isLoggedIn() {
    return !!this.getCurrentUser();
  }
};