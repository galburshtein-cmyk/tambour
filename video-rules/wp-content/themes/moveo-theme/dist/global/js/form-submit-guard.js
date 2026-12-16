/******/ (() => { // webpackBootstrap
var __webpack_exports__ = {};
/*!****************************************!*\
  !*** ./global/js/form-submit-guard.js ***!
  \****************************************/
/**
 * Global form-submit guard
 *
 * Disables submit buttons on the first click so users can't fire the same form
 * (and the same AJAX / page POST) twice. Covers every <form> on the site by
 * listening on the document in the capture phase, then auto-recovers after a
 * timeout so a stuck or failed submission doesn't permanently lock the button.
 *
 * Opt-out: add `data-no-disable-on-submit` to a form, or include it in the
 * SKIP_FORM_SELECTOR below.
 *
 * Skipped intentionally:
 *   - WooCommerce checkout (form.checkout / .woocommerce-checkout) — Block
 *     Checkout has its own internal double-submit protection; ours would conflict.
 *   - Block / classic editor forms (admin context — this file only loads on the
 *     frontend so admin is implicitly skipped).
 *
 * Re-enable hooks:
 *   - Auto-recover after AUTO_RECOVER_MS (safety net).
 *   - Dispatching `tambour:form-submit-complete` on a form (bubbling) re-enables
 *     its submit buttons immediately. AJAX-driven forms (auth, contact, career,
 *     donation, academy) can fire this in their success/error handlers to give
 *     users a snappier retry experience.
 *   - HTML5 `invalid` events also clear the disabled state, in case some JS-only
 *     validation flow incorrectly let a submit event through before failing.
 */
(function () {
  'use strict';

  var SKIP_FORM_SELECTOR = '.checkout, .woocommerce-checkout, [data-no-disable-on-submit]';
  var AUTO_RECOVER_MS = 15000;
  function getSubmitButtons(form) {
    if (!form) return [];
    var formId = form.id;
    var buttons = Array.prototype.slice.call(form.querySelectorAll('button[type="submit"], input[type="submit"]'));

    // Pick up submit buttons that are OUTSIDE the form and bound via form="<id>".
    // The auth modal uses this pattern: <button type="submit" form="auth-form-input">.
    if (formId) {
      var external = document.querySelectorAll('button[form="' + formId + '"][type="submit"], input[form="' + formId + '"][type="submit"]');
      Array.prototype.forEach.call(external, function (btn) {
        if (buttons.indexOf(btn) === -1) buttons.push(btn);
      });
    }
    return buttons;
  }
  function disableButton(btn) {
    if (!btn || btn.disabled) return;
    btn.disabled = true;
    btn.setAttribute('aria-busy', 'true');
    btn.dataset.tambourAutoDisabled = '1';

    // Safety net: if AJAX silently fails or the navigation never starts, the
    // button reopens after AUTO_RECOVER_MS rather than staying locked forever.
    setTimeout(function () {
      reenableIfAutoDisabled(btn);
    }, AUTO_RECOVER_MS);
  }
  function reenableIfAutoDisabled(btn) {
    if (btn && btn.dataset.tambourAutoDisabled === '1') {
      btn.disabled = false;
      btn.removeAttribute('aria-busy');
      delete btn.dataset.tambourAutoDisabled;
    }
  }

  // Capture-phase submit listener so we fire BEFORE any form-specific listener
  // that might call stopPropagation. Native HTML5-invalid forms never reach
  // here, so we don't disable on failed-validation clicks.
  document.addEventListener('submit', function (e) {
    var form = e.target;
    if (!(form instanceof HTMLFormElement)) return;
    if (form.matches && form.matches(SKIP_FORM_SELECTOR)) return;
    getSubmitButtons(form).forEach(disableButton);
  }, true);

  // Forms can dispatch this when their AJAX call completes (success or error)
  // to allow an immediate retry. Bubbles, so listen on document.
  document.addEventListener('tambour:form-submit-complete', function (e) {
    var form = e.target instanceof HTMLFormElement ? e.target : null;
    if (!form) return;
    getSubmitButtons(form).forEach(reenableIfAutoDisabled);
  });

  // If a field fires `invalid` (HTML5 constraint validation), the submission
  // didn't actually proceed — release any button we already disabled.
  document.addEventListener('invalid', function (e) {
    var field = e.target;
    if (!field || !field.form) return;
    getSubmitButtons(field.form).forEach(reenableIfAutoDisabled);
  }, true);
})();
/******/ })()
;