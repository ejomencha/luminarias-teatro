/* ============================================
   Curtain Animation Controller
   ============================================ */

(function () {
    'use strict';

    var overlay = document.getElementById('curtain-overlay');
    if (!overlay) return;

    var body = document.body;
    var hero = document.querySelector('.hero');

    // Lock scroll while curtain is closed
    body.style.overflow = 'hidden';

    // Check for reduced motion preference
    var prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
        // Skip animation entirely
        overlay.classList.add('curtain-done');
        body.style.overflow = '';
        if (hero) hero.classList.add('hero--revealed');
        return;
    }

    // Dramatic pause, then open curtains
    setTimeout(function () {
        overlay.classList.add('curtain-open');

        // Listen for the transition end on one panel
        var leftPanel = overlay.querySelector('.curtain-panel--left');
        if (leftPanel) {
            leftPanel.addEventListener('transitionend', function onEnd(e) {
                if (e.propertyName !== 'transform') return;
                leftPanel.removeEventListener('transitionend', onEnd);

                // Remove overlay from flow
                overlay.style.pointerEvents = 'none';
                body.style.overflow = '';

                // Trigger hero content reveal
                if (hero) {
                    hero.classList.add('hero--revealed');
                }

                // Dispatch custom event for other scripts
                document.dispatchEvent(new CustomEvent('curtainOpened'));

                // Fully remove overlay after a moment
                setTimeout(function () {
                    overlay.classList.add('curtain-done');
                }, 500);
            });
        }
    }, 1500);
})();
