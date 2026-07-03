/* ==========================================================================
   STRATA — MAIN JS
   Table of contents:
   1. Utilities
   2. Loading screen
   3. Scroll progress bar
   4. Announcement bar
   5. Sticky navbar + hamburger + scrollspy
   6. Theme toggle (persisted)
   7. Back to top
   8. Cursor glow
   9. Button ripple
   10. Intersection Observer reveal animations
   11. Counter animation
   12. Hero word rotator (typing effect)
   13. Accordion (FAQ)
   14. Portfolio filtering
   15. Testimonial slider
   16. Contact + newsletter form validation
   ========================================================================== */

(() => {
  'use strict';

  const $  = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- 2. LOADING SCREEN ---------- */
  const loader = $('#loader');
  window.addEventListener('load', () => {
    setTimeout(() => loader && loader.classList.add('loaded'), 350);
  });

  /* ---------- 3. SCROLL PROGRESS BAR ---------- */
  const scrollProgress = $('#scrollProgress');
  function updateScrollProgress(){
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    if (scrollProgress) scrollProgress.style.width = pct + '%';
  }

  /* ---------- 4. ANNOUNCEMENT BAR ---------- */
  const announcement = $('#announcement');
  const announcementClose = $('#announcementClose');
  announcementClose && announcementClose.addEventListener('click', () => {
    announcement.classList.add('hidden');
  });

  /* ---------- 5. HEADER / NAV / SCROLLSPY ---------- */
  const header = $('#siteHeader');
  const hamburger = $('#hamburger');
  const navLinks = $('#navLinks');
  const navLinkItems = $$('.nav-link[data-nav]');
  const sections = navLinkItems
    .map(link => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  function toggleMenu(force){
    const open = force !== undefined ? force : !navLinks.classList.contains('open');
    navLinks.classList.toggle('open', open);
    hamburger.setAttribute('aria-expanded', String(open));
    hamburger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    document.body.style.overflow = open ? 'hidden' : '';
  }
  hamburger && hamburger.addEventListener('click', () => toggleMenu());
  navLinkItems.forEach(link => link.addEventListener('click', () => toggleMenu(false)));
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') toggleMenu(false);
  });

  function updateHeaderState(){
    if (window.scrollY > 12) header.classList.add('scrolled');
    else header.classList.remove('scrolled');
  }

  function updateScrollSpy(){
    let current = sections[0];
    const offset = 120;
    for (const section of sections){
      if (section.getBoundingClientRect().top - offset <= 0) current = section;
    }
    navLinkItems.forEach(link => {
      const match = link.getAttribute('href') === `#${current.id}`;
      link.classList.toggle('active', match);
    });
  }

  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking){
      window.requestAnimationFrame(() => {
        updateScrollProgress();
        updateHeaderState();
        updateScrollSpy();
        toggleBackToTop();
        ticking = false;
      });
      ticking = true;
    }
  });

  /* ---------- 6. THEME TOGGLE ---------- */
  const themeToggle = $('#themeToggle');
  const THEME_KEY = 'strata-theme';

  function applyTheme(theme){
    document.documentElement.setAttribute('data-theme', theme);
    themeToggle && themeToggle.setAttribute('aria-pressed', String(theme === 'light'));
  }
  function getStoredTheme(){
    try { return localStorage.getItem(THEME_KEY); } catch (e) { return null; }
  }
  function storeTheme(theme){
    try { localStorage.setItem(THEME_KEY, theme); } catch (e) { /* storage unavailable */ }
  }

  const savedTheme = getStoredTheme();
  const systemPrefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;
  applyTheme(savedTheme || (systemPrefersLight ? 'light' : 'dark'));

  themeToggle && themeToggle.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
    const next = current === 'light' ? 'dark' : 'light';
    applyTheme(next);
    storeTheme(next);
  });

  /* ---------- 7. BACK TO TOP ---------- */
  const backToTop = $('#backToTop');
  function toggleBackToTop(){
    if (!backToTop) return;
    backToTop.classList.toggle('visible', window.scrollY > 600);
  }
  backToTop && backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  });

  /* ---------- 8. CURSOR GLOW ---------- */
  const cursorGlow = $('#cursorGlow');
  if (cursorGlow && window.matchMedia('(pointer: fine)').matches){
    window.addEventListener('pointermove', e => {
      cursorGlow.style.left = e.clientX + 'px';
      cursorGlow.style.top = e.clientY + 'px';
      cursorGlow.classList.add('active');
    });
    document.addEventListener('pointerleave', () => cursorGlow.classList.remove('active'));
  }

  /* ---------- 9. BUTTON RIPPLE ---------- */
  $$('.btn').forEach(btn => {
    btn.addEventListener('click', () => {
      btn.classList.remove('rippling');
      void btn.offsetWidth; /* restart animation */
      btn.classList.add('rippling');
    });
  });

  /* ---------- 10. INTERSECTION OBSERVER REVEALS ---------- */
  const revealEls = $$('.reveal-up');
  if ('IntersectionObserver' in window && !prefersReducedMotion){
    const revealObserver = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting){
          entry.target.classList.add('in-view');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });
    revealEls.forEach(el => revealObserver.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('in-view'));
  }

  /* ---------- 11. COUNTER ANIMATION ---------- */
  const counters = $$('.stat-number');
  function animateCounter(el){
    const target = parseFloat(el.getAttribute('data-count'));
    const duration = 1600;
    const start = performance.now();
    function step(now){
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = Math.floor(eased * target);
      el.textContent = value.toLocaleString();
      if (progress < 1) requestAnimationFrame(step);
      else el.textContent = target.toLocaleString();
    }
    requestAnimationFrame(step);
  }
  if ('IntersectionObserver' in window && counters.length){
    const counterObserver = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting){
          animateCounter(entry.target);
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.6 });
    counters.forEach(c => counterObserver.observe(c));
  }

  /* ---------- 12. HERO WORD ROTATOR ---------- */
  const typedWord = $('#typedWord');
  const words = ['ingestion', 'transformation', 'storage', 'serving'];
  let wordIndex = 0;

  function typeLoop(){
    if (!typedWord || prefersReducedMotion) return;
    const word = words[wordIndex];
    let charIndex = 0;
    typedWord.textContent = '';
    typedWord.classList.add('typing-cursor');

    const typeInterval = setInterval(() => {
      charIndex++;
      typedWord.textContent = word.slice(0, charIndex);
      if (charIndex === word.length){
        clearInterval(typeInterval);
        setTimeout(eraseWord, 1400);
      }
    }, 70);
  }

  function eraseWord(){
    const word = words[wordIndex];
    let charIndex = word.length;
    const eraseInterval = setInterval(() => {
      charIndex--;
      typedWord.textContent = word.slice(0, charIndex);
      if (charIndex === 0){
        clearInterval(eraseInterval);
        wordIndex = (wordIndex + 1) % words.length;
        setTimeout(typeLoop, 300);
      }
    }, 40);
  }
  typeLoop();

  /* ---------- 13. ACCORDION ---------- */
  $$('.accordion-trigger').forEach(trigger => {
    trigger.addEventListener('click', () => {
      const panel = trigger.nextElementSibling;
      const isOpen = trigger.getAttribute('aria-expanded') === 'true';

      $$('.accordion-trigger').forEach(t => {
        t.setAttribute('aria-expanded', 'false');
        t.nextElementSibling.style.maxHeight = null;
      });

      if (!isOpen){
        trigger.setAttribute('aria-expanded', 'true');
        panel.style.maxHeight = panel.scrollHeight + 'px';
      }
    });
  });

  /* ---------- 14. PORTFOLIO FILTERING ---------- */
  const filterBtns = $$('.filter-btn');
  const portfolioCards = $$('.portfolio-card');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => { b.classList.remove('active'); b.setAttribute('aria-selected', 'false'); });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');
      const filter = btn.getAttribute('data-filter');

      portfolioCards.forEach(card => {
        const match = filter === 'all' || card.getAttribute('data-category') === filter;
        card.classList.toggle('filtered-out', !match);
      });
    });
  });

  /* ---------- 15. TESTIMONIAL SLIDER ---------- */
  const track = $('#testimonialTrack');
  const slides = $$('.testimonial-card');
  const dotsWrap = $('#sliderDots');
  const prevBtn = $('#sliderPrev');
  const nextBtn = $('#sliderNext');
  let slideIndex = 0;
  let autoplayTimer;

  if (track && slides.length){
    slides.forEach((_, i) => {
      const dot = document.createElement('button');
      dot.setAttribute('aria-label', `Go to testimonial ${i + 1}`);
      if (i === 0) dot.classList.add('active');
      dot.addEventListener('click', () => goToSlide(i));
      dotsWrap.appendChild(dot);
    });

    function goToSlide(i){
      slideIndex = (i + slides.length) % slides.length;
      track.style.transform = `translateX(-${slideIndex * 100}%)`;
      $$('#sliderDots button').forEach((d, idx) => d.classList.toggle('active', idx === slideIndex));
    }
    function startAutoplay(){
      if (prefersReducedMotion) return;
      autoplayTimer = setInterval(() => goToSlide(slideIndex + 1), 6000);
    }
    function stopAutoplay(){ clearInterval(autoplayTimer); }

    prevBtn.addEventListener('click', () => { goToSlide(slideIndex - 1); stopAutoplay(); startAutoplay(); });
    nextBtn.addEventListener('click', () => { goToSlide(slideIndex + 1); stopAutoplay(); startAutoplay(); });
    track.parentElement.addEventListener('mouseenter', stopAutoplay);
    track.parentElement.addEventListener('mouseleave', startAutoplay);

    startAutoplay();
  }

  /* ---------- 16. FORM VALIDATION ---------- */
  const contactForm = $('#contactForm');
  const formSuccess = $('#formSuccess');

  function setFieldError(input, errorEl, message){
    const group = input.closest('.form-group');
    if (message){
      group && group.classList.add('invalid');
      if (errorEl) errorEl.textContent = message;
      input.setAttribute('aria-invalid', 'true');
    } else {
      group && group.classList.remove('invalid');
      if (errorEl) errorEl.textContent = '';
      input.setAttribute('aria-invalid', 'false');
    }
  }

  function isValidEmail(value){
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  }

  if (contactForm){
    const nameInput = $('#name');
    const emailInput = $('#email');
    const messageInput = $('#message');

    contactForm.addEventListener('submit', e => {
      e.preventDefault();
      let valid = true;

      if (!nameInput.value.trim()){
        setFieldError(nameInput, $('#nameError'), 'Please enter your name.');
        valid = false;
      } else setFieldError(nameInput, $('#nameError'), '');

      if (!isValidEmail(emailInput.value.trim())){
        setFieldError(emailInput, $('#emailError'), 'Please enter a valid email.');
        valid = false;
      } else setFieldError(emailInput, $('#emailError'), '');

      if (!messageInput.value.trim()){
        setFieldError(messageInput, $('#messageError'), 'Tell us a little about your pipeline.');
        valid = false;
      } else setFieldError(messageInput, $('#messageError'), '');

      if (valid){
        formSuccess.textContent = "Thanks — we'll be in touch within one business day.";
        contactForm.reset();
      } else {
        formSuccess.textContent = '';
      }
    });

    [nameInput, emailInput, messageInput].forEach(input => {
      input.addEventListener('input', () => {
        const group = input.closest('.form-group');
        if (group && group.classList.contains('invalid') && input.value.trim()){
          setFieldError(input, group.querySelector('.form-error'), '');
        }
      });
    });
  }

  const newsletterForm = $('#newsletterForm');
  if (newsletterForm){
    newsletterForm.addEventListener('submit', e => {
      e.preventDefault();
      const input = $('#newsletterEmail');
      if (isValidEmail(input.value.trim())){
        input.value = '';
        input.placeholder = "You're on the list ✓";
      }
    });
  }

  /* ---------- FOOTER YEAR ---------- */
  const yearEl = $('#year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- INITIAL PAINT ---------- */
  updateScrollProgress();
  updateHeaderState();
  updateScrollSpy();
  toggleBackToTop();
})();
