/******/ (() => { // webpackBootstrap
var __webpack_exports__ = {};
/*!****************************************************************************!*\
  !*** ./global/template-parts/order-samples-drawer/order-samples-drawer.js ***!
  \****************************************************************************/
function _toConsumableArray(r) { return _arrayWithoutHoles(r) || _iterableToArray(r) || _unsupportedIterableToArray(r) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _iterableToArray(r) { if ("undefined" != typeof Symbol && null != r[Symbol.iterator] || null != r["@@iterator"]) return Array.from(r); }
function _arrayWithoutHoles(r) { if (Array.isArray(r)) return _arrayLikeToArray(r); }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
/**
 * Order Samples Drawer JavaScript
 * Handles opening/closing drawer, pagination, and adding hues to cart
 */

(function ($) {
  'use strict';

  var OrderSamplesDrawer = {
    // Track if this is the first item being added in this order samples session
    isFirstOrderSampleItem: true,
    // Track if a hue was added to cart in the current order flow
    // Used to determine if we should open cart when removing the last hue
    hueAddedToCartInCurrentFlow: false,
    // Track all original hues in the flow (before any are added to cart or removed)
    // This ensures we can show all hues even after some are added to cart
    originalHuesInFlow: [],
    // Track the original total count of hues when drawer opens
    // Used to determine if we should open cart when removing the last hue
    originalHuesCount: 0,
    // Track if current hue combination is duplicate (already in cart)
    currentHueIsDuplicate: false,
    // Track latest remove-refresh request to avoid stale UI updates
    activeRemoveRefreshXhr: null,
    removeRefreshRequestVersion: 0,
    init: function init() {
      this.bindEvents();
      // Reset flags when drawer opens
      this.isFirstOrderSampleItem = true;
      this.hueAddedToCartInCurrentFlow = false;
    },
    /**
     * Bind event handlers
     */
    bindEvents: function bindEvents() {
      var self = this;

      // Open drawer when individual wishlist-order-samples-btn is clicked
      // NOTE: #wishlist-order-samples (footer button) is handled entirely by wishlist-drawer.js
      // which sets selectedHuesForOrder before calling openDrawer. Do NOT add a duplicate handler
      // here for that ID — it causes the drawer to load twice.
      $(document).on('click', '.wishlist-order-samples-btn:not(#wishlist-order-samples)', function (e) {
        e.preventDefault();
        e.stopPropagation();

        // Close wishlist drawer first if it's open
        if (typeof WishlistDrawer !== 'undefined' && typeof WishlistDrawer.closeDrawer === 'function') {
          WishlistDrawer.closeDrawer();
        }

        // Small delay to ensure wishlist drawer closes first
        setTimeout(function () {
          self.openDrawer();
        }, 100);
      });

      // Open drawer when neighbor-icon-plus button is clicked (from neighbor-square)
      $(document).on('click', '.neighbor-icon-plus[data-order-samples-trigger]', function (e) {
        e.preventDefault();
        e.stopPropagation();
        var $button = $(this);
        var huePostId = parseInt($button.data('hue-id') || $button.data('hue-post-id') || 0);
        var productId = parseInt($button.data('product-id') || 0);
        var productFamilyId = $button.data('product-family-id') || '';
        var productFamilyName = $button.data('product-family-name') || '';
        if (huePostId > 0 || productId > 0) {
          // On the קולקציות-גוונים page every fan section is wrapped in
          // .collections-fan-expanded-content[data-fan-deck-name].
          // Use that as the authoritative fan name when present, so each
          // + click carries the correct fan regardless of page-level value.
          var fanDeckName = $button.closest('[data-fan-deck-name]').data('fan-deck-name') || '';
          var sourceColorFan = fanDeckName ? String(fanDeckName) : window.orderSamplesParams && window.orderSamplesParams.currentCollectionFan ? String(window.orderSamplesParams.currentCollectionFan) : '';
          window.selectedHuesForOrder = [{
            hue_id: huePostId,
            hue_post_id: huePostId,
            product_id: productId,
            product_family_id: productFamilyId,
            product_family_name: productFamilyName,
            source_color_fan: sourceColorFan
          }];

          // Close wishlist drawer first if it's open
          if (typeof WishlistDrawer !== 'undefined' && typeof WishlistDrawer.closeDrawer === 'function') {
            WishlistDrawer.closeDrawer();
          }

          // Close mini cart drawer if it's open
          if (typeof window.MiniCartDrawer !== 'undefined' && typeof window.MiniCartDrawer.closeDrawer === 'function') {
            window.MiniCartDrawer.closeDrawer();
          }

          // Small delay to ensure other drawers close first
          setTimeout(function () {
            self.openDrawer(false); // false = not edit mode
          }, 100);
        } else {}
      });

      // Close drawer when close button is clicked
      $(document).on('click', '#order-samples-close', function (e) {
        e.preventDefault();
        self.closeDrawer();
      });

      // Close drawer when overlay is clicked
      $(document).on('click', '#order-samples-overlay', function (e) {
        if ($(e.target).is('#order-samples-overlay')) {
          self.closeDrawer();
        }
      });

      // Close drawer on ESC key + focus trap
      $(document).on('keydown', function (e) {
        if (!self.isOpen()) return;
        if (e.key === 'Escape') {
          self.closeDrawer();
          return;
        }
        if (e.key === 'Tab') {
          var focusableSelectors = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
          var $drawer = $('#order-samples-drawer');
          var $focusable = $drawer.find(focusableSelectors).filter(':visible');
          if ($focusable.length === 0) return;
          var first = $focusable.first()[0];
          var last = $focusable.last()[0];
          // If focus escaped the drawer, bring it back
          if (!$.contains($drawer[0], document.activeElement)) {
            e.preventDefault();
            (e.shiftKey ? last : first).focus();
            return;
          }
          if (e.shiftKey) {
            if (document.activeElement === first) {
              e.preventDefault();
              last.focus();
            }
          } else {
            if (document.activeElement === last) {
              e.preventDefault();
              first.focus();
            }
          }
        }
      });

      // צבע חלק category button: pure UI grouping with no data-variant of its own.
      // Clicking it forwards to the first smooth sub-option, which is the real variant_1 setter.
      // The שליכט category button has data-variant="1" itself, so the handler below catches it directly.
      $(document).on('click', '#order-samples-drawer .hue-finish-category-btn[data-finish-category="smooth"]', function (e) {
        e.preventDefault();
        e.stopPropagation();
        var $item = $(this).closest('.hue-order-item');
        if (!$item.length) {
          return;
        }
        var $activeSmoothSub = $item.find('.hue-smooth-options .hue-variant-btn[data-variant="1"].active');
        if ($activeSmoothSub.length) {
          self.syncFinishCategoryUI($item);
          return;
        }
        var $firstSmoothSub = $item.find('.hue-smooth-options .hue-variant-btn[data-variant="1"]:not(:disabled)').first();
        if ($firstSmoothSub.length) {
          $firstSmoothSub.trigger('click');
        } else {
          self.syncFinishCategoryUI($item);
        }
      });

      // Handle hue variant selection
      $(document).on('click', '#order-samples-drawer .hue-variant-btn, #order-samples-drawer .hue-plaster-btn', function (e) {
        e.preventDefault();
        var $button = $(this);

        // Skip if this is a plaster tab (handled separately)
        if ($button.hasClass('hue-plaster-tab')) {
          return;
        }

        // Don't proceed if button is disabled
        if ($button.prop('disabled')) {
          return;
        }
        var $item = $button.closest('.hue-order-item');
        var productId = $item.data('product-id');
        var variant = $button.data('variant');
        var value = $button.attr('data-value');
        if (!productId || !variant) {
          return;
        }

        // Tester cannot be selected when shlict (שליכט) is active
        if (variant === '2' && value === 'tester') {
          if (self.getActiveVariant1Value($item) === 'shlict') {
            return;
          }
          var $testerBtnGuard = $item.find('.hue-variant-btn[data-variant="2"][data-value="tester"]');
          if ($testerBtnGuard.prop('disabled')) {
            return;
          }
        }

        // Clear error message and reset duplicate flag when variant changes
        $item.find('.order-samples-error-message').fadeOut(200, function () {
          $(this).remove();
        });
        self.currentHueIsDuplicate = false;

        // Update button active state
        $item.find('.hue-variant-btn[data-variant="' + variant + '"], .hue-plaster-btn[data-variant="' + variant + '"]').removeClass('active');
        $button.addClass('active');

        // Handle variant dependencies
        if (variant === '1') {
          // If variant 1 changed, show/hide plaster tabs and variant 3
          var variant1Value = value;

          // ENHANCED SELECTOR - Use the wrapper to find ALL plaster-related sections
          var $plasterWrapper = $item.find('.plaster-sections-wrapper');
          var $plasterTabsGroup = $item.find('.hue-variant-group').filter(function () {
            return $(this).find('.hue-plaster-tabs-container').length > 0;
          });
          var $variant3Group = $item.find('.hue-variant-group[data-plaster-tab-dependent="true"]');
          if (variant1Value === 'shlict') {
            // ===== SHOW PLASTER SECTIONS =====

            // Try to get saved variant3 from data attribute (set by PHP from user meta)
            var phpSavedVariant3 = $item.attr('data-saved-variant3');
            if (phpSavedVariant3 && !$item.data('saved-variant3')) {
              $item.data('saved-variant3', phpSavedVariant3);
            }

            // Show wrapper (contains both sections) - use !important to override inline styles
            if ($plasterWrapper.length) {
              $plasterWrapper.show().attr('style', 'display: block !important; visibility: visible !important; opacity: 1 !important; height: auto !important; overflow: visible !important;').removeClass('hidden');
            } else {
              // Try to find it again
              var $retryWrapper = $item.find('.plaster-sections-wrapper');
            }

            // Show tabs group
            if ($plasterTabsGroup.length) {
              $plasterTabsGroup.show().attr('style', 'display: block !important; visibility: visible !important; opacity: 1 !important;').removeClass('hidden');
            } else {}

            // Show variant 3 group
            if ($variant3Group.length) {
              $variant3Group.show().attr('style', 'display: block !important; visibility: visible !important; opacity: 1 !important;').removeClass('hidden');
            } else {}

            // Determine which tab should be active based on product family
            var productFamily = $item.data('product-family') || '';
            var plasterColorfulFamilies = ['שליכט אקרילי 50 TM', 'שליכט אקרילי TM40', 'שליכט 70'];

            // Check if product family matches colorful families
            var activeTab = 'shlict_turno'; // Default
            if (productFamily) {
              var familyNames = productFamily.split(',').map(function (name) {
                return name.trim();
              });
              for (var i = 0; i < familyNames.length; i++) {
                if (plasterColorfulFamilies.indexOf(familyNames[i]) !== -1) {
                  activeTab = 'shlict_colorful';
                  break;
                }
              }
            }

            // Set active tab
            $item.find('.hue-plaster-tab').removeClass('active');
            $item.find('.hue-plaster-tab[data-plaster-tab="' + activeTab + '"]').addClass('active');

            // Show/hide corresponding variant 3 options (use display: flex to match PHP)
            $variant3Group.find('.hue-plaster-options').each(function () {
              $(this).css('display', 'none');
            });
            var $activeOptions = $variant3Group.find('.hue-plaster-options[data-plaster-type="' + activeTab + '"]');
            if ($activeOptions.length) {
              $activeOptions.css('display', 'flex');
            }

            // Check if there's already an active variant 3 selection
            var $existingActiveBtn = $variant3Group.find('.hue-plaster-btn[data-variant="3"].active');
            var existingVariant3 = $existingActiveBtn.length ? $existingActiveBtn.data('value') : null;
            var variant3Selected = false;

            // FIRST: Try to restore saved variant3 if it exists (before checking existing selection)
            // Try to get from data attribute first (set by PHP from user meta)
            var savedVariant3 = $item.data('saved-variant3');

            // If not found in data attribute, try to get from the item's data attribute (set by PHP)
            if (!savedVariant3) {
              var dataAttr = $item.attr('data-saved-variant3');
              if (dataAttr) {
                savedVariant3 = dataAttr;
                // Also set it in jQuery data for consistency
                $item.data('saved-variant3', dataAttr);
              }
            }
            if (savedVariant3) {
              // Try to restore saved variant3 - search in ALL tabs first
              var $savedBtn = null;
              var foundTabType = null;

              // Search in all plaster options (both tabs)
              $variant3Group.find('.hue-plaster-options').each(function () {
                var $options = $(this);
                var $btn = $options.find('.hue-plaster-btn[data-variant="3"][data-value="' + savedVariant3 + '"]');
                if ($btn.length) {
                  $savedBtn = $btn;
                  foundTabType = $options.data('plaster-type');
                  return false; // Break loop
                }
              });
              if ($savedBtn && $savedBtn.length) {
                // Found the button - switch to correct tab if needed
                if (foundTabType && foundTabType !== activeTab) {
                  // Switch to the tab that contains saved variant3
                  activeTab = foundTabType;

                  // Switch tabs
                  $item.find('.hue-plaster-tab').removeClass('active');
                  $item.find('.hue-plaster-tab[data-plaster-tab="' + foundTabType + '"]').addClass('active');

                  // Show correct options (use display: flex to match PHP)
                  $variant3Group.find('.hue-plaster-options').each(function () {
                    $(this).css('display', 'none');
                  });
                  var $savedOptions = $savedBtn.closest('.hue-plaster-options');
                  if ($savedOptions.length) {
                    $savedOptions.css('display', 'flex');
                  }
                }

                // Clear any existing selection first
                $variant3Group.find('.hue-plaster-btn[data-variant="3"]').removeClass('active');

                // Restore saved variant3
                $savedBtn.addClass('active');
                self.saveHueVariant(productId, '3', savedVariant3, $item);
                variant3Selected = true;

                // Update data attribute to keep it in sync (don't remove it, just update)
                $item.data('saved-variant3', savedVariant3);
                $item.attr('data-saved-variant3', savedVariant3);
              } else {}
            }

            // If no saved variant3 was restored, check existing selection
            if (!variant3Selected && existingVariant3) {
              // Check if the existing variant 3 exists in the active tab
              var $existingBtn = $activeOptions.find('.hue-plaster-btn[data-variant="3"][data-value="' + existingVariant3 + '"]');
              if ($existingBtn.length) {
                // Keep it active - it exists in the current tab
                variant3Selected = true;
              } else {
                // Clear it if it's from the other tab
                $variant3Group.find('.hue-plaster-btn[data-variant="3"]').removeClass('active');
                self.saveHueVariant(productId, '3', '', $item);
              }
            }

            // If still no selection, try to auto-select based on product family
            if (!variant3Selected && productFamily) {
              if (activeTab === 'shlict_colorful') {
                var colorfulOptions = ['שליכט אקרילי 50 TM', 'שליכט אקרילי TM40', 'שליכט 70'];
                var _familyNames = productFamily.split(',').map(function (name) {
                  return name.trim();
                });
                for (var _i = 0; _i < _familyNames.length; _i++) {
                  if (colorfulOptions.indexOf(_familyNames[_i]) !== -1) {
                    var $matchingBtn = $activeOptions.find('.hue-plaster-btn[data-variant="3"][data-value="' + _familyNames[_i] + '"]');
                    // Check if button exists and is not disabled
                    if ($matchingBtn.length && !$matchingBtn.prop('disabled')) {
                      $matchingBtn.addClass('active');
                      // Save variant 3
                      self.saveHueVariant(productId, '3', _familyNames[_i], $item);
                      // Update saved variant3 since we auto-selected a new one
                      $item.data('saved-variant3', _familyNames[_i]);
                      $item.attr('data-saved-variant3', _familyNames[_i]);
                      break;
                    }
                  }
                }
              } else if (activeTab === 'shlict_turno') {
                var turnoOptions = ['שליכט טרנו 70', 'שליכט טרנו בינוני 50', 'שליכט טרנו גס 90', 'שליכט טרנו עדין 30'];
                var _familyNames2 = productFamily.split(',').map(function (name) {
                  return name.trim();
                });
                for (var _i2 = 0; _i2 < _familyNames2.length; _i2++) {
                  if (turnoOptions.indexOf(_familyNames2[_i2]) !== -1) {
                    var _$matchingBtn = $activeOptions.find('.hue-plaster-btn[data-variant="3"][data-value="' + _familyNames2[_i2] + '"]');
                    // Check if button exists and is not disabled
                    if (_$matchingBtn.length && !_$matchingBtn.prop('disabled')) {
                      _$matchingBtn.addClass('active');
                      // Save variant 3
                      self.saveHueVariant(productId, '3', _familyNames2[_i2], $item);
                      // Update saved variant3 since we auto-selected a new one
                      $item.data('saved-variant3', _familyNames2[_i2]);
                      $item.attr('data-saved-variant3', _familyNames2[_i2]);
                      break;
                    }
                  }
                }
              }
            }
          } else {
            // ===== HIDE PLASTER SECTIONS (for smooth variants or any non-shlict variant) =====

            // CRITICAL: Save current variant3 value BEFORE hiding sections (so we can find the active button)
            // First, check if we already have a saved variant3 (don't overwrite it)
            var currentVariant3 = $item.data('saved-variant3');
            if (!currentVariant3) {
              // Search in all tabs, even if hidden - look for active button
              $item.find('.hue-plaster-btn[data-variant="3"]').each(function () {
                var $btn = $(this);
                if ($btn.hasClass('active')) {
                  var _value = $btn.data('value');
                  if (_value) {
                    currentVariant3 = _value;
                    return false; // Break loop
                  }
                }
              });

              // If still not found, try to get from the button's text or data attribute
              if (!currentVariant3) {
                // Try to find any variant3 button that might have been active
                var $activeBtn = $item.find('.hue-plaster-btn[data-variant="3"].active').first();
                if ($activeBtn.length) {
                  currentVariant3 = $activeBtn.data('value');
                }
              }
              if (currentVariant3) {
                $item.data('saved-variant3', currentVariant3);
              } else {}
            } else {}

            // CRITICAL: Use multiple methods to ensure elements are hidden

            // Method 1: Hide wrapper (contains both sections) - use !important to override inline styles
            if ($plasterWrapper.length) {
              $plasterWrapper.hide().attr('style', 'display: none !important; visibility: hidden !important; opacity: 0 !important; height: 0 !important; overflow: hidden !important;').addClass('hidden');
            } else {
              // Try to find it again
              var _$retryWrapper = $item.find('.plaster-sections-wrapper');
              if (_$retryWrapper.length) {
                _$retryWrapper.hide().attr('style', 'display: none !important; visibility: hidden !important; opacity: 0 !important; height: 0 !important; overflow: hidden !important;').addClass('hidden');
              }
            }

            // Method 2: Also hide individual groups as backup
            if ($plasterTabsGroup.length) {
              $plasterTabsGroup.hide().css({
                'display': 'none',
                'visibility': 'hidden',
                'opacity': '0',
                'height': '0',
                'overflow': 'hidden'
              }).addClass('hidden');
            }
            if ($variant3Group.length) {
              $variant3Group.hide().css({
                'display': 'none',
                'visibility': 'hidden',
                'opacity': '0',
                'height': '0',
                'overflow': 'hidden'
              }).addClass('hidden');
            }

            // Method 3: Also try to hide by finding parent containers
            $item.find('.hue-plaster-tabs-container').closest('.hue-variant-group').hide().css({
              'display': 'none',
              'visibility': 'hidden'
            });

            // Clear ALL variant 3 selections (from both tabs) - but DON'T clear from user meta
            // Keep variant3 in user meta for restoration when switching back to shlict
            $item.find('.hue-plaster-btn[data-variant="3"]').removeClass('active');

            // DON'T save empty variant3 to user meta - keep the existing value for restoration
            // variant3 will only be cleared when adding to cart (in addHueToCart) if variant1 is not 'shlict'
          }
          self.syncFinishCategoryUI($item);
          self.enforceTesterConflictWithShlict($item, variant1Value);
        } else if (variant === '2') {
          // Block tester click when shlict is selected
          if (value === 'tester' && $button.hasClass('shlict-disabled')) {
            return;
          }
          $item.find('.hue-variant-btn[data-variant="2"]').removeClass('active');
          $button.addClass('active');
        } else if (variant === '3') {
          // User clicked a specific plaster type button
          // CRITICAL: Remove 'active' class from ALL variant 3 buttons (both tabs)
          var $allVariant3Btns = $item.find('.hue-plaster-btn[data-variant="3"]');
          $allVariant3Btns.removeClass('active');

          // Add 'active' class ONLY to the clicked button
          $button.addClass('active');

          // Update saved variant3 since user made a new selection
          $item.data('saved-variant3', value);
          $item.attr('data-saved-variant3', value);
        }

        // Clear any error message when user changes variant selection
        // This allows them to try again with a different variant after getting a duplicate error
        self.clearErrorMessage();

        // Clear button processing flag when variant changes
        // This ensures the button can be clicked again after an error
        var $proceedBtn = $('#order-samples-drawer .btn-proceed-to-next');
        if ($proceedBtn.length) {
          $proceedBtn.data('processing', false);
        }

        // Save variant to user meta
        self.saveHueVariant(productId, variant, value, $item);

        // Update footer message and button state after variant selection
        self.updateFooterMessage();
      });

      // Handle plaster tab clicks (not a variant, just changes which options are shown)
      $(document).on('click', '#order-samples-drawer .hue-plaster-tab', function (e) {
        e.preventDefault();
        e.stopPropagation();
        e.stopImmediatePropagation();
        var $tab = $(this);
        var $item = $tab.closest('.hue-order-item');

        // Check if item exists
        if (!$item.length) {
          return;
        }

        // Clear error message and reset duplicate flag when plaster tab changes
        $item.find('.order-samples-error-message').fadeOut(200, function () {
          $(this).remove();
        });
        self.currentHueIsDuplicate = false;
        var plasterType = $tab.data('plaster-tab'); // 'shlict_colorful' or 'shlict_turno'

        if (!plasterType) {
          return;
        }
        var $variant3Group = $item.find('.hue-variant-group[data-plaster-tab-dependent="true"]');
        if (!$variant3Group.length) {
          return;
        }

        // CRITICAL: Get the CURRENT selected variant 3 value BEFORE changing anything
        // Look across ALL tabs (both visible and hidden)
        var $currentlyActiveBtn = $variant3Group.find('.hue-plaster-btn[data-variant="3"].active');
        var currentVariant3Value = $currentlyActiveBtn.length ? $currentlyActiveBtn.data('value') : null;

        // If no active button found, try to get from saved data (but prefer DOM value)
        if (!currentVariant3Value) {
          currentVariant3Value = $item.data('saved-variant3') || $item.attr('data-saved-variant3') || null;
        }

        // Update tab visual state
        $item.find('.hue-plaster-tab').removeClass('active');
        $tab.addClass('active');

        // Hide ALL variant 3 option groups first (use display: none to override inline styles)
        $variant3Group.find('.hue-plaster-options').each(function () {
          $(this).css('display', 'none');
        });

        // Show the target tab's options (use display: flex to match PHP)
        var $targetOptions = $variant3Group.find('.hue-plaster-options[data-plaster-type="' + plasterType + '"]');
        if ($targetOptions.length) {
          $targetOptions.css('display', 'flex');
        } else {}

        // CRITICAL: Remove ALL active classes first (from both tabs)
        $variant3Group.find('.hue-plaster-btn[data-variant="3"]').removeClass('active');

        // If there was a selected variant 3, try to restore it in the new tab
        // PRIORITY: Use current value from DOM (if exists), otherwise use saved data
        // This ensures we use the most recent selection, not an old saved value
        var variant3ToRestore = currentVariant3Value || $item.data('saved-variant3') || $item.attr('data-saved-variant3') || null;
        if (variant3ToRestore) {
          // Check if this value exists in the NEW tab and is not disabled
          var $matchingBtn = $targetOptions.find('.hue-plaster-btn[data-variant="3"][data-value="' + variant3ToRestore + '"]');

          // Check if button exists and is not disabled
          if ($matchingBtn.length > 0 && !$matchingBtn.prop('disabled')) {
            // Value exists in new tab and is available - re-apply active class
            $matchingBtn.addClass('active');

            // Update saved data with current value (from DOM if available)
            $item.data('saved-variant3', variant3ToRestore);
            $item.attr('data-saved-variant3', variant3ToRestore);

            // Save to user meta
            var productId = $item.data('product-id');
            if (productId) {
              self.saveHueVariant(productId, '3', variant3ToRestore, $item);
            }
          } else {
            // Value doesn't exist in new tab or is disabled - keep it in saved data for when user switches back
            // Just remove the visual selection (active class already removed above)
            // Keep variant3 in saved data and user meta so it can be restored when switching back
            if ($matchingBtn.length > 0 && $matchingBtn.prop('disabled')) {} else {}
          }
        }

        // Re-validate the item after tab switch
        self.validateHueItem($item);
        self.updateFooterMessage();
      });

      // Handle remove hue item
      $(document).on('click', '.hue-order-item-remove', function (e) {
        e.preventDefault();
        e.stopPropagation();
        e.stopImmediatePropagation(); // Prevent other handlers from running

        var $button = $(this);

        // Prevent double execution - check if already processing
        if ($button.hasClass('removing') || $button.data('removing')) {
          return;
        }

        // Mark as processing
        $button.addClass('removing').data('removing', true);
        var $item = $button.closest('.hue-order-item');
        var removeRequestVersion = ++self.removeRefreshRequestVersion;
        var productId = parseInt($button.data('product-id')) || parseInt($item.data('product-id')) || 0;
        var huePostId = parseInt($item.data('hue-post-id')) || 0;
        var variationId = parseInt($button.data('variation-id')) || 0;
        if (!productId && !huePostId) {
          $button.removeClass('removing').removeData('removing');
          return;
        }

        // Get current index and count BEFORE removing from selectedHuesForOrder
        // This is important for accurate calculations
        var currentIndex = parseInt($('.hue-order-items').attr('data-current-hue-index') || '0', 10);
        var $allItems = $('#order-samples-drawer .hue-order-item');
        var totalItems = $allItems.length;
        var itemIndex = $allItems.index($item);

        // Get selectedHuesForOrder count BEFORE removing (for accurate calculation)
        var selectedHuesCountBeforeRemoval = window.selectedHuesForOrder && Array.isArray(window.selectedHuesForOrder) ? window.selectedHuesForOrder.length : totalItems;

        // Calculate expected remaining count BEFORE removing from selectedHuesForOrder
        var expectedRemainingCount = selectedHuesCountBeforeRemoval - 1;

        // Check if this is the last item BEFORE removing it
        // After removal, there will be totalItems - 1 items left
        // IMPORTANT: Check if removing this item will leave 0 items (willHaveNoItems)
        // OR if this is the last item in the array (itemIndex === totalItems - 1)
        var willHaveNoItems = totalItems === 1;
        var isRemovingLastItem = itemIndex === totalItems - 1;
        var willBeLastItem = willHaveNoItems || isRemovingLastItem;

        // Remove from selectedHuesForOrder by index (not by hue_post_id) 
        // to correctly handle duplicated hues that share the same hue_post_id.
        if (window.selectedHuesForOrder && Array.isArray(window.selectedHuesForOrder)) {
          if (itemIndex >= 0 && itemIndex < window.selectedHuesForOrder.length) {
            window.selectedHuesForOrder.splice(itemIndex, 1);
          } else {
            // Fallback: filter by hue_post_id (old behaviour for non-duplicate hues)
            window.selectedHuesForOrder = window.selectedHuesForOrder.filter(function (hue) {
              var hueHuePostId = parseInt(hue.hue_id || hue.hue_post_id || 0);
              var hueProductId = parseInt(hue.product_id || 0);
              if (huePostId > 0) return hueHuePostId !== huePostId;
              if (productId > 0) return hueProductId !== productId;
              return true;
            });
          }
        }

        // Also remove from originalHuesInFlow by index (keeps arrays in sync)
        if (self.originalHuesInFlow && Array.isArray(self.originalHuesInFlow) && itemIndex >= 0 && itemIndex < self.originalHuesInFlow.length) {
          self.originalHuesInFlow.splice(itemIndex, 1);
        }

        // Helper function to open cart
        var openCartAutomatically = function openCartAutomatically() {
          // Close order samples drawer completely
          self.closeDrawer();

          // Wait a moment for the drawer to fully close, then open mini cart
          setTimeout(function () {
            // Double-check: Ensure order samples drawer is still closed
            $('#order-samples-drawer').removeClass('active');
            $('#order-samples-overlay').removeClass('active');
            $('body').removeClass('order-samples-open');

            // Try to access MiniCartDrawer (now exposed globally)
            if (typeof window.MiniCartDrawer !== 'undefined' && typeof window.MiniCartDrawer.openDrawer === 'function') {
              // Open drawer - it will update cart automatically
              window.MiniCartDrawer.openDrawer();
            }
            // Fallback: try to trigger the cart button click event
            else {
              var $cartButton = $('.btn-cart-trigger, .cart-icon, [data-cart-trigger]').first();
              if ($cartButton.length) {
                $cartButton.trigger('click');
              } else {
                // Last resort: manually open cart drawer
                var $miniCartDrawer = $('#mini-cart-drawer');
                var $miniCartOverlay = $('#mini-cart-overlay');
                if ($miniCartDrawer.length) {
                  $miniCartDrawer.addClass('active');
                  if ($miniCartOverlay.length) {
                    $miniCartOverlay.addClass('active');
                  }
                  $('body').addClass('mini-cart-open');

                  // Update cart content if MiniCartDrawer is available
                  if (typeof window.MiniCartDrawer !== 'undefined' && typeof window.MiniCartDrawer.updateCart === 'function') {
                    window.MiniCartDrawer.updateCart();
                  }
                }
              }
            }
          }, 300); // Reduced delay for faster response
        };

        // If this is the last item, always open cart IMMEDIATELY
        // IMPORTANT: Always open cart when removing the last item, regardless of hueAddedToCartInCurrentFlow
        // This ensures the cart opens when user removes the last hue after using "add another sample"
        if (willBeLastItem || willHaveNoItems) {
          // Always open cart when removing the last item
          // This fixes the issue where cart doesn't open after using "add another sample" and removing last item
          {
            // Remove item immediately (no animation for last item)
            $item.remove();

            // Close order samples drawer immediately
            self.closeDrawer();

            // Open cart IMMEDIATELY - no delay, no setTimeout
            if (typeof window.MiniCartDrawer !== 'undefined' && typeof window.MiniCartDrawer.openDrawer === 'function') {
              window.MiniCartDrawer.openDrawer();
            } else {
              // Fallback: try to trigger the cart button click event
              var $cartButton = $('.btn-cart-trigger, .cart-icon, [data-cart-trigger]').first();
              if ($cartButton.length) {
                $cartButton.trigger('click');
              } else {
                // Last resort: manually open cart drawer
                var $miniCartDrawer = $('#mini-cart-drawer');
                var $miniCartOverlay = $('#mini-cart-overlay');
                if ($miniCartDrawer.length) {
                  $miniCartDrawer.addClass('active');
                  if ($miniCartOverlay.length) {
                    $miniCartOverlay.addClass('active');
                  }
                  $('body').addClass('mini-cart-open');

                  // Update cart content if MiniCartDrawer is available
                  if (typeof window.MiniCartDrawer !== 'undefined' && typeof window.MiniCartDrawer.updateCart === 'function') {
                    window.MiniCartDrawer.updateCart();
                  }
                }
              }
            }

            // Clear the removing flag
            $button.removeClass('removing').removeData('removing');
            return; // IMPORTANT: Return early to prevent AJAX reload
          }
        }

        // expectedRemainingCount was already calculated above, before removing from selectedHuesForOrder
        // Use it here for consistency

        // For non-last items, remove immediately (no animation for better handling of multiple removals)
        // This prevents issues when removing multiple items in a row
        $item.remove();

        // Use a small delay to ensure DOM is updated before checking remaining items
        // This is important when removing multiple items in quick succession
        setTimeout(function () {
          // Update remaining items after DOM update
          var $remainingItems = $('#order-samples-drawer .hue-order-item');
          var actualRemainingCount = $remainingItems.length;

          // Use expectedRemainingCount if actualRemainingCount doesn't match (DOM might not be updated yet)
          var remainingCount = actualRemainingCount === expectedRemainingCount ? actualRemainingCount : expectedRemainingCount;

          // Check if this is now the last item after removal
          var isNowLastItem = remainingCount === 1;

          // Check if no items left after removal OR if this is now the last item and a hue was added to cart
          if (remainingCount === 0 || remainingCount === 1 && self.hueAddedToCartInCurrentFlow) {
            if (self.hueAddedToCartInCurrentFlow) {
              // Close order samples drawer immediately
              self.closeDrawer();

              // Open cart IMMEDIATELY - no delay
              if (typeof window.MiniCartDrawer !== 'undefined' && typeof window.MiniCartDrawer.openDrawer === 'function') {
                window.MiniCartDrawer.openDrawer();
              } else {
                // Fallback: try to trigger the cart button click event
                var _$cartButton = $('.btn-cart-trigger, .cart-icon, [data-cart-trigger]').first();
                if (_$cartButton.length) {
                  _$cartButton.trigger('click');
                } else {
                  // Last resort: manually open cart drawer
                  var _$miniCartDrawer = $('#mini-cart-drawer');
                  var _$miniCartOverlay = $('#mini-cart-overlay');
                  if (_$miniCartDrawer.length) {
                    _$miniCartDrawer.addClass('active');
                    if (_$miniCartOverlay.length) {
                      _$miniCartOverlay.addClass('active');
                    }
                    $('body').addClass('mini-cart-open');

                    // Update cart content if MiniCartDrawer is available
                    if (typeof window.MiniCartDrawer !== 'undefined' && typeof window.MiniCartDrawer.updateCart === 'function') {
                      window.MiniCartDrawer.updateCart();
                    }
                  }
                }
              }
              return;
            } else if (remainingCount === 0) {
              self.closeDrawer();
              return;
            }
          }

          // If items remain, reload the content to show remaining hues properly
          // This ensures the flow is updated correctly after removal
          if (remainingCount > 0) {
            // Function to navigate to next item (called after swatches are updated)
            var navigateToNextItem = function navigateToNextItem() {
              // Determine new index based on which item was removed
              var newIndex;
              if (itemIndex === currentIndex) {
                // Removed the current item - move to next item (same index, which is now the next item)
                // If current was the last item, move to previous
                if (currentIndex >= remainingCount) {
                  newIndex = remainingCount - 1;
                } else {
                  // Stay at same index (which is now the next item after removal)
                  // But if we removed the first item (index 0), we should stay at 0 (which is now the next item)
                  newIndex = currentIndex;
                }
              } else if (itemIndex < currentIndex) {
                // Removed item was before current - move back one position
                newIndex = currentIndex - 1;
              } else {
                // Removed item was after current - stay at current position
                newIndex = currentIndex;
              }

              // Ensure newIndex is within bounds
              if (newIndex >= remainingCount) {
                newIndex = remainingCount - 1;
              }
              if (newIndex < 0) {
                newIndex = 0;
              }

              // Reorder items in DOM to match selectedHuesForOrder order FIRST
              // This ensures swatches and items stay in sync
              var $itemsContainer = $('.hue-order-items');
              var finalNewIndex = newIndex;
              if ($itemsContainer.length && window.selectedHuesForOrder && window.selectedHuesForOrder.length > 0) {
                // Create a map of hue_post_id to item
                var itemsMap = {};
                var usedItems = new Set();
                $remainingItems.each(function () {
                  var $item = $(this);
                  var itemHuePostId = parseInt($item.data('hue-post-id') || 0);
                  if (itemHuePostId > 0) {
                    itemsMap[itemHuePostId] = $item;
                  }
                });

                // Reorder items based on selectedHuesForOrder
                var reorderedItems = [];
                window.selectedHuesForOrder.forEach(function (hue) {
                  var huePostId = parseInt(hue.hue_id || hue.hue_post_id || 0);
                  if (huePostId > 0 && itemsMap[huePostId]) {
                    reorderedItems.push(itemsMap[huePostId]);
                    usedItems.add(huePostId);
                  }
                });

                // Append any remaining items that weren't in selectedHuesForOrder
                $remainingItems.each(function () {
                  var $item = $(this);
                  var itemHuePostId = parseInt($item.data('hue-post-id') || 0);
                  if (itemHuePostId > 0 && !usedItems.has(itemHuePostId)) {
                    reorderedItems.push($item);
                  }
                });

                // Reorder items in DOM (detach first to avoid duplication)
                if (reorderedItems.length > 0) {
                  // Detach all items first
                  reorderedItems.forEach(function ($item) {
                    $item.detach();
                  });

                  // Append in correct order
                  reorderedItems.forEach(function ($item, index) {
                    $item.attr('data-hue-index', index);
                    $itemsContainer.append($item);
                  });

                  // Update remaining items reference
                  $remainingItems = $('.hue-order-item');

                  // Ensure newIndex is valid after reordering
                  if (newIndex >= reorderedItems.length) {
                    finalNewIndex = reorderedItems.length - 1;
                  } else if (newIndex < 0) {
                    finalNewIndex = 0;
                  } else {
                    finalNewIndex = newIndex;
                  }
                }
              }

              // Update indices and display
              $remainingItems.each(function (index) {
                $(this).attr('data-hue-index', index);
                $(this).css('display', index === finalNewIndex ? 'block' : 'none');
              });

              // Update current index
              $('.hue-order-items').attr('data-current-hue-index', finalNewIndex.toString());

              // Update navigation buttons
              var $prevBtn = $('#order-samples-drawer .hue-nav-prev');
              var $nextBtn = $('#order-samples-drawer .hue-nav-next');
              if ($prevBtn.length) {
                $prevBtn.prop('disabled', finalNewIndex === 0);
              }
              if ($nextBtn.length) {
                $nextBtn.prop('disabled', finalNewIndex >= remainingCount - 1);
              }

              // Update active swatch
              self.updateActiveSwatch(finalNewIndex);

              // Update current hue index in footer
              self.updateCurrentHueIndex(finalNewIndex, remainingCount);

              // Update header count
              $('#order-samples-drawer #order-samples-count-number').text(remainingCount);

              // Update footer button text
              var $footerBtn = $('#order-samples-drawer .btn-proceed-to-next');
              if ($footerBtn.length) {
                var $footerBtnText = $footerBtn.find('.btn-proceed-text');
                if ($footerBtnText.length) {
                  if (remainingCount === 1) {
                    $footerBtnText.text('לסל הקניות');
                  } else {
                    $footerBtnText.text('אישור ומעבר לגוון הבא');
                  }
                }
              }

              // Validate the current item
              var $currentItem = $remainingItems.eq(finalNewIndex);
              if ($currentItem.length) {
                self.validateHueItem($currentItem);
              }

              // Update active swatch after a short delay to ensure DOM is updated
              setTimeout(function () {
                self.updateActiveSwatch(finalNewIndex);
              }, 100);
            }; // End of navigateToNextItem function
            // IMPORTANT: Use selectedHuesForOrder (which is already updated) instead of originalHuesInFlow
            // This ensures we only show hues that are actually still in the flow
            var huesToShow = window.selectedHuesForOrder && window.selectedHuesForOrder.length > 0 ? window.selectedHuesForOrder : [];
            var selectedHueIds = huesToShow.map(function (h) {
              return parseInt(h.hue_id || h.hue_post_id || 0);
            }).filter(function (id) {
              return id > 0;
            });
            var selectedProductIds = huesToShow.map(function (h) {
              return parseInt(h.product_id || 0);
            }).filter(function (id) {
              return id > 0;
            });

            // When removing a hue, always continue with the flow to show remaining hues
            // Don't check if all hues are in cart - let the user continue working with remaining hues
            // Update swatches FIRST to ensure the removed hue is gone from UI
            if (selectedHueIds.length > 0 || selectedProductIds.length > 0) {
              if (self.activeRemoveRefreshXhr && self.activeRemoveRefreshXhr.readyState !== 4) {
                self.activeRemoveRefreshXhr.abort();
              }
              self.activeRemoveRefreshXhr = $.ajax({
                type: 'POST',
                url: wc_add_to_cart_params.ajax_url,
                data: {
                  action: 'get_order_samples_content',
                  selected_hue_ids: selectedHueIds,
                  ordered_hue_ids: selectedHueIds,
                  // Use same list for ordered (preserves order)
                  selected_product_ids: selectedProductIds
                },
                success: function success(response) {
                  if (removeRequestVersion !== self.removeRefreshRequestVersion) {
                    return;
                  }
                  if (response.success && response.data) {
                    // Update header swatches (this removes the deleted hue from swatches)
                    if (response.data.swatches) {
                      $('.order-samples-hue-swatches').replaceWith(response.data.swatches);
                    }

                    // Update header title wrapper with count
                    if (response.data.title_wrapper) {
                      $('#order-samples-drawer .order-samples-title-wrapper').replaceWith(response.data.title_wrapper);
                    } else if (response.data.hue_count !== undefined) {
                      $('#order-samples-drawer #order-samples-count-number').text(response.data.hue_count);
                    }

                    // Now navigate to the next item after swatches are updated
                    navigateToNextItem();
                  } else {
                    navigateToNextItem();
                  }
                },
                error: function error(xhr, status) {
                  if (status === 'abort') {
                    return;
                  }
                  if (removeRequestVersion !== self.removeRefreshRequestVersion) {
                    return;
                  }
                  navigateToNextItem();
                }
              });
            } else {
              navigateToNextItem();
            }
          } // End of if (remainingCount > 0)

          // Clear processing flag after all operations are complete
          $button.removeClass('removing').removeData('removing');
        }, 50); // End of setTimeout - small delay to ensure DOM is updated
      }); // End of click handler

      // Handle add another sample text button — duplicate current hue in same drawer
      // Use more general selector to catch clicks anywhere on the button or its children
      $(document).on('click', '.btn-add-another-sample-text, .btn-add-another-sample-text *', function (e) {
        // Only handle if it's inside the order-samples-drawer (not mini-cart)
        var $clicked = $(e.target);
        var $button = $clicked.closest('.btn-add-another-sample-text');
        var $drawer = $button.closest('#order-samples-drawer');

        // Skip if this is the mini-cart button (has data-mini-cart-close)
        if ($button.attr('data-mini-cart-close')) {
          return; // Let mini-cart handler deal with it
        }

        // Only proceed if inside order-samples-drawer
        if (!$drawer.length) {
          return; // Not in order-samples-drawer
        }
        e.preventDefault();
        e.stopPropagation();

        // Prevent multiple simultaneous clicks
        if ($button.data('processing')) {
          return;
        }
        $button.data('processing', true);

        // Get current state
        var $itemsContainer = $('#order-samples-drawer .hue-order-items');
        var $items = $('#order-samples-drawer .hue-order-item');
        var currentIndex = parseInt($itemsContainer.attr('data-current-hue-index') || '0', 10);
        var $currentItem = $items.eq(currentIndex);
        if (!$currentItem.length) {
          $button.data('processing', false);
          return;
        }

        // Get current hue data
        var huePostId = parseInt($currentItem.data('hue-post-id') || 0);
        var productId = parseInt($currentItem.data('product-id') || 0);
        if (!huePostId || !productId) {
          $button.data('processing', false);
          return;
        }

        // Get current variant selections
        var variant1 = $currentItem.find('.hue-variant-btn[data-variant="1"].active').data('value');
        var variant2 = $currentItem.find('.hue-variant-btn[data-variant="2"].active').data('value');
        var $variant3Btn = $currentItem.find('.hue-variant-btn[data-variant="3"].active, .hue-plaster-btn[data-variant="3"].active');
        var variant3 = $variant3Btn.data('value');

        // Check if variant3 button is disabled - if so, treat as not selected
        if (variant3 && $variant3Btn.length && $variant3Btn.prop('disabled')) {
          variant3 = '';
        }

        // If variant3 not found in DOM, try saved data (but only if not disabled)
        if (!variant3) {
          var savedVariant3 = $currentItem.data('saved-variant3') || $currentItem.attr('data-saved-variant3') || '';
          if (savedVariant3) {
            var $savedBtn = $currentItem.find('.hue-plaster-btn[data-variant="3"][data-value="' + savedVariant3 + '"]');
            if ($savedBtn.length && !$savedBtn.prop('disabled')) {
              variant3 = savedVariant3;
            }
          }
        }

        // Validate that required variants are selected
        if (!variant1 || !variant2) {
          alert('אנא בחר את כל האפשרויות הנדרשות לפני הוספת דוגמא נוספת');
          $button.data('processing', false);
          return;
        }

        // If variant1 is 'shlict', variant3 is required
        if (variant1 === 'shlict' && !variant3) {
          alert('אנא בחר סוג שליכט לפני הוספת דוגמא נוספת');
          $button.data('processing', false);
          return;
        }

        // ── REMOVED: Flow-level duplicate check ──
        // Users can now add multiple identical hues in the same flow
        // Duplicate detection only happens when adding to cart (server-side check)
        // This allows users to add the same hue multiple times in the flow

        // ── Clone the DOM node (deep, with data & events) ──
        var $clone = $currentItem.clone(true, true);

        // Give the clone a unique internal id so it is never confused with the original
        var uid = Date.now() + '_' + Math.random().toString(36).substr(2, 9);
        $clone.attr('data-clone-id', uid);

        // Remove any lingering error messages on the clone
        $clone.find('.order-samples-error-message').remove();

        // ── Insert clone to the LEFT of current (before in DOM) ──
        $currentItem.before($clone);

        // ── Re-index every item ──
        var $allItems = $('#order-samples-drawer .hue-order-item');
        $allItems.each(function (idx) {
          $(this).attr('data-hue-index', idx);
          $(this).css('display', 'none');
        });

        // Clone now sits at currentIndex; original shifted to currentIndex + 1
        // Make the clone the active (visible) item
        var newActiveIndex = currentIndex;
        $allItems.eq(newActiveIndex).css('display', 'block');
        $itemsContainer.attr('data-current-hue-index', newActiveIndex.toString());

        // ── Clone the swatch in the header ──
        var $swatches = $('.order-samples-hue-swatches');
        var $currentSwatch = $swatches.find('.order-samples-hue-swatch[data-hue-index="' + currentIndex + '"]');
        if ($currentSwatch.length) {
          var $swatchClone = $currentSwatch.clone();
          $currentSwatch.before($swatchClone);

          // Re-index swatches
          $swatches.find('.order-samples-hue-swatch').each(function (idx) {
            $(this).attr('data-hue-index', idx).removeClass('active');
          });
        }

        // ── Keep selectedHuesForOrder / originalHuesInFlow in sync ──
        // IMPORTANT: The duplicated hue is a SEPARATE item in the order flow
        // It has the same hue_post_id and product_id, but it's a different cart item
        // because it will have the same variant combination (which is allowed once)
        var newHue = {
          hue_id: huePostId,
          hue_post_id: huePostId,
          product_id: productId
        };
        if (!window.selectedHuesForOrder || !Array.isArray(window.selectedHuesForOrder)) {
          window.selectedHuesForOrder = [];
        }
        window.selectedHuesForOrder.splice(currentIndex, 0, newHue);
        if (self.originalHuesInFlow && Array.isArray(self.originalHuesInFlow)) {
          self.originalHuesInFlow.splice(currentIndex, 0, newHue);
        }

        // ── Update UI ──
        var totalItems = $allItems.length;

        // Navigation buttons
        var $prevBtn = $('#order-samples-drawer .hue-nav-prev');
        var $nextBtn = $('#order-samples-drawer .hue-nav-next');
        if ($prevBtn.length) $prevBtn.prop('disabled', newActiveIndex === 0);
        if ($nextBtn.length) $nextBtn.prop('disabled', newActiveIndex >= totalItems - 1);

        // Footer count
        self.updateCurrentHueIndex(newActiveIndex, totalItems);

        // Header count
        $('#order-samples-drawer #order-samples-count-number').text(totalItems);

        // Active swatch indicator
        self.updateActiveSwatch(newActiveIndex);

        // Footer proceed button text
        var $footerBtn = $('#order-samples-drawer .btn-proceed-to-next');
        var $footerBtnText = $footerBtn.find('.btn-proceed-text');
        if ($footerBtnText.length) {
          $footerBtnText.text(totalItems === 1 ? 'לסל הקניות' : 'אישור ומעבר לגוון הבא');
        }

        // Validate the new (cloned) item — will trigger duplicate-in-cart check too
        self.validateHueItem($allItems.eq(newActiveIndex));
        self.updateFooterMessage();

        // Re-enable button after short cooldown
        setTimeout(function () {
          $button.data('processing', false);
        }, 800);
      });

      // Handle to full catalog button - now handled by link href, but keep for any additional logic
      // The button is now an <a> tag, so navigation is handled by browser

      // Handle hue navigation
      $(document).on('click', '#order-samples-drawer .hue-nav-prev', function (e) {
        e.preventDefault();
        self.navigateHue(-1);
      });
      $(document).on('click', '#order-samples-drawer .hue-nav-next', function (e) {
        e.preventDefault();
        self.navigateHue(1);
      });

      // Update footer button to navigate to next hue or add to cart
      $(document).on('click', '#order-samples-drawer .btn-proceed-to-next', function (e) {
        e.preventDefault();
        e.stopImmediatePropagation(); // Prevent multiple handlers from firing

        // Don't proceed if button is disabled
        var $button = $(this);
        if ($button.prop('disabled') || $button.hasClass('disabled')) {
          return false;
        }

        // Prevent double-clicks - disable button immediately
        if ($button.data('processing')) {
          return false;
        }
        $button.data('processing', true);

        // Recalculate items count to ensure we have the latest count (including any duplicates)
        var $items = $('#order-samples-drawer .hue-order-item');
        var currentIndex = parseInt($('.hue-order-items').attr('data-current-hue-index') || '0', 10);
        var totalItems = $items.length;

        // Also get counts from arrays
        var selectedHuesCount = window.selectedHuesForOrder ? window.selectedHuesForOrder.length : 0;
        var originalHuesCount = self.originalHuesInFlow ? self.originalHuesInFlow.length : 0;

        // Validate current hue before proceeding
        var $currentItem = $items.eq(currentIndex);
        var variant1 = $currentItem.find('.hue-variant-btn[data-variant="1"].active').data('value');
        var variant2 = $currentItem.find('.hue-variant-btn[data-variant="2"].active').data('value');

        // Get variant3 - use same logic as validateHueItem
        // First try to get from DOM (active button), then fall back to saved data
        var variant3 = null;
        if (variant1 === 'shlict') {
          // Try to get from DOM first (plaster sections should be visible for shlict)
          variant3 = $currentItem.find('.hue-variant-btn[data-variant="3"].active, .hue-plaster-btn[data-variant="3"].active').data('value');

          // If not found in DOM, try to get from saved data (might be in a different tab)
          if (!variant3) {
            variant3 = $currentItem.data('saved-variant3') || $currentItem.attr('data-saved-variant3') || null;
          }
        }

        // Validation: Both variant1 and variant2 must be selected
        // If variant1 is 'shlict', variant3 (plaster type) is also required
        var isValid = !!(variant1 && variant2);
        if (variant1 === 'shlict') {
          isValid = isValid && !!variant3;
        }
        if (!isValid) {
          // Button should be disabled, don't proceed
          return;
        }

        // Add current hue to cart
        var productId = $currentItem.data('product-id');
        var huePostId = parseInt($currentItem.data('hue-post-id') || 0, 10);
        // Recalculate isLastItem right before using it (in case items were added/removed)
        var currentTotalItems = $('#order-samples-drawer .hue-order-item').length;
        var isLastItem = currentIndex >= currentTotalItems - 1;
        if (productId) {
          // Store button reference for error handling
          var $proceedButton = $button;

          // Check if we're in edit mode (replacing an existing cart item)
          var isEditMode = !!(window.editingCartItemKey || window.editCartItemData && window.editCartItemData.cart_item_key);

          // NOTE: We should NOT skip adding items just because the hue is "already in cart"
          // because the same hue can be added with different variant combinations.
          // The duplicate detection in addHueToCart will correctly prevent true duplicates (same variants).
          // So we'll skip the areAllHuesInCart check entirely and let duplicate detection handle it.

          // REMOVED: areAllHuesInCart check - this was causing issues with duplicated hues
          // The check doesn't account for duplicate hues (same hue added twice) needing separate cart items
          // We now rely solely on remainingCount and isLastItem to determine when to open cart
          // This ensures the drawer stays open until ALL hues in the flow are approved

          // If we're in edit mode OR not the last item OR no hues to check, proceed with add/replace

          // Proceed with adding/replacing the item
          // The duplicate detection in addHueToCart will correctly check variant combinations
          self.addHueToCart(productId, variant1, variant2, variant3, huePostId, function () {
            // CRITICAL: Re-check ALL counts right before making decision
            // Don't rely on cached values - check DOM and arrays fresh
            var $remainingItemsAfterAdd = $('#order-samples-drawer .hue-order-item');
            var remainingCountAfterAdd = $remainingItemsAfterAdd.length;
            var selectedHuesCountAfterAdd = window.selectedHuesForOrder ? window.selectedHuesForOrder.length : 0;
            var originalHuesCountAfterAdd = self.originalHuesInFlow ? self.originalHuesInFlow.length : 0;

            // Re-calculate isLastItem based on CURRENT state
            var currentIndexAfterAdd = parseInt($('.hue-order-items').attr('data-current-hue-index') || '0', 10);
            var currentTotalItemsAfterAdd = $remainingItemsAfterAdd.length;
            var isLastItemAfterAdd = currentIndexAfterAdd >= currentTotalItemsAfterAdd - 1;
            $proceedButton.data('processing', false);

            // Use the RECALCULATED isLastItemAfterAdd, not the cached one
            // Open cart if this is the last item OR if there are no items remaining
            if (isLastItemAfterAdd || remainingCountAfterAdd === 0) {
              self.closeDrawer();
              setTimeout(function () {
                if (typeof window.MiniCartDrawer !== 'undefined' && typeof window.MiniCartDrawer.openDrawer === 'function') {
                  window.MiniCartDrawer.openDrawer();
                } else {
                  var $cartButton = $('.btn-cart-trigger, .cart-icon, [data-cart-trigger]').first();
                  if ($cartButton.length) {
                    $cartButton.trigger('click');
                  }
                }
              }, 300);
            } else {
              // Not the last item - navigate to next hue and keep drawer open
              self.navigateHue(1);
            }
          }, function () {
            $proceedButton.data('processing', false);
          });
        } else {
          // Re-enable button if no productId
          $button.data('processing', false);
        }
      });
    },
    /**
     * Open the order samples drawer
     */
    /**
     * Open the order samples drawer
     * @param {boolean} editMode - Whether opening in edit mode (from cart edit button)
     */
    openDrawer: function openDrawer(editMode) {
      var self = this;
      // If user is not logged in, open login popup instead of the drawer
      var isLoggedIn = window.orderSamplesParams && window.orderSamplesParams.isLoggedIn || typeof authModalVars !== 'undefined' && authModalVars.isLoggedIn;
      if (!isLoggedIn) {
        if (typeof window.openAuthModal === 'function') {
          window.openAuthModal('input');
        }
        return;
      }
      // Store the element that triggered the drawer so we can return focus on close
      this._lastTrigger = document.activeElement || null;
      // Update aria-expanded on the trigger button
      if (this._lastTrigger && this._lastTrigger.isConnected && this._lastTrigger.offsetParent !== null && this._lastTrigger.getAttribute('aria-hidden') !== 'true') {
        $(this._lastTrigger).attr('aria-expanded', 'true');
      }
      $('#order-samples-drawer').attr('aria-hidden', 'false').addClass('active');
      $('#order-samples-overlay').addClass('active');
      $('body').addClass('order-samples-open'); // Prevent body scroll

      // Reset flag when drawer opens - this ensures we clear cart on first add
      this.isFirstOrderSampleItem = true;

      // Store original hues in flow when drawer opens (before any are added to cart or removed)
      // This ensures we can show all hues even after some are added to cart
      if (window.selectedHuesForOrder && Array.isArray(window.selectedHuesForOrder)) {
        // Deep copy to preserve original list
        this.originalHuesInFlow = JSON.parse(JSON.stringify(window.selectedHuesForOrder));
        this.originalHuesCount = this.originalHuesInFlow.length;
      } else {
        this.originalHuesInFlow = [];
        this.originalHuesCount = 0;
      }

      // Clear existing content immediately to avoid showing all hues
      $('#order-samples-body').html('<div class="order-samples-loading"><div class="order-samples-loading-spinner"></div></div>');

      // Move focus into the dialog (close button) for keyboard/screen-reader users
      // — predictable single landing spot, no drift while the dialog paints.
      requestAnimationFrame(function () {
        $('#order-samples-close').focus();
      });

      // Load selected hues (pass edit mode flag)
      this.loadWishlistHues(editMode || false);

      // Initialize pagination after a short delay
      setTimeout(function () {
        var $items = $('#order-samples-drawer .hue-order-item');
        var totalItems = $items.length;
        if (totalItems > 0) {
          if (totalItems > 1) {
            // Show first item, hide others
            $items.each(function (index) {
              $(this).css('display', index === 0 ? 'block' : 'none');
            });

            // Update navigation buttons
            var $prevBtn = $('#order-samples-drawer .hue-nav-prev');
            var $nextBtn = $('#order-samples-drawer .hue-nav-next');
            if ($prevBtn.length) {
              $prevBtn.prop('disabled', true);
            }
            if ($nextBtn.length) {
              $nextBtn.prop('disabled', false);
            }
          }

          // Initialize finish category + section visibility for all items
          $items.each(function () {
            var $item = $(this);
            self.enforceTesterConflictWithShlict($item);
            self.syncFinishCategoryUI($item);
            var variant1 = self.getActiveVariant1Value($item);
            var $variant3Group = $item.find('.hue-variant-group[data-plaster-tab-dependent="true"]');
            if (variant1 === 'shlict') {
              var $plasterTabsGroup = $item.find('.hue-variant-group').filter(function () {
                return $(this).find('.hue-plaster-tabs-container').length > 0;
              });
              if ($plasterTabsGroup.length) {
                $plasterTabsGroup.show().attr('style', 'display: block !important; visibility: visible !important; opacity: 1 !important;').removeClass('hidden');
              }
              if ($variant3Group.length) {
                $variant3Group.show().attr('style', 'display: block !important; visibility: visible !important; opacity: 1 !important;').removeClass('hidden');
              }
              var $activeVariant3Btns = $variant3Group.find('.hue-plaster-btn[data-variant="3"].active');
              if ($activeVariant3Btns.length > 1) {
                $activeVariant3Btns.not(':first').removeClass('active');
              }
              if ($activeVariant3Btns.length > 0) {
                var $parentOptions = $activeVariant3Btns.first().closest('.hue-plaster-options');
                var parentPlasterType = $parentOptions.data('plaster-type');
                $item.find('.hue-plaster-tab').removeClass('active');
                $item.find('.hue-plaster-tab[data-plaster-tab="' + parentPlasterType + '"]').addClass('active');
                $variant3Group.find('.hue-plaster-options').each(function () {
                  $(this).css('display', 'none');
                });
                if ($parentOptions.length) {
                  $parentOptions.css('display', 'flex');
                }
              }
            }
          });

          // Reset to first hue
          $('.hue-order-items').attr('data-current-hue-index', '0');

          // Update footer count (X מתוך Y)
          self.updateCurrentHueIndex(0, totalItems);
        }
      }, 300);
    },
    /**
     * Check if all hues from the provided list are in the cart
     * @param {Array} huesToCheck - Array of hue objects to check (optional, defaults to originalHuesInFlow)
     * @param {function} callback - Callback function with result (allInCart: boolean)
     */
    areAllHuesInCart: function areAllHuesInCart(huesToCheck, callback) {
      var self = this;

      // DEPRECATED: This function is no longer used for determining when to open cart
      // It doesn't account for duplicate hues (same hue added twice) needing separate cart items
      // We now rely solely on remainingCount (DOM items) to determine when to open cart

      // Handle optional first parameter - if callback is not a function, huesToCheck is actually the callback
      if (typeof huesToCheck === 'function') {
        callback = huesToCheck;
        huesToCheck = self.originalHuesInFlow;
      }

      // Use provided hues or fall back to originalHuesInFlow
      var hues = huesToCheck || self.originalHuesInFlow;

      // If no hues, return false
      if (!hues || hues.length === 0) {
        if (typeof callback === 'function') {
          callback(false);
        }
        return;
      }

      // Check if cart is available
      if (typeof wc_add_to_cart_params === 'undefined' || !wc_add_to_cart_params) {
        if (typeof callback === 'function') {
          callback(false);
        }
        return;
      }

      // Get all hue_post_ids and product_ids from hues to check
      var hueIds = hues.map(function (h) {
        return parseInt(h.hue_id || h.hue_post_id || 0);
      }).filter(function (id) {
        return id > 0;
      });
      var productIds = hues.map(function (h) {
        return parseInt(h.product_id || 0);
      }).filter(function (id) {
        return id > 0;
      });
      if (hueIds.length === 0 && productIds.length === 0) {
        if (typeof callback === 'function') {
          callback(false);
        }
        return;
      }

      // IMPORTANT: This check doesn't account for duplicate hues needing separate cart items
      // It only checks if hues exist in cart, not if there are enough instances
      // Therefore, we ALWAYS return false to prevent premature cart opening
      if (typeof callback === 'function') {
        callback(false); // Always return false - don't use this for cart opening decisions
      }
      return;

      // OLD CODE (disabled - kept for reference):
      /*
      // Check cart via AJAX
      $.ajax({
          type: 'POST',
          url: wc_add_to_cart_params.ajax_url,
          data: {
              action: 'check_hues_in_cart',
              hue_ids: hueIds,
              product_ids: productIds
          },
          success: function(response) {
              const allInCart = (response.success && response.data && response.data.all_in_cart) || false;
              if (typeof callback === 'function') {
                  callback(allInCart);
              }
          },
          error: function() {
              if (typeof callback === 'function') {
                  callback(false);
              }
          }
      });
      */
    },
    /**
     * Close the order samples drawer
     */
    closeDrawer: function closeDrawer() {
      var $remainingItems = $('#order-samples-drawer .hue-order-item');
      var remainingCount = $remainingItems.length;
      var selectedHuesCount = window.selectedHuesForOrder ? window.selectedHuesForOrder.length : 0;
      if (this._loadXhr && this._loadXhr.abort) {
        this._loadXhr.abort();
        this._loadXhr = null;
      }
      $('#order-samples-drawer').removeClass('active').attr('aria-hidden', 'true');
      $('#order-samples-overlay').removeClass('active');
      $('body').removeClass('order-samples-open');

      // Return focus to the element that opened the drawer and reset aria-expanded
      if (this._lastTrigger && this._lastTrigger.isConnected && this._lastTrigger.offsetParent !== null && this._lastTrigger.getAttribute('aria-hidden') !== 'true') {
        $(this._lastTrigger).attr('aria-expanded', 'false');
        this._lastTrigger.focus();
      }
      this._lastTrigger = null;

      // Clear drawer content to prevent showing stale content
      $('#order-samples-body').empty();
      $('.order-samples-hue-swatches').empty();

      // Cancel pending footer refresh — avoids toggling .btn-proceed-to-next after close (late AJAX / debounce)
      if (this._footerRefreshTimer) {
        clearTimeout(this._footerRefreshTimer);
        this._footerRefreshTimer = null;
      }

      // Reset duplicate flag when drawer closes
      this.currentHueIsDuplicate = false;

      // Clear selected hues to prevent drawer from reopening
      window.selectedHuesForOrder = [];
      this.originalHuesInFlow = [];
      this.originalHuesCount = 0;

      // Reset hueAddedToCartInCurrentFlow flag when drawer is closed
      this.hueAddedToCartInCurrentFlow = false;
    },
    /**
     * If the response or error indicates session/nonce expiry (e.g. "Security check failed"),
     * close the drawer and redirect to the session-expired logout URL.
     * @param {Object} [response] - AJAX response (may have response.data.code === 'session_expired')
     * @param {string} [errorMessage] - Error message string (checked for "Security check failed")
     * @returns {boolean} true if redirect was performed (caller should return); false otherwise
     */
    handleSessionExpired: function handleSessionExpired(response, errorMessage) {
      var isSessionExpired = response && response.data && response.data.code === 'session_expired' || errorMessage && String(errorMessage).indexOf('Security check failed') !== -1;
      if (isSessionExpired && window.orderSamplesParams && window.orderSamplesParams.sessionExpiredLogoutUrl) {
        this.closeDrawer();
        window.location.href = window.orderSamplesParams.sessionExpiredLogoutUrl;
        return true;
      }
      return false;
    },
    /**
     * Check if drawer is open
     */
    isOpen: function isOpen() {
      return $('#order-samples-drawer').hasClass('active');
    },
    /**
     * Load wishlist hues via AJAX
     * @param {boolean} editMode - Whether loading in edit mode
     */
    loadWishlistHues: function loadWishlistHues(editMode) {
      var self = this;

      // Abort any in-flight request to prevent double-render from duplicate calls
      if (self._loadXhr && self._loadXhr.abort) {
        self._loadXhr.abort();
        self._loadXhr = null;
      }

      // Get selected hues from window (set by wishlist drawer OR edit mode)
      // IMPORTANT: Use originalHuesInFlow if available to show ALL hues in the flow
      // (even if they've been added to cart), otherwise fall back to selectedHuesForOrder
      var selectedHues = self.originalHuesInFlow && self.originalHuesInFlow.length > 0 ? self.originalHuesInFlow : window.selectedHuesForOrder || [];

      // If selectedHuesForOrder was updated (e.g., from wishlist adding new hues),
      // sync originalHuesInFlow to keep them in sync
      if (window.selectedHuesForOrder && Array.isArray(window.selectedHuesForOrder) && window.selectedHuesForOrder.length > 0) {
        // Only update if selectedHuesForOrder has more items than originalHuesInFlow
        // (meaning new hues were added)
        if (!self.originalHuesInFlow || self.originalHuesInFlow.length < window.selectedHuesForOrder.length) {
          self.originalHuesInFlow = window.selectedHuesForOrder.slice(); // Copy array
        }
        // Use the updated selectedHuesForOrder
        selectedHues = window.selectedHuesForOrder;
      }

      // If in edit mode, use edit data instead
      if (editMode && window.editCartItemData) {
        var editData = window.editCartItemData;
        selectedHues = [{
          hue_id: editData.hue_post_id,
          hue_post_id: editData.hue_post_id,
          product_id: editData.product_id
        }];
      }

      // Build unique hue IDs (for lookup) and ordered hue IDs (with duplicates for sequence)
      var selectedHueIds = selectedHues.map(function (h) {
        return parseInt(h.hue_id || h.hue_post_id || 0);
      }).filter(function (id) {
        return id > 0;
      });
      var orderedHueIds = selectedHues.map(function (h) {
        return parseInt(h.hue_id || h.hue_post_id || 0);
      }).filter(function (id) {
        return id > 0;
      }); // Full sequence including duplicates
      var selectedProductIds = selectedHues.map(function (h) {
        return parseInt(h.product_id || 0);
      }).filter(function (id) {
        return id > 0;
      });

      // Build product family map: product_id => product_family_name (for backend lookup when product_id is known)
      var productFamilyMap = {};
      // Build hue => product_family map so backend has family even when product_id is 0 (e.g. רובה אקרילית/כוחלה)
      var hueFamilyMap = {};
      selectedHues.forEach(function (hue) {
        var pid = parseInt(hue.product_id || 0);
        var hid = parseInt(hue.hue_id || hue.hue_post_id || 0);
        var pfn = hue.product_family_name || '';
        if (pid > 0 && pfn) {
          productFamilyMap[pid] = pfn;
        }
        if (hid > 0 && pfn) {
          hueFamilyMap[hid] = pfn;
        }
      });

      // Get unique hue IDs (remove duplicates for lookup efficiency)
      var uniqueHueIds = _toConsumableArray(new Set(selectedHueIds));
      // If no selected hues, show empty state
      if (uniqueHueIds.length === 0 && selectedProductIds.length === 0) {
        $('#order-samples-body').html('<div class="order-samples-empty"><p>אין גוונים נבחרים להזמנה</p></div>');
        return;
      }

      // Disable proceed button until content is fully loaded and initialized
      $('#order-samples-drawer .btn-proceed-to-next').prop('disabled', true).data('loading', true);
      self._loadXhr = $.ajax({
        type: 'POST',
        url: wc_add_to_cart_params.ajax_url,
        data: {
          action: 'get_order_samples_content',
          selected_hue_ids: uniqueHueIds,
          // Unique IDs for lookup
          ordered_hue_ids: orderedHueIds,
          // Full sequence with duplicates
          selected_product_ids: selectedProductIds,
          product_family_map: JSON.stringify(productFamilyMap),
          // Map of product_id => product_family_name
          hue_family_map: JSON.stringify(hueFamilyMap),
          // Map of hue_post_id => product_family_name (when product_id is 0)
          edit_mode: editMode ? 'true' : 'false',
          cart_item_key: editMode && window.editCartItemData ? window.editCartItemData.cart_item_key : ''
        },
        success: function success(response) {
          self._loadXhr = null;
          if (!self.isOpen()) {
            return;
          }
          if (response.success && response.data) {
            // Update body content
            if (response.data.html) {
              $('#order-samples-body').html(response.data.html);
              $('#order-samples-drawer .hue-order-item').each(function () {
                self.enforceTesterConflictWithShlict($(this));
              });
            }

            // Update header swatches
            if (response.data.swatches) {
              $('.order-samples-hue-swatches').replaceWith(response.data.swatches);
            }

            // Update header title wrapper with count (only in order-samples-drawer, not mini-cart-drawer)
            if (response.data.title_wrapper) {
              $('#order-samples-drawer .order-samples-title-wrapper').replaceWith(response.data.title_wrapper);
            } else if (response.data.hue_count !== undefined) {
              // Fallback: just update the count number (only in order-samples-drawer)
              $('#order-samples-drawer #order-samples-count-number').text(response.data.hue_count);
            }

            // Log how many hues were loaded
            var $items = $('#order-samples-drawer .hue-order-item');

            // Re-initialize pagination
            setTimeout(function () {
              if (!self.isOpen()) {
                return;
              }
              var $items = $('#order-samples-drawer .hue-order-item');
              var totalItems = $items.length;
              if (totalItems > 0) {
                // Check if we need to navigate to a specific index (after adding new hue)
                var targetIndex = window._targetHueIndexAfterReload !== undefined ? parseInt(window._targetHueIndexAfterReload, 10) : 0;

                // Clear the target index flag
                var shouldNavigateToTarget = window._targetHueIndexAfterReload !== undefined;
                if (window._targetHueIndexAfterReload !== undefined) {
                  delete window._targetHueIndexAfterReload;
                }

                // Ensure target index is valid
                var finalIndex = shouldNavigateToTarget && targetIndex >= 0 && targetIndex < totalItems ? targetIndex : 0;

                // Show target item, hide others
                $items.each(function (index) {
                  $(this).css('display', index === finalIndex ? 'block' : 'none');
                });

                // Update navigation buttons
                var $prevBtn = $('#order-samples-drawer .hue-nav-prev');
                var $nextBtn = $('#order-samples-drawer .hue-nav-next');
                if ($prevBtn.length) {
                  $prevBtn.prop('disabled', finalIndex === 0);
                }
                if ($nextBtn.length) {
                  $nextBtn.prop('disabled', finalIndex >= totalItems - 1);
                }

                // Set current hue index
                $('.hue-order-items').attr('data-current-hue-index', finalIndex.toString());

                // Update active swatch indicator
                self.updateActiveSwatch(finalIndex);

                // Update current hue index in footer
                self.updateCurrentHueIndex(finalIndex, totalItems);

                // Update header count number (just total count) - only in order-samples-drawer
                $('#order-samples-drawer #order-samples-count-number').text(totalItems);

                // Update footer button text
                var $footerBtn = $('#order-samples-drawer .btn-proceed-to-next');
                if ($footerBtn.length) {
                  var $footerBtnText = $footerBtn.find('.btn-proceed-text');
                  if ($footerBtnText.length) {
                    if (totalItems === 1) {
                      $footerBtnText.text('לסל הקניות');
                    } else {
                      $footerBtnText.text('אישור ומעבר לגוון הבא');
                    }
                  } else {}

                  // Validate current hue and set button state (do not enable before validation — avoids flicker)
                  var $currentItem = $items.eq(finalIndex);
                  $footerBtn.removeData('loading');
                  if ($currentItem.length) {
                    // First, ensure plaster sections visibility matches variant1
                    var variant1 = self.getActiveVariant1Value($currentItem);
                    var $plasterWrapper = $currentItem.find('.plaster-sections-wrapper');
                    if (variant1 !== 'shlict' && $plasterWrapper.length) {
                      // Hide plaster sections if variant1 is not 'shlict' - use !important to override inline styles
                      $plasterWrapper.hide().attr('style', 'display: none !important; visibility: hidden !important; opacity: 0 !important; height: 0 !important; overflow: hidden !important;').addClass('hidden');
                    } else if (variant1 === 'shlict' && $plasterWrapper.length) {
                      // Show plaster sections if variant1 is 'shlict'
                      $plasterWrapper.show().attr('style', 'display: block !important; visibility: visible !important; opacity: 1 !important; height: auto !important; overflow: visible !important;').removeClass('hidden');
                    }
                    self.validateHueItem($currentItem);
                  } else {
                    // No items, disable button
                    self.updateProceedButtonState(false);
                  }
                } else {}

                // NEW: If in edit mode, restore variant selections after content is loaded
                if (editMode && window.editCartItemData) {
                  setTimeout(function () {
                    self.restoreVariantSelectionsFromEdit();
                  }, 150);
                }
              }
            }, 100);
          } else {
            // Server returned { success: false } — re-enable button so drawer isn't stuck
            if (self.isOpen()) {
              $('#order-samples-drawer .btn-proceed-to-next').prop('disabled', false).removeData('loading');
            }
          }
        },
        error: function error(xhr, status) {
          if (status === 'abort') {
            return;
          } // aborted by a newer call — ignore
          self._loadXhr = null;
          // Re-enable button on failure so the drawer isn't stuck
          if (self.isOpen()) {
            $('#order-samples-drawer .btn-proceed-to-next').prop('disabled', false).removeData('loading');
          }
        }
      });
    },
    /**
     * Navigate between hue items
     */
    navigateHue: function navigateHue(direction) {
      var self = this;
      var $container = $('.hue-order-items');
      var $items = $('#order-samples-drawer .hue-order-item');
      var currentIndex = parseInt($container.attr('data-current-hue-index') || '0', 10);
      var totalItems = $items.length;
      if (totalItems <= 1) {
        return;
      }
      var newIndex = currentIndex + direction;

      // Validate bounds
      if (newIndex < 0 || newIndex >= totalItems) {
        return;
      }

      // Hide current item
      $items.eq(currentIndex).fadeOut(200, function () {
        // Update index
        $container.attr('data-current-hue-index', newIndex);

        // Show new item
        $items.eq(newIndex).fadeIn(200);

        // Update navigation buttons
        var $prevBtn = $('#order-samples-drawer .hue-nav-prev');
        var $nextBtn = $('#order-samples-drawer .hue-nav-next');
        $prevBtn.prop('disabled', newIndex === 0);
        $nextBtn.prop('disabled', newIndex === totalItems - 1);

        // Update footer button text
        var $footerBtn = $('#order-samples-drawer .btn-proceed-to-next');
        var $footerBtnText = $footerBtn.find('.btn-proceed-text');
        if (newIndex === totalItems - 1) {
          $footerBtnText.text('לסל הקניות');
        } else {
          $footerBtnText.text('אישור ומעבר לגוון הבא');
        }

        // Scroll to top of drawer
        $('#order-samples-body').scrollTop(0);

        // Update active swatch indicator
        self.updateActiveSwatch(newIndex);

        // Update current hue index in footer
        self.updateCurrentHueIndex(newIndex, totalItems);

        // Validate the new item (this will also update button state)
        self.validateHueItem($items.eq(newIndex));
        self.updateFooterMessage();
      });
    },
    /**
     * Save hue variant selection
     */
    saveHueVariant: function saveHueVariant(productId, variant, value, $item) {
      var self = this;
      var nonce = window.miniCartDrawerParams && window.miniCartDrawerParams.updateCartItemNonce ? window.miniCartDrawerParams.updateCartItemNonce : '';
      $.ajax({
        type: 'POST',
        url: wc_add_to_cart_params.ajax_url,
        data: {
          action: 'save_order_sample_variant',
          product_id: productId,
          variant: variant,
          value: value,
          security: nonce
        },
        success: function success(response) {
          if (self.handleSessionExpired(response)) {
            return;
          }
          if (response.success) {
            if (!self.isOpen()) {
              return;
            }
            // validateHueItem ends with updateFooterMessage (debounced); do not call twice
            self.validateHueItem($item);
          }
        },
        error: function error(xhr) {
          var errMsg = xhr && xhr.responseJSON && xhr.responseJSON.data && xhr.responseJSON.data.message || xhr && xhr.responseJSON && xhr.responseJSON.message || xhr && xhr.statusText;
          if (self.handleSessionExpired(xhr && xhr.responseJSON, errMsg)) {
            return;
          }
        }
      });
    },
    /**
     * Add hue to cart
     * @param {number} productId - Product ID
     * @param {string} variant1 - Variant 1 value
     * @param {string} variant2 - Variant 2 value
     * @param {string} variant3 - Variant 3 value (optional)
     * @param {function} callback - Optional callback to execute after successful add
     * @param {function} errorCallback - Optional callback to execute on error
     */
    addHueToCart: function addHueToCart(productId, variant1, variant2, variant3, huePostId, callback, errorCallback) {
      var self = this;

      // Prevent duplicate calls - check if we're already processing this add
      if (self._addingToCart) {
        return;
      }

      // Mark that we're adding to cart
      self._addingToCart = true;

      // Store variation_id for wishlist removal (will be set from response)
      var variationIdForWishlist = 0;

      // Prefer order-samples nonce (always set when drawer loads); fallback to mini-cart nonce
      var nonce = window.orderSamplesParams && window.orderSamplesParams.addToCartNonce || window.miniCartDrawerParams && window.miniCartDrawerParams.updateCartItemNonce || '';

      // Check if this is the first item in this order samples session
      var isFirstItem = self.isFirstOrderSampleItem;

      // Mark that we've added at least one item
      self.isFirstOrderSampleItem = false;

      // Check if we're editing an existing cart item (should replace it)
      var cartItemKeyToReplace = window.editingCartItemKey || null;

      // If editingCartItemKey is set but we're not actually in edit mode (stale value),
      // clear it to prevent accidentally replacing an item when we want to add a new one
      // Only use it if it's a valid non-empty string
      if (cartItemKeyToReplace && typeof cartItemKeyToReplace === 'string' && cartItemKeyToReplace.trim() !== '') {
        // Valid edit key - will use it for replacement
      } else {
        // No valid edit key - clear any stale value and add as new item
        if (window.editingCartItemKey) {
          window.editingCartItemKey = null;
        }
        cartItemKeyToReplace = null;
      }

      // Resolve the SF FanName context for this hue, in priority order:
      //   1. Per-hue value carried on selectedHuesForOrder (set by the + icon
      //      handler from window.orderSamplesParams.currentCollectionFan).
      //   2. data-source-color-fan stamped on the .hue-order-item by the
      //      drawer template (set from per-user/per-hue user_meta saved at
      //      wishlist-add time on a collections-fans page).
      //   3. Page-level fallback (drawer opened directly from a collection page).
      //   Empty otherwise → server falls back to fan_deck_name → המניפה.
      var sourceColorFan = '';
      if (window.selectedHuesForOrder && Array.isArray(window.selectedHuesForOrder)) {
        var hueEntry = window.selectedHuesForOrder.find(function (h) {
          return parseInt(h.hue_post_id || h.hue_id || 0, 10) === parseInt(huePostId || 0, 10);
        });
        if (hueEntry && hueEntry.source_color_fan) {
          sourceColorFan = String(hueEntry.source_color_fan);
        }
      }
      if (!sourceColorFan && huePostId) {
        var $hueItem = $('#order-samples-drawer .hue-order-item[data-hue-post-id="' + huePostId + '"]').first();
        if ($hueItem.length) {
          var domSource = $hueItem.attr('data-source-color-fan');
          if (domSource) {
            sourceColorFan = String(domSource);
          }
        }
      }
      if (!sourceColorFan && window.orderSamplesParams && window.orderSamplesParams.currentCollectionFan) {
        sourceColorFan = String(window.orderSamplesParams.currentCollectionFan);
      }

      // Debug: show fan resolution before add-to-cart
      var _dbgEntry = (window.selectedHuesForOrder || []).find(function (h) {
        return parseInt(h.hue_post_id || h.hue_id || 0, 10) === parseInt(huePostId || 0, 10);
      });
      $.ajax({
        type: 'POST',
        url: wc_add_to_cart_params.ajax_url,
        data: {
          action: 'add_order_sample_to_cart',
          product_id: productId,
          hue_post_id: huePostId || 0,
          variant_1: variant1,
          variant_2: variant2,
          variant_3: variant3 || '',
          is_first_item: isFirstItem ? 'true' : 'false',
          cart_item_key_to_replace: cartItemKeyToReplace || '',
          source_color_fan: sourceColorFan,
          security: nonce
        },
        success: function success(response) {
          // If server says it's already processing, reset flag and call error callback
          if (response.data && response.data.already_processing) {
            self._addingToCart = false;
            if (typeof errorCallback === 'function') {
              errorCallback();
            }
            // Also show a message to user
            self.showErrorMessage('הבקשה מתבצעת, אנא המתן...');
            return;
          }

          // Reset the adding flag (always reset, regardless of success/error)
          self._addingToCart = false;

          // Check if response indicates an error (even if status is 200)
          // WordPress wp_send_json_error returns {success: false, data: {...}}
          var isError = response.success === false || response.success === 'false' || response.success === 0 || !response.success || response.data && response.data.already_exists || response.data && response.data.message && response.data.message.indexOf('לא ניתן להזמין שתי דוגמאות זהות') !== -1;
          if (isError) {
            // Handle error response (e.g., duplicate item)
            var errorMessage = 'שגיאה בהוספה לעגלה';
            var isDuplicate = false;

            // Check for message in different possible locations
            if (response.data && response.data.message) {
              errorMessage = response.data.message;
            } else if (response.message) {
              errorMessage = response.message;
            } else if (response.data && typeof response.data === 'string') {
              errorMessage = response.data;
            }
            if (self.handleSessionExpired(response, errorMessage)) {
              return;
            }

            // Check for duplicate flag
            if (response.data && response.data.already_exists) {
              isDuplicate = true;
            } else if (errorMessage.indexOf('לא ניתן להזמין שתי דוגמאות זהות') !== -1) {
              isDuplicate = true;
            }

            // Show error message
            if (isDuplicate) {
              self.showErrorMessage('לא ניתן להזמין שתי דוגמאות זהות');
            } else {
              self.showErrorMessage(errorMessage);
            }

            // Call error callback if provided - this will clear the button's processing flag
            if (typeof errorCallback === 'function') {
              errorCallback();
            }

            // Ensure button is re-enabled after error so user can try again with different variant
            // The _addingToCart flag is already reset above, but make sure button state is correct
            var $proceedBtn = $('#order-samples-drawer .btn-proceed-to-next');
            if ($proceedBtn.length) {
              self.updateFooterMessage();
            }
            return; // Exit early - don't process as success
          }

          // Clear the editing cart item key after successful add
          // This ensures that subsequent adds (not replacements) work correctly
          if (response.success) {
            // Mark that a hue was added to cart in this flow
            self.hueAddedToCartInCurrentFlow = true;

            // Update mini-cart to reflect the changes (especially important when editing)
            setTimeout(function () {
              if (typeof window.MiniCartDrawer !== 'undefined' && typeof window.MiniCartDrawer.updateCart === 'function') {
                window.MiniCartDrawer.updateCart(function () {});
              } else {}
            }, 100);

            // Only clear if we were actually replacing (to prevent it from affecting next add)
            // OR if it was set but we weren't replacing (stale value)
            if (cartItemKeyToReplace) {
              window.editingCartItemKey = null;
              // Also clear editCartItemData
              window.editCartItemData = null;
            } else if (window.editingCartItemKey) {
              // Clear stale editingCartItemKey that shouldn't have been set
              window.editingCartItemKey = null;
            }
          }
          if (response.success) {
            // Get variation_id from response for wishlist removal
            if (response.data && response.data.variation_id) {
              variationIdForWishlist = response.data.variation_id;
            }

            // Remove from wishlist when successfully added to cart (backend also removes; we update heart UI)
            // NOTE: Don't reload content here - keep the hue in order samples flow
            if (productId) {
              self.removeFromWishlist(productId, variationIdForWishlist, null, null, undefined, huePostId || 0);
              $(document.body).trigger('hue_added_to_cart', [productId, variationIdForWishlist || 0, huePostId || 0]);
              // GA4 add_to_cart (item built server-side, see inc/analytics.php)
              if (window.tambourAnalytics && response.data && response.data.ga4_item) {
                window.tambourAnalytics.itemEvent('add_to_cart', [response.data.ga4_item]);
              }
            } else {}

            // Check how many items are still in the DOM
            var $remainingItems = $('#order-samples-drawer .hue-order-item');
            var remainingCount = $remainingItems.length;

            // Also check selectedHuesForOrder and originalHuesInFlow counts
            var selectedHuesCount = window.selectedHuesForOrder ? window.selectedHuesForOrder.length : 0;
            var originalHuesCount = self.originalHuesInFlow ? self.originalHuesInFlow.length : 0;

            // ONLY open cart if remainingCount is 0 (all hues have been added)
            // The proceed button handler will control navigation and cart opening based on isLastItem
            if (remainingCount === 0) {
              // Close drawer and open cart IMMEDIATELY
              self.closeDrawer();
              if (typeof window.MiniCartDrawer !== 'undefined' && typeof window.MiniCartDrawer.openDrawer === 'function') {
                window.MiniCartDrawer.openDrawer();
              } else {
                var $cartButton = $('.btn-cart-trigger, .cart-icon, [data-cart-trigger]').first();
                if ($cartButton.length) {
                  $cartButton.trigger('click');
                }
              }
              // Don't execute callback - cart is already opening
              return;
            } else {}

            // There are still items remaining - execute callback to let proceed button handler
            // decide whether to navigate to next item or open cart
            if (typeof callback === 'function') {
              callback();
            } else {}
          }
        },
        error: function error(xhr, status, _error) {
          // Reset the adding flag on error too
          self._addingToCart = false;

          // Call error callback if provided
          if (typeof errorCallback === 'function') {
            errorCallback();
          }

          // Try to parse error response
          var errorMessage = 'שגיאה בהוספה לעגלה';
          var parsedResponse = null;
          try {
            parsedResponse = typeof xhr.responseJSON !== 'undefined' ? xhr.responseJSON : JSON.parse(xhr.responseText);
            if (parsedResponse && parsedResponse.data && parsedResponse.data.message) {
              errorMessage = parsedResponse.data.message;
            } else if (parsedResponse && parsedResponse.message) {
              errorMessage = parsedResponse.message;
            }
          } catch (e) {}

          // Check if it's a duplicate error
          var isDuplicate = errorMessage.indexOf('לא ניתן להזמין שתי דוגמאות זהות') !== -1 || errorMessage.indexOf('already exists') !== -1 || parsedResponse && parsedResponse.data && parsedResponse.data.already_exists;

          // Show error message
          if (isDuplicate) {
            self.showErrorMessage('לא ניתן להזמין שתי דוגמאות זהות');
          } else {
            self.showErrorMessage(errorMessage);
          }

          // Ensure button is re-enabled after error so user can try again with different variant
          // The _addingToCart flag is already reset above, but make sure button state is correct
          var $proceedBtn = $('#order-samples-drawer .btn-proceed-to-next');
          if ($proceedBtn.length) {
            self.updateFooterMessage();
          }
        }
      });
    },
    /**
     * Remove from wishlist
     * @param {number} productId - Product ID
     * @param {number} variationId - Variation ID
     * @param {boolean} reloadContent - Whether to reload order samples content (default: false)
     */
    removeFromWishlist: function removeFromWishlist(productId, variationId, reloadContent) {
      var self = this;

      // Find neighbor square heart element by product ID
      // Strategy 1: Look for button with data-wishlist-heart and matching data-product-id
      var $heartElement = $('[data-wishlist-heart][data-product-id="' + productId + '"]');

      // Strategy 2: Also try to find by neighbor-icon-heart class (for neighbor squares)
      if ($heartElement.length === 0) {
        $heartElement = $('.neighbor-icon-heart[data-product-id="' + productId + '"]');
      }

      // Strategy 3: If still not found, search all neighbor-icon-heart elements with in-wishlist class
      if ($heartElement.length === 0) {
        var $allHearts = $('.neighbor-icon-heart.in-wishlist');
        $allHearts.each(function () {
          var $heart = $(this);
          var heartProductId = parseInt($heart.data('product-id') || $heart.closest('[data-product-id]').data('product-id') || 0);
          if (heartProductId === productId) {
            $heartElement = $heart;
            return false; // Break loop
          }
        });
      }

      // Strategy 4: If still not found, search all neighbor-icon-heart elements (even without in-wishlist)
      if ($heartElement.length === 0) {
        var _$allHearts = $('.neighbor-icon-heart');
        _$allHearts.each(function () {
          var $heart = $(this);
          var heartProductId = parseInt($heart.data('product-id') || $heart.closest('[data-product-id]').data('product-id') || 0);
          if (heartProductId === productId) {
            $heartElement = $heart;
            return false; // Break loop
          }
        });
      }

      // Strategy 5: Also include floating action favorite (hue page) so it unfills when hue is added to cart
      var $floatingFavorite = $('.floating-action-btn.favorite[data-product-id="' + productId + '"]');
      if ($floatingFavorite.length > 0) {
        $heartElement = $heartElement.length ? $heartElement.add($floatingFavorite) : $floatingFavorite;
      }

      // If variation ID is provided, try to match it too (more specific)
      if (variationId && variationId > 0 && $heartElement.length > 1) {
        $heartElement = $heartElement.filter('[data-variation-id="' + variationId + '"]');
      }

      // If still multiple matches, take the first one
      if ($heartElement.length > 1) {
        $heartElement = $heartElement.first();
      }

      // Update heart element immediately (before AJAX call) for instant UI feedback
      if ($heartElement.length > 0) {
        $heartElement.removeClass('in-wishlist').data('in-wishlist', false);
        $heartElement.attr('data-in-wishlist', 'false');
        $heartElement.data('actual-wishlist-state', false);
        $heartElement.each(function () {
          var $heart = $(this);
          var strokeColor = $heart.hasClass('floating-action-btn') ? '#FFF' : 'currentColor';
          var $path = $heart.find('svg path');
          if ($path.length === 0) $path = $heart.find('span svg path');
          if ($path.length === 0) $path = $heart.find('svg g path');
          if ($path.length === 0) $path = $heart.find('path');
          if ($path.length > 0) {
            $path.each(function () {
              $(this).attr('fill', 'none').attr('stroke', strokeColor);
            });
          }
          $heart.find('svg').each(function () {
            $(this).find('path').each(function () {
              var $p = $(this);
              var currentFill = $p.attr('fill');
              if (currentFill && currentFill !== 'none' && currentFill !== 'transparent') {
                $p.attr('fill', 'none').attr('stroke', strokeColor);
              }
            });
          });
        });
      }

      // Use wishlist drawer function if available
      // Pass $heartElement so it can update the neighbor square heart icon
      // Pass false for showNotification to suppress notification when adding to cart
      if (typeof WishlistDrawer !== 'undefined' && typeof WishlistDrawer.removeFromWishlist === 'function') {
        var huePostIdForSync = $heartElement.length > 0 ? parseInt($heartElement.data('hue-post-id') || $heartElement.closest('[data-hue-post-id]').data('hue-post-id') || 0, 10) : 0;
        WishlistDrawer.removeFromWishlist(productId, variationId, null, $heartElement.length > 0 ? $heartElement : null, false, huePostIdForSync || 0);
        // Only reload content if explicitly requested (e.g., when removing via remove button)
        if (reloadContent) {
          setTimeout(function () {
            self.loadWishlistHues();
          }, 300);
        }
      } else {
        // Fallback AJAX call
        $.ajax({
          type: 'POST',
          url: wc_add_to_cart_params.ajax_url,
          data: {
            action: 'tambour_remove_from_wishlist',
            product_id: productId,
            variation_id: variationId
          },
          success: function success() {
            // Update heart element if found
            if ($heartElement.length > 0) {
              $heartElement.removeClass('in-wishlist').data('in-wishlist', false);

              // Clear fill from heart icon
              var $path = $heartElement.find('svg path');
              if ($path.length === 0) {
                $path = $heartElement.find('span svg path');
              }
              if ($path.length === 0) {
                $path = $heartElement.find('svg g path');
              }
              if ($path.length === 0) {
                $path = $heartElement.find('path');
              }
              if ($path.length > 0) {
                $path.each(function () {
                  $(this).attr('fill', 'none').attr('stroke', 'currentColor');
                });
              }
            }

            // Only reload content if explicitly requested
            if (reloadContent) {
              self.loadWishlistHues();
            }
          }
        });
      }
    },
    /**
     * Whether variant_1 is a smooth paint type (צבע חלק branch).
     */
    isSmoothVariant: function isSmoothVariant(value) {
      return value === 'solid' || value === 'silk';
    },
    /**
     * Keep finish category buttons and sub-sections mutually exclusive (צבע חלק vs שליכט).
     */
    syncFinishCategoryUI: function syncFinishCategoryUI($item) {
      if (!$item || !$item.length) {
        return;
      }
      var variant1 = this.getActiveVariant1Value($item);
      var isSmooth = this.isSmoothVariant(variant1);
      var isShlict = variant1 === 'shlict';
      $item.find('.hue-finish-category-btn').removeClass('active');
      if (isSmooth) {
        $item.find('.hue-finish-category-btn[data-finish-category="smooth"]').addClass('active');
      } else if (variant1) {
        $item.find('.hue-finish-category-btn[data-finish-category="shlict"]').addClass('active');
      }
      var showStyle = 'display: block !important; visibility: visible !important; opacity: 1 !important; height: auto !important; overflow: visible !important;';
      var hideStyle = 'display: none !important; visibility: hidden !important; opacity: 0 !important; height: 0 !important; overflow: hidden !important;';
      var $smoothWrapper = $item.find('.smooth-sections-wrapper');
      if ($smoothWrapper.length) {
        if (isSmooth) {
          $smoothWrapper.show().attr('style', showStyle).removeClass('hidden');
        } else {
          $smoothWrapper.hide().attr('style', hideStyle).addClass('hidden');
          $item.find('.hue-smooth-options .hue-variant-btn[data-variant="1"]').removeClass('active');
        }
      }
      var $plasterWrapper = $item.find('.plaster-sections-wrapper');
      if ($plasterWrapper.length) {
        if (isShlict) {
          $plasterWrapper.show().attr('style', showStyle).removeClass('hidden');
        } else {
          $plasterWrapper.hide().attr('style', hideStyle).addClass('hidden');
          $item.find('.hue-plaster-btn[data-variant="3"]').removeClass('active');
        }
      }
    },
    /**
     * Read active material (variant 1) from the DOM attribute — not jQuery .data(),
     * which can cache stale values and break shlict/tester mutual exclusion.
     */
    getActiveVariant1Value: function getActiveVariant1Value($item) {
      var $active = $item.find('.hue-variant-btn[data-variant="1"].active').first();
      if (!$active.length) {
        return '';
      }
      var raw = $active.attr('data-value');
      return raw === undefined || raw === null ? '' : String(raw).trim();
    },
    /** Whether the visible selections satisfy required fields (uses attr, not jQuery .data). */
    getHueItemFormValid: function getHueItemFormValid($item) {
      if (!$item || !$item.length) {
        return false;
      }
      var variant1 = this.getActiveVariant1Value($item);
      var variant2 = $item.find('.hue-variant-btn[data-variant="2"].active').first().attr('data-value') || '';
      var $variant3Btn = $item.find('.hue-variant-btn[data-variant="3"].active, .hue-plaster-btn[data-variant="3"].active').first();
      var variant3 = $variant3Btn.length ? String($variant3Btn.attr('data-value') || '') : '';
      if (variant3 && $variant3Btn.prop('disabled')) {
        variant3 = '';
      }
      var ok = !!(variant1 && variant2);
      if (variant1 === 'shlict') {
        ok = ok && !!variant3;
      }
      return ok;
    },
    /** Coalesce rapid footer updates (variant click + multiple saveHueVariant AJAX completions). */
    _footerRefreshTimer: null,
    /**
     * שליכט (shlict) and Tester cannot be combined.
     * Admin availability (data-available-as-tester from PHP / options) is the only other gate —
     * finish category changes (solid / silk / shlict) must not override admin rules.
     *
     * @param {jQuery} $item
     * @param {string} [variant1Override] Active variant_1 value when already known (avoids stale DOM reads).
     */
    enforceTesterConflictWithShlict: function enforceTesterConflictWithShlict($item, variant1Override) {
      var self = this;
      if (!$item || !$item.length) {
        return;
      }
      var productId = $item.data('product-id');
      var v1 = variant1Override !== undefined && variant1Override !== null ? String(variant1Override) : self.getActiveVariant1Value($item);
      var $testerBtn = $item.find('.hue-variant-btn[data-variant="2"][data-value="tester"]');
      if (!$testerBtn.length) {
        return;
      }
      var adminAllowsTester = String($testerBtn.attr('data-available-as-tester') || '') === '1';
      if (v1 === 'shlict') {
        $testerBtn.removeClass('active').addClass('shlict-disabled').prop('disabled', true).attr('aria-disabled', 'true');
        var $activeV2 = $item.find('.hue-variant-btn[data-variant="2"].active').first();
        var initialV2Val = $activeV2.length ? $activeV2.attr('data-value') || '' : '';
        if (!$activeV2.length || $activeV2.is($testerBtn)) {
          $item.find('.hue-variant-btn[data-variant="2"]').removeClass('active');
          var $fallback = $item.find('.hue-variant-btn[data-variant="2"]:not([data-value="tester"]):not(:disabled)').first();
          if ($fallback.length) {
            $fallback.addClass('active');
          }
        }
        var $finalV2 = $item.find('.hue-variant-btn[data-variant="2"].active').first();
        if ($finalV2.length && productId) {
          var v2Val = $finalV2.attr('data-value');
          if (v2Val && v2Val !== initialV2Val) {
            self.saveHueVariant(productId, '2', v2Val, $item);
          }
        }
        return;
      }

      // Leaving שליכט (or smooth path): undo shlict lock only; respect admin flag from PHP.
      $testerBtn.removeClass('shlict-disabled').removeAttr('aria-disabled');
      $testerBtn.prop('disabled', !adminAllowsTester);
    },
    /**
     * Validate hue item - check if all required variants are selected
     * Also check if this combination already exists in cart
     */
    validateHueItem: function validateHueItem($item) {
      var self = this;
      if (!self.isOpen()) {
        return;
      }
      var productId = $item.data('product-id');
      self.enforceTesterConflictWithShlict($item);
      var variant1 = self.getActiveVariant1Value($item);
      var variant2 = $item.find('.hue-variant-btn[data-variant="2"].active').first().attr('data-value') || '';

      // Get variant3 - if variant1 is 'shlict', get from DOM, otherwise get from saved data
      var variant3 = null;
      if (variant1 === 'shlict') {
        // If variant1 is 'shlict', try to get from DOM first (plaster sections are visible)
        var $variant3Btn = $item.find('.hue-variant-btn[data-variant="3"].active, .hue-plaster-btn[data-variant="3"].active');
        variant3 = $variant3Btn.data('value');

        // Check if variant3 button is disabled - if so, treat as not selected
        if (variant3 && $variant3Btn.length && $variant3Btn.prop('disabled')) {
          variant3 = null;
        }

        // If found in DOM and not disabled, update saved data to keep it in sync
        if (variant3) {
          $item.data('saved-variant3', variant3);
          $item.attr('data-saved-variant3', variant3);
        } else {
          // If not found in DOM, try to get from saved data (might not be restored yet)
          // BUT: Only restore if it's in the currently active tab (don't switch tabs)
          var savedVariant3 = $item.data('saved-variant3') || $item.attr('data-saved-variant3') || null;
          if (savedVariant3) {
            // Check if saved variant3 is in the currently active tab
            var $variant3Group = $item.find('.hue-variant-group[data-plaster-tab-dependent="true"]');
            if ($variant3Group.length) {
              // Get the currently active tab
              var $activeTab = $item.find('.hue-plaster-tab.active');
              var activeTabType = $activeTab.length ? $activeTab.data('plaster-tab') : null;

              // Only restore if we have an active tab and variant3 is in that tab
              if (activeTabType) {
                var $activeOptions = $variant3Group.find('.hue-plaster-options[data-plaster-type="' + activeTabType + '"]');
                var $savedBtn = $activeOptions.find('.hue-plaster-btn[data-variant="3"][data-value="' + savedVariant3 + '"]');

                // Check if button exists and is not disabled
                if ($savedBtn.length && !$savedBtn.prop('disabled')) {
                  // Variant3 is in the active tab and available - restore it
                  $variant3Group.find('.hue-plaster-btn[data-variant="3"]').removeClass('active');
                  $savedBtn.addClass('active');

                  // Update variant3 variable
                  variant3 = savedVariant3;

                  // Save to user meta
                  if (productId) {
                    this.saveHueVariant(productId, '3', variant3, $item);
                  }
                } else {
                  // Variant3 is not in the active tab or is disabled - keep it in saved data but don't restore
                  if ($savedBtn.length && $savedBtn.prop('disabled')) {} else {}
                }
              }
            }
          }
        }
      } else {
        // If variant1 is not 'shlict', get from saved data (plaster sections are hidden)
        variant3 = $item.data('saved-variant3') || $item.attr('data-saved-variant3') || null;
      }

      // Ensure finish category + section visibility matches variant1
      self.syncFinishCategoryUI($item);

      // Both variant1 and variant2 must be selected (variant2 is always sample/sticker)
      var isValid = !!(variant1 && variant2);

      // If variant1 is 'shlict' (or texture fan), variant3 is also required
      if (variant1 === 'shlict') {
        isValid = isValid && !!variant3;
      }
      $item.toggleClass('invalid', !isValid);

      // Single debounced pass updates the proceed button (avoids enable/disable flicker from stacked calls)
      this.updateFooterMessage();

      // Check if this combination already exists in cart (only if all required variants are selected)
      // REMOVED: Flow-level duplicate check - users can add multiple identical hues in the same flow
      // Only check against cart to prevent duplicates when adding to cart
      if (isValid && productId && variant1 && variant2) {
        // ── Server-side cart duplicate check ──
        var nonce = window.miniCartDrawerParams && window.miniCartDrawerParams.updateCartItemNonce ? window.miniCartDrawerParams.updateCartItemNonce : '';

        // Get cart_item_key if in edit mode (to exclude it from duplicate check)
        var cartItemKey = window.editCartItemData && window.editCartItemData.cart_item_key ? window.editCartItemData.cart_item_key : '';
        $.ajax({
          type: 'POST',
          url: wc_add_to_cart_params.ajax_url,
          data: {
            action: 'check_hue_variant_in_cart',
            product_id: productId,
            hue_post_id: parseInt($item.data('hue-post-id') || 0, 10),
            variant_1: variant1,
            variant_2: variant2,
            variant_3: variant3 || '',
            cart_item_key_to_exclude: cartItemKey,
            // Exclude the item being edited
            security: nonce
          },
          success: function success(response) {
            if (self.handleSessionExpired(response)) {
              return;
            }
            if (!self.isOpen()) {
              return;
            }
            if (response.success && response.data && response.data.exists) {
              self.currentHueIsDuplicate = true;
              self.showErrorMessage('לא ניתן להזמין שתי דוגמאות זהות');
              self.updateFooterMessage();
            } else {
              self.currentHueIsDuplicate = false;
              self.clearErrorMessage();
              self.updateFooterMessage();
            }
          },
          error: function error(xhr) {
            var errMsg = xhr && xhr.responseJSON && xhr.responseJSON.data && xhr.responseJSON.data.message || xhr && xhr.responseJSON && xhr.responseJSON.message || xhr && xhr.statusText;
            if (self.handleSessionExpired(xhr && xhr.responseJSON, errMsg)) {
              return;
            }
          }
        });
      } else {}
    },
    /**
     * Build a deterministic key from all selected variants of a hue item.
     * Used to detect duplicate variant combinations across the flow.
     * @param {jQuery} $item - A .hue-order-item element
     * @returns {string} Serialized key, e.g. "18455|solid|sample|"
     */
    getHueVariantKey: function getHueVariantKey($item) {
      var productId = $item.data('product-id') || 0;
      var v1 = $item.find('.hue-variant-btn[data-variant="1"].active').data('value') || '';
      var v2 = $item.find('.hue-variant-btn[data-variant="2"].active').data('value') || '';
      var v3 = '';
      if (v1 === 'shlict') {
        var $v3Btn = $item.find('.hue-variant-btn[data-variant="3"].active, .hue-plaster-btn[data-variant="3"].active');
        if ($v3Btn.length && !$v3Btn.prop('disabled')) {
          v3 = $v3Btn.data('value') || '';
        }
        if (!v3) {
          v3 = $item.data('saved-variant3') || $item.attr('data-saved-variant3') || '';
        }
      }
      return productId + '|' + v1 + '|' + v2 + '|' + v3;
    },
    /**
     * Update active swatch indicator
     */
    updateActiveSwatch: function updateActiveSwatch(activeIndex) {
      $('.order-samples-hue-swatch').removeClass('active');
      var $activeSwatch = $('.order-samples-hue-swatch[data-hue-index="' + activeIndex + '"]');
      $activeSwatch.addClass('active');

      // Position indicator at bottom of header, aligned with active swatch
      var $indicator = $('.order-samples-drawer-header .hue-swatch-indicator');
      if ($activeSwatch.length && $indicator.length) {
        var $swatchesContainer = $('.order-samples-hue-swatches');
        var $header = $('.order-samples-drawer-header');

        // Use requestAnimationFrame for better timing
        requestAnimationFrame(function () {
          // Get positions relative to document
          var headerOffset = $header.offset();
          var swatchesContainerOffset = $swatchesContainer.offset();
          var activeSwatchOffset = $activeSwatch.offset();
          if (headerOffset && swatchesContainerOffset && activeSwatchOffset) {
            // Calculate swatch position relative to swatches container
            var swatchPositionInContainer = activeSwatchOffset.left - swatchesContainerOffset.left;

            // Calculate swatches container position relative to header
            var containerPositionInHeader = swatchesContainerOffset.left - headerOffset.left;

            // Total position = container position + swatch position within container
            var leftPosition = containerPositionInHeader + swatchPositionInContainer;
            var swatchWidth = $activeSwatch.outerWidth() || 24; // Fallback to 24px (2.4rem)

            $indicator.css({
              'left': leftPosition + 'px',
              'width': swatchWidth + 'px',
              'opacity': '1'
            }).addClass('active');
          }
        });
      } else {
        // Hide indicator if no active swatch
        $indicator.css('opacity', '0').removeClass('active');
      }
    },
    /**
     * Update current hue index in footer (1-based for display)
     */
    updateCurrentHueIndex: function updateCurrentHueIndex(currentIndex, totalItems) {
      var displayIndex = currentIndex + 1; // Convert to 1-based for display

      // Update footer progress count (X מתוך Y format)
      // Footer has class "order-samples-drawer-footer" (not an ID)
      var $currentIndexEl = $('.order-samples-drawer-footer .order-samples-title .current-hue-index');
      var $totalCountEl = $('.order-samples-drawer-footer .order-samples-title .total-hue-count');
      if ($currentIndexEl.length && $totalCountEl.length) {
        $currentIndexEl.text(displayIndex);
        $totalCountEl.text(totalItems);
      } else {
        // Try alternative selector (in case footer structure is different)
        var $footerTitle = $('.order-samples-drawer-footer .order-samples-title');
        if ($footerTitle.length) {
          var $currentIndexAlt = $footerTitle.find('.current-hue-index');
          var $totalCountAlt = $footerTitle.find('.total-hue-count');
          if ($currentIndexAlt.length && $totalCountAlt.length) {
            $currentIndexAlt.text(displayIndex);
            $totalCountAlt.text(totalItems);
          }
        } else {}
      }
    },
    /**
     * Show error message in footer (red text)
     */
    /**
     * Clear any error messages
     */
    clearErrorMessage: function clearErrorMessage() {
      // Remove from both items and footer
      $('.hue-order-item .order-samples-error-message, .order-samples-drawer-footer .order-samples-error-message').fadeOut(200, function () {
        $(this).remove();
      });
    },
    showErrorMessage: function showErrorMessage(message) {
      var self = this;

      // Get current hue item
      var currentIndex = parseInt($('.hue-order-items').attr('data-current-hue-index') || '0', 10);
      var $currentItem = $('#order-samples-drawer .hue-order-item').eq(currentIndex);

      // Remove any existing error message from all items and footer
      $('.hue-order-item .order-samples-error-message').remove();
      $('.order-samples-drawer-footer .order-samples-error-message').remove();

      // If no current item found, fallback to footer
      if (!$currentItem.length) {
        var $footer = $('.order-samples-drawer-footer');
        $footer.find('.order-samples-error-message').remove();
        var _$errorMsg = $('<div>').addClass('order-samples-error-message').text(message).css({
          'color': '#db0032',
          'font-size': '1.4rem',
          'font-weight': '400',
          'font-family': 'Simpler, sans-serif',
          'text-align': 'right',
          'padding': '0.8rem 0',
          'margin': '0'
        });
        var $buttonsSection = $footer.find('.mini-cart-footer-buttons, .btn-proceed-to-next').parent();
        if ($buttonsSection.length) {
          _$errorMsg.insertBefore($buttonsSection);
        } else {
          $footer.prepend(_$errorMsg);
        }

        // Error message in footer will stay until user changes a variant or clears it manually
        return;
      }

      // Create error message element
      var $errorMsg = $('<div>').addClass('order-samples-error-message').text(message).css({
        'color': '#db0032',
        'font-size': '1.4rem',
        'font-weight': '400',
        'font-family': 'Simpler, sans-serif',
        'text-align': 'right',
        'padding': '0.8rem 0',
        'margin': '0'
      });

      // Insert error message only under the header (after .hue-order-item-header), never under .hue-order-item-variants
      var $header = $currentItem.find('.hue-order-item-header');
      if ($header.length) {
        $errorMsg.insertAfter($header);
      } else {
        // Fallback: prepend to item so it appears at top
        $currentItem.prepend($errorMsg);
      }

      // Make sure error message is visible
      $errorMsg.show().css({
        'display': 'block',
        'visibility': 'visible',
        'opacity': '1'
      });

      // Error message will stay until user changes a variant (handled in variant click handler)
    },
    /**
     * Update proceed button state (enabled/disabled)
     */
    updateProceedButtonState: function updateProceedButtonState(isValid) {
      if (!this.isOpen()) {
        return;
      }
      var $proceedBtn = $('#order-samples-drawer .btn-proceed-to-next');
      if ($proceedBtn.length) {
        // Button should be disabled if:
        // 1. Variants are not valid (isValid === false)
        // 2. Current hue combination is duplicate (already in cart)
        var shouldBeDisabled = !isValid || this.currentHueIsDuplicate;
        if (shouldBeDisabled) {
          $proceedBtn.prop('disabled', true).addClass('disabled');
        } else {
          $proceedBtn.prop('disabled', false).removeClass('disabled');
        }
      }
    },
    /**
     * Update footer validation message (debounced — avoids proceed button flicker when
     * variant click + several saveHueVariant AJAX responses fire updateFooterMessage in a row).
     */
    updateFooterMessage: function updateFooterMessage() {
      var self = this;
      if (!self.isOpen()) {
        return;
      }
      if (self._footerRefreshTimer) {
        clearTimeout(self._footerRefreshTimer);
      }
      self._footerRefreshTimer = setTimeout(function () {
        self._footerRefreshTimer = null;
        self._updateFooterMessageNow();
      }, 40);
    },
    _updateFooterMessageNow: function _updateFooterMessageNow() {
      var self = this;
      if (!self.isOpen()) {
        return;
      }
      var $items = $('#order-samples-drawer .hue-order-item');
      var hasInvalid = false;
      var completedCount = 0;
      var currentIndex = parseInt($('.hue-order-items').attr('data-current-hue-index') || '0', 10);
      var $currentItem = $items.eq(currentIndex);
      var currentItemValid = self.getHueItemFormValid($currentItem);
      this.updateProceedButtonState(currentItemValid);
      $items.each(function () {
        var $item = $(this);
        var isValid = self.getHueItemFormValid($item);
        if (isValid) {
          completedCount++;
        } else {
          hasInvalid = true;
        }
      });
    },
    /**
     * Restore variant selections when editing a cart item
     */
    restoreVariantSelectionsFromEdit: function restoreVariantSelectionsFromEdit() {
      var self = this;
      if (!window.editCartItemData) {
        return;
      }
      var editData = window.editCartItemData;
      var $item = $('.hue-order-item[data-product-id="' + editData.product_id + '"]').first();
      if (!$item.length) {
        return;
      }

      // STEP 1: Restore variant_1
      if (editData.variant_1) {
        var $variant1Btn = $item.find('.hue-variant-btn[data-variant="1"][data-value="' + editData.variant_1 + '"]');
        if ($variant1Btn.length) {
          // Remove active from all variant 1 buttons
          $item.find('.hue-variant-btn[data-variant="1"]').removeClass('active');
          // Add active to the correct button
          $variant1Btn.addClass('active');
        }
      }

      // STEP 2: Show/hide plaster sections based on variant_1
      var $plasterWrapper = $item.find('.plaster-sections-wrapper');
      var $variant3Group = $item.find('.hue-variant-group[data-plaster-tab-dependent="true"]');
      if (editData.variant_1 === 'shlict') {
        // Show plaster sections
        if ($plasterWrapper.length) {
          $plasterWrapper.show().attr('style', 'display: block !important; visibility: visible !important; opacity: 1 !important; height: auto !important; overflow: visible !important;').removeClass('hidden');
        }

        // STEP 3: Restore variant_3 (only if variant_1 is shlict)
        if (editData.variant_3) {
          // Save to data attribute first
          $item.data('saved-variant3', editData.variant_3);
          $item.attr('data-saved-variant3', editData.variant_3);

          // Find which tab contains this variant_3
          var foundTabType = null;
          var $savedBtn = null;
          $variant3Group.find('.hue-plaster-options').each(function () {
            var $options = $(this);
            var $btn = $options.find('.hue-plaster-btn[data-variant="3"][data-value="' + editData.variant_3 + '"]');
            if ($btn.length) {
              $savedBtn = $btn;
              foundTabType = $options.data('plaster-type');
              return false; // Break loop
            }
          });

          // Check if button exists and is not disabled before restoring
          if ($savedBtn && foundTabType && !$savedBtn.prop('disabled')) {
            // Switch to correct tab
            $item.find('.hue-plaster-tab').removeClass('active');
            $item.find('.hue-plaster-tab[data-plaster-tab="' + foundTabType + '"]').addClass('active');

            // Show correct options (use display: flex)
            $variant3Group.find('.hue-plaster-options').css('display', 'none');
            $savedBtn.closest('.hue-plaster-options').css('display', 'flex');

            // Remove active from all variant 3 buttons
            $variant3Group.find('.hue-plaster-btn[data-variant="3"]').removeClass('active');

            // Add active to the correct button
            $savedBtn.addClass('active');
          } else {
            if ($savedBtn && $savedBtn.prop('disabled')) {} else {}
          }
        }
      } else {
        // Hide plaster sections for non-shlict variants
        if ($plasterWrapper.length) {
          $plasterWrapper.hide().attr('style', 'display: none !important; visibility: hidden !important; opacity: 0 !important; height: 0 !important; overflow: hidden !important;').addClass('hidden');
        }

        // Save variant_3 to data even if sections are hidden (for future restoration)
        if (editData.variant_3) {
          $item.data('saved-variant3', editData.variant_3);
          $item.attr('data-saved-variant3', editData.variant_3);
        }
      }

      // STEP 4: Restore variant_2
      if (editData.variant_2) {
        var $variant2Btn = $item.find('.hue-variant-btn[data-variant="2"][data-value="' + editData.variant_2 + '"]');
        if ($variant2Btn.length) {
          // Remove active from all variant 2 buttons
          $item.find('.hue-variant-btn[data-variant="2"]').removeClass('active');
          // Add active to the correct button
          $variant2Btn.addClass('active');
        }
      }

      // STEP 5: Save all variants to user meta (for consistency)
      var productId = editData.product_id;
      if (productId) {
        if (editData.variant_1) {
          self.saveHueVariant(productId, '1', editData.variant_1, $item);
        }
        if (editData.variant_2) {
          self.saveHueVariant(productId, '2', editData.variant_2, $item);
        }
        if (editData.variant_3) {
          self.saveHueVariant(productId, '3', editData.variant_3, $item);
        }
      }

      // STEP 6: Validate item and update button state (validateHueItem schedules updateFooterMessage)
      self.validateHueItem($item);
    }
  };

  // Expose globally immediately (before init)
  window.OrderSamplesDrawer = OrderSamplesDrawer;

  // Initialize when document is ready
  $(document).ready(function () {
    OrderSamplesDrawer.init();
  });
})(jQuery);
/******/ })()
;