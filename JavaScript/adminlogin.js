// ---- Demo admin accounts (front-end only, replace with real auth/API in production) ----
const ACCOUNTS = [
  { username: 'admin',  password: 'admin123', name: 'Admin',       role: 'Administrator' },
  { username: 'Tony',  password: '2630132', name: 'Tony',       role: 'Administrator' },
  { username: 'yuki',  password: '1234567890', name: 'yuki',       role: 'Administrator' },
  { username: 'adrian',  password: '7351902', name: 'Adrian Tan', role: 'Junior Web Developer' }
];

const KEY = 'neivce_admin_user';
const form = document.getElementById('loginForm');
const usernameInput = document.getElementById('username');
const passwordInput = document.getElementById('password');
const toggleBtn = document.getElementById('togglePassword');
const errorMsg = document.getElementById('errorMSG');

// Show / Hide password
toggleBtn.addEventListener('click', () => {
  const isHidden = passwordInput.type === 'password';
  passwordInput.type = isHidden ? 'text' : 'password';
  toggleBtn.textContent = isHidden ? 'Hide' : 'Show';
  toggleBtn.setAttribute('aria-label', isHidden ? 'Hide password' : 'Show password');
  toggleBtn.setAttribute('aria-pressed', String(isHidden));
  passwordInput.focus();
});

function showError(message) {
  errorMsg.textContent = message;
  errorMsg.classList.add('show');
  usernameInput.classList.add('invalid');
  passwordInput.classList.add('invalid');
}

function clearError() {
  errorMsg.classList.remove('show');
  errorMsg.textContent = '';
  usernameInput.classList.remove('invalid');
  passwordInput.classList.remove('invalid');
}

usernameInput.addEventListener('input', clearError);
passwordInput.addEventListener('input', clearError);

// Login submit
form.addEventListener('submit', (e) => {
  e.preventDefault();
  clearError();

  const username = usernameInput.value.trim();
  const password = passwordInput.value;

  if (!username || !password) {
    showError('Please enter both username and password.');
    return;
  }

  const matched = ACCOUNTS.find(
    (acc) => acc.username.toLowerCase() === username.toLowerCase() && acc.password === password
  );

  if (!matched) {
    showError('Invalid username or password. Please try again.');
    return;
  }

  // Save logged-in session (demo) and go to dashboard
  localStorage.setItem(KEY, JSON.stringify({
    username: matched.username,
    name: matched.name,
    role: matched.role
  }));
  window.location.href = 'Dashboard.html';
});
