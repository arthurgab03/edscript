/* =====================
   entrar.js
===================== */

// Se já estiver logado, redireciona
if (AuthService.isLoggedIn()) {
  window.location.href = '../index.html';
}

// TABS
const tabs = document.querySelectorAll('.login-tab');
const formEmail = document.getElementById('formEmail');
const formCpf = document.getElementById('formCpf');

tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    tabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    if (tab.dataset.tab === 'email') {
      formEmail.classList.remove('hidden');
      formCpf.classList.add('hidden');
    } else {
      formEmail.classList.add('hidden');
      formCpf.classList.remove('hidden');
    }
  });
});

// TOGGLE SENHA
function togglePassword() {
  const activeForm = formEmail.classList.contains('hidden') ? formCpf : formEmail;
  const input = activeForm.querySelector('.password-field');
  const icon = activeForm.querySelector('.login-eye i');
  if (!input) return;
  if (input.type === 'password') {
    input.type = 'text';
    icon.className = 'ph ph-eye-slash';
  } else {
    input.type = 'password';
    icon.className = 'ph ph-eye';
  }
}

// MÁSCARA CPF
const cpfInput = document.querySelector('#formCpf input[type="text"]');
if (cpfInput) {
  cpfInput.addEventListener('input', () => {
    let v = cpfInput.value.replace(/\D/g, '').slice(0, 11);
    if (v.length > 9) v = v.replace(/(\d{3})(\d{3})(\d{3})(\d{0,2})/, '$1.$2.$3-$4');
    else if (v.length > 6) v = v.replace(/(\d{3})(\d{3})(\d{0,3})/, '$1.$2.$3');
    else if (v.length > 3) v = v.replace(/(\d{3})(\d{0,3})/, '$1.$2');
    cpfInput.value = v;
    checkForm(formCpf);
  });
}

// HABILITAR BOTÃO
function checkForm(form) {
  const inputs = [...form.querySelectorAll('input')].filter(i => i.type !== 'submit');
  const btn = form.querySelector('.login-btn-main');
  const allFilled = inputs.every(i => i.value.trim().length > 0);
  btn.disabled = !allFilled;
}

document.querySelectorAll('.login-form').forEach(form => {
  form.querySelectorAll('input').forEach(input => {
    input.addEventListener('input', () => checkForm(form));
  });
});

// ERRO
function showError(form, msg) {
  let errEl = form.querySelector('.login-error-msg');
  if (!errEl) {
    errEl = document.createElement('p');
    errEl.className = 'login-error-msg';
    const btn = form.querySelector('.login-btn-main');
    form.insertBefore(errEl, btn);
  }
  errEl.textContent = msg;
  errEl.style.display = 'block';
}

function hideError(form) {
  const errEl = form.querySelector('.login-error-msg');
  if (errEl) errEl.style.display = 'none';
}

// SUBMIT EMAIL
document.querySelector('#formEmail .login-btn-main').addEventListener('click', () => {
  const identifier = document.querySelector('#formEmail input[type="email"]').value.trim();
  const password = document.querySelector('#formEmail .password-field').value;
  const result = AuthService.login(identifier, password);
  if (!result.ok) {
    showError(formEmail, result.message);
  } else {
    hideError(formEmail);

    // Redireciona para página anterior se veio de um guard
    const redirectTo = sessionStorage.getItem('eds_redirect_after_login');
    if (redirectTo) {
      sessionStorage.removeItem('eds_redirect_after_login');
      window.location.href = redirectTo;
    } else {
      window.location.href = '../index.html';
    }
  }
});

// SUBMIT CPF
document.querySelector('#formCpf .login-btn-main').addEventListener('click', () => {
  const identifier = document.querySelector('#formCpf input[type="text"]').value.trim();
  const password = document.querySelector('#formCpf .password-field').value;
  const result = AuthService.login(identifier, password);
  if (!result.ok) {
    showError(formCpf, result.message);
  } else {
    hideError(formCpf);
    window.location.href = '../index.html';
  }
});