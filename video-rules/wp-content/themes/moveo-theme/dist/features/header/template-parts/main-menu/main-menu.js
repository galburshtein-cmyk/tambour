/******/ (() => { // webpackBootstrap
var __webpack_exports__ = {};
/*!***************************************************************!*\
  !*** ./features/header/template-parts/main-menu/main-menu.js ***!
  \***************************************************************/
jQuery(document).ready(function ($) {
  var $siteHeader = $('.site-header');
  var hadTransparentHeader = $siteHeader.hasClass('transparent-header');
  var isHuePage = $('main.hue-page').length > 0;
  function toggleTransparentHeader() {
    // Keep transparent header on hue pages when menu is closed and at top
    if (isHuePage) {
      if ($('.menu-part-container').hasClass('active')) {
        $siteHeader.removeClass('transparent-header');
      } else if ($(window).scrollTop() === 0) {
        $siteHeader.addClass('transparent-header');
      }
      return;
    }
    if (hadTransparentHeader) {
      if ($('.menu-part-container').hasClass('active')) {
        $siteHeader.removeClass('transparent-header');
      } else if ($(window).scrollTop() === 0) {
        $siteHeader.addClass('transparent-header');
      }
    }
  }
  function closeAllMenus() {
    $('.menu-part-container.active').each(function () {
      $(this).removeClass('active').addClass('close');
      $(this).find('.btn-parent-item.active').removeClass('active');
      $(this).find('.sub-menu-container.active').removeClass('active').addClass('close');
    });
    $('.btn-menu-tab').removeClass('active').attr('aria-expanded', 'false');
    $('.menu-overlay').removeClass('active').addClass('close');
    if ($('body').attr('data-scroll-locked-by') === 'main-menu') {
      $('body').css('overflow', '').removeAttr('data-scroll-locked-by');
    }
    toggleTransparentHeader();
  }
  function openMenu($btn) {
    $('.menu-part-container.active').each(function () {
      $(this).removeClass('active').addClass('close');
      $(this).find('.btn-parent-item.active').removeClass('active');
      $(this).find('.sub-menu-container.active').removeClass('active').addClass('close');
    });
    $('.btn-menu-tab').not($btn).removeClass('active').attr('aria-expanded', 'false');
    $btn.addClass('active').attr('aria-expanded', 'true');
    $btn.next('.menu-part-container').removeClass('close').addClass('active');
    $('.menu-overlay').removeClass('close').addClass('active');
    $('body').css('overflow', 'hidden').attr('data-scroll-locked-by', 'main-menu');
    toggleTransparentHeader();
  }

  // Click on menu tab button (skip simple links – they navigate)
  $('.btn-menu-tab').on('click', function (e) {
    if ($(this).hasClass('main-menu-tab-link')) return;
    e.preventDefault();
    e.stopPropagation();
    var $btn = $(this);
    var $menuContainer = $btn.next('.menu-part-container');
    var isActive = $btn.hasClass('active');
    if (isActive) {
      // If already active, close it
      closeAllMenus();
    } else {
      // Otherwise, open it
      openMenu($btn);
    }
  });

  // Close menu when clicking outside — but only if a menu is actually open. Otherwise
  // closeAllMenus() would add `.close` to the overlay on every stray page click, and
  // `.menu-overlay.close` shows the full-screen dark backdrop (z-index 999) — tinting the
  // page and swallowing clicks (e.g. it made the hue newsletter form look non-white).
  $(document).on('click', function (e) {
    var menuOpen = $('.menu-overlay.active, .btn-menu-tab.active, .menu-part-container.active').length > 0;
    if (menuOpen && !$(e.target).closest('.main-menu-tabs, .menu-part-container').length) {
      closeAllMenus();
    }
  });

  // Keep menu open when clicking inside menu container
  $('.menu-part-container').on('click', function (e) {
    e.stopPropagation();
  });

  // Escape closes the open dropdown (closeAllMenus also collapses any nested
  // .sub-menu-container) and returns focus to the tab that opened it — without the
  // focus return a keyboard user is left focused inside a panel that is no longer
  // visible. Capture the tab BEFORE closing, since closeAllMenus drops .active.
  $(document).on('keydown', function (e) {
    if (e.key !== 'Escape') return;
    var $openTab = $('.btn-menu-tab.active');
    if (!$openTab.length) return;
    closeAllMenus();
    $openTab.trigger('focus');
  });
});
/******/ })()
;