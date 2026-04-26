// Main entry point - initializes all modules

import { createIcons, icons } from 'lucide';
import { initTheme } from './theme.js';
import { initSecretPanel } from './secret.js';
import { initCounters } from './counter.js';
import { initContactForm } from './form.js';
import { initPortfolio } from './portfolio.js';
import { initAdmin } from './admin.js';
import { initSlideshow } from './slideshow.js';
import './style.css';

// Initialize on DOM ready
document.addEventListener('DOMContentLoaded', () => {
  // Initialize theme
  initTheme();
  
  // Initialize secret admin panel trigger
  initSecretPanel();
  
  // Initialize Lucide icons
  createIcons({ icons });
  
  // Page-specific initializations
  const path = window.location.pathname;
  
  if (path.includes('contact.html')) {
    initContactForm();
  }
  
  if (path.includes('portfolio.html')) {
    initPortfolio();
  }
  
  if (path.includes('admin.html')) {
    initAdmin();
  }
  
  // Initialize slideshow on homepage
  if (path === '/' || path.includes('index.html')) {
    initSlideshow();
  }
  
  // Initialize counters on all pages
  initCounters();
  
  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href === '#') return;
      
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
  
  // Sticky navigation
  const nav = document.querySelector('.nav');
  if (nav) {
    let lastScroll = 0;
    window.addEventListener('scroll', () => {
      const currentScroll = window.pageYOffset;
      
      if (currentScroll > 100) {
        nav.classList.add('scrolled');
      } else {
        nav.classList.remove('scrolled');
      }
      
      lastScroll = currentScroll;
    });
  }
  
  // Scroll reveal animations
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);
  
  document.querySelectorAll('[data-reveal]').forEach(el => {
    observer.observe(el);
  });
  
  // Mobile menu toggle
  const menuToggle = document.querySelector('[data-menu-toggle]');
  const mobileMenu = document.querySelector('[data-mobile-menu]');
  
  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', () => {
      mobileMenu.classList.toggle('open');
      menuToggle.classList.toggle('open');
    });
    
    // Close on link click
    mobileMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.remove('open');
        menuToggle.classList.remove('open');
      });
    });
  }
});
