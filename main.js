document.addEventListener('DOMContentLoaded', () => {

    // NOTE: The mobile hamburger is now handled purely by CSS
    // (see .nav-toggle / .nav-toggle-label in styles.css).
    // The old JS-created hamburger has been removed to avoid duplicates.
    // The CSS hamburger works with or without JavaScript.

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
    // SCROLL REVEAL ANIMATION
    // =========================================================
    const revealElements = document.querySelectorAll(
        '.pillar-card, .section-header, .grid-2, .pillar-vision-card'
    );

    // Skip reveal if user prefers reduced motion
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
        revealOnScroll(); // Trigger once on load
    }

    // =========================================================
    // SMOOTH SCROLL FOR IN-PAGE ANCHOR LINKS
    // (already handled by CSS `scroll-behavior: smooth`,
    //  but this helps older browsers.)
    // =========================================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#' || targetId.length < 2) return;
            const target = document.querySelector(targetId);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                // Close mobile menu after clicking a nav link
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
                // Only close if the link is not the dropdown parent
                if (!link.parentElement.classList.contains('dropdown')) {
                    navToggle.checked = false;
                }
            });
        });
    }

});
