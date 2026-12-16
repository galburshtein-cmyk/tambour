/******/ (() => { // webpackBootstrap
var __webpack_exports__ = {};
/*!***************************!*\
  !*** ./global/js/main.js ***!
  \***************************/
document.addEventListener('DOMContentLoaded', function () {
  // Floating corner buttons hide once the footer scrolls into view
  var floatingBtns = [{
    el: document.querySelector('.whatsapp-float'),
    hiddenClass: 'whatsapp-float--hidden'
  }, {
    el: document.querySelector('.color-advisor-entry'),
    hiddenClass: 'color-advisor-entry--hidden'
  }].filter(function (btn) {
    return btn.el;
  });
  var siteFooter = document.querySelector('.site-footer');
  if (floatingBtns.length && siteFooter) {
    var footerObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        var isHidden = entry.isIntersecting;
        floatingBtns.forEach(function (_ref) {
          var el = _ref.el,
            hiddenClass = _ref.hiddenClass;
          el.classList.toggle(hiddenClass, isHidden);
          if (isHidden) {
            el.setAttribute('tabindex', '-1');
          } else {
            el.removeAttribute('tabindex');
          }
          el.setAttribute('aria-hidden', isHidden ? 'true' : 'false');
        });
      });
    }, {
      threshold: 0
    });
    footerObserver.observe(siteFooter);
  }
  var borders = document.querySelectorAll('.border');
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('active-stroke');
        observer.unobserve(entry.target);
      }
    });
  }, {
    root: null,
    rootMargin: '0px 0px -25% 0px',
    threshold: 0
  });
  borders.forEach(function (container) {
    observer.observe(container);
  });

  // Defense in depth: neighbor-square renders <button>s for the heart / order-sample
  // actions inside the wrapping <a class="neighbor-item"> link. Without an explicit
  // preventDefault, a click on a toolbar button (or its SVG / padding) bubbles up to
  // the <a> and the browser navigates to the hue page. wishlist-drawer.js installs
  // a jQuery-delegated guard for the same reason, but it depends on jQuery + the
  // drawer bundle loading without errors. This vanilla, sitewide guard runs even
  // when drawer JS is missing or fails, so a missed click does nothing instead of
  // wrongly navigating. It only cancels the default action — propagation continues,
  // so the drawer's specific heart/plus handlers still fire on real button clicks.
  //
  // Capture phase: runs before the event reaches the <a>, so navigation cannot start.
  // Use .neighbor-icons first (HTML div) then closest('button'): clicks on SVG
  // children inside a button fail closest('.neighbor-icons button') in some browsers.
  //
  // Only preventDefault for actual <button> clicks — not label/checkbox inside
  // .neighbor-icons (wishlist multi-select).
  document.addEventListener('click', function (e) {
    if (!e.target.closest) return;
    var inIcons = e.target.closest('.neighbor-icons');
    if (!inIcons) return;
    var isBtn = e.target.closest('button');
    if (isBtn) e.preventDefault();
  }, true);

  // Toolbar arrow-key navigation for .neighbor-icons and .icons-container toolbars.
  // ARIA toolbar pattern: Left/Right arrows move focus between buttons within the toolbar.
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    var toolbar = e.target.closest('[role="toolbar"]');
    if (!toolbar) return;
    var buttons = Array.from(toolbar.querySelectorAll('button:not([disabled])'));
    if (buttons.length < 2) return;
    var currentIndex = buttons.indexOf(e.target);
    if (currentIndex === -1) return;
    e.preventDefault();

    // In RTL layout: ArrowLeft moves to next (visually left), ArrowRight moves to previous (visually right)
    var nextIndex;
    if (e.key === 'ArrowLeft') {
      nextIndex = (currentIndex + 1) % buttons.length;
    } else {
      nextIndex = (currentIndex - 1 + buttons.length) % buttons.length;
    }
    buttons[nextIndex].focus();
  });
});
/******/ })()
;