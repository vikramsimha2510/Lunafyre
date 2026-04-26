// Theme switcher - Dark/Light mode

const THEME_KEY = 'lunafyre_theme';

export function initTheme() {
  const savedTheme = getTheme();
  applyTheme(savedTheme);
  
  // Setup toggle buttons
  const toggleButtons = document.querySelectorAll('[data-theme-toggle]');
  toggleButtons.forEach(button => {
    button.addEventListener('click', toggleTheme);
  });
}

export function getTheme() {
  try {
    return localStorage.getItem(THEME_KEY) || 'dark';
  } catch (error) {
    return 'dark';
  }
}

export function toggleTheme() {
  const currentTheme = getTheme();
  const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
  applyTheme(newTheme);
  saveTheme(newTheme);
}

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  
  // Update toggle button icons
  const toggleButtons = document.querySelectorAll('[data-theme-toggle]');
  toggleButtons.forEach(button => {
    const icon = button.querySelector('i');
    if (icon) {
      if (theme === 'dark') {
        icon.setAttribute('data-lucide', 'sun');
      } else {
        icon.setAttribute('data-lucide', 'moon');
      }
    }
  });
}

function saveTheme(theme) {
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch (error) {
    console.error('Error saving theme:', error);
  }
}
