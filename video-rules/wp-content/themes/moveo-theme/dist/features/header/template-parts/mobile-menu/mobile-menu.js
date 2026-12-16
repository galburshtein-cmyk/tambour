/******/ (() => { // webpackBootstrap
var __webpack_exports__ = {};
/*!*******************************************************************!*\
  !*** ./features/header/template-parts/mobile-menu/mobile-menu.js ***!
  \*******************************************************************/
jQuery(document).ready(function ($) {
  var $siteHeader = $('.site-header');
  var hadTransparentHeader = $siteHeader.hasClass('transparent-header');
  var isHuePage = $('main.hue-page').length > 0;
  var $hamburgerBtn = $('.btn-hamburger');

  // Store original hamburger icon and load X icon
  var originalHamburgerIcon = null;
  var xIconContent = null;
  var xIconLoaded = false;

  // Load X icon content
  function loadXIcon() {
    if (xIconLoaded || !$hamburgerBtn.length) return;
    var xIconPath = $hamburgerBtn.data('x-icon');
    if (!xIconPath) return;
    $.get(xIconPath, null, null, 'text').done(function (data) {
      try {
        // Extract just the SVG element from the response
        var svgContent = data.trim();

        // Extract SVG element if wrapped in HTML
        if (svgContent.includes('<!DOCTYPE') || svgContent.includes('<html')) {
          var svgMatch = svgContent.match(/<svg[\s\S]*?<\/svg>/i);
          if (svgMatch && svgMatch[0]) {
            svgContent = svgMatch[0];
          }
        } else if (svgContent.startsWith('<svg')) {
          var _svgMatch = svgContent.match(/<svg[\s\S]*?<\/svg>/i);
          if (_svgMatch && _svgMatch[0]) {
            svgContent = _svgMatch[0];
          }
        }
        if (svgContent && svgContent.includes('<svg')) {
          xIconContent = svgContent;
          xIconLoaded = true;
        }
      } catch (error) {}
    }).fail(function () {});
  }

  // Initialize: store original icon and load X icon
  if ($hamburgerBtn.length) {
    originalHamburgerIcon = $hamburgerBtn.html();
    loadXIcon();
  }
  $('.btn-hamburger').on('click', function () {
    var $mobileNavigation = $('.mobile-navigation');
    var $fanBtn = $('.mobile-menu-palette-btn');
    $mobileNavigation.toggleClass('active');

    // Swap icon when menu opens/closes
    if ($hamburgerBtn.length) {
      if ($mobileNavigation.hasClass('active')) {
        // Menu opening: switch to X icon
        if (xIconLoaded && xIconContent) {
          try {
            var $svgElement = $(xIconContent);
            $hamburgerBtn.empty().append($svgElement);
          } catch (e) {
            $hamburgerBtn.html(xIconContent);
          }
        }
      } else {
        // Menu closing: switch back to hamburger icon
        if (originalHamburgerIcon) {
          try {
            var _$svgElement = $(originalHamburgerIcon);
            $hamburgerBtn.empty().append(_$svgElement);
          } catch (e) {
            $hamburgerBtn.html(originalHamburgerIcon);
          }
        }
      }
    }

    // Add/remove class to header when mobile menu is open.
    // Also lock body scroll so the page underneath the open mobile-navigation
    // can't scroll behind it (matches the my-account mobile drawer pattern).
    // Save/restore the previous overflow value via .data('prev-overflow') so we
    // don't clobber a lock owned by another open component (e.g. a modal that
    // set overflow:hidden first); we only put back what we found.
    if ($mobileNavigation.hasClass('active')) {
      $siteHeader.addClass('mobile-menu-open');
      $('body').data('prev-overflow', $('body').css('overflow')).addClass('mobile-nav-open').css('overflow', 'hidden');
      // Hide palette button when menu opens
      $fanBtn.addClass('hidden-mobile-palette-btn');
    } else {
      $siteHeader.removeClass('mobile-menu-open');
      var $body = $('body');
      var prevOverflow = $body.data('prev-overflow');
      $body.removeClass('mobile-nav-open').css('overflow', prevOverflow || '').removeData('prev-overflow');
      // Show palette button when menu closes (restore to top)
      $fanBtn.removeClass('hidden-mobile-palette-btn');

      // Reset all filters and active states when menu closes
      // Close all active menu-part-mobile
      $('.menu-part-mobile.active').each(function () {
        $(this).removeClass('active').addClass('close');
      });

      // Remove active class from all navigation items
      $('.navigation-item.active').removeClass('active');
    }

    // Keep transparent header on hue pages when menu is closed and at top
    if (isHuePage) {
      if ($mobileNavigation.hasClass('active')) {
        $siteHeader.removeClass('transparent-header');
      } else if ($(window).scrollTop() === 0) {
        $siteHeader.addClass('transparent-header');
      }
      return;
    }
    if ($mobileNavigation.hasClass('active') && hadTransparentHeader) {
      $siteHeader.removeClass('transparent-header');
    } else if (!$mobileNavigation.hasClass('active') && hadTransparentHeader && $(window).scrollTop() === 0) {
      $siteHeader.addClass('transparent-header');
    }
  });
});
/******/ })()
;