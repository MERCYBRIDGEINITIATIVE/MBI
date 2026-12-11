document.addEventListener('DOMContentLoaded', () => {
    // Mobile Menu Setup
    const navbar = document.querySelector('.navbar .container');
    const navLinks = document.querySelector('.nav-links');
    const menuBtn = document.createElement('div');
    
    menuBtn.innerHTML = '<i class="fas fa-bars"></i>';
    menuBtn.style.cssText = 'display:none; font-size: 1.5rem; cursor: pointer; color: var(--primary-green);';
    navbar.appendChild(menuBtn);

    // Toggle Mobile Menu
    menuBtn.addEventListener('click', () => {
        if (navLinks.style.display === 'flex') {
            navLinks.style.display = 'none';
        } else {
            navLinks.style.display = 'flex';
            navLinks.style.flexDirection = 'column';
            navLinks.style.position = 'absolute';
            navLinks.style.top = '100%';
            navLinks.style.left = '0';
            navLinks.style.width = '100%';
            navLinks.style.background = 'var(--white)';
            navLinks.style.padding = '20px';
            navLinks.style.boxShadow = '0 10px 15px rgba(0,0,0,0.1)';
        }
    });

    // Handle Screen Resize
    const handleResize = () => {
        if (window.innerWidth <= 768) {
            menuBtn.style.display = 'block';
        } else {
            menuBtn.style.display = 'none';
            navLinks.style.display = 'flex';
            navLinks.style.flexDirection = 'row';
            navLinks.style.position = 'static';
            navLinks.style.boxShadow = 'none';
            navLinks.style.padding = '0';
            navLinks.style.background = 'transparent';
        }
    };
    window.addEventListener('resize', handleResize);
    handleResize();

    // Glassmorphism Scroll Effect
    const header = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.style.background = 'rgba(255, 255, 255, 0.95)';
            header.style.boxShadow = '0 4px 20px rgba(0,0,0,0.1)';
        } else {
            header.style.background = 'var(--glass-bg)';
            header.style.boxShadow = 'var(--glass-shadow)';
        }
    });

    // Scroll Reveal Animation
    const revealElements = document.querySelectorAll('.pillar-card, .section-header, .grid-2');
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
});