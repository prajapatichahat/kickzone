// ===== KICKZONE - Landing Page JavaScript =====

document.addEventListener('DOMContentLoaded', () => {
  // ── Hero Slider ──────────────────────────────────────────
  const slides = document.querySelectorAll('.slide');
  const dots = document.querySelectorAll('.slider-dot');
  const prevBtn = document.getElementById('slider-prev');
  const nextBtn = document.getElementById('slider-next');
  let currentSlide = 0;
  let slideInterval;

  function goToSlide(index) {
    slides.forEach(s => s.classList.remove('active'));
    dots.forEach(d => d.classList.remove('active'));
    currentSlide = (index + slides.length) % slides.length;
    slides[currentSlide].classList.add('active');
    dots[currentSlide].classList.add('active');
  }

  function nextSlide() {
    goToSlide(currentSlide + 1);
  }

  function prevSlide() {
    goToSlide(currentSlide - 1);
  }

  function startAutoPlay() {
    slideInterval = setInterval(nextSlide, 5000);
  }

  function stopAutoPlay() {
    clearInterval(slideInterval);
  }

  if (slides.length > 0) {
    goToSlide(0);
    startAutoPlay();

    if (nextBtn) nextBtn.addEventListener('click', () => { stopAutoPlay(); nextSlide(); startAutoPlay(); });
    if (prevBtn) prevBtn.addEventListener('click', () => { stopAutoPlay(); prevSlide(); startAutoPlay(); });

    dots.forEach((dot, i) => {
      dot.addEventListener('click', () => { stopAutoPlay(); goToSlide(i); startAutoPlay(); });
    });
  }

  // ── Mobile Navigation ────────────────────────────────────
  const menuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const menuClose = document.getElementById('mobile-menu-close');
  const menuOverlay = document.getElementById('mobile-menu-overlay');

  function openMobileMenu() {
    mobileMenu.classList.remove('translate-x-full');
    mobileMenu.classList.add('translate-x-0');
    menuOverlay.classList.remove('opacity-0', 'pointer-events-none');
    menuOverlay.classList.add('opacity-100');
    document.body.style.overflow = 'hidden';
  }

  function closeMobileMenu() {
    mobileMenu.classList.add('translate-x-full');
    mobileMenu.classList.remove('translate-x-0');
    menuOverlay.classList.add('opacity-0', 'pointer-events-none');
    menuOverlay.classList.remove('opacity-100');
    document.body.style.overflow = '';
  }

  if (menuBtn) menuBtn.addEventListener('click', openMobileMenu);
  if (menuClose) menuClose.addEventListener('click', closeMobileMenu);
  if (menuOverlay) menuOverlay.addEventListener('click', closeMobileMenu);

  // ── Dark Mode Toggle ─────────────────────────────────────
  const darkToggle = document.getElementById('dark-mode-toggle');
  const darkToggleMobile = document.getElementById('dark-mode-toggle-mobile');
  const html = document.documentElement;

  function applyDarkMode(isDark) {
    if (isDark) {
      html.classList.add('dark');
    } else {
      html.classList.remove('dark');
    }
    localStorage.setItem('darkMode', isDark ? 'true' : 'false');
    updateDarkModeIcons(isDark);
  }

  function updateDarkModeIcons(isDark) {
    const icons = document.querySelectorAll('.dark-mode-icon');
    icons.forEach(icon => {
      icon.innerHTML = isDark
        ? '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />'
        : '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />';
    });
  }

  // Init dark mode — default to dark
  const savedMode = localStorage.getItem('darkMode');
  const prefersDark = savedMode === null ? true : savedMode === 'true';
  applyDarkMode(prefersDark);

  if (darkToggle) darkToggle.addEventListener('click', () => applyDarkMode(!html.classList.contains('dark')));
  if (darkToggleMobile) darkToggleMobile.addEventListener('click', () => applyDarkMode(!html.classList.contains('dark')));

  // ── Search Overlay ────────────────────────────────────────
  const searchBtn = document.getElementById('search-btn');
  const searchOverlay = document.getElementById('search-overlay');
  const searchClose = document.getElementById('search-close');
  const searchInput = document.getElementById('search-input');

  if (searchBtn) {
    searchBtn.addEventListener('click', () => {
      searchOverlay.classList.add('open');
      document.body.style.overflow = 'hidden';
      setTimeout(() => searchInput.focus(), 300);
    });
  }

  if (searchClose) {
    searchClose.addEventListener('click', () => {
      searchOverlay.classList.remove('open');
      document.body.style.overflow = '';
    });
  }

  // Close search on Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (searchOverlay && searchOverlay.classList.contains('open')) {
        searchOverlay.classList.remove('open');
        document.body.style.overflow = '';
      }
      if (mobileMenu && !mobileMenu.classList.contains('translate-x-full')) {
        closeMobileMenu();
      }
    }
  });

  // ── Scroll Reveal Animation ───────────────────────────────
  const revealElements = document.querySelectorAll('.reveal');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  revealElements.forEach(el => revealObserver.observe(el));

  // ── Sticky Navbar Background ──────────────────────────────
  const navbar = document.getElementById('navbar');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('bg-opacity-95', 'backdrop-blur-lg', 'shadow-lg');
    } else {
      navbar.classList.remove('bg-opacity-95', 'backdrop-blur-lg', 'shadow-lg');
    }
  });

  // ── Newsletter Form Handling ──────────────────────────────
  const newsletterForm = document.getElementById('newsletter-form');
  const newsletterMsg = document.getElementById('newsletter-msg');

  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = newsletterForm.querySelector('input[type="email"]').value;
      if (email) {
        newsletterMsg.textContent = '🎉 You\'re in! Check your inbox for 10% off.';
        newsletterMsg.classList.remove('hidden');
        newsletterForm.reset();
        setTimeout(() => newsletterMsg.classList.add('hidden'), 5000);
      }
    });
  }

  // ── Horizontal Scroll Buttons ─────────────────────────────
  document.querySelectorAll('.scroll-btn-left').forEach(btn => {
    btn.addEventListener('click', () => {
      const container = btn.closest('.scroll-section').querySelector('.scroll-container');
      container.scrollBy({ left: -320, behavior: 'smooth' });
    });
  });

  document.querySelectorAll('.scroll-btn-right').forEach(btn => {
    btn.addEventListener('click', () => {
      const container = btn.closest('.scroll-section').querySelector('.scroll-container');
      container.scrollBy({ left: 320, behavior: 'smooth' });
    });
  });
});
