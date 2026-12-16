/******/ (() => { // webpackBootstrap
var __webpack_exports__ = {};
/*!*******************************************************************!*\
  !*** ./features/header/template-parts/site-header/site-header.js ***!
  \*******************************************************************/
jQuery(document).ready(function ($) {
  var $siteHeader = $('.site-header');
  var hadTransparentHeader = $siteHeader.hasClass('transparent-header');
  var isHuePage = $('main.hue-page').length > 0;
  var $industryPopup = $('#header-industry-popup');
  var lastFocusedEl = null;
  $(window).on('scroll', function () {
    var scrollTop = $(this).scrollTop();
    if (isHuePage) {
      // On hue pages: transparent at top, white when scrolled
      if (scrollTop > 10) {
        $siteHeader.removeClass('transparent-header');
      } else {
        if ($('.menu-part-container.active').length === 0) {
          $siteHeader.addClass('transparent-header');
        }
      }
      return;
    }
    if (scrollTop > 10) {
      $siteHeader.removeClass('transparent-header');
    } else if (hadTransparentHeader) {
      if ($('.menu-part-container.active').length === 0) {
        $siteHeader.addClass('transparent-header');
      }
    }
  });
  function closeIndustryPopup() {
    if (!$industryPopup.length) return;
    $industryPopup.removeClass('active').attr('aria-hidden', 'true');
    $('body').removeClass('header-industry-popup-open');
    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
      setTimeout(function () {
        lastFocusedEl.focus();
      }, 0);
    }
  }
  $(document).on('click', '.btn-hardhat-trigger', function (e) {
    e.preventDefault();
    e.stopPropagation();
    if (!$industryPopup.length) return;
    lastFocusedEl = this;
    $industryPopup.addClass('active').attr('aria-hidden', 'false');
    $('body').addClass('header-industry-popup-open');
    var closeBtn = $industryPopup.find('.header-industry-popup__close');
    if (closeBtn.length) {
      // Park focus on the close button so screen readers / keyboard users land on a
      // single predictable element when the popup opens.
      requestAnimationFrame(function () {
        closeBtn.trigger('focus');
      });
    }
  });
  $(document).on('click', '[data-popup-close]', function (e) {
    e.preventDefault();
    closeIndustryPopup();
  });
  $(document).on('keydown', function (e) {
    if (!$industryPopup.hasClass('active')) {
      return;
    }
    if (e.key === 'Escape') {
      closeIndustryPopup();
      return;
    }
    if (e.key !== 'Tab') {
      return;
    }
    var $focusable = $industryPopup.find('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])').filter(':visible');
    var focusableEls = $focusable.get();
    if (focusableEls.length === 0) {
      e.preventDefault();
      return;
    }
    var active = document.activeElement;
    var activeIndex = focusableEls.indexOf(active);
    if (e.shiftKey) {
      if (activeIndex <= 0) {
        e.preventDefault();
        focusableEls[focusableEls.length - 1].focus();
      }
    } else if (activeIndex === -1 || activeIndex === focusableEls.length - 1) {
      e.preventDefault();
      focusableEls[0].focus();
    }
  });
});
/******/ })()
;