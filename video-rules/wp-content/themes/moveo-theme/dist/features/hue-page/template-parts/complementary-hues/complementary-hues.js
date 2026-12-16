/******/ (() => { // webpackBootstrap
var __webpack_exports__ = {};
/*!***********************************************************************************!*\
  !*** ./features/hue-page/template-parts/complementary-hues/complementary-hues.js ***!
  \***********************************************************************************/
// Function to update scroll indicators for complementary hues
function updateComplementaryHuesScrollIndicators(grid, dotStart, dotEnd) {
  if (!grid || !dotStart || !dotEnd) {
    return;
  }
  var scrollLeft = grid.scrollLeft;
  var scrollWidth = grid.scrollWidth;
  var clientWidth = grid.clientWidth;
  var maxScroll = scrollWidth - clientWidth;
  if (scrollLeft <= -maxScroll + 3) {
    dotEnd.classList.add('active');
    dotStart.classList.remove('active');
  } else {
    dotStart.classList.add('active');
    dotEnd.classList.remove('active');
  }
}
document.addEventListener('DOMContentLoaded', function () {
  var complementaryHuesGridWrapper = document.querySelector('.complementary-hues-grid-wrapper');
  var scrollIndicators = document.querySelector('.complementary-hues-scroll-indicators');
  var dotStart = scrollIndicators ? scrollIndicators.querySelector('.scroll-dot-start') : null;
  var dotEnd = scrollIndicators ? scrollIndicators.querySelector('.scroll-dot-end') : null;

  // Get the getTextColorForBackground function
  var getTextColorFunc = window.getTextColorForBackground;
  if (typeof getTextColorFunc === 'undefined') {}

  // Apply text color to each complementary hue square based on its background color
  var complementaryHueItems = document.querySelectorAll('.complementary-hue-item .neighbor-item');
  complementaryHueItems.forEach(function (square) {
    if (!getTextColorFunc) return;

    // Get the background color from the square's inline style or computed style
    var bgColor = square.style.backgroundColor || window.getComputedStyle(square).backgroundColor;
    if (bgColor && bgColor !== 'transparent' && bgColor !== 'rgba(0, 0, 0, 0)') {
      // Get the appropriate text color class
      var textClass = getTextColorFunc(bgColor);

      // Apply the class to icon buttons
      var iconButtons = square.querySelectorAll('.neighbor-icon-btn');
      iconButtons.forEach(function (btn) {
        btn.classList.add(textClass);

        // Also apply the class to the icon text inside the button
        var iconText = btn.querySelector('.neighbor-icon-text');
        if (iconText) {
          iconText.classList.add(textClass);
        }
      });

      // Apply the class to text elements
      var title = square.querySelector('.neighbor-title');
      var id = square.querySelector('.neighbor-id');
      if (title) {
        title.classList.add(textClass);
      }
      if (id) {
        id.classList.add(textClass);
      }
    }
  });

  // Handle scroll indicators
  if (complementaryHuesGridWrapper && dotStart && dotEnd) {
    // Initial state
    updateComplementaryHuesScrollIndicators(complementaryHuesGridWrapper, dotStart, dotEnd);

    // Update on scroll with throttling for better performance
    var scrollTimeout;
    complementaryHuesGridWrapper.addEventListener('scroll', function () {
      if (scrollTimeout) {
        clearTimeout(scrollTimeout);
      }
      scrollTimeout = setTimeout(function () {
        updateComplementaryHuesScrollIndicators(complementaryHuesGridWrapper, dotStart, dotEnd);
      }, 10);
    });

    // Update on resize
    window.addEventListener('resize', function () {
      updateComplementaryHuesScrollIndicators(complementaryHuesGridWrapper, dotStart, dotEnd);
    });
  }
});
/******/ })()
;