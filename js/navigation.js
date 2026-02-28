/* ============================================
   Navigation - Scroll, menu, active tracking
   ============================================ */

(function () {
    'use strict';

    var nav = document.getElementById('nav');
    var hamburger = document.getElementById('nav-hamburger');
    var menu = document.getElementById('nav-menu');
    var navLinks = document.querySelectorAll('.nav__link');
    var sections = document.querySelectorAll('section[id]');

    // --- Smooth scroll for anchor links ---
    document.querySelectorAll('a[href^="#"]').forEach(function (link) {
        link.addEventListener('click', function (e) {
            var targetId = this.getAttribute('href');
            if (targetId === '#') return;
            var target = document.querySelector(targetId);
            if (!target) return;

            e.preventDefault();

            // Close mobile menu if open
            if (menu.classList.contains('nav__menu--open')) {
                closeMobileMenu();
            }

            var offset = nav.offsetHeight;
            var targetPosition = target.getBoundingClientRect().top + window.pageYOffset - offset;

            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        });
    });

    // --- Nav background on scroll ---
    var heroHeight = 0;
    var heroEl = document.getElementById('hero');
    if (heroEl) {
        heroHeight = heroEl.offsetHeight;
    }

    function updateNavBackground() {
        if (window.scrollY > 80) {
            nav.classList.add('nav--scrolled');
        } else {
            nav.classList.remove('nav--scrolled');
        }
    }

    window.addEventListener('scroll', updateNavBackground, { passive: true });
    updateNavBackground();

    // --- Scroll spy: active section tracking ---
    var sectionObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                var id = entry.target.getAttribute('id');
                navLinks.forEach(function (link) {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === '#' + id) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, {
        threshold: 0.2,
        rootMargin: '-' + (nav.offsetHeight || 70) + 'px 0px -50% 0px'
    });

    sections.forEach(function (section) {
        sectionObserver.observe(section);
    });

    // --- Mobile hamburger menu ---
    function closeMobileMenu() {
        hamburger.classList.remove('active');
        hamburger.setAttribute('aria-expanded', 'false');
        menu.classList.remove('nav__menu--open');
        document.body.style.overflow = '';
    }

    function openMobileMenu() {
        hamburger.classList.add('active');
        hamburger.setAttribute('aria-expanded', 'true');
        menu.classList.add('nav__menu--open');
        document.body.style.overflow = 'hidden';
    }

    if (hamburger) {
        hamburger.addEventListener('click', function () {
            if (menu.classList.contains('nav__menu--open')) {
                closeMobileMenu();
            } else {
                openMobileMenu();
            }
        });
    }

    // Close menu on escape
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && menu.classList.contains('nav__menu--open')) {
            closeMobileMenu();
        }
    });

    // --- Lightbox (Gallery) ---
    var lightbox = document.getElementById('lightbox');
    var lightboxImage = document.getElementById('lightbox-image');
    var galleryItems = document.querySelectorAll('.gallery__item');

    if (lightbox && lightboxImage) {
        galleryItems.forEach(function (item) {
            item.addEventListener('click', function () {
                var img = this.querySelector('img');
                if (!img) return;
                lightboxImage.src = img.src;
                lightboxImage.alt = img.alt;
                lightbox.classList.add('active');
                lightbox.setAttribute('aria-hidden', 'false');
                document.body.style.overflow = 'hidden';
            });
        });

        // Close lightbox
        lightbox.addEventListener('click', function (e) {
            if (e.target === lightbox || e.target.classList.contains('lightbox__close')) {
                closeLightbox();
            }
        });

        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape' && lightbox.classList.contains('active')) {
                closeLightbox();
            }
        });

        function closeLightbox() {
            lightbox.classList.remove('active');
            lightbox.setAttribute('aria-hidden', 'true');
            document.body.style.overflow = '';
        }
    }
})();
