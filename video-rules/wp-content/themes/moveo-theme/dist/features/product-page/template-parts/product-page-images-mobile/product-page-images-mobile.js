/******/ (() => { // webpackBootstrap
var __webpack_exports__ = {};
/*!*******************************************************************************************************!*\
  !*** ./features/product-page/template-parts/product-page-images-mobile/product-page-images-mobile.js ***!
  \*******************************************************************************************************/
(function ($) {
  'use strict';

  $(document).ready(function () {
    // Mobile: Slider with Arrows and Dots
    var $mobileSlider = $('.product-page-images-mobile .product-image-slider-mobile');
    if ($mobileSlider.length) {
      // Function to show a specific slide
      var showSlide = function showSlide(index) {
        // Ensure index is within bounds
        if (index < 0) {
          currentSlide = totalSlides - 1;
        } else if (index >= totalSlides) {
          currentSlide = 0;
        } else {
          currentSlide = index;
        }

        // Update images
        $sliderImages.removeClass('active');
        $sliderImages.eq(currentSlide).addClass('active');

        // Update dots
        $sliderDots.removeClass('active');
        $sliderDots.eq(currentSlide).addClass('active');
      }; // Previous arrow click
      var $sliderImages = $('.product-page-images-mobile .slider-image-item');
      var $sliderDots = $('.product-page-images-mobile .slider-dot');
      var $prevArrow = $('.product-page-images-mobile .slider-arrow-prev');
      var $nextArrow = $('.product-page-images-mobile .slider-arrow-next');
      var currentSlide = 0;
      var totalSlides = $sliderImages.length;
      $prevArrow.on('click', function () {
        showSlide(currentSlide - 1);
      });

      // Next arrow click
      $nextArrow.on('click', function () {
        showSlide(currentSlide + 1);
      });

      // Dot click
      $sliderDots.on('click', function () {
        var slideIndex = $(this).data('slide-index');
        showSlide(slideIndex);
      });

      // Initialize - show first slide
      showSlide(0);
    }
  });
})(jQuery);
/******/ })()
;