/******/ (() => { // webpackBootstrap
var __webpack_exports__ = {};
/*!***************************************************************************************************************!*\
  !*** ./features/product-page/template-parts/product-page-info-tabs-desktop/product-page-info-tabs-desktop.js ***!
  \***************************************************************************************************************/
(function ($) {
  'use strict';

  $(document).ready(function () {
    var $tabs = $('.product-page-info-tabs-desktop .product-info-tab-btn');
    var $sections = $('.product-page-info-tabs-desktop .product-info-section');
    if ($tabs.length === 0 || $sections.length === 0) {
      return;
    }

    // Handle tab click - scroll to section
    $tabs.on('click', function (e) {
      e.preventDefault();
      var $tab = $(this);
      var sectionId = $tab.data('section-id');
      var $targetSection = $('#' + sectionId);
      if ($targetSection.length) {
        // Update active tab
        $tabs.removeClass('active').attr('aria-selected', 'false');
        $tab.addClass('active').attr('aria-selected', 'true');

        // Update arrow icons visibility
        $tabs.find('.tab-arrow-icon').css('display', 'none');
        $tab.find('.tab-arrow-icon').css('display', 'inline-flex');

        // Smooth scroll to section (CSS scroll-margin-top handles the 10rem offset)
        $targetSection[0].scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });
})(jQuery);
/******/ })()
;