// Secret admin panel unlock

const ADMIN_PASSWORD = 'soulXitachi';
const SESSION_KEY = 'lunafyre_admin_session';

export function initSecretPanel() {
  // Listen for Shift + Control + M
  document.addEventListener('keydown', (e) => {
    if (e.shiftKey && e.ctrlKey && e.key === 'M') {
      e.preventDefault();
      showPasswordPrompt();
    }
  });
  
  // Check if already authenticated
  if (isAuthenticated()) {
    // Auto-open admin if on admin.html
    if (window.location.pathname.includes('admin.html')) {
      window.dispatchEvent(new CustomEvent('admin:authenticated'));
    }
  }
}

export function showPasswordPrompt() {
  // Check if already authenticated
  if (isAuthenticated()) {
    window.location.href = '/admin.html';
    return;
  }
  
  const modal = document.createElement('div');
  modal.className = 'secret-modal';
  modal.innerHTML = `
    <div class="secret-modal__backdrop"></div>
    <div class="secret-modal__panel">
      <div class="secret-modal__header">
        <h2>Admin Access</h2>
        <button class="secret-modal__close" aria-label="Close">&times;</button>
      </div>
      <div class="secret-modal__body">
        <p>Enter password to access admin panel</p>
        <input type="password" class="secret-modal__input" placeholder="Password" autocomplete="off" />
        <button class="btn btn-primary secret-modal__submit">Unlock</button>
        <div class="secret-modal__error"></div>
      </div>
    </div>
  `;
  
  document.body.appendChild(modal);
  
  const input = modal.querySelector('.secret-modal__input');
  const submitBtn = modal.querySelector('.secret-modal__submit');
  const errorEl = modal.querySelector('.secret-modal__error');
  const closeBtn = modal.querySelector('.secret-modal__close');
  const backdrop = modal.querySelector('.secret-modal__backdrop');
  
  // Focus input
  setTimeout(() => {
    modal.classList.add('visible');
    input.focus();
  }, 100);
  
  // Close handlers
  const closeModal = () => {
    modal.classList.remove('visible');
    setTimeout(() => modal.remove(), 300);
  };
  
  closeBtn.addEventListener('click', closeModal);
  backdrop.addEventListener('click', closeModal);
  
  // Submit handler
  const handleSubmit = () => {
    const password = input.value;
    const isValid = verifyPassword(password);
    
    if (isValid) {
      setAuthenticated();
      closeModal();
      window.location.href = '/admin.html';
    } else {
      errorEl.textContent = 'Access Denied';
      modal.querySelector('.secret-modal__panel').classList.add('shake');
      input.value = '';
      input.focus();
      
      setTimeout(() => {
        modal.querySelector('.secret-modal__panel').classList.remove('shake');
        errorEl.textContent = '';
      }, 1000);
    }
  };
  
  submitBtn.addEventListener('click', handleSubmit);
  input.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleSubmit();
  });
}

export function verifyPassword(input) {
  // Simple comparison - in production, use proper hashing
  return input === ADMIN_PASSWORD;
}

export function setAuthenticated() {
  try {
    const session = {
      authenticated: true,
      timestamp: Date.now()
    };
    sessionStorage.setItem(SESSION_KEY, JSON.stringify(session));
  } catch (error) {
    console.error('Error setting session:', error);
  }
}

export function isAuthenticated() {
  try {
    const session = JSON.parse(sessionStorage.getItem(SESSION_KEY));
    if (!session) return false;
    
    // Session expires after 24 hours
    const hoursSinceAuth = (Date.now() - session.timestamp) / (1000 * 60 * 60);
    return session.authenticated && hoursSinceAuth < 24;
  } catch (error) {
    return false;
  }
}

export function logout() {
  try {
    sessionStorage.removeItem(SESSION_KEY);
  } catch (error) {
    console.error('Error logging out:', error);
  }
}
