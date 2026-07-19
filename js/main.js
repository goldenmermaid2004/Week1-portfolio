/* ==========================================================================
   main.js — Typewriter, scroll reveal, counters, skill bars, tilt card,
   scroll progress, back-to-top, contact form validation
   ========================================================================== */
(function () {
    'use strict';

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    /* ---------- Typewriter effect in the hero ---------- */
    const typewriterEl = document.getElementById('typewriter');
    const phrases = [
        'AI/ML Engineer',
        'Full-Stack Developer',
        'C++ & Python Programmer',
        'Problem Solver',
        'React Enthusiast'
    ];

    if (typewriterEl) {
        if (prefersReducedMotion) {
            typewriterEl.textContent = phrases[0];
        } else {
            let phraseIndex = 0;
            let charIndex = 0;
            let deleting = false;

            (function type() {
                const phrase = phrases[phraseIndex];
                charIndex += deleting ? -1 : 1;
                typewriterEl.textContent = phrase.slice(0, charIndex);

                let delay = deleting ? 40 : 85;
                if (!deleting && charIndex === phrase.length) {
                    delay = 1800; // pause at full word
                    deleting = true;
                } else if (deleting && charIndex === 0) {
                    deleting = false;
                    phraseIndex = (phraseIndex + 1) % phrases.length;
                    delay = 350;
                }
                setTimeout(type, delay);
            })();
        }
    }

    /* ---------- Scroll reveal ---------- */
    const revealEls = document.querySelectorAll('.reveal');

    const revealObserver = new IntersectionObserver(
        (entries, observer) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.12 }
    );

    revealEls.forEach((el) => revealObserver.observe(el));

    /* ---------- Animated stat counters ---------- */
    const counters = document.querySelectorAll('.stat-number[data-count]');

    function animateCount(el) {
        const target = parseInt(el.dataset.count, 10);
        if (prefersReducedMotion) {
            el.textContent = target;
            return;
        }
        const duration = 1600;
        const start = performance.now();

        (function frame(now) {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
            el.textContent = Math.round(eased * target);
            if (progress < 1) requestAnimationFrame(frame);
        })(performance.now());
    }

    const counterObserver = new IntersectionObserver(
        (entries, observer) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    animateCount(entry.target);
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.6 }
    );

    counters.forEach((el) => counterObserver.observe(el));

    /* ---------- Skill bar fill on scroll ---------- */
    const skillFills = document.querySelectorAll('.skill-bar__fill[data-level]');

    const skillObserver = new IntersectionObserver(
        (entries, observer) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.style.width = entry.target.dataset.level + '%';
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.4 }
    );

    skillFills.forEach((el) => skillObserver.observe(el));

    /* ---------- 3D tilt on hero code card ---------- */
    const tiltCard = document.getElementById('tilt-card');

    if (tiltCard && !prefersReducedMotion && window.matchMedia('(hover: hover)').matches) {
        const MAX_TILT = 10;

        tiltCard.addEventListener('mousemove', (e) => {
            const rect = tiltCard.getBoundingClientRect();
            const x = (e.clientX - rect.left) / rect.width - 0.5;
            const y = (e.clientY - rect.top) / rect.height - 0.5;
            tiltCard.style.transform =
                'perspective(900px) rotateY(' + (x * MAX_TILT).toFixed(2) + 'deg)' +
                ' rotateX(' + (-y * MAX_TILT).toFixed(2) + 'deg)';
        });

        tiltCard.addEventListener('mouseleave', () => {
            tiltCard.style.transform = 'perspective(900px) rotateY(0deg) rotateX(0deg)';
        });
    }

    /* ---------- Scroll progress bar + back-to-top ---------- */
    const progressBar = document.getElementById('scroll-progress-bar');
    const backToTop = document.getElementById('back-to-top');

    window.addEventListener('scroll', () => {
        const scrollable = document.documentElement.scrollHeight - window.innerHeight;
        const scrolled = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
        if (progressBar) progressBar.style.width = scrolled + '%';
        if (backToTop) backToTop.classList.toggle('is-visible', window.scrollY > 500);
    }, { passive: true });

    if (backToTop) {
        backToTop.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
        });
    }

    /* ---------- Footer year ---------- */
    const yearEl = document.getElementById('year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    /* ---------- Contact form validation ---------- */
    const form = document.getElementById('contact-form');

    if (form) {
        const status = document.getElementById('form-status');
        const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

        const validators = {
            name: (value) => {
                if (!value.trim()) return 'Please enter your name.';
                if (value.trim().length < 2) return 'Name must be at least 2 characters.';
                return '';
            },
            email: (value) => {
                if (!value.trim()) return 'Please enter your email address.';
                if (!EMAIL_RE.test(value.trim())) return 'Please enter a valid email address.';
                return '';
            },
            subject: () => '',
            message: (value) => {
                if (!value.trim()) return 'Please enter a message.';
                if (value.trim().length < 10) return 'Message must be at least 10 characters.';
                return '';
            }
        };

        function validateField(field) {
            const validate = validators[field.name];
            if (!validate) return true;
            const message = validate(field.value);
            const errorEl = document.getElementById(field.id + '-error');
            field.classList.toggle('is-invalid', Boolean(message));
            field.setAttribute('aria-invalid', message ? 'true' : 'false');
            if (errorEl) errorEl.textContent = message;
            return !message;
        }

        // Validate as the user leaves a field, and clear errors while typing
        form.querySelectorAll('input, textarea').forEach((field) => {
            field.addEventListener('blur', () => validateField(field));
            field.addEventListener('input', () => {
                if (field.classList.contains('is-invalid')) validateField(field);
            });
        });

        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const fields = Array.from(form.querySelectorAll('input, textarea'));
            const allValid = fields.map((f) => validateField(f)).every(Boolean);

            if (!allValid) {
                status.textContent = 'Please fix the errors above and try again.';
                status.className = 'form-status error';
                const firstInvalid = form.querySelector('.is-invalid');
                if (firstInvalid) firstInvalid.focus();
                return;
            }

            // No backend in this project — simulate a successful send
            status.textContent = 'Thanks, ' + form.name.value.trim().split(' ')[0] +
                '! Your message has been validated successfully. (Demo form — connect a backend or a service like Formspree to actually send it.)';
            status.className = 'form-status success';
            form.reset();
            fields.forEach((f) => {
                f.classList.remove('is-invalid');
                f.removeAttribute('aria-invalid');
            });
        });
    }
})();
