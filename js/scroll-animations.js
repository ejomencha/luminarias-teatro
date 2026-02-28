/* ============================================
   Scroll Animations - Intersection Observer
   ============================================ */

(function () {
    'use strict';

    // Set delay CSS custom property from data attribute
    var animatedElements = document.querySelectorAll('[data-animate]');
    animatedElements.forEach(function (el) {
        var delay = el.getAttribute('data-animate-delay');
        if (delay) {
            el.style.setProperty('--animate-delay', delay + 's');
        }
    });

    // Create observer
    var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Unobserve after revealing (one-time animation)
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.12,
        rootMargin: '0px 0px -50px 0px'
    });

    // Observe all animated elements
    animatedElements.forEach(function (el) {
        observer.observe(el);
    });
})();
