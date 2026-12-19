document.addEventListener('DOMContentLoaded', () => {
  // Preloader counter
  const loader = document.getElementById('loader');
  const progress = document.getElementById('loaderProgress');
  const percent = document.getElementById('loaderPercent');
  let count = 0;
  const interval = setInterval(() => {
    count += Math.floor(Math.random() * 18) + 12;
    if (count >= 100) {
      count = 100;
      clearInterval(interval);
      setTimeout(() => loader.classList.add('hidden'), 260);
    }
    progress.style.width = count + '%';
    percent.textContent = count + '%';
  }, 60);

  // Custom Cursor
  const dot = document.getElementById('cursorDot');
  const ring = document.getElementById('cursorRing');
  window.addEventListener('mousemove', (e) => {
    dot.style.left = e.clientX + 'px';
    dot.style.top = e.clientY + 'px';
    ring.animate({ left: e.clientX + 'px', top: e.clientY + 'px' }, { duration: 220, fill: 'forwards' });
  });

  // Sticky Header
  const header = document.getElementById('siteHeader');
  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 50);
  });

  // Fullscreen Menu Toggle
  const menuToggle = document.getElementById('menuToggle');
  const menuOverlay = document.getElementById('menuOverlay');
  const menuLinks = document.querySelectorAll('.menu-link');

  menuToggle.addEventListener('click', () => {
    menuOverlay.classList.toggle('open');
  });
  menuLinks.forEach(link => {
    link.addEventListener('click', () => menuOverlay.classList.remove('open'));
  });

  // Makhno-Style Interactive Hero Pillar Background Switcher
  const pillarCards = document.querySelectorAll('.pillar-card');
  const heroSlides = document.querySelectorAll('.hero-slide');
  pillarCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
      const idx = card.getAttribute('data-target');
      pillarCards.forEach(c => c.classList.remove('active'));
      heroSlides.forEach(s => s.classList.remove('active'));
      card.classList.add('active');
      const targetSlide = document.querySelector(`.hero-slide[data-slide="${idx}"]`);
      if (targetSlide) targetSlide.classList.add('active');
    });
  });

  // Portfolio Category Filter
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.getAttribute('data-filter');
      projectCards.forEach(card => {
        const cat = card.getAttribute('data-category');
        if (filter === 'all' || cat === filter) {
          card.classList.remove('hide');
        } else {
          card.classList.add('hide');
        }
      });
    });
  });

  // Scroll Reveal Observer
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
});
