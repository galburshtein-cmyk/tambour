/******/ (() => { // webpackBootstrap
var __webpack_exports__ = {};
/*!*****************************************************************************!*\
  !*** ./features/header/template-parts/menu-part-mobile/menu-part-mobile.js ***!
  \*****************************************************************************/
jQuery(document).ready(function ($) {
  $('.btn-toggle-sub-menu').on('click', function () {
    var $navigationItem = $(this).closest('.navigation-item');
    if ($navigationItem.hasClass('active')) {
      $navigationItem.removeClass('active');
    } else {
      $('.navigation-item').removeClass('active');
      $navigationItem.addClass('active');
    }
  });
  $('.btn-back').on('click', function (e) {
    var $menuPartMobile = $(this).closest('.menu-part-mobile');
    $menuPartMobile.removeClass('active').addClass('close');
  });
});
/******/ })()
;