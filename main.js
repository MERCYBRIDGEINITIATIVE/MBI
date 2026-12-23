document.addEventListener('DOMContentLoaded', () => {

    // NOTE: The mobile hamburger is handled purely by CSS
    // (see .nav-toggle / .nav-toggle-label in styles.css).
    // The old JS-created hamburger has been removed to avoid duplicates.

    // =========================================================
    // GLASSMORPHISM SCROLL EFFECT ON NAVBAR
    // =========================================================
    const header = document.querySelector('.navbar');
    if (header) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                header.style.background = 'rgba(255, 255, 255, 0.95)';
                header.style.boxShadow = '0 4px 20px rgba(0,0,0,0.1)';
            } else {
                header.style.background = 'var(--glass-bg)';
                header.style.boxShadow = 'var(--glass-shadow)';
            }
        });
    }

    // =========================================================
    // FIX: HIDE ANY LEFTOVER HAMBURGER BUTTON ON DESKTOP
    // (in case an old menu button is still being injected)
    // =========================================================
    const strayMenuBtns = document.querySelectorAll('.navbar .container > div[style*="cursor"]');
    strayMenuBtns.forEach(btn => {
        if (!btn.classList.contains('nav-brand') && !btn.classList.contains('nav-links')) {
            btn.style.display = 'none';
        }
    });

    // =========================================================
    // FIX: FORCE-HIDE DROPDOWN MENU ON DESKTOP UNLESS HOVERED
    // (prevents the menu items from rendering inline in the navbar)
    // =========================================================
    const dropdowns = document.querySelectorAll('.nav-links .dropdown');
    const isMobile = () => window.matchMedia('(max-width: 900px)').matches;

    dropdowns.forEach(dropdown => {
        const menu = dropdown.querySelector('.dropdown-menu');
        const trigger = dropdown.querySelector('a');

        if (!menu || !trigger) return;

        // Ensure menu starts hidden on desktop
        if (!isMobile()) {
            menu.style.display = '';
        }

        // Toggle on click (works for keyboard/touch, doesn't interfere with hover)
        trigger.addEventListener('click', function (e) {
            if (isMobile()) {
                // On mobile, dropdown items are always shown inline — let the link navigate
                return;
            }
            // On desktop, allow navigation OR toggle — only prevent if menu closed
            // Hover already opens it, so click just navigates normally.
        });
    });

    // Close desktop dropdown when clicking outside
    document.addEventListener('click', function (e) {
        if (isMobile()) return;
        dropdowns.forEach(dropdown => {
            if (!dropdown.contains(e.target)) {
                dropdown.classList.remove('open');
            }
        });
    });

    // Close dropdown on Escape
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') {
            dropdowns.forEach(dropdown => dropdown.classList.remove('open'));
            const navToggle = document.getElementById('nav-toggle');
            if (navToggle) navToggle.checked = false;
        }
    });

    // =========================================================
    // SCROLL REVEAL ANIMATION
    // =========================================================
    const revealElements = document.querySelectorAll(
        '.pillar-card, .section-header, .grid-2, .pillar-vision-card'
    );

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!prefersReducedMotion && revealElements.length) {
        revealElements.forEach(el => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(30px)';
            el.style.transition = 'all 0.6s ease-out';
        });

        const revealOnScroll = () => {
            const windowHeight = window.innerHeight;
            revealElements.forEach(el => {
                if (el.getBoundingClientRect().top < windowHeight - 100) {
                    el.style.opacity = '1';
                    el.style.transform = 'translateY(0)';
                }
            });
        };

        window.addEventListener('scroll', revealOnScroll);
        revealOnScroll();
    }

    // =========================================================
    // SMOOTH SCROLL FOR IN-PAGE ANCHOR LINKS
    // =========================================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#' || targetId.length < 2) return;
            const target = document.querySelector(targetId);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                const navToggle = document.getElementById('nav-toggle');
                if (navToggle) navToggle.checked = false;
            }
        });
    });

    // =========================================================
    // AUTO-CLOSE MOBILE MENU WHEN A NAV LINK IS CLICKED
    // =========================================================
    const navToggle = document.getElementById('nav-toggle');
    if (navToggle) {
        document.querySelectorAll('.nav-links a').forEach(link => {
            link.addEventListener('click', () => {
                if (!link.parentElement.classList.contains('dropdown')) {
                    navToggle.checked = false;
                }
            });
        });
    }

    // =========================================================
    // CLOSE MOBILE MENU WHEN CLICKING OUTSIDE THE NAVBAR
    // =========================================================
    if (navToggle) {
        document.addEventListener('click', function (e) {
            const navbar = document.querySelector('.navbar');
            if (!navbar) return;
            if (!navbar.contains(e.target)) {
                navToggle.checked = false;
            }
        });
    }

    // =========================================================
    // RESET MOBILE MENU STATE ON RESIZE TO DESKTOP
    // =========================================================
    window.addEventListener('resize', () => {
        if (!isMobile()) {
            const navToggle = document.getElementById('nav-toggle');
            if (navToggle) navToggle.checked = false;
        }
    });

});
