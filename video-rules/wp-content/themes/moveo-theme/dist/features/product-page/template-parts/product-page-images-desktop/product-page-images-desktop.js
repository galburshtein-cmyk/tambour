/******/ (() => { // webpackBootstrap
var __webpack_exports__ = {};
/*!*********************************************************************************************************!*\
  !*** ./features/product-page/template-parts/product-page-images-desktop/product-page-images-desktop.js ***!
  \*********************************************************************************************************/
(function ($) {
  'use strict';

  $(document).ready(function () {
    // Desktop: Product Image Slider with Thumbnails
    var $thumbnails = $('.product-page-images-desktop .product-image-thumbnails .thumbnail-item');
    var $mainImage = $('.product-page-images-desktop #product-main-img');
    if ($thumbnails.length && $mainImage.length) {
      $thumbnails.on('click', function () {
        var $this = $(this);
        var imageUrl = $this.data('image-url');
        var imageAlt = $this.data('image-alt');
        if (imageUrl) {
          // Update main image with fade effect
          $mainImage.fadeOut(200, function () {
            $(this).attr('src', imageUrl).attr('alt', imageAlt);
          }).fadeIn(200);

          // Update active thumbnail
          $thumbnails.removeClass('active');
          $this.addClass('active');
        }
      });
    }
  });
})(jQuery);
/******/ })()
;