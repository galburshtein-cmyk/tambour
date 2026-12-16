/******/ (() => { // webpackBootstrap
var __webpack_exports__ = {};
/*!*******************************************************************************!*\
  !*** ./features/header/template-parts/mobile-navigation/mobile-navigation.js ***!
  \*******************************************************************************/
jQuery(document).ready(function ($) {
  $('.btn-mobile-tab').on('click', function (e) {
    if ($(this).hasClass('mobile-navigation-tab-link')) return;
    e.preventDefault();
    var $menuPartMobile = $(this).next('.menu-part-mobile');
    $menuPartMobile.removeClass('close').addClass('active');
  });
});
jQuery(document).ready(function ($) {
  /* --- existing code for the mobile tab --- */
  $('.btn-mobile-tab').on('click', function (e) {
    if ($(this).hasClass('mobile-navigation-tab-link')) return;
    e.preventDefault();
    var $menuPartMobile = $(this).next('.menu-part-mobile');
    $menuPartMobile.removeClass('close').addClass('active');
  });

  /* --- new: hide/show the color palette button on scroll --- */

  var lastScrollTop = 0;
  var $fanBtn = $('.mobile-menu-palette-btn');
  var scrollDebounceTimeout = null;
  $(window).on('scroll', function () {
    // Clear existing timeout
    clearTimeout(scrollDebounceTimeout);

    // Set new timeout - execute after 10ms of no scrolling
    scrollDebounceTimeout = setTimeout(function () {
      var currentScroll = $(window).scrollTop();
      var $mobileNavigation = $('.mobile-navigation');
      var isMenuOpen = $mobileNavigation.hasClass('active');

      // Only handle scroll behavior when menu is closed
      if (!isMenuOpen) {
        if (currentScroll <= 10) {
          // Always show at the top (prevents blinking from iOS rubber-band bounce)
          $fanBtn.removeClass('hidden-mobile-palette-btn');
        } else if (currentScroll > lastScrollTop + 5) {
          // Scroll down with threshold - hide
          $fanBtn.addClass('hidden-mobile-palette-btn');
        } else if (currentScroll < lastScrollTop - 5) {
          // Scroll up with threshold - show
          $fanBtn.removeClass('hidden-mobile-palette-btn');
        }
      }
      // When menu is open, button should stay hidden (handled by menu toggle)

      lastScrollTop = currentScroll;
    }, 10);
  });
});
/******/ })()
;