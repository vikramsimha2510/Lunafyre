// Portfolio filtering and rendering

import { getData } from './data.js';

let currentFilter = 'All';

export function initPortfolio() {
  renderPortfolio();
  setupFilters();
}

export function renderPortfolio(filter = 'All') {
  const container = document.querySelector('[data-portfolio-grid]');
  if (!container) return;
  
  const { projects } = getData();
  const filtered = filterPortfolio(projects, filter);
  
  container.innerHTML = filtered.map(project => renderCard(project)).join('');
  
  // Trigger fade-in animation
  requestAnimationFrame(() => {
    container.querySelectorAll('.portfolio-card').forEach((card, index) => {
      setTimeout(() => {
        card.classList.add('visible');
      }, index * 100);
    });
  });
}

export function filterPortfolio(projects, category) {
  if (category === 'All') return projects;
  return projects.filter(project => project.category === category);
}

export function renderCard(project) {
  return `
    <div class="portfolio-card" data-category="${project.category}">
      <div class="portfolio-card__image" style="background: linear-gradient(135deg, ${project.color}22, ${project.color}44);">
        <div class="portfolio-card__overlay">
          <a href="${project.link}" class="btn btn-ghost">View Case Study</a>
        </div>
      </div>
      <div class="portfolio-card__content">
        <span class="badge">${project.category}</span>
        <h3>${project.title}</h3>
        <p>${project.description}</p>
      </div>
    </div>
  `;
}

function setupFilters() {
  const filterButtons = document.querySelectorAll('[data-filter]');
  
  filterButtons.forEach(button => {
    button.addEventListener('click', () => {
      const filter = button.getAttribute('data-filter');
      currentFilter = filter;
      
      // Update active state
      filterButtons.forEach(btn => btn.classList.remove('active'));
      button.classList.add('active');
      
      // Re-render with filter
      renderPortfolio(filter);
    });
  });
}
