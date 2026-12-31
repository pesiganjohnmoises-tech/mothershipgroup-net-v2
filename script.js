(() => {
  'use strict';

  const root = document.documentElement;
  const header = document.querySelector('.site-header');
  const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const supportsObserver = 'IntersectionObserver' in window;
  const motionOK = !reduceMotion && supportsObserver;

  /* ------------------------------------------------------------------
     Mobile menu
     ------------------------------------------------------------------ */
  const menuToggle = document.querySelector('.menu-toggle');
  const mobileNav = document.getElementById('mobile-nav');
  let menuOpen = false;

  const setMenu = (open, returnFocus) => {
    if (!menuToggle || !mobileNav) return;
    menuOpen = open;
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    mobileNav.setAttribute('aria-hidden', String(!open));
    mobileNav.classList.toggle('is-open', open);
    if (returnFocus) menuToggle.focus();
  };

  if (menuToggle && mobileNav) {
    menuToggle.addEventListener('click', (event) => {
      event.stopPropagation();
      setMenu(!menuOpen, false);
    });

    mobileNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setMenu(false, false));
    });

    document.addEventListener('click', (event) => {
      if (menuOpen && !mobileNav.contains(event.target) && !menuToggle.contains(event.target)) {
        setMenu(false, false);
      }
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && menuOpen) {
        setMenu(false, true);
      }
    });

    const desktop = window.matchMedia('(min-width: 941px)');
    const closeOnDesktop = (event) => {
      if (event.matches) setMenu(false, false);
    };

    if (desktop.addEventListener) {
      desktop.addEventListener('change', closeOnDesktop);
    } else if (desktop.addListener) {
      desktop.addListener(closeOnDesktop);
    }
  }

  /* ------------------------------------------------------------------
     Service ticker control
     ------------------------------------------------------------------ */
  const ticker = document.querySelector('.ticker');
  const tickerToggle = document.querySelector('.ticker__toggle');
  const tickerTrack = ticker ? ticker.querySelector('.ticker__track') : null;

  if (ticker && tickerToggle && !reduceMotion) {
    ticker.classList.add('is-controllable');
    tickerToggle.hidden = false;

    const setTickerLabel = (label) => tickerToggle.setAttribute('aria-label', label);

    tickerToggle.addEventListener('click', () => {
      if (ticker.classList.contains('is-finished')) {
        ticker.classList.remove('is-finished', 'is-paused');
        ticker.classList.add('is-replaying');
        void ticker.offsetWidth;
        ticker.classList.remove('is-replaying');
        setTickerLabel('Pause service ticker');
        return;
      }

      const paused = ticker.classList.toggle('is-paused');
      setTickerLabel(paused ? 'Play service ticker' : 'Pause service ticker');
    });

    if (tickerTrack) {
      tickerTrack.addEventListener('animationend', (event) => {
        if (event.animationName !== 'ticker-scroll') return;
        ticker.classList.remove('is-paused');
        ticker.classList.add('is-finished');
        setTickerLabel('Replay service ticker');
      });
    }
  }

  /* ------------------------------------------------------------------
     Pause continuous animations while they are off-screen
     ------------------------------------------------------------------ */
  const hero = document.querySelector('.hero');
  const visibilityTargets = [hero, ticker].filter(Boolean);

  if (supportsObserver && !reduceMotion && visibilityTargets.length) {
    const visibilityObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        entry.target.classList.toggle('is-offscreen', !entry.isIntersecting);
      });
    }, { threshold: 0.01 });

    visibilityTargets.forEach((target) => visibilityObserver.observe(target));
  }

  /* ------------------------------------------------------------------
     Header state + active nav link
     ------------------------------------------------------------------ */
  const navLinks = Array.from(document.querySelectorAll('.nav__link'));
  const navSections = navLinks
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  let scrollTicking = false;

  const updateOnScroll = () => {
    scrollTicking = false;
    const y = window.scrollY || window.pageYOffset || 0;

    if (header) {
      header.classList.toggle('is-scrolled', y > 12);
    }

    if (!navSections.length) return;

    const line = (header ? header.offsetHeight : 0) + 150;
    let currentId = '';

    for (const section of navSections) {
      if (section.getBoundingClientRect().top <= line) {
        currentId = section.id;
      }
    }

    navLinks.forEach((link) => {
      const active = currentId !== '' && link.getAttribute('href') === `#${currentId}`;
      link.classList.toggle('is-active', active);
      if (active) {
        link.setAttribute('aria-current', 'location');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  };

  const requestScrollUpdate = () => {
    if (scrollTicking) return;
    scrollTicking = true;
    window.requestAnimationFrame(updateOnScroll);
  };

  window.addEventListener('scroll', requestScrollUpdate, { passive: true });
  window.addEventListener('resize', requestScrollUpdate, { passive: true });
  updateOnScroll();

  /* ------------------------------------------------------------------
     Services — tab switcher
     ------------------------------------------------------------------ */
  const switcher = document.querySelector('[data-service-switcher]');

  if (switcher) {
    const tabs = Array.from(switcher.querySelectorAll('[data-service-tab]'));
    const panels = Array.from(switcher.querySelectorAll('[data-service-panel]'));

    const selectTab = (index, moveFocus) => {
      tabs.forEach((tab, i) => {
        const selected = i === index;
        tab.setAttribute('aria-selected', String(selected));
        tab.tabIndex = selected ? 0 : -1;
        if (moveFocus && selected) tab.focus();
      });

      panels.forEach((panel, i) => {
        panel.hidden = i !== index;
      });
    };

    tabs.forEach((tab, i) => {
      tab.addEventListener('click', () => selectTab(i, false));

      tab.addEventListener('keydown', (event) => {
        let next = null;

        switch (event.key) {
          case 'ArrowRight':
          case 'ArrowDown':
            next = (i + 1) % tabs.length;
            break;
          case 'ArrowLeft':
          case 'ArrowUp':
            next = (i - 1 + tabs.length) % tabs.length;
            break;
          case 'Home':
            next = 0;
            break;
          case 'End':
            next = tabs.length - 1;
            break;
          default:
            return;
        }

        event.preventDefault();
        selectTab(next, true);
      });
    });

    const startIndex = tabs.findIndex((tab) => tab.getAttribute('aria-selected') === 'true');
    selectTab(startIndex === -1 ? 0 : startIndex, false);
  }

  /* ------------------------------------------------------------------
     Process — sticky scroll story
     ------------------------------------------------------------------ */
  const process = document.querySelector('[data-process]');

  if (process) {
    const steps = Array.from(process.querySelectorAll('[data-step]'));
    const nodes = Array.from(process.querySelectorAll('[data-node]'));
    const stopLabels = Array.from(process.querySelectorAll('[data-stop-label]'));
    const stageIcons = Array.from(process.querySelectorAll('[data-stage-icon]'));
    const routePath = process.querySelector('[data-tracker-path]');
    const dot = process.querySelector('[data-dot]');
    const fill = process.querySelector('[data-fill]');
    const stageLabel = process.querySelector('[data-stage-label]');
    const manifest = process.querySelector('[data-manifest]');

    let stopLengths = [];

    if (routePath && typeof routePath.getTotalLength === 'function') {
      const total = routePath.getTotalLength();
      const samples = 240;

      stopLengths = nodes.map((node) => {
        const nx = Number(node.getAttribute('cx'));
        const ny = Number(node.getAttribute('cy'));
        let bestLength = 0;
        let bestDistance = Infinity;

        for (let i = 0; i <= samples; i += 1) {
          const length = (total * i) / samples;
          const point = routePath.getPointAtLength(length);
          const dx = point.x - nx;
          const dy = point.y - ny;
          const distance = dx * dx + dy * dy;
          if (distance < bestDistance) {
            bestDistance = distance;
            bestLength = length;
          }
        }

        return bestLength;
      });
    }

    const setActive = (index) => {
      const step = steps[index];
      if (!step) return;

      steps.forEach((item, i) => {
        const active = i === index;
        item.classList.toggle('is-active', active);
        if (active) {
          item.setAttribute('aria-current', 'step');
        } else {
          item.removeAttribute('aria-current');
        }
      });

      nodes.forEach((node, i) => {
        node.classList.toggle('is-active', i === index);
        node.classList.toggle('is-past', i < index);
      });

      stopLabels.forEach((label, i) => {
        label.classList.toggle('is-active', i === index);
      });

      stageIcons.forEach((icon, i) => {
        icon.hidden = i !== index;
      });

      if (stageLabel) stageLabel.textContent = step.dataset.stage || '';
      if (manifest) manifest.textContent = step.dataset.manifest || '';
      if (fill) fill.style.width = `${((index + 1) / steps.length) * 100}%`;

      if (dot && routePath && stopLengths[index] != null) {
        const point = routePath.getPointAtLength(stopLengths[index]);
        dot.style.transform = `translate(${point.x}px, ${point.y}px)`;
      }
    };

    setActive(0);

    if (supportsObserver && steps.length) {
      const stepObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const index = steps.indexOf(entry.target);
          if (index !== -1) setActive(index);
        });
      }, {
        rootMargin: '-60% 0px -34% 0px',
        threshold: 0,
      });

      steps.forEach((step) => stepObserver.observe(step));
    }
  }

  /* ------------------------------------------------------------------
     Scroll reveals
     ------------------------------------------------------------------ */
  if (motionOK) {
    root.classList.add('motion-ready');

    const revealItems = document.querySelectorAll('.reveal');

    if (revealItems.length) {
      const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        });
      }, {
        threshold: 0.15,
        rootMargin: '0px 0px -8% 0px',
      });

      revealItems.forEach((item) => revealObserver.observe(item));
    }
  }
})();
