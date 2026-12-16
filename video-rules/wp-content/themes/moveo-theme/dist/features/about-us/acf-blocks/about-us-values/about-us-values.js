/******/ (() => { // webpackBootstrap
var __webpack_exports__ = {};
/*!*************************************************************************!*\
  !*** ./features/about-us/acf-blocks/about-us-values/about-us-values.js ***!
  \*************************************************************************/
jQuery(document).ready(function ($) {
  // Desktop: expand/collapse on click or Enter/Space only (not on hover/focus)
  $(document).on('click keydown', '.about-us-social-values .value-item[role="button"]', function (e) {
    if (e.type === 'keydown' && e.key !== 'Enter' && e.key !== ' ') return;
    if (e.type === 'keydown') e.preventDefault();
    var $item = $(this);
    var isExpanded = $item.hasClass('is-expanded');

    // Per the accessibility audit: no aria-expanded anywhere — the cards are plain
    // buttons, not disclosures, and the expanded/collapsed announcement was flagged
    // as noise. Activation only toggles the visual is-expanded class; AT already
    // reads the description via aria-describedby the moment the card is focused.
    //
    // The description is deliberately NOT toggled with aria-hidden: it is the target
    // of aria-describedby, so hiding it suppressed the very readout we want, and the
    // CSS reveals it on :hover/:focus too — any hidden state we set here would be
    // wrong whenever the card is merely focused rather than activated.
    $('.about-us-social-values .value-item').removeClass('is-expanded');
    if (!isExpanded) {
      $item.addClass('is-expanded');
    }
  });

  // Mobile accordion: sync aria-hidden with checkbox state
  function syncAccordionAria($checkbox) {
    var isChecked = $checkbox.prop('checked');
    var contentId = $checkbox.attr('aria-controls');
    var $content = contentId ? $('#' + contentId) : $checkbox.siblings('.accordion-content');
    $content.attr('aria-hidden', isChecked ? 'false' : 'true');
  }

  // Set initial state
  $('.about-us-social-responsibility .accordion-item input[type="checkbox"]').each(function () {
    syncAccordionAria($(this));
  });

  // Update on change
  $(document).on('change', '.about-us-social-responsibility .accordion-item input[type="checkbox"]', function () {
    syncAccordionAria($(this));
  });
});
/******/ })()
;