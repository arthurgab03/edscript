/* =====================
   registrar.js
===================== */

// =====================
// NAVEGAÇÃO ENTRE TELAS
// =====================
function goTo(screenIndex) {
  document.querySelectorAll('.reg-screen').forEach(s => s.classList.remove('active'));
  document.getElementById('screen' + screenIndex).classList.add('active');
}

// =====================
// MÁSCARAS
// =====================

// Data DD/MM/YYYY
const birthInput = document.getElementById('s1Birth');
if (birthInput) {
  birthInput.addEventListener('input', () => {
    let v = birthInput.value.replace(/\D/g, '').slice(0, 8);
    if (v.length > 4) v = v.replace(/(\d{2})(\d{2})(\d{0,4})/, '$1/$2/$3');
    else if (v.length > 2) v = v.replace(/(\d{2})(\d{0,2})/, '$1/$2');
    birthInput.value = v;
    validateBirth();
    checkStep1();
  });
}

// CPF
const cpfInput = document.getElementById('s1Cpf');
if (cpfInput) {
  cpfInput.addEventListener('input', () => {
    let v = cpfInput.value.replace(/\D/g, '').slice(0, 11);
    if (v.length > 9) v = v.replace(/(\d{3})(\d{3})(\d{3})(\d{0,2})/, '$1.$2.$3-$4');
    else if (v.length > 6) v = v.replace(/(\d{3})(\d{3})(\d{0,3})/, '$1.$2.$3');
    else if (v.length > 3) v = v.replace(/(\d{3})(\d{0,3})/, '$1.$2');
    cpfInput.value = v;
    checkStep1();
  });
}

// Celular +55 xx 9xxxx xxxx
const phoneInput = document.getElementById('s2Phone');
if (phoneInput) {
  phoneInput.addEventListener('input', () => {
    let v = phoneInput.value.replace(/\D/g, '').slice(0, 13);
    if (v.length > 12) v = v.replace(/(\d{2})(\d{2})(\d{5})(\d{0,4})/, '+$1 $2 $3 $4');
    else if (v.length > 7) v = v.replace(/(\d{2})(\d{2})(\d{0,5})/, '+$1 $2 $3');
    else if (v.length > 4) v = v.replace(/(\d{2})(\d{0,2})/, '+$1 $2');
    else if (v.length > 0) v = '+' + v;
    phoneInput.value = v;
    checkStep2();
  });
}

// CEP
const cepInput = document.getElementById('s2Cep');
if (cepInput) {
  cepInput.addEventListener('input', () => {
    let v = cepInput.value.replace(/\D/g, '').slice(0, 8);
    if (v.length > 5) v = v.replace(/(\d{5})(\d{0,3})/, '$1-$2');
    cepInput.value = v;
    checkStep2();
  });
}

// =====================
// VALIDAÇÃO IDADE (mín. 18 anos)
// =====================
function validateBirth() {
  const val = birthInput.value;
  const errEl = document.getElementById('birthError');
  if (val.length < 10) { errEl.classList.add('hidden'); return false; }

  const [d, m, y] = val.split('/').map(Number);
  const born = new Date(y, m - 1, d);
  const today = new Date();
  const age18 = new Date(born.getFullYear() + 18, born.getMonth(), born.getDate());

  if (isNaN(born.getTime()) || today < age18) {
    errEl.classList.remove('hidden');
    return false;
  }
  errEl.classList.add('hidden');
  return true;
}

// =====================
// CHECK STEP 1
// =====================
function checkStep1() {
  const email = document.getElementById('s1Email').value.trim();
  const birth = document.getElementById('s1Birth').value;
  const cpf = document.getElementById('s1Cpf').value;
  const nat = document.getElementById('s1Nationality').value;
  const gen = document.getElementById('s1Gender').value;
  const ageOk = validateBirth();

  const filled = email && birth.length === 10 && cpf.length === 14 && nat && gen && ageOk;
  document.getElementById('next1').disabled = !filled;
}

// listeners step 1
['s1Email', 's1Nationality', 's1Gender'].forEach(id => {
  const el = document.getElementById(id);
  if (el) el.addEventListener('change', checkStep1);
  if (el) el.addEventListener('input', checkStep1);
});

// =====================
// CHECK STEP 2
// =====================
function checkStep2() {
  const name = document.getElementById('s2Name').value.trim();
  const phone = document.getElementById('s2Phone').value.replace(/\D/g, '');
  const cep = document.getElementById('s2Cep').value.replace(/\D/g, '');
  const street = document.getElementById('s2Street').value.trim();
  const num = document.getElementById('s2Number').value.trim();

  const filled = name && phone.length >= 12 && cep.length === 8 && street && num;
  document.getElementById('next2').disabled = !filled;
}

['s2Name', 's2Street', 's2Number'].forEach(id => {
  const el = document.getElementById(id);
  if (el) el.addEventListener('input', checkStep2);
});

// =====================
// CHECK STEP 3
// =====================
const passInput = document.getElementById('s3Pass');
const check18 = document.getElementById('check18');

function checkStep3() {
  const user = document.getElementById('s3User').value.trim();
  const pass = passInput ? passInput.value : '';
  const checked18 = check18 ? check18.checked : false;

  const passValid = validatePassword(pass);
  const filled = user && passValid && checked18;
  document.getElementById('next3').disabled = !filled;
}

function validatePassword(pass) {
  const rules = {
    'rule-len': pass.length >= 8,
    'rule-letter': /[a-zA-Z]/.test(pass),
    'rule-num': /[0-9]/.test(pass),
    'rule-special': /[^a-zA-Z0-9]/.test(pass),
  };

  Object.entries(rules).forEach(([id, valid]) => {
    const el = document.getElementById(id);
    if (el) el.classList.toggle('valid', valid);
  });

  return Object.values(rules).every(Boolean);
}

if (passInput) passInput.addEventListener('input', checkStep3);

const userInput = document.getElementById('s3User');
if (userInput) {
  userInput.addEventListener('input', () => {
    // remove caracteres estrangeiros
    userInput.value = userInput.value.replace(/[^a-zA-Z0-9_]/g, '');
    checkStep3();
  });
}

if (check18) check18.addEventListener('change', checkStep3);

// =====================
// TOGGLE SENHA (step 3)
// =====================
function toggleRegPass() {
  const input = document.getElementById('s3Pass');
  const icon = document.getElementById('regEyeIcon');
  if (!input) return;
  if (input.type === 'password') {
    input.type = 'text';
    icon.className = 'ph ph-eye-slash';
  } else {
    input.type = 'password';
    icon.className = 'ph ph-eye';
  }
}

// =====================
// FINALIZAR CADASTRO
// =====================
function finalizarCadastro() {
  const birthVal = document.getElementById('s1Birth').value;
  const [d, m, y] = birthVal.split('/').map(Number);
  const born = new Date(y, m - 1, d);
  const today = new Date();
  const age18Date = new Date(born.getFullYear() + 18, born.getMonth(), born.getDate());
  if (today < age18Date) {
    alert('Você precisa ter pelo menos 18 anos para se cadastrar.');
    return;
  }

  const data = {
    email:    document.getElementById('s1Email').value,
    cpf:      document.getElementById('s1Cpf').value,
    name:     document.getElementById('s2Name').value,
    phone:    document.getElementById('s2Phone').value,
    username: document.getElementById('s3User').value,
    password: document.getElementById('s3Pass').value,
  };

  const result = AuthService.register(data);
  if (!result.ok) {
    alert(result.message);
    return;
  }
  window.location.href = '../index.html';
}