/******/ (() => { // webpackBootstrap
var __webpack_exports__ = {};
/*!**********************************************************************************!*\
  !*** ./features/hue-lobby/template-parts/hue-results/hue-results-texture-fan.js ***!
  \**********************************************************************************/
/**
 * Texture Fan JavaScript
 * Handles expand/collapse and hue injection for texture fan cards
 */
jQuery(document).ready(function ($) {
  /**
   * Handle clicks on texture fan cards (fan deck IDs 0056, 0055, 0054, 0053, 0045, 0057)
   * This is a specialized handler for texture fans that don't need AJAX loading
   */
  $(document).on('click', '.color-group-card[data-product-family-id]', function (e) {
    var $card = $(this);
    var fanDeckId = $card.data('product-family-id');

    // Check if this is a texture fan card
    var textureFanDecks = ['0056', '0055', '0054', '0053', '0045', '0057'];
    if (textureFanDecks.indexOf(fanDeckId) === -1) {
      return; // Let default handler work for other cards
    }

    // Stop event propagation to prevent other handlers from interfering
    e.stopPropagation();
    e.stopImmediatePropagation();
    var $wrapper = $card.closest('.color-group-card-wrapper');
    var $huesList = $wrapper.find('.color-group-hues-list');
    var $huesGrid = $wrapper.find('.color-group-hues-grid');
    var $iconPlus = $card.find('.icon-plus');
    var $iconMinus = $card.find('.icon-minus');

    // Check if hues are already loaded
    var hasContent = $huesGrid.children().length > 0;
    var isExpanded = $wrapper.hasClass('expanded');
    if (isExpanded) {
      // Collapse
      $wrapper.removeClass('expanded');
      $card.removeClass('active');
      $iconPlus.show();
      $iconMinus.hide();
      if (hasContent) {
        var currentHeight = $huesList[0].scrollHeight;
        $huesList.css({
          'max-height': currentHeight * 10 + 'rem',
          'overflow': 'hidden',
          'opacity': '1',
          'transition': 'max-height 0.2s ease-out, opacity 0.15s ease-out'
        });
        void $huesList[0].offsetHeight;
        requestAnimationFrame(function () {
          $huesList.css({
            'max-height': '0',
            'opacity': '0'
          });
        });
        setTimeout(function () {
          $huesList.css({
            'display': 'none',
            'max-height': '',
            'opacity': '',
            'overflow': '',
            'transition': ''
          });
        }, 200);
      }
    } else {
      // Expand
      $wrapper.addClass('expanded');
      $card.addClass('active');
      $iconPlus.hide();
      $iconMinus.show();
      if (hasContent) {
        // Hues already loaded, just show them
        $huesList.css({
          'display': 'block',
          'max-height': '0',
          'opacity': '0',
          'overflow': 'hidden',
          'transition': 'max-height 0.3s ease-out, opacity 0.2s ease-out'
        });
        void $huesList[0].offsetHeight;
        requestAnimationFrame(function () {
          var targetHeight = $huesList[0].scrollHeight;
          $huesList.css({
            'max-height': targetHeight * 10 + 'rem',
            'opacity': '1'
          });
        });
        setTimeout(function () {
          $huesList.css({
            'max-height': '',
            'overflow': '',
            'transition': ''
          });
        }, 300);
      } else {
        // No content (shouldn't happen, but handle it)
        $huesList.slideDown(300);
      }
    }
  });

  /**
   * Initialize texture fan cards - inject pre-rendered hues and descriptions
   * This function is called from the PHP template with hue data
   */
  window.initTextureFanCard = function (fanDeckId, huesData, description) {
    var $wrapper = $('.color-group-card-wrapper[data-product-family-id="' + fanDeckId + '"]').last();
    var $huesList = $wrapper.find('.color-group-hues-list');
    var $huesGrid = $wrapper.find('.color-group-hues-grid');
    if (!$huesGrid.length) {
      return;
    }

    // Add description above the hues grid if available
    if (description && $huesList.length && $huesGrid.length) {
      var $description = $huesGrid.siblings('.color-fan-description');
      if ($description.length === 0) {
        var $descriptionDiv = $('<div class="color-fan-description"></div>').html(description);
        $huesGrid.before($descriptionDiv);
      }
    }

    // Inject hues if not already loaded
    if ($huesGrid.length && $huesGrid.children().length === 0 && huesData && huesData.length > 0) {
      huesData.forEach(function (hueHtml) {
        if (hueHtml) {
          $huesGrid.append(hueHtml);
        }
      });
    }
  };
});
/******/ })()
;