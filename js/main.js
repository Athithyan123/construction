// ===== MORNING STAR INFRA PROJECTS — MAIN JS =====

document.addEventListener('DOMContentLoaded', () => {

  // ---- HEADER SCROLL ----
  const header = document.getElementById('header');
  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 60);
  }, { passive: true });

  // ---- HAMBURGER / MOBILE MENU ----
  const hamburger = document.querySelector('.hamburger');
  const mobileMenu = document.querySelector('.mobile-menu');
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    mobileMenu.classList.toggle('open');
  });
  mobileMenu.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      hamburger.classList.remove('open');
      mobileMenu.classList.remove('open');
    });
  });

  // ---- SMOOTH SCROLL ----
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      e.preventDefault();
      const target = document.querySelector(a.getAttribute('href'));
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  // ---- DIVISION TABS ----
  const tabBtns = document.querySelectorAll('.tab-btn');
  const tabPanels = document.querySelectorAll('.tab-panel');
  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.tab;
      tabBtns.forEach(b => b.classList.remove('active'));
      tabPanels.forEach(p => p.classList.remove('active'));
      btn.classList.add('active');
      document.getElementById(id).classList.add('active');
    });
  });

  // ---- FAQ ACCORDION ----
  document.querySelectorAll('.faq-q').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      const isOpen = item.classList.contains('active');
      document.querySelectorAll('.faq-item').forEach(i => {
        i.classList.remove('active');
        i.querySelector('.faq-q').classList.remove('open');
      });
      if (!isOpen) {
        item.classList.add('active');
        btn.classList.add('open');
      }
    });
  });

  // ---- SCROLL REVEAL ----
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.why-card, .cert-card, .pillar-card, .pkg-card, .ndt-card, .stat, .quote-form-wrap, .quote-guarantee').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(24px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
  });

  // ---- VISIBLE CLASS ----
  const styleSheet = document.createElement('style');
  styleSheet.textContent = '.visible { opacity: 1 !important; transform: translateY(0) !important; }';
  document.head.appendChild(styleSheet);

  // ---- ACTIVE NAV HIGHLIGHT ON SCROLL ----
  const sections = document.querySelectorAll('section[id], div[id]');
  const navLinks = document.querySelectorAll('.nav-links a, .mobile-menu a');
  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(sec => {
      if (window.scrollY >= sec.offsetTop - 100) current = sec.id;
    });
    navLinks.forEach(a => {
      if (!a.classList.contains('nav-quote-btn')) {
        a.style.color = a.getAttribute('href') === '#' + current ? 'var(--orange-dk)' : '';
      }
    });
  }, { passive: true });

});

// ---- QUOTE FORM SUBMIT ----
function handleQuoteSubmit(e) {
  e.preventDefault();
  const form = document.getElementById('quote-form');
  const success = document.getElementById('form-success');
  const btn = document.getElementById('quote-submit-btn');

  // Button loading state
  btn.textContent = 'Sending...';
  btn.disabled = true;

  // Simulate sending (replace with real backend/emailjs call)
  setTimeout(() => {
    form.reset();
    success.classList.add('show');
    btn.textContent = 'Submit Request →';
    btn.disabled = false;
    success.scrollIntoView({ behavior: 'smooth', block: 'center' });

    // Hide after 6 seconds
    setTimeout(() => success.classList.remove('show'), 6000);
  }, 1000);

  return false;
}
