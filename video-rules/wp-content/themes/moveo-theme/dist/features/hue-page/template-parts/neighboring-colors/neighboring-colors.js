/******/ (() => { // webpackBootstrap
var __webpack_exports__ = {};
/*!***********************************************************************************!*\
  !*** ./features/hue-page/template-parts/neighboring-colors/neighboring-colors.js ***!
  \***********************************************************************************/
// getTextColorForBackground is now a global function defined inline in single-hue.php

// Function to extract RGB color from various formats
function extractRGBColor(colorString) {
  // Handle rgb() format
  if (colorString.includes('rgb(')) {
    return colorString;
  }

  // Handle hex format
  if (colorString.includes('#')) {
    var hex = colorString.replace('#', '');
    var r = parseInt(hex.substring(0, 2), 16);
    var g = parseInt(hex.substring(2, 4), 16);
    var b = parseInt(hex.substring(4, 6), 16);
    return "rgb(".concat(r, ", ").concat(g, ", ").concat(b, ")");
  }

  // Handle comma-separated RGB values
  if (colorString.includes(',')) {
    var values = colorString.split(',').map(function (v) {
      return v.trim();
    });
    if (values.length >= 3) {
      return "rgb(".concat(values[0], ", ").concat(values[1], ", ").concat(values[2], ")");
    }
  }
  return colorString; // Return as-is if we can't parse it
}
function updateScrollIndicators(neighborsGrid, dotStart, dotEnd) {
  if (!neighborsGrid || !dotStart || !dotEnd) {
    return;
  }
  var scrollLeft = neighborsGrid.scrollLeft;
  var scrollWidth = neighborsGrid.scrollWidth;
  var clientWidth = neighborsGrid.clientWidth;
  var maxScroll = scrollWidth - clientWidth;

  // Handle RTL scrolling (scrollLeft can be negative)
  // In RTL: scrollLeft = 0 means at start, scrollLeft = -maxScroll means at end

  // Always ensure one dot is bold
  // At the end: right dot bold (at the end)
  if (scrollLeft <= -maxScroll + 3) {
    dotEnd.classList.add('active');
    dotStart.classList.remove('active');
  }
  // Otherwise: left dot bold (at the start/middle)
  else {
    dotStart.classList.add('active');
    dotEnd.classList.remove('active');
  }
}
document.addEventListener('DOMContentLoaded', function () {
  var section = document.querySelector('.neighboring-colors');
  var mobileTitle = document.querySelector('.section-title-mobile');
  var mobileButton = document.querySelector('.neighboring-colors-button-mobile');
  var mobileFooter = document.querySelector('.neighboring-colors-mobile-footer');
  var neighborsGrid = document.querySelector('.neighbors-grid');
  var scrollIndicators = document.querySelector('.neighbors-scroll-indicators');
  var dotStart = document.querySelector('.scroll-dot-start');
  var dotEnd = document.querySelector('.scroll-dot-end');

  // Function to apply text color classes
  function applyTextColorClasses() {
    if (!section || !(mobileTitle || mobileButton || mobileFooter)) {
      return;
    }

    // Get the background color from computed style (same as hero does)
    // On mobile, the inline style will apply; on desktop it's forced to white
    var bgColor = window.getComputedStyle(section).backgroundColor;

    // Get the text color class based on background (same method as hero)
    var getTextColorFunc = window.getTextColorForBackground || getTextColorForBackground;
    if (typeof getTextColorFunc === 'undefined') {
      return;
    }

    // Only apply text color on mobile (where background color is dynamic)
    // On desktop, background is always white, so always use dark-text
    var isMobile = window.innerWidth <= 768;
    var textClass;

    // Apply text color on mobile where background is dynamic
    // On desktop, always use dark-text since background is forced to white
    if (isMobile) {
      // On mobile, check if background color is valid and not white
      if (bgColor && bgColor !== 'transparent' && bgColor !== 'rgba(0, 0, 0, 0)') {
        textClass = getTextColorFunc(bgColor);
      } else {
        // Fallback to dark-text if background is transparent or invalid
        textClass = 'dark-text';
      }
    } else {
      // Desktop: always black text on white background
      textClass = 'dark-text';
    }

    // Remove old classes first
    var elementsToUpdate = [mobileTitle, mobileButton, mobileFooter, dotStart, dotEnd];
    elementsToUpdate.forEach(function (element) {
      if (element) {
        element.classList.remove('light-text', 'dark-text');
      }
    });

    // Remove classes from button icon
    if (mobileButton) {
      var buttonIcon = mobileButton.querySelector('img');
      if (buttonIcon) {
        buttonIcon.classList.remove('light-text', 'dark-text');
      }
    }

    // Add the appropriate class to the mobile title
    if (mobileTitle) {
      mobileTitle.classList.add(textClass);
    }

    // Add the appropriate class to the mobile button (this will affect text and icon)
    if (mobileButton) {
      mobileButton.classList.add(textClass);

      // Also apply to the icon/image inside the button
      var _buttonIcon = mobileButton.querySelector('img');
      if (_buttonIcon) {
        _buttonIcon.classList.add(textClass);
      }
    }

    // Apply to mobile footer
    if (mobileFooter) {
      mobileFooter.classList.add(textClass);
    }

    // Apply color class to scroll indicator dots
    if (dotStart && dotEnd) {
      dotStart.classList.add(textClass);
      dotEnd.classList.add(textClass);
    }
  }

  // Apply text color classes on initial load
  applyTextColorClasses();

  // Apply text color classes on window resize (to handle mobile/desktop switch)
  var resizeTimeout;
  window.addEventListener('resize', function () {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(function () {
      applyTextColorClasses();
    }, 100);
  });

  // Apply text color to each neighbor square based on its background color
  var getTextColorFunc = window.getTextColorForBackground;
  if (getTextColorFunc) {
    var neighborItems = document.querySelectorAll('.neighbors-grid .neighbor-item');
    neighborItems.forEach(function (square) {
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
  }

  // Handle scroll indicators
  if (neighborsGrid && dotStart && dotEnd) {
    // Initial state
    updateScrollIndicators(neighborsGrid, dotStart, dotEnd);

    // Update on scroll with throttling for better performance
    var scrollTimeout;
    neighborsGrid.addEventListener('scroll', function () {
      if (scrollTimeout) {
        clearTimeout(scrollTimeout);
      }
      scrollTimeout = setTimeout(function () {
        updateScrollIndicators(neighborsGrid, dotStart, dotEnd);
      }, 10);
    });

    // Update on resize
    window.addEventListener('resize', function () {
      updateScrollIndicators(neighborsGrid, dotStart, dotEnd);
    });
  }

  // Scroll to position left neighbor at the left edge (scroll position 0)
  // Grid uses direction: ltr with row-reverse, so scrollLeft = 0 is at left edge
  if (neighborsGrid) {
    // Find the current hue neighbor square (it has the class 'current-neighbor')
    var currentNeighbor = neighborsGrid.querySelector('.neighbor-item.current-neighbor');
    if (currentNeighbor) {
      // Find the left neighbor (comes after current in DOM order due to array reverse)
      var allNeighbors = Array.from(neighborsGrid.querySelectorAll('.neighbor-item'));
      var currentIndex = allNeighbors.indexOf(currentNeighbor);
      var leftNeighbor = allNeighbors[currentIndex + 1];
      if (leftNeighbor) {
        // Wait for layout to be ready
        setTimeout(function () {
          // With direction: ltr and row-reverse, scrollLeft = 0 shows left edge
          // To align left neighbor at left edge (scroll position 0), scroll to its offsetLeft
          var leftNeighborOffsetLeft = leftNeighbor.offsetLeft;
          neighborsGrid.scrollLeft = leftNeighborOffsetLeft;

          // Update scroll indicators after scroll
          if (dotStart && dotEnd) {
            updateScrollIndicators(neighborsGrid, dotStart, dotEnd);
          }
        }, 100);
      } else {
        // If no left neighbor, scroll to start (scroll position 0)
        setTimeout(function () {
          neighborsGrid.scrollLeft = 0;
          if (dotStart && dotEnd) {
            updateScrollIndicators(neighborsGrid, dotStart, dotEnd);
          }
        }, 100);
      }
    }
  }
});
/******/ })()
;