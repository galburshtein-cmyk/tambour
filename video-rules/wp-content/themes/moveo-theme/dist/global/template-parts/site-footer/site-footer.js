/******/ (() => { // webpackBootstrap
var __webpack_exports__ = {};
/*!**********************************************************!*\
  !*** ./global/template-parts/site-footer/site-footer.js ***!
  \**********************************************************/
jQuery(document).ready(function ($) {
  $('.btn-nav-title').on('click', function () {
    var $footerNavSection = $(this).closest('.footer-nav-section');
    if ($footerNavSection.hasClass('open')) {
      $footerNavSection.removeClass('open');
    } else {
      $('.footer-nav-section').removeClass('open');
      $footerNavSection.addClass('open');
    }
  });
});
/******/ })()
;