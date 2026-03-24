/* ============================================================
   THALITA CARVALHO BRAZILIAN BEAUTY & HAIR SALON
   script.js — Vanilla JS interactions
   ============================================================ */

(function () {
  'use strict';

  /* ── DOM REFERENCES ── */
  const header    = document.getElementById('site-header');
  const hamburger = document.getElementById('hamburger');
  const mainNav   = document.getElementById('main-nav');
  const footerYear = document.getElementById('footer-year');

  /* ── FOOTER YEAR ── */
  if (footerYear) {
    footerYear.textContent = new Date().getFullYear();
  }

  /* ── STICKY HEADER ── */
  function updateHeader() {
    if (window.scrollY > 60) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }

  // Run on load and scroll
  updateHeader();
  window.addEventListener('scroll', updateHeader, { passive: true });

  /* ── MOBILE MENU ── */
  if (hamburger && mainNav) {
    hamburger.addEventListener('click', function () {
      const isOpen = mainNav.classList.toggle('open');
      hamburger.classList.toggle('active', isOpen);
      hamburger.setAttribute('aria-expanded', String(isOpen));

      // Prevent body scroll when menu open
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    // Close menu on nav link click
    mainNav.querySelectorAll('.nav-link, .nav-cta').forEach(function (link) {
      link.addEventListener('click', function () {
        mainNav.classList.remove('open');
        hamburger.classList.remove('active');
        hamburger.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      });
    });

    // Close menu on Escape key
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && mainNav.classList.contains('open')) {
        mainNav.classList.remove('open');
        hamburger.classList.remove('active');
        hamburger.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
        hamburger.focus();
      }
    });

    // Close menu when clicking outside
    document.addEventListener('click', function (e) {
      if (
        mainNav.classList.contains('open') &&
        !mainNav.contains(e.target) &&
        !hamburger.contains(e.target)
      ) {
        mainNav.classList.remove('open');
        hamburger.classList.remove('active');
        hamburger.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      }
    });
  }

  /* ── SMOOTH SCROLL ── */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;

      const target = document.querySelector(targetId);
      if (!target) return;

      e.preventDefault();

      const headerHeight = header ? header.offsetHeight : 76;
      const targetTop = target.getBoundingClientRect().top + window.scrollY - headerHeight;

      window.scrollTo({
        top: targetTop,
        behavior: 'smooth'
      });
    });
  });

  /* ── INTERSECTION OBSERVER: FADE-UP ── */
  if ('IntersectionObserver' in window) {
    const fadeElements = document.querySelectorAll('.fade-up:not(.hero .fade-up)');

    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px'
      }
    );

    fadeElements.forEach(function (el) {
      observer.observe(el);
    });
  } else {
    // Fallback: show all elements if IntersectionObserver is not supported
    document.querySelectorAll('.fade-up').forEach(function (el) {
      el.classList.add('is-visible');
    });
  }

  /* ── ACTIVE NAV LINK HIGHLIGHTING ── */
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  function updateActiveNav() {
    const scrollPos = window.scrollY + (header ? header.offsetHeight : 76) + 60;

    sections.forEach(function (section) {
      const sectionTop    = section.offsetTop;
      const sectionBottom = sectionTop + section.offsetHeight;
      const sectionId     = section.getAttribute('id');

      if (scrollPos >= sectionTop && scrollPos < sectionBottom) {
        navLinks.forEach(function (link) {
          link.classList.remove('active');
          if (link.getAttribute('href') === '#' + sectionId) {
            link.classList.add('active');
          }
        });
      }
    });
  }

  window.addEventListener('scroll', updateActiveNav, { passive: true });

  /* ── ACTIVE NAV LINK CSS ── */
  const activeNavStyle = document.createElement('style');
  activeNavStyle.textContent = `
    .nav-link.active {
      color: var(--color-dark);
    }
    .site-header:not(.scrolled) .nav-link.active {
      color: var(--color-white);
    }
    .nav-link.active::after {
      transform: scaleX(1);
    }
  `;
  document.head.appendChild(activeNavStyle);

  /* ── SERVICE CARD HOVER: STAGGER MICRO-ANIMATION ── */
  document.querySelectorAll('.service-card').forEach(function (card) {
    card.addEventListener('mouseenter', function () {
      this.style.willChange = 'transform, box-shadow';
    });

    card.addEventListener('mouseleave', function () {
      this.style.willChange = '';
    });
  });

  /* ── GALLERY: LIGHTBOX-STYLE FOCUS RING ── */
  document.querySelectorAll('.gallery-item').forEach(function (item) {
    item.setAttribute('tabindex', '0');
    item.setAttribute('role', 'img');

    item.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        // Simple focus visual feedback
        this.style.outline = '3px solid var(--color-primary)';
        this.style.outlineOffset = '3px';
        setTimeout(() => {
          this.style.outline = '';
          this.style.outlineOffset = '';
        }, 600);
      }
    });
  });

  /* ── LAZY LOAD FALLBACK for older browsers ── */
  if ('loading' in HTMLImageElement.prototype === false) {
    const lazyImages = document.querySelectorAll('img[loading="lazy"]');
    const imgObserver = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          const img = entry.target;
          if (img.dataset.src) {
            img.src = img.dataset.src;
          }
          img.classList.add('loaded');
          obs.unobserve(img);
        }
      });
    });
    lazyImages.forEach(function (img) {
      imgObserver.observe(img);
    });
  }

  /* ── PHONE LINK TRACKING (ANALYTICS-READY) ── */
  document.querySelectorAll('a[href^="tel:"]').forEach(function (link) {
    link.addEventListener('click', function () {
      // Ready for Google Analytics / GTM event:
      // gtag('event', 'click', { event_category: 'phone', event_label: this.href });
      if (window.console) {
        console.log('Phone CTA clicked:', this.href);
      }
    });
  });

  /* ── INIT COMPLETE ── */
  document.documentElement.classList.add('js-ready');

})();
