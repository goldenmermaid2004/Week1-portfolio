/* ==========================================================================
   navigation.js — Header, mobile menu, active link highlighting, theme toggle
   ========================================================================== */
(function () {
    'use strict';

    const header = document.getElementById('site-header');
    const burger = document.getElementById('burger');
    const navLinks = document.getElementById('nav-links');
    const links = document.querySelectorAll('.nav-link');
    const themeToggle = document.getElementById('theme-toggle');

    /* ---------- Sticky header background on scroll ---------- */
    const onScrollHeader = () => {
        header.classList.toggle('is-scrolled', window.scrollY > 20);
    };
    window.addEventListener('scroll', onScrollHeader, { passive: true });
    onScrollHeader();

    /* ---------- Mobile hamburger menu ---------- */
    function toggleMenu(forceClose) {
        const isOpen = forceClose === true ? false : !navLinks.classList.contains('is-open');
        navLinks.classList.toggle('is-open', isOpen);
        burger.classList.toggle('is-open', isOpen);
        document.body.classList.toggle('nav-open', isOpen);
        burger.setAttribute('aria-expanded', String(isOpen));
        burger.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
    }

    burger.addEventListener('click', () => toggleMenu());

    // Close the menu when a link is chosen or Escape is pressed
    links.forEach((link) => link.addEventListener('click', () => toggleMenu(true)));

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && navLinks.classList.contains('is-open')) {
            toggleMenu(true);
            burger.focus();
        }
    });

    /* ---------- Active link highlighting (scroll spy) ---------- */
    const sections = document.querySelectorAll('main section[id], section#hero');

    const spy = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;
                const id = entry.target.id;
                links.forEach((link) => {
                    link.classList.toggle('active', link.dataset.section === id);
                });
            });
        },
        { rootMargin: '-40% 0px -55% 0px' }
    );

    sections.forEach((section) => spy.observe(section));

    /* ---------- Theme toggle (persisted in localStorage) ---------- */
    const THEME_KEY = 'portfolio-theme';

    function applyTheme(theme) {
        document.documentElement.setAttribute('data-theme', theme);
        themeToggle.setAttribute('aria-pressed', String(theme === 'light'));
    }

    const saved = localStorage.getItem(THEME_KEY);
    if (saved) {
        applyTheme(saved);
    } else if (window.matchMedia('(prefers-color-scheme: light)').matches) {
        applyTheme('light');
    } else {
        applyTheme('dark');
    }

    themeToggle.addEventListener('click', () => {
        const next = document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
        applyTheme(next);
        localStorage.setItem(THEME_KEY, next);
    });
})();
