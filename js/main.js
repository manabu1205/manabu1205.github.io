/**
 * Ballet School Website - Main JavaScript
 * Handles interactions, animations, and form validation
 */

document.addEventListener('DOMContentLoaded', () => {
  // Initialize all components
  initHeader();
  initMobileNav();
  initScrollReveal();
  initSmoothScroll();
  initContactForm();
});

/**
 * Header scroll effect
 */
function initHeader() {
  const header = document.querySelector('.header');
  if (!header) return;

  const scrollThreshold = 50;

  function updateHeader() {
    if (window.scrollY > scrollThreshold) {
      header.classList.add('header--scrolled');
    } else {
      header.classList.remove('header--scrolled');
    }
  }

  window.addEventListener('scroll', updateHeader, { passive: true });
  updateHeader(); // Initial check
}

/**
 * Mobile navigation toggle
 */
function initMobileNav() {
  const toggle = document.querySelector('.nav__toggle');
  const navList = document.querySelector('.nav__list');

  if (!toggle || !navList) return;

  toggle.addEventListener('click', () => {
    const isOpen = navList.classList.toggle('nav__list--open');
    toggle.setAttribute('aria-expanded', isOpen);

    // Animate hamburger icon
    const spans = toggle.querySelectorAll('span');
    if (isOpen) {
      spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
      spans[1].style.opacity = '0';
      spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
    } else {
      spans[0].style.transform = '';
      spans[1].style.opacity = '';
      spans[2].style.transform = '';
    }
  });

  // Close menu when clicking on a link
  navList.querySelectorAll('.nav__link').forEach(link => {
    link.addEventListener('click', () => {
      navList.classList.remove('nav__list--open');
      toggle.setAttribute('aria-expanded', 'false');
      const spans = toggle.querySelectorAll('span');
      spans[0].style.transform = '';
      spans[1].style.opacity = '';
      spans[2].style.transform = '';
    });
  });

  // Close menu when clicking outside
  document.addEventListener('click', (e) => {
    if (!toggle.contains(e.target) && !navList.contains(e.target)) {
      navList.classList.remove('nav__list--open');
      toggle.setAttribute('aria-expanded', 'false');
      const spans = toggle.querySelectorAll('span');
      spans[0].style.transform = '';
      spans[1].style.opacity = '';
      spans[2].style.transform = '';
    }
  });
}

/**
 * Scroll reveal animation
 */
function initScrollReveal() {
  const revealElements = document.querySelectorAll('.reveal');

  if (!revealElements.length) return;

  const revealOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('reveal--visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, revealOptions);

  revealElements.forEach(el => {
    revealObserver.observe(el);
  });
}

/**
 * Smooth scrolling for anchor links
 */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');

      if (targetId === '#') return;

      const targetElement = document.querySelector(targetId);

      if (targetElement) {
        e.preventDefault();

        const headerHeight = document.querySelector('.header')?.offsetHeight || 80;
        const targetPosition = targetElement.getBoundingClientRect().top + window.scrollY - headerHeight;

        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });
}

/**
 * Contact form validation and submission
 */
function initContactForm() {
  const form = document.querySelector('.contact-form');

  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    // Basic validation
    const requiredFields = form.querySelectorAll('[required]');
    let isValid = true;

    requiredFields.forEach(field => {
      removeError(field);

      if (!field.value.trim()) {
        showError(field, 'この項目は必須です');
        isValid = false;
      } else if (field.type === 'email' && !isValidEmail(field.value)) {
        showError(field, '有効なメールアドレスを入力してください');
        isValid = false;
      }
    });

    if (!isValid) return;

    // Show loading state
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = '送信中...';
    submitBtn.disabled = true;

    // Simulate form submission (replace with actual API call)
    try {
      await new Promise(resolve => setTimeout(resolve, 1500));

      // Show success message
      showFormMessage(form, 'success', 'お問い合わせを受け付けました。\n担当者より折り返しご連絡いたします。');
      form.reset();

    } catch (error) {
      showFormMessage(form, 'error', '送信に失敗しました。\nしばらく経ってから再度お試しください。');
    } finally {
      submitBtn.textContent = originalText;
      submitBtn.disabled = false;
    }
  });

  // Real-time validation
  form.querySelectorAll('input, textarea, select').forEach(field => {
    field.addEventListener('blur', () => {
      removeError(field);

      if (field.required && !field.value.trim()) {
        showError(field, 'この項目は必須です');
      } else if (field.type === 'email' && field.value && !isValidEmail(field.value)) {
        showError(field, '有効なメールアドレスを入力してください');
      }
    });

    field.addEventListener('input', () => {
      removeError(field);
    });
  });
}

/**
 * Utility functions
 */
function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function showError(field, message) {
  field.style.borderColor = '#E8899A';

  const errorEl = document.createElement('span');
  errorEl.className = 'form-error';
  errorEl.textContent = message;
  errorEl.style.cssText = 'color: #E8899A; font-size: 0.85rem; margin-top: 0.25rem; display: block;';

  field.parentNode.appendChild(errorEl);
}

function removeError(field) {
  field.style.borderColor = '';
  const errorEl = field.parentNode.querySelector('.form-error');
  if (errorEl) errorEl.remove();
}

function showFormMessage(form, type, message) {
  // Remove existing message
  const existingMessage = form.querySelector('.form-message');
  if (existingMessage) existingMessage.remove();

  const messageEl = document.createElement('div');
  messageEl.className = 'form-message';
  messageEl.style.cssText = `
    padding: 1rem;
    border-radius: 12px;
    margin-top: 1rem;
    text-align: center;
    white-space: pre-line;
    ${type === 'success'
      ? 'background-color: #E8F5E9; color: #2E7D32;'
      : 'background-color: #FFEBEE; color: #C62828;'}
  `;
  messageEl.textContent = message;

  form.appendChild(messageEl);

  // Auto-remove after 5 seconds
  setTimeout(() => {
    messageEl.style.opacity = '0';
    messageEl.style.transition = 'opacity 0.3s ease';
    setTimeout(() => messageEl.remove(), 300);
  }, 5000);
}

/**
 * Set active navigation link based on current page
 */
function setActiveNavLink() {
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';

  document.querySelectorAll('.nav__link').forEach(link => {
    const linkPage = link.getAttribute('href');
    if (linkPage === currentPage || (currentPage === '' && linkPage === 'index.html')) {
      link.classList.add('nav__link--active');
    } else {
      link.classList.remove('nav__link--active');
    }
  });
}

// Call on page load
setActiveNavLink();
