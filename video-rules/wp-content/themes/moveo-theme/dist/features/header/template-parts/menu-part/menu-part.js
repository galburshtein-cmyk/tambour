/******/ (() => { // webpackBootstrap
var __webpack_exports__ = {};
/*!***************************************************************!*\
  !*** ./features/header/template-parts/menu-part/menu-part.js ***!
  \***************************************************************/
jQuery(document).ready(function ($) {
  function closeAllSubMenus($scope) {
    var $items = $scope ? $scope.find('.navigation-item') : $('.navigation-item');
    $items.each(function () {
      var $btn = $(this).find('.btn-parent-item');
      var $subMenu = $(this).find('.sub-menu-container');
      $btn.removeClass('active').attr('aria-expanded', 'false');
      $subMenu.removeClass('active').addClass('close');
    });
  }
  function openSubMenu($navItem) {
    var $menuPart = $navItem.closest('.menu-part');
    closeAllSubMenus($menuPart);
    var $btn = $navItem.find('.btn-parent-item');
    var $subMenu = $navItem.find('.sub-menu-container');
    if ($subMenu.length > 0) {
      $btn.addClass('active').attr('aria-expanded', 'true');
      $subMenu.removeClass('close').addClass('active');
      var $nameSpan = $btn.find('.category-link-name');
      var parentName = $nameSpan.length > 0 ? $nameSpan.text().trim() : $subMenu.data('parent-name');
      if (parentName) {
        $subMenu.find('.sub-menu-title').text(parentName);
      }
    }
  }
  function openFirstSubMenu($menuPart) {
    var $firstItemWithChildren = $menuPart.find('> .navigation-items-section > .navigation-items > .navigation-item').filter(function () {
      return $(this).find('.sub-menu-container').length > 0;
    }).first();
    if ($firstItemWithChildren.length) {
      openSubMenu($firstItemWithChildren);
    }
  }

  // Click on parent navigation item (with children) opens its sub-menu
  $('.navigation-item > .btn-parent-item').on('click', function (e) {
    var $navItem = $(this).closest('.navigation-item');
    var $subMenu = $navItem.find('.sub-menu-container');
    if ($subMenu.length === 0) return; // No sub-menu; allow default link behavior

    e.preventDefault();
    openSubMenu($navItem);
  });

  // When a main menu tab opens, activate the first sub-menu inside it
  $('.btn-menu-tab').on('click', function () {
    var $btn = $(this);
    if ($btn.hasClass('main-menu-tab-link')) return;
    setTimeout(function () {
      var $container = $btn.next('.menu-part-container');
      if ($container.hasClass('active')) {
        $container.find('.menu-part').each(function () {
          openFirstSubMenu($(this));
        });
      }
    }, 0);
  });
});
/******/ })()
;