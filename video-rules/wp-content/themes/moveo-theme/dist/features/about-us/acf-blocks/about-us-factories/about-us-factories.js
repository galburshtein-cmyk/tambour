/******/ (() => { // webpackBootstrap
var __webpack_exports__ = {};
/*!*******************************************************************************!*\
  !*** ./features/about-us/acf-blocks/about-us-factories/about-us-factories.js ***!
  \*******************************************************************************/
jQuery(document).ready(function ($) {
  // Desktop tabs functionality
  $(document).on('click', '.factory-tab', function () {
    var target = $(this).data('target');
    var $clickedButton = $(this);
    $('.factory-content').removeClass('active');
    var $activeContent = $('.factory-content[data-content="' + target + '"]');
    $activeContent.addClass('active');
    var $allButtons = $activeContent.find('.factory-tab');
    $allButtons.each(function () {
      var buttonTarget = $(this).data('target');
      if (buttonTarget === target) {
        $(this).detach();
        $activeContent.find('.factories-buttons-top').empty().append($(this));
      } else {
        $(this).detach();
        $activeContent.find('.factories-buttons-bottom').empty().append($(this));
      }
    });

    // Set active states AFTER buttons are repositioned
    $('.factory-tab').removeClass('active').attr('aria-expanded', 'false');
    $activeContent.find('.factory-tab[data-target="' + target + '"]').addClass('active').attr('aria-expanded', 'true');
  });

  // Mobile accordion - only one open at a time with smooth transition
  $('.accordion-item input[type="checkbox"]').on('change', function () {
    var $clickedCheckbox = $(this);
    if ($clickedCheckbox.is(':checked')) {
      // First, uncheck all other accordions
      var $otherCheckboxes = $('.accordion-item input[type="checkbox"]').not(this);
      $otherCheckboxes.prop('checked', false);
    }
  });
});
/******/ })()
;