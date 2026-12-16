/******/ (() => { // webpackBootstrap
var __webpack_exports__ = {};
/*!******************************************************************!*\
  !*** ./global/template-parts/wishlist-drawer/wishlist-drawer.js ***!
  \******************************************************************/
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
/**
 * Wishlist Drawer JavaScript
 * Handles opening/closing drawer and AJAX wishlist interactions
 */

(function ($) {
  'use strict';

  var WishlistDrawer = {
    // localStorage key for wishlist items
    localStorageKey: 'tambour_wishlist_items',
    // Tracks the element that opened the drawer so focus can return on close
    _trigger: null,
    init: function init() {
      var _this = this;
      this.bindEvents();
      // Initialize button state
      this.updateOrderSamplesCount();
      this.loadWishlistOnOpen();
      // Check initial wishlist state for all heart icons on page load
      this.checkWishlistState();

      // Update login notice visibility based on login state
      this.updateLoginNotice();

      // If user is logged in and has localStorage items, merge them
      if (wishlistDrawerData.isLoggedIn) {
        var items = this.getLocalStorageItems();
        if (items.length > 0) {
          // Small delay to ensure everything is loaded
          setTimeout(function () {
            _this.mergeLocalStorageItems();
          }, 500);
        }
      }

      // Listen for successful login to merge localStorage items
      this.setupLoginListener();

      // Don't reset first-add flag on init - only reset on actual login
      // This ensures drawer opens only once after login, not on every page refresh
    },
    /**
     * Get user identifier for session tracking
     */
    getUserIdForTracking: function getUserIdForTracking() {
      // Use a simple 'logged-in' identifier since we want to reset on each login
      // This ensures that each login session gets a fresh start
      if (wishlistDrawerData.isLoggedIn) {
        return 'logged-in';
      }
      return 'guest';
    },
    /**
     * Reset first-add flag (called on login to allow drawer to open on first add)
     */
    resetFirstAddFlag: function resetFirstAddFlag() {
      // Clear all first-add flags to ensure clean state on login
      // We use a simple key since we want to reset on each login session
      var flagKey = 'wishlist_first_add_logged-in';
      sessionStorage.removeItem(flagKey);
    },
    /**
     * Check if this should be the first add (opens drawer)
     * Only works for logged-in users
     */
    isFirstAddInSession: function isFirstAddInSession() {
      // Only check for logged-in users
      if (!wishlistDrawerData.isLoggedIn) {
        return false; // For guests, use the old logic (first item check)
      }
      var flagKey = 'wishlist_first_add_logged-in';
      var hasAddedBefore = sessionStorage.getItem(flagKey) === 'true';
      var isFirst = !hasAddedBefore;
      return isFirst;
    },
    /**
     * Mark that user has added an item (so next adds won't open drawer)
     */
    markFirstAddComplete: function markFirstAddComplete() {
      // Only mark for logged-in users
      if (!wishlistDrawerData.isLoggedIn) {
        return;
      }
      var flagKey = 'wishlist_first_add_logged-in';
      sessionStorage.setItem(flagKey, 'true');
    },
    /**
     * Update login notice visibility based on login state
     */
    updateLoginNotice: function updateLoginNotice() {
      var $loginNotice = $('.wishlist-login-notice');
      if ($loginNotice.length) {
        if (wishlistDrawerData.isLoggedIn) {
          $loginNotice.hide();
        } else {
          $loginNotice.show();
        }
      }
    },
    /**
     * Setup listener for successful login to merge localStorage items
     */
    setupLoginListener: function setupLoginListener() {
      var self = this;

      // Listen for auth login success event
      $(document).on('auth:login:success', function (event, data) {
        // Update login state first
        wishlistDrawerData.isLoggedIn = true;
        if (typeof window.moveoWishlistUserLoggedIn !== 'undefined') {
          window.moveoWishlistUserLoggedIn = true;
        }
        // Hide login notice
        self.updateLoginNotice();
        // Reset first-add flag on login so drawer opens on first add
        self.resetFirstAddFlag();
        var items = self.getLocalStorageItems();
        if (items.length > 0) {
          // Wait a bit for auth vars and wishlist data to update, then refresh nonce
          setTimeout(function () {
            // Refresh nonce by getting updated auth vars
            if (typeof refreshAuthVars === 'function') {
              refreshAuthVars(function () {
                // Update isLoggedIn status and nonce
                if (typeof authModalVars !== 'undefined') {
                  wishlistDrawerData.isLoggedIn = authModalVars.isLoggedIn || true;
                  // Get fresh wishlist nonce via AJAX
                  $.ajax({
                    type: 'POST',
                    url: wishlistDrawerData.ajaxUrl,
                    data: {
                      action: 'tambour_refresh_wishlist_nonce',
                      nonce: authModalVars.nonce || wishlistDrawerData.nonce
                    },
                    success: function success(response) {
                      if (response && response.success && response.data && response.data.nonce) {
                        wishlistDrawerData.nonce = response.data.nonce;
                      }
                      // Now merge
                      self.mergeLocalStorageItems();
                    },
                    error: function error() {
                      self.mergeLocalStorageItems();
                    }
                  });
                } else {
                  // Fallback: just merge after delay
                  wishlistDrawerData.isLoggedIn = true;
                  self.mergeLocalStorageItems();
                }
              });
            } else {
              // Fallback: just merge after delay
              if (typeof authModalVars !== 'undefined' && authModalVars.isLoggedIn) {
                wishlistDrawerData.isLoggedIn = true;
              }
              self.mergeLocalStorageItems();
            }
          }, 1500);
        }
      });

      // Also check periodically if login state changed (more reliable)
      var lastLoginState = wishlistDrawerData.isLoggedIn;
      setInterval(function () {
        // Check authModalVars if available
        if (typeof authModalVars !== 'undefined') {
          var currentLoginState = authModalVars.isLoggedIn;
          if (!lastLoginState && currentLoginState) {
            // User just logged in
            wishlistDrawerData.isLoggedIn = true;
            if (typeof window.moveoWishlistUserLoggedIn !== 'undefined') {
              window.moveoWishlistUserLoggedIn = true;
            }
            // Hide login notice
            self.updateLoginNotice();
            // Reset first-add flag on login so drawer opens on first add
            self.resetFirstAddFlag();
            var items = self.getLocalStorageItems();
            if (items.length > 0) {
              if (authModalVars.nonce) {
                wishlistDrawerData.nonce = authModalVars.nonce;
              }
              self.mergeLocalStorageItems();
            }
            lastLoginState = true;
          } else if (lastLoginState && !currentLoginState) {
            // User just logged out
            wishlistDrawerData.isLoggedIn = false;
            if (typeof window.moveoWishlistUserLoggedIn !== 'undefined') {
              window.moveoWishlistUserLoggedIn = false;
            }
            // Show login notice
            self.updateLoginNotice();
            // Reset first-add flag on logout so next login will open drawer on first add
            self.resetFirstAddFlag();
            lastLoginState = false;
          } else if (currentLoginState !== lastLoginState) {
            lastLoginState = currentLoginState;
          }
        }
      }, 1000); // Check every second

      // Also check when page visibility changes (in case user logged in in another tab)
      $(document).on('visibilitychange', function () {
        if (!document.hidden) {
          // Page became visible, check if user is now logged in
          setTimeout(function () {
            if (typeof authModalVars !== 'undefined' && authModalVars.isLoggedIn && !wishlistDrawerData.isLoggedIn) {
              wishlistDrawerData.isLoggedIn = true;
              // Hide login notice
              self.updateLoginNotice();
              // Reset first-add flag on login so drawer opens on first add
              self.resetFirstAddFlag();
              var items = self.getLocalStorageItems();
              if (items.length > 0) {
                if (authModalVars.nonce) {
                  wishlistDrawerData.nonce = authModalVars.nonce;
                }
                self.mergeLocalStorageItems();
              }
            }
          }, 500);
        }
      });
    },
    /**
     * Get wishlist items from localStorage
     */
    getLocalStorageItems: function getLocalStorageItems() {
      try {
        var items = localStorage.getItem(this.localStorageKey);
        return items ? JSON.parse(items) : [];
      } catch (e) {
        return [];
      }
    },
    /**
     * Save wishlist items to localStorage
     */
    saveToLocalStorage: function saveToLocalStorage(items) {
      try {
        localStorage.setItem(this.localStorageKey, JSON.stringify(items));
      } catch (e) {}
    },
    /**
     * Add item to localStorage wishlist
     */
    addToLocalStorage: function addToLocalStorage(productId, variationId, productFamilyId, productFamilyName) {
      var items = this.getLocalStorageItems();
      var itemKey = productId + '_' + variationId;

      // Check if already exists
      var exists = items.some(function (item) {
        return item.product_id == productId && item.variation_id == variationId;
      });
      if (!exists) {
        items.push({
          product_id: productId,
          variation_id: variationId || 0,
          product_family_id: productFamilyId || '',
          product_family_name: productFamilyName || '',
          added_at: new Date().toISOString()
        });
        this.saveToLocalStorage(items);
      }
      return !exists; // Return true if added, false if already exists
    },
    /**
     * Remove item from localStorage wishlist
     */
    removeFromLocalStorage: function removeFromLocalStorage(productId, variationId) {
      var items = this.getLocalStorageItems();
      var filtered = items.filter(function (item) {
        return !(item.product_id == productId && item.variation_id == variationId);
      });
      this.saveToLocalStorage(filtered);
      return filtered.length !== items.length; // Return true if removed
    },
    /**
     * Merge localStorage items with server wishlist when user logs in
     * Uses individual add_to_wishlist AJAX calls instead of a batch merge
     */
    mergeLocalStorageItems: function mergeLocalStorageItems() {
      // Double-check user is logged in
      if (!wishlistDrawerData.isLoggedIn) {
        return;
      }

      // Prevent concurrent/duplicate merge calls
      if (this._isMerging) {
        return;
      }
      var items = this.getLocalStorageItems();
      if (items.length === 0) {
        return; // Nothing to merge
      }
      this._isMerging = true;
      var self = this;

      // Get fresh nonce if available
      var nonce = wishlistDrawerData.nonce;
      if (typeof authModalVars !== 'undefined' && authModalVars.nonce) {
        nonce = authModalVars.nonce;
        wishlistDrawerData.nonce = nonce;
      }

      // Add each item individually using the existing add_to_wishlist action
      var mergedCount = 0;
      var skippedCount = 0;
      var processedCount = 0;
      var finalCount = 0;
      items.forEach(function (item, index) {
        $.ajax({
          type: 'POST',
          url: wishlistDrawerData.ajaxUrl,
          data: {
            action: 'tambour_add_to_wishlist',
            product_id: item.product_id,
            variation_id: item.variation_id || 0,
            product_family_id: item.product_family_id || '',
            product_family_name: item.product_family_name || '',
            source_color_fan: item.source_color_fan || '',
            nonce: nonce
          },
          dataType: 'json',
          success: function success(response) {
            processedCount++;
            if (response && response.success) {
              mergedCount++;

              // Update final count from last successful response
              if (response.data && response.data.count !== undefined) {
                finalCount = response.data.count;
              }
            } else {
              skippedCount++;
            }

            // Check if all items have been processed
            if (processedCount === items.length) {
              // Clear localStorage after all items processed
              localStorage.removeItem(self.localStorageKey);

              // Update wishlist count
              if (finalCount > 0) {
                self.updateWishlistCount(finalCount);
              }

              // Reload wishlist to show merged items
              if (self.isOpen()) {
                self.loadWishlist();
              }

              // Show notification
              if (mergedCount > 0) {
                self.showNotification('גוונים מהביקור הקודם נוספו לרשימת המועדפים שלך (' + mergedCount + ' גוונים)', 'success');
              } else if (skippedCount > 0) {
                self.showNotification('כל הגוונים כבר נמצאים ברשימת המועדפים שלך', 'info');
              }

              // Release merge lock
              self._isMerging = false;

              // Update heart icons for merged items
              self.checkWishlistState();
            }
          },
          error: function error(xhr, status, _error) {
            processedCount++;
            skippedCount++;

            // Check if all items have been processed
            if (processedCount === items.length) {
              // Still clear localStorage even if some items failed
              localStorage.removeItem(self.localStorageKey);

              // Reload wishlist to show any successfully merged items
              if (self.isOpen()) {
                self.loadWishlist();
              }

              // Update heart icons
              self.checkWishlistState();

              // Show error notification if none were merged
              if (mergedCount === 0) {
                self.showNotification('שגיאה בהוספת גוונים לרשימת המועדפים', 'error');
              }

              // Release merge lock
              self._isMerging = false;
            }
          }
        });
      });
    },
    /**
     * Bind event handlers
     */
    bindEvents: function bindEvents() {
      var self = this;

      // Open drawer when wishlist button is clicked
      $(document).on('click', '.btn-wishlist-trigger, .wishlist-icon, [data-wishlist-trigger]', function (e) {
        e.preventDefault();
        e.stopPropagation();
        self._trigger = e.currentTarget;
        self.openDrawer();
      });

      // Close drawer when close button is clicked
      $(document).on('click', '#wishlist-close', function (e) {
        e.preventDefault();
        self.closeDrawer();
      });

      // Close drawer when overlay is clicked
      $(document).on('click', '#wishlist-overlay', function (e) {
        if ($(e.target).is('#wishlist-overlay')) {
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
          var $drawer = $('#wishlist-drawer');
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

      // Handle login link click - close drawer first, then open auth modal
      $(document).on('click', '.wishlist-login-link.auth-trigger', function (e) {
        e.preventDefault();
        e.stopPropagation();

        // Close the drawer first
        self.closeDrawer();

        // Wait a bit for drawer animation to start, then open auth modal
        setTimeout(function () {
          // Check if auth modal function exists
          if (typeof window.openAuthModal === 'function') {
            window.openAuthModal('input');
          } else if (typeof window.openAuthModalFallback === 'function') {
            window.openAuthModalFallback();
          } else {
            // Fallback: trigger click on auth modal elements
            var authModal = document.getElementById('auth-modal');
            var stepInput = document.getElementById('auth-step-input');
            if (authModal && stepInput) {
              var steps = document.querySelectorAll('.auth-modal-step');
              steps.forEach(function (step) {
                step.classList.remove('active');
              });
              stepInput.classList.add('active');
              authModal.classList.add('active');
              document.body.classList.add('auth-modal-open');
            }
          }
        }, 300); // Wait for drawer close animation
      });

      // Remove item from wishlist
      $(document).on('click', '.wishlist-item-remove', function (e) {
        e.preventDefault();
        e.stopPropagation();
        var $button = $(this);
        var productId = $button.data('product-id');
        var variationId = $button.data('variation-id') || 0;
        var $item = $button.closest('.wishlist-item, .neighbor-item');
        var parentProductId = parseInt($item.data('parent-id') || 0, 10);
        var heartProductId = parentProductId > 0 ? parentProductId : parseInt(productId || 0, 10);
        var huePostIdResolved = parseInt($button.data('hue-post-id') || $button.data('hue-id') || $item.data('hue-post-id') || $item.data('hue-id') || $item.find('[data-hue-post-id]').first().data('hue-post-id') || 0, 10);
        self.removeFromWishlist(productId, variationId, $item, null, undefined, huePostIdResolved || 0, heartProductId);
      });

      // Handle color swatch selection
      $(document).on('click', '.wishlist-color-swatch', function (e) {
        e.preventDefault();
        e.stopPropagation();
        var $swatch = $(this);
        var $item = $swatch.closest('.wishlist-item');

        // Update selected state
        $item.find('.wishlist-color-swatch').removeClass('selected');
        $swatch.addClass('selected');

        // Update variation ID in item
        var newVariationId = $swatch.data('variation-id');
        $item.attr('data-variation-id', newVariationId);
        $item.find('.wishlist-order-samples-btn').attr('data-variation-id', newVariationId);

        // Update product image if available
        var imageUrl = $swatch.data('image');
        if (imageUrl) {
          $item.find('.wishlist-item-image img').attr('src', imageUrl);
        }
      });

      // Handle "Order Samples" button (footer button) - with retry logic
      $(document).on('click', '#wishlist-order-samples', function (e) {
        e.preventDefault();
        e.stopPropagation();

        // Don't proceed if button is disabled
        var $button = $(this);
        if ($button.prop('disabled') || $button.hasClass('disabled')) {
          return;
        }

        // Get selected hues
        var selectedHues = [];
        $('.wishlist-item-checkbox:checked').each(function () {
          var $checkbox = $(this);
          var hueId = $checkbox.data('hue-id');
          var productId = $checkbox.data('product-id');
          if (hueId && productId) {
            selectedHues.push({
              hue_id: hueId,
              product_id: productId
            });
          }
        });
        if (selectedHues.length === 0) {
          return;
        }

        // Check if we're adding to an existing order flow
        var isAddingToExistingFlow = window._addingToExistingOrderFlow === true;
        var existingFlowHues = window._currentOrderFlowHues || [];
        if (isAddingToExistingFlow) {
          // Append selected hues to existing flow (preserve order)
          window.selectedHuesForOrder = existingFlowHues.concat(selectedHues);

          // Clear the flag
          window._addingToExistingOrderFlow = false;
          window._currentOrderFlowHues = null;
        } else {
          // Start new flow (replace existing)
          window.selectedHuesForOrder = selectedHues;
        }

        // Function to try opening/updating order samples drawer
        function tryOpenOrderSamples() {
          // Check if OrderSamplesDrawer is available
          if (typeof OrderSamplesDrawer !== 'undefined') {
            // Close wishlist drawer first
            if (typeof WishlistDrawer !== 'undefined' && typeof WishlistDrawer.closeDrawer === 'function') {
              WishlistDrawer.closeDrawer();
            }
            if (isAddingToExistingFlow && typeof OrderSamplesDrawer.loadWishlistHues === 'function') {
              // Reload the drawer with updated hues (keeps it open)
              setTimeout(function () {
                OrderSamplesDrawer.loadWishlistHues(false);
              }, 100);
            } else if (typeof OrderSamplesDrawer.openDrawer === 'function') {
              // Open drawer (new flow)
              setTimeout(function () {
                OrderSamplesDrawer.openDrawer();
              }, 100);
            }
            return true;
          }
          return false;
        }

        // Try immediately
        if (tryOpenOrderSamples()) {
          return;
        }

        // If not available, wait a bit and try again (script might still be loading)
        var retries = 0;
        var maxRetries = 10;
        var retryInterval = setInterval(function () {
          retries++;
          if (tryOpenOrderSamples()) {
            clearInterval(retryInterval);
          } else if (retries >= maxRetries) {
            clearInterval(retryInterval);

            // Fallback: manually open drawer if it exists in DOM
            var $drawer = $('#order-samples-drawer');
            var $overlay = $('#order-samples-overlay');
            if ($drawer.length > 0) {
              if (typeof WishlistDrawer !== 'undefined' && typeof WishlistDrawer.closeDrawer === 'function') {
                WishlistDrawer.closeDrawer();
              }
              $drawer.addClass('active');
              $overlay.addClass('active');
              $('body').addClass('order-samples-open');
            } else {}
          }
        }, 100);
      });

      // Handle individual "Order Samples" button on items (legacy - for non-drawer items)
      $(document).on('click', '.wishlist-order-samples-btn:not(#wishlist-order-samples)', function (e) {
        e.preventDefault();
        var $button = $(this);
        var productId = $button.data('product-id');
        var variationId = $button.data('variation-id') || 0;

        // Redirect to product page with variation selected
        var productUrl = $button.closest('.wishlist-item').find('.wishlist-item-title a').attr('href');
        if (productUrl) {
          var separator = productUrl.indexOf('?') !== -1 ? '&' : '?';
          window.location.href = productUrl + separator + 'variation_id=' + variationId;
        }
      });

      // When a hue is added to cart (from order samples or elsewhere), unfill its heart so UI matches wishlist state
      $(document.body).on('hue_added_to_cart', function (e, productId, variationId, huePostId) {
        if (!productId) return;
        var huePostIdAttr = huePostId && parseInt(huePostId, 10) > 0 ? '[data-hue-post-id="' + parseInt(huePostId, 10) + '"]' : '';
        var baseSel = '.neighbor-icon-heart[data-product-id="' + productId + '"]' + huePostIdAttr + ', [data-wishlist-heart][data-product-id="' + productId + '"]' + huePostIdAttr + ', .neighbor-icon-btn.neighbor-icon-heart[data-product-id="' + productId + '"]' + huePostIdAttr + ', .floating-action-btn.favorite[data-product-id="' + productId + '"]' + huePostIdAttr;
        var $allHearts = $(baseSel);
        var $hearts = $allHearts;
        if (variationId && variationId > 0) {
          $hearts = $allHearts.filter(function () {
            var $el = $(this);
            var vid = $el.data('variation-id') || 0;
            var matchVariation = parseInt(vid, 10) === parseInt(variationId, 10);
            if (huePostId && parseInt(huePostId, 10) > 0) {
              var elHuePostId = $el.data('hue-post-id') || $el.attr('data-hue-post-id') || 0;
              return matchVariation && parseInt(elHuePostId, 10) === parseInt(huePostId, 10);
            }
            return matchVariation;
          });
          if ($hearts.length === 0) $hearts = $allHearts;
        }
        $hearts.each(function () {
          var $heart = $(this);
          $heart.removeClass('in-wishlist').data('in-wishlist', false).attr('data-in-wishlist', 'false').data('actual-wishlist-state', false);
          var strokeColor = $heart.hasClass('floating-action-btn') ? '#FFF' : $heart.closest('.neighbor-square, .neighbor-item').hasClass('light-text') ? '#FFF' : '#333032';
          var $path = $heart.find('svg path, span svg path, path');
          $path.each(function () {
            $(this).attr('fill', 'none').attr('stroke', strokeColor);
          });
          $heart.find('svg').removeClass('filled');
          $heart.attr('aria-label', typeof wishlistDrawerData !== 'undefined' && wishlistDrawerData.messages && wishlistDrawerData.messages.addToWishlist ? wishlistDrawerData.messages.addToWishlist : 'הוסף למועדפים');
        });
      });

      // Catch-all: any click on a <button> inside the neighbor-square's .neighbor-icons
      // toolbar (the button itself or its inner SVG) must NOT navigate the wrapping
      // <a class="neighbor-item">. Scoped to <button> only — the wishlist drawer also
      // renders checkbox+label pairs inside .neighbor-icons, and a blanket
      // preventDefault would cancel the label's default action (toggling the
      // checkbox), breaking multi-select and the order-samples button enable state.
      // We don't stopPropagation, so the specific button handlers (heart / plus)
      // still run for real button clicks.
      $(document).on('click', '.neighbor-icons button', function (e) {
        e.preventDefault();
      });

      // Handle heart icon clicks on color swatches/variants
      $(document).on('click', '.neighbor-icon-heart, .color-swatch-heart, [data-wishlist-heart]', function (e) {
        e.preventDefault();
        e.stopPropagation();
        var $heart = $(this);
        var productId = parseInt($heart.data('product-id')) || parseInt($heart.closest('[data-product-id]').data('product-id')) || 0;
        var variationId = parseInt($heart.data('variation-id')) || parseInt($heart.closest('[data-variation-id]').data('variation-id')) || 0;
        var productFamilyId = $heart.data('product-family-id') || $heart.closest('[data-product-family-id]').data('product-family-id') || '';
        var productFamilyName = $heart.data('product-family-name') || $heart.closest('[data-product-family-name]').data('product-family-name') || '';
        if (!productId || productId <= 0) {
          self.showNotification(wishlistDrawerData.messages.addError || 'שגיאה: לא נמצא מזהה מוצר', 'error');
          return;
        }

        // Check if already in wishlist
        // IMPORTANT: If product is in cart, check actual wishlist state from data attribute
        // Otherwise check from class/data attributes
        var isInWishlist = false;
        var actualWishlistState = $heart.data('actual-wishlist-state');
        if (actualWishlistState !== undefined) {
          // Product is in cart - use stored actual state
          isInWishlist = actualWishlistState === true || actualWishlistState === 'true';
        } else {
          // Product not in cart - check normal state
          isInWishlist = $heart.hasClass('in-wishlist') || $heart.data('in-wishlist') === 'true' || $heart.data('in-wishlist') === true;
        }
        if (isInWishlist) {
          // Already in wishlist - remove it
          var huePostIdFromHeart = parseInt($heart.data('hue-post-id') || $heart.data('hue-id') || $heart.closest('[data-hue-post-id]').data('hue-post-id') || 0, 10);
          self.removeFromWishlist(productId, variationId, null, $heart, undefined, huePostIdFromHeart || 0);
        } else {
          // Not in wishlist - add it (will open drawer automatically if first item)
          self.addToWishlist(productId, variationId, $heart, false, productFamilyId, productFamilyName);
        }
      });

      // Handle select all checkbox
      $(document).on('change', '#wishlist-select-all-checkbox', function (e) {
        var isChecked = $(this).is(':checked');
        var $allCheckboxes = $('.wishlist-item-checkbox');

        // Select/deselect all checkboxes and trigger change event to update plus icons
        $allCheckboxes.prop('checked', isChecked).trigger('change');

        // Sync aria-checked on the label
        $('#wishlist-select-all').attr('aria-checked', isChecked ? 'true' : 'false');

        // Update button count
        self.updateOrderSamplesCount();
      });

      // Allow Space/Enter on the select-all label to toggle the checkbox
      $(document).on('keydown', '#wishlist-select-all', function (e) {
        if (e.key === ' ' || e.key === 'Enter') {
          e.preventDefault();
          $('#wishlist-select-all-checkbox').trigger('click');
        }
      });

      // Handle individual checkbox changes - update select all state and button count
      $(document).on('change', '.wishlist-item-checkbox', function (e) {
        self.updateSelectAllState();
        self.updateOrderSamplesCount();
      });

      // Handle X icon button click to remove from wishlist
      $(document).on('click', '.checkbox-icon-remove-btn', function (e) {
        e.preventDefault();
        e.stopPropagation();
        e.stopImmediatePropagation(); // Prevent any other handlers

        var $removeBtn = $(this);
        var productId = parseInt($removeBtn.data('product-id')) || 0;
        var hueId = parseInt($removeBtn.data('hue-id')) || 0;
        var variationId = 0; // Hues are simple products, not variable

        if (!productId || productId <= 0) {
          return false;
        }

        // Find the neighbor square element for smooth fade-out
        var $neighborSquare = $removeBtn.closest('.neighbor-item');
        var huePostIdFromItem = parseInt($removeBtn.data('hue-post-id') || $removeBtn.data('hue-id') || $neighborSquare.find('[data-hue-post-id]').first().data('hue-post-id') || 0, 10);
        // Remove from wishlist with the neighbor square element for smooth removal
        var parentProductId = parseInt($neighborSquare.data('parent-id') || 0, 10);
        var heartProductId = parentProductId > 0 ? parentProductId : productId;
        self.removeFromWishlist(productId, variationId, $neighborSquare, null, undefined, huePostIdFromItem || 0, heartProductId);
        return false;
      });
    },
    /**
     * Open the wishlist drawer
     */
    openDrawer: function openDrawer() {
      $('#wishlist-drawer').addClass('active');
      $('#wishlist-overlay').addClass('active');
      $('body').addClass('wishlist-open'); // Prevent body scroll
      $('[data-wishlist-trigger]').attr('aria-expanded', 'true');
      this.loadWishlist();

      // Move focus to the close button so screen readers / keyboard users land on
      // a single predictable element when the drawer opens.
      requestAnimationFrame(function () {
        $('#wishlist-close').focus();
      });
    },
    /**
     * Close the wishlist drawer
     */
    closeDrawer: function closeDrawer() {
      var self = this;
      $('#wishlist-drawer').removeClass('active');
      $('#wishlist-overlay').removeClass('active');
      $('body').removeClass('wishlist-open');
      $('[data-wishlist-trigger]').attr('aria-expanded', 'false');

      // Return focus to the element that opened the drawer
      if (self._trigger && typeof self._trigger.focus === 'function') {
        self._trigger.focus();
        self._trigger = null;
      }
    },
    /**
     * Check if drawer is open
     */
    isOpen: function isOpen() {
      return $('#wishlist-drawer').hasClass('active');
    },
    /**
     * Load wishlist content via AJAX (or localStorage for logged-out users)
     */
    loadWishlist: function loadWishlist() {
      var self = this;

      // If user is not logged in, load from localStorage via AJAX
      if (!wishlistDrawerData.isLoggedIn) {
        $('#wishlist-loading').show();
        $('#wishlist-content').hide();
        $('#wishlist-empty').hide();
        var items = this.getLocalStorageItems();
        if (items.length === 0) {
          $('#wishlist-loading').hide();
          this.toggleEmptyState(true);
          return;
        }

        // Send localStorage items to server to render neighbor squares
        $.ajax({
          type: 'POST',
          url: wishlistDrawerData.ajaxUrl,
          data: {
            action: 'tambour_get_wishlist_items',
            localstorage_items: JSON.stringify(items),
            nonce: wishlistDrawerData.nonce
          },
          success: function success(response) {
            $('#wishlist-loading').hide();
            if (response.success && response.data) {
              var hasItems = response.data.html && (response.data.html.indexOf('wishlist-items-grid') !== -1 || response.data.html.indexOf('neighbor-item') !== -1 || response.data.html.indexOf('wishlist-item-square') !== -1);
              var isEmpty = response.data.html && response.data.html.indexOf('wishlist-empty-message') !== -1;
              if (hasItems && !isEmpty) {
                var savedCheckedIds = self.getCheckedWishlistProductIds();
                $('#wishlist-items-grid').html(response.data.html);
                self.restoreWishlistCheckboxes(savedCheckedIds);
                self.toggleEmptyState(false);
                self.updateSelectAllState();
                self.updateOrderSamplesCount();
              } else {
                self.toggleEmptyState(true);
              }
              if (response.data.count !== undefined && response.data.count !== null) {
                self.updateWishlistCount(response.data.count);
              }
            } else {
              self.toggleEmptyState(true);
            }
          },
          error: function error() {
            $('#wishlist-loading').hide();
            self.toggleEmptyState(true);
          }
        });
        return;
      }

      // User is logged in - load via AJAX; keep content visible during refresh to avoid jump
      var hadContent = $('#wishlist-items-grid .neighbor-item, #wishlist-items-grid .wishlist-item').length > 0;
      $('#wishlist-loading').show();
      if (!hadContent) {
        $('#wishlist-content').hide();
      }
      $('#wishlist-empty').hide();
      $.ajax({
        type: 'POST',
        url: wishlistDrawerData.ajaxUrl,
        data: {
          action: 'tambour_get_wishlist_items',
          nonce: wishlistDrawerData.nonce
        },
        success: function success(response) {
          $('#wishlist-loading').hide();
          if (response.success && response.data) {
            // Always show the HTML if we have it (let the server-side render decide)
            // The server will return either items or empty message
            if (response.data.html) {
              // Check if it's an empty message
              var isEmpty = response.data.html.indexOf('wishlist-empty-message') !== -1;
              if (isEmpty) {
                self.toggleEmptyState(true);
              } else {
                var savedCheckedIds = self.getCheckedWishlistProductIds();
                $('#wishlist-items-grid').html(response.data.html);
                self.restoreWishlistCheckboxes(savedCheckedIds);
                self.toggleEmptyState(false);
                self.updateSelectAllState();
                self.updateOrderSamplesCount();
              }
            } else {
              $('#wishlist-content').hide();
              $('#wishlist-empty').show();
            }
            if (response.data.count !== undefined && response.data.count !== null) {
              self.updateWishlistCount(response.data.count);
            }
          } else {
            $('#wishlist-empty').show();
          }
        },
        error: function error() {
          $('#wishlist-loading').hide();
          $('#wishlist-empty').show();
        }
      });
    },
    /**
     * Load wishlist when drawer opens
     */
    loadWishlistOnOpen: function loadWishlistOnOpen() {
      // Pre-load wishlist count on page load
      // Only update if we have a valid count from the server
      if (wishlistDrawerData.wishlistCount !== undefined && wishlistDrawerData.wishlistCount !== null) {
        this.updateWishlistCount(wishlistDrawerData.wishlistCount);
      }
    },
    /**
     * Add product to wishlist
     * @param {number} productId - Product ID
     * @param {number} variationId - Variation ID (0 for simple products)
     * @param {jQuery} $heartElement - Heart icon element
     * @param {boolean} openDrawer - Whether to open drawer after adding (default: false)
     */
    /**
     * GA4 add_to_wishlist. The item is built server-side (inc/analytics.php);
     * a heart injected by the color-advisor tool carries data-source="color_advisor".
     */
    trackAddToWishlist: function trackAddToWishlist(productId, $heartElement) {
      if (!window.tambourAnalytics || !productId) {
        return;
      }
      var source = $heartElement && $heartElement.data('source') || 'site';
      window.tambourAnalytics.fetchItem({
        product_id: productId,
        source: source
      }, function (item) {
        window.tambourAnalytics.itemEvent('add_to_wishlist', [item]);
      });
    },
    addToWishlist: function addToWishlist(productId, variationId, $heartElement, openDrawer, productFamilyId, productFamilyName) {
      var self = this;
      // openDrawer parameter is no longer used - we determine it based on count
      // Keeping it for backward compatibility but not using it

      // If user is not logged in, save to localStorage
      if (!wishlistDrawerData.isLoggedIn) {
        if ($heartElement) {
          $heartElement.addClass('loading');
        }
        var added = this.addToLocalStorage(productId, variationId || 0, productFamilyId || '', productFamilyName || '');
        if (added) {
          this.trackAddToWishlist(productId, $heartElement);
        }
        if ($heartElement) {
          $heartElement.removeClass('loading');
          if (added) {
            $heartElement.addClass('in-wishlist').data('in-wishlist', true);
            // Update actual-wishlist-state if product is in cart
            $heartElement.data('actual-wishlist-state', true);

            // Determine fill color based on element type and parent text color class
            var fillColor = '#333032';
            var strokeColor = '#333032';

            // Floating action button always uses white fill
            if ($heartElement.hasClass('floating-action-btn') || $heartElement.hasClass('favorite')) {
              fillColor = '#FFF';
              strokeColor = '#FFF';
            } else {
              // For neighbor-square hearts, determine color based on parent text color class
              var $parent = $heartElement.closest('.neighbor-square, .neighbor-item');
              if ($parent.hasClass('light-text')) {
                fillColor = '#FFF';
                strokeColor = '#FFF';
              } else if ($parent.hasClass('dark-text')) {
                fillColor = '#000';
                strokeColor = '#000';
              }
            }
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
                $(this).attr('fill', fillColor).attr('stroke', strokeColor);
              });
            }
          }
        }

        // Update count from localStorage
        var items = this.getLocalStorageItems();
        var previousCount = wishlistDrawerData.wishlistCount || 0;
        var newCount = items.length;
        var isFirstItem = previousCount === 0 && newCount === 1;
        this.updateWishlistCount(newCount);
        if (isFirstItem) {
          // Load and show localStorage items
          this.loadWishlist();
          // Capture the heart as the drawer's trigger so closeDrawer()
          // can return focus to it (WCAG 2.4.3). Auto-open from this
          // branch bypasses the notification's "למועדפים" button.
          if ($heartElement && $heartElement.length) {
            this._trigger = $heartElement[0];
          }
          this.openDrawer();
        } else {
          // Get product data from heart element
          var productData = {};
          if ($heartElement) {
            productData = {
              color_name: $heartElement.data('color-name') || $heartElement.closest('.neighbor-item').find('.neighbor-title').text() || '',
              color_id: $heartElement.data('color-id') || $heartElement.closest('.neighbor-item').find('.neighbor-id').text() || '',
              hue_image_url: $heartElement.data('hue-image-url') || '',
              rgb_value: $heartElement.data('rgb-color') || '',
              product_id: productId || $heartElement.data('product-id') || 0,
              hue_post_id: $heartElement.data('hue-post-id') || $heartElement.data('hue-id') || 0
            };
            if ($heartElement.data('can-order') !== undefined) {
              productData.can_order = $heartElement.data('can-order');
            }
          } else {
            // If no heart element, at least include product_id
            productData.product_id = productId || 0;
          }
          this.showNotification('גוון נוסף לרשימת המועדפים', 'success', productData, $heartElement);
          // Update drawer if open
          if (this.isOpen()) {
            this.loadWishlist();
          }
        }
        return; // Exit early for logged-out users
      }

      // User is logged in - proceed with AJAX
      if ($heartElement) {
        $heartElement.addClass('loading');
      }

      // When the heart is clicked from a collections-fans hue lobby, send the
      // page's collection name so SF FanName follows the wishlist entry.
      var heartSourceColorFan = window.orderSamplesParams && window.orderSamplesParams.currentCollectionFan ? String(window.orderSamplesParams.currentCollectionFan) : '';
      $.ajax({
        type: 'POST',
        url: wishlistDrawerData.ajaxUrl,
        data: {
          action: 'tambour_add_to_wishlist',
          product_id: productId,
          variation_id: variationId || 0,
          product_family_id: productFamilyId || '',
          product_family_name: productFamilyName || '',
          source_color_fan: heartSourceColorFan,
          nonce: wishlistDrawerData.nonce
        },
        dataType: 'json',
        success: function success(response) {
          // Handle response - check if it's a string that needs parsing
          if (typeof response === 'string') {
            try {
              response = JSON.parse(response);
            } catch (e) {
              self.showNotification(wishlistDrawerData.messages.addError || 'שגיאה בהוספת הגוון לרשימת המועדפים', 'error');
              return;
            }
          }
          if (response && response.success && response.data) {
            self.trackAddToWishlist(productId, $heartElement);
            // Update heart icon state
            if ($heartElement) {
              $heartElement.addClass('in-wishlist').data('in-wishlist', true);
              // Update actual-wishlist-state if product is in cart
              $heartElement.data('actual-wishlist-state', true);

              // Determine fill color based on element type and parent text color class
              var _fillColor = '#333032'; // Default dark gray/black
              var _strokeColor = '#333032';

              // Floating action button always uses white fill
              if ($heartElement.hasClass('floating-action-btn') || $heartElement.hasClass('favorite')) {
                _fillColor = '#FFF';
                _strokeColor = '#FFF';
              } else {
                // For neighbor-square hearts, determine color based on parent text color class
                var _$parent = $heartElement.closest('.neighbor-square, .neighbor-item');
                if (_$parent.hasClass('light-text')) {
                  _fillColor = '#FFF'; // White for light text (white text = white fill)
                  _strokeColor = '#FFF';
                } else if (_$parent.hasClass('dark-text')) {
                  _fillColor = '#000'; // Black for dark text (black text = black fill)
                  _strokeColor = '#000';
                }
              }

              // Fill the heart icon - try multiple selectors (SVG might be nested in span)
              var _$path = $heartElement.find('svg path');
              if (_$path.length === 0) {
                _$path = $heartElement.find('span svg path');
              }
              if (_$path.length === 0) {
                _$path = $heartElement.find('svg g path');
              }
              if (_$path.length === 0) {
                _$path = $heartElement.find('path');
              }
              if (_$path.length > 0) {
                // Apply fill and stroke to all paths found
                _$path.each(function () {
                  $(this).attr('fill', _fillColor).attr('stroke', _strokeColor);
                });
                $heartElement.find('svg').addClass('filled');
              } else {}
            }

            // Update ALL neighbor-square heart icons on the page
            var $neighborHearts = $('.neighbor-icon-heart[data-product-id="' + productId + '"]');
            $neighborHearts.each(function () {
              var $neighborHeart = $(this);
              var heartVariationId = parseInt($neighborHeart.data('variation-id') || 0);

              // Only update if variation IDs match (or both are 0)
              if (parseInt(variationId || 0) === heartVariationId) {
                $neighborHeart.addClass('in-wishlist').data('in-wishlist', true);
                $neighborHeart.attr('data-in-wishlist', 'true');
                // Update actual-wishlist-state if product is in cart
                $neighborHeart.data('actual-wishlist-state', true);

                // Determine fill color based on parent text color class
                var $neighborParent = $neighborHeart.closest('.neighbor-square, .neighbor-item');
                var neighborFillColor = '#333032';
                var neighborStrokeColor = '#333032';
                if ($neighborParent.hasClass('light-text')) {
                  neighborFillColor = '#FFF';
                  neighborStrokeColor = '#FFF';
                } else if ($neighborParent.hasClass('dark-text')) {
                  neighborFillColor = '#000';
                  neighborStrokeColor = '#000';
                }
                var $neighborPath = $neighborHeart.find('svg path');
                if ($neighborPath.length === 0) {
                  $neighborPath = $neighborHeart.find('span svg path');
                }
                if ($neighborPath.length === 0) {
                  $neighborPath = $neighborHeart.find('svg g path');
                }
                if ($neighborPath.length === 0) {
                  $neighborPath = $neighborHeart.find('path');
                }
                if ($neighborPath.length > 0) {
                  $neighborPath.each(function () {
                    $(this).attr('fill', neighborFillColor).attr('stroke', neighborStrokeColor);
                  });
                }
              }
            });

            // Get previous count to determine if this is the first item
            // Use initial wishlist count from data (badge is hidden)
            var _previousCount = wishlistDrawerData.wishlistCount || 0;
            var _newCount = response.data.count || 0;
            var _isFirstItem = _previousCount === 0 && _newCount === 1;

            // Check if this is the first add in the current session (after login)
            var isFirstAddInSession = self.isFirstAddInSession();

            // Update wishlist count
            self.updateWishlistCount(_newCount);

            // Check if HTML contains items (look for neighbor-item which is what gets rendered)
            var hasItems = response.data.html && (response.data.html.indexOf('neighbor-item') !== -1 || response.data.html.indexOf('wishlist-item-square') !== -1 || response.data.html.indexOf('wishlist-items-grid') !== -1);
            var isEmpty = response.data.html && response.data.html.indexOf('wishlist-empty-message') !== -1;

            // First add in session (after login): Open drawer without notification
            // Only check isFirstAddInSession for logged-in users
            var shouldOpenDrawer = wishlistDrawerData.isLoggedIn && isFirstAddInSession;
            if (shouldOpenDrawer) {
              // Mark that first add is complete
              self.markFirstAddComplete();
              // Set content before opening
              if (response.data.html) {
                $('#wishlist-items-grid').html(response.data.html);
                if (hasItems && !isEmpty) {
                  self.toggleEmptyState(false);
                } else {
                  self.toggleEmptyState(true);
                }

                // Update select all state after content loads
                self.updateSelectAllState();
                // Update order samples button count
                self.updateOrderSamplesCount();
              }
              // Capture the heart as the drawer's trigger so closeDrawer()
              // can return focus to it (WCAG 2.4.3). Auto-open from this
              // branch bypasses the notification's "למועדפים" button.
              if ($heartElement && $heartElement.length) {
                self._trigger = $heartElement[0];
              }
              self.openDrawer();
              // NO notification for first add in session
            } else {
              // Subsequent adds: Show notification only, don't open drawer
              // Get product data from response or heart element
              var _productData = response.data.product_data || {};

              // If productData from response doesn't have color_name or color_id, try to get from heart element
              if (!_productData || !_productData.color_name && !_productData.color_id) {
                // Fallback to heart element data
                if ($heartElement) {
                  _productData = {
                    color_name: $heartElement.data('color-name') || $heartElement.closest('.neighbor-item').find('.neighbor-title').text() || '',
                    color_id: $heartElement.data('color-id') || $heartElement.closest('.neighbor-item').find('.neighbor-id').text() || '',
                    hue_image_url: $heartElement.data('hue-image-url') || '',
                    rgb_value: $heartElement.data('rgb-color') || ''
                  };

                  // If still no color_name/color_id, try to get from the current hue page context
                  if (!_productData.color_name && !_productData.color_id) {
                    // Try to get from hue hero section or page context
                    var $hueHero = $('.hue-hero');
                    if ($hueHero.length) {
                      var $hueTitle = $hueHero.find('.hue-title, h1');
                      var $hueId = $hueHero.find('.hue-id, [data-color-id]');
                      if ($hueTitle.length && $hueTitle.text().trim()) {
                        _productData.color_name = $hueTitle.text().trim();
                      }
                      if ($hueId.length) {
                        var colorId = $hueId.data('color-id') || $hueId.text().trim();
                        if (colorId) {
                          _productData.color_id = colorId;
                        }
                      }

                      // Try to get RGB value from hue hero
                      var $hueColor = $hueHero.find('[data-rgb-color]');
                      if ($hueColor.length && !_productData.rgb_value) {
                        _productData.rgb_value = $hueColor.data('rgb-color') || '';
                      }

                      // Try to get hue image from hue hero
                      var $hueImage = $hueHero.find('img[src*="hue"], .hue-image img');
                      if ($hueImage.length && !_productData.hue_image_url) {
                        _productData.hue_image_url = $hueImage.attr('src') || '';
                      }
                    }
                  }
                }
              }

              // Add product_id and hue_post_id to productData for order samples drawer
              // Get hue_post_id from heart element or try to get from product_id
              if (!_productData.product_id) {
                _productData.product_id = productId;
              }
              if (!_productData.hue_post_id && $heartElement) {
                // Try to get hue_post_id from heart element data attributes
                var huePostId = $heartElement.data('hue-post-id') || $heartElement.data('hue-id') || 0;
                if (huePostId > 0) {
                  _productData.hue_post_id = huePostId;
                } else if (productId > 0) {
                  // If we have product_id but no hue_post_id, we'll need to get it from the product
                  // For now, we'll try to find it from the heart element's closest neighbor-square
                  var $neighborSquare = $heartElement.closest('.neighbor-square');
                  if ($neighborSquare.length) {
                    var neighborHuePostId = $neighborSquare.data('hue-post-id') || $neighborSquare.data('hue-id') || 0;
                    if (neighborHuePostId > 0) {
                      _productData.hue_post_id = neighborHuePostId;
                    }
                  }
                }
              }

              // Only show notification if we have at least color_name or color_id (to ensure new design)
              if (_productData.color_name || _productData.color_id) {
                self.showNotification(wishlistDrawerData.messages.addedToWishlist || 'גוון נוסף לרשימת המועדפים', 'success', _productData, $heartElement);
              } else {
                // If we still don't have product data, don't show notification (to avoid old design)
              }

              // Update drawer content if already open
              if (self.isOpen() && response.data.html) {
                $('#wishlist-items-grid').html(response.data.html);
                if (hasItems && !isEmpty) {
                  self.toggleEmptyState(false);
                } else {
                  self.toggleEmptyState(true);
                }

                // Update select all state after content updates
                self.updateSelectAllState();
                // Update order samples button count
                self.updateOrderSamplesCount();
              }
            }
          } else {
            // Handle error response
            var errorMsg = response && response.data && response.data.message || response && response.message || wishlistDrawerData.messages.addError || 'שגיאה בהוספת הגוון לרשימת המועדפים';
            self.showNotification(errorMsg, 'error');
          }
        },
        error: function error(xhr, status, _error2) {
          // Try to parse response if it exists
          var errorMsg = wishlistDrawerData.messages.addError || 'שגיאה בהוספת הגוון לרשימת המועדפים';
          if (xhr.responseText) {
            try {
              var parsed = JSON.parse(xhr.responseText);
              if (parsed.data && parsed.data.message) {
                errorMsg = parsed.data.message;
              } else if (parsed.message) {
                errorMsg = parsed.message;
              }
            } catch (e) {
              // Response is not JSON, use default message
            }
          }
          self.showNotification(errorMsg, 'error');
        },
        complete: function complete() {
          if ($heartElement) {
            $heartElement.removeClass('loading');
          }
        }
      });
    },
    /**
     * Remove product from wishlist
     * @param {number} productId - Product ID
     * @param {number} variationId - Variation ID (0 for simple products)
     * @param {jQuery} $itemElement - Item element in drawer (optional)
     * @param {jQuery} $heartElement - Heart icon element (optional)
     * @param {boolean} showNotification - Whether to show notification (optional)
     * @param {number} huePostId - Hue post ID for exact match (optional; also derived from $heartElement when present)
     * @param {number} heartProductId - Product ID used by on-page hearts (optional; defaults to productId)
     */
    removeFromWishlist: function removeFromWishlist(productId, variationId, $itemElement, $heartElement, showNotification, huePostId, heartProductId) {
      var self = this;
      var huePostIdResolved = huePostId && parseInt(huePostId, 10) > 0 ? parseInt(huePostId, 10) : $heartElement ? parseInt($heartElement.data('hue-post-id') || $heartElement.data('hue-id') || $heartElement.closest('[data-hue-post-id]').data('hue-post-id') || 0, 10) : 0;
      var targetHeartProductId = parseInt(heartProductId || productId || 0, 10);
      var rawProductId = parseInt(productId || 0, 10);
      var heartProductIds = [];
      if (targetHeartProductId > 0) {
        heartProductIds.push(targetHeartProductId);
      }
      if (rawProductId > 0 && rawProductId !== targetHeartProductId) {
        heartProductIds.push(rawProductId);
      }

      // Default to showing notification unless explicitly set to false
      if (showNotification === undefined) {
        showNotification = true;
      }

      // If user is not logged in, remove from localStorage
      if (!wishlistDrawerData.isLoggedIn) {
        if ($heartElement) {
          $heartElement.addClass('loading');
        }
        if ($itemElement && $itemElement.hasClass('neighbor-item')) {
          $itemElement.addClass('wishlist-removing');
        }
        var removed = this.removeFromLocalStorage(productId, variationId || 0);
        if ($heartElement) {
          $heartElement.removeClass('loading');
          if (removed) {
            $heartElement.removeClass('in-wishlist').data('in-wishlist', false);
            // Update actual-wishlist-state if product is in cart
            $heartElement.data('actual-wishlist-state', false);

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
        }
        if ($itemElement && $itemElement.hasClass('neighbor-item')) {
          $itemElement.removeClass('wishlist-removing');
          $itemElement.fadeOut(220, function () {
            $(this).remove();
            // Keep UI stable for logged-out users: update controls without full reload
            self.updateSelectAllState();
            self.updateOrderSamplesCount();
            var $remainingItems = $('#wishlist-items-grid .neighbor-item, #wishlist-items-grid .wishlist-item');
            if ($remainingItems.length === 0) {
              self.toggleEmptyState(true);
            }
          });
        }

        // Update count
        var items = this.getLocalStorageItems();
        this.updateWishlistCount(items.length);
        if (removed) {
          // Keep all heart icons in sync across the page (not just the clicked source element)
          var baseSel = heartProductIds.map(function (pid) {
            return '.neighbor-icon-heart[data-product-id="' + pid + '"]' + ', [data-wishlist-heart][data-product-id="' + pid + '"]' + ', .neighbor-icon-btn.neighbor-icon-heart[data-product-id="' + pid + '"]' + ', .floating-action-btn.favorite[data-product-id="' + pid + '"]';
          }).join(', ');
          var $allHearts = $(baseSel);
          var $matchingHearts = $allHearts;
          if (variationId && variationId > 0 || huePostIdResolved > 0) {
            $matchingHearts = $allHearts.filter(function () {
              var $el = $(this);
              if (variationId && variationId > 0) {
                var heartVariationId = parseInt($el.data('variation-id') || 0, 10);
                if (heartVariationId > 0 && heartVariationId !== parseInt(variationId, 10)) {
                  return false;
                }
              }
              if (huePostIdResolved > 0) {
                var elHuePostId = parseInt($el.data('hue-post-id') || $el.attr('data-hue-post-id') || $el.data('hue-id') || $el.attr('data-hue-id') || 0, 10);
                if (elHuePostId > 0 && elHuePostId !== huePostIdResolved) {
                  return false;
                }
              }
              return true;
            });
            if ($matchingHearts.length === 0 && $allHearts.length > 0) {
              $matchingHearts = $allHearts;
            }
          }
          $matchingHearts.each(function () {
            var $heart = $(this);
            $heart.removeClass('in-wishlist').data('in-wishlist', false);
            $heart.attr('data-in-wishlist', 'false');
            $heart.data('actual-wishlist-state', false);
            $heart.attr('aria-label', 'הוסף למועדפים');
            var $parent = $heart.closest('.neighbor-square, .neighbor-item');
            var strokeColor = '#333032';
            if ($heart.hasClass('floating-action-btn')) {
              strokeColor = '#FFF';
            } else if ($parent.hasClass('light-text')) {
              strokeColor = '#FFF';
            } else if ($parent.hasClass('dark-text')) {
              strokeColor = '#000';
            }
            var $path = $heart.find('svg path');
            if ($path.length === 0) {
              $path = $heart.find('span svg path');
            }
            if ($path.length === 0) {
              $path = $heart.find('svg g path');
            }
            if ($path.length === 0) {
              $path = $heart.find('path');
            }
            if ($path.length > 0) {
              $path.each(function () {
                $(this).attr('fill', 'none').attr('stroke', strokeColor);
              });
              $heart.find('svg').removeClass('filled');
            }
          });

          // Get product data from heart element or item element (for notification color square + texture image)
          var productData = {};
          var $neighborItem = $heartElement ? $heartElement.closest('.neighbor-item') : $itemElement;
          var textureFanNames = ['זמש', 'ג\'ינס', 'גליטר', 'בטון', 'משי פראי', 'פשתן', 'טיח ערבה', 'רובה'];
          if ($heartElement) {
            productData = {
              color_name: $heartElement.data('color-name') || $neighborItem.find('.neighbor-title').text() || '',
              color_id: $heartElement.data('color-id') || $neighborItem.find('.neighbor-id').text() || '',
              hue_image_url: $heartElement.data('hue-image-url') || '',
              rgb_value: $heartElement.data('rgb-color') || ''
            };
          } else if ($itemElement) {
            productData = {
              color_name: $itemElement.find('.neighbor-title').text() || '',
              color_id: $itemElement.find('.neighbor-id').text() || '',
              hue_image_url: $itemElement.data('hue-image-url') || '',
              rgb_value: $itemElement.data('rgb-color') || ''
            };
          }
          if ($neighborItem && $neighborItem.length) {
            var fanDeckName = ($neighborItem.data('fan-deck-name') || '').trim();
            productData.is_texture_fan = fanDeckName && textureFanNames.indexOf(fanDeckName) !== -1;
          }
          // Only show notification if explicitly requested
          if (showNotification) {
            this.showNotification('גוון הוסר מרשימת המועדפים', 'removed', productData, $heartElement);
          }
          heartProductIds.forEach(function (pid) {
            $(document).trigger('wishlist-item-removed', [pid]);
          });
        }
        return; // Exit early for logged-out users
      }

      // User is logged in - proceed with AJAX
      // Add loading state to heart element if present
      if ($heartElement) {
        $heartElement.addClass('loading');
      }

      // Add loading state to neighbor square if present (for X icon removal)
      if ($itemElement && $itemElement.hasClass('neighbor-item')) {
        $itemElement.addClass('wishlist-removing');
      }
      $.ajax({
        type: 'POST',
        url: wishlistDrawerData.ajaxUrl,
        data: {
          action: 'tambour_remove_from_wishlist',
          product_id: productId,
          variation_id: variationId,
          nonce: wishlistDrawerData.nonce
        },
        success: function success(response) {
          if (response.success) {
            // Update ALL heart icons on the page that match this product/variation/hue
            var _baseSel = heartProductIds.map(function (pid) {
              return '.neighbor-icon-heart[data-product-id="' + pid + '"]' + ', [data-wishlist-heart][data-product-id="' + pid + '"]' + ', .neighbor-icon-btn.neighbor-icon-heart[data-product-id="' + pid + '"]' + ', .floating-action-btn.favorite[data-product-id="' + pid + '"]';
            }).join(', ');
            var _$allHearts = $(_baseSel);

            // Filter by variation ID and hue_post_id only when the element also has the attribute
            var _$matchingHearts = _$allHearts;
            if (variationId && variationId > 0 || huePostIdResolved > 0) {
              _$matchingHearts = _$allHearts.filter(function () {
                var $el = $(this);
                if (variationId && variationId > 0) {
                  var heartVariationId = parseInt($el.data('variation-id') || 0, 10);
                  if (heartVariationId > 0 && heartVariationId !== parseInt(variationId, 10)) {
                    return false;
                  }
                }
                if (huePostIdResolved > 0) {
                  var elHuePostId = parseInt($el.data('hue-post-id') || $el.attr('data-hue-post-id') || $el.data('hue-id') || $el.attr('data-hue-id') || 0, 10);
                  if (elHuePostId > 0 && elHuePostId !== huePostIdResolved) {
                    return false;
                  }
                }
                return true;
              });
              if (_$matchingHearts.length === 0 && _$allHearts.length > 0) {
                _$matchingHearts = _$allHearts;
              }
            }

            // Update each matching heart icon
            _$matchingHearts.each(function () {
              var $heart = $(this);

              // Remove wishlist state
              $heart.removeClass('in-wishlist').data('in-wishlist', false);
              $heart.attr('data-in-wishlist', 'false');
              // Update actual-wishlist-state if product is in cart
              $heart.data('actual-wishlist-state', false);

              // Determine stroke color based on parent text color class or element type
              var $parent = $heart.closest('.neighbor-square, .neighbor-item');
              var strokeColor = '#333032'; // Default dark gray

              if ($heart.hasClass('floating-action-btn')) {
                strokeColor = '#FFF'; // Floating action is usually on dark hero
              } else if ($parent.hasClass('light-text')) {
                strokeColor = '#FFF'; // White stroke for light text
              } else if ($parent.hasClass('dark-text')) {
                strokeColor = '#000'; // Black stroke for dark text
              } else {
                // For neighbor-square, check if the heart itself has text color class
                if ($heart.hasClass('light-text')) {
                  strokeColor = '#FFF';
                } else if ($heart.hasClass('dark-text')) {
                  strokeColor = '#000';
                }
              }

              // Reset heart icon (no fill, stroke only) - try multiple selectors
              var $path = $heart.find('svg path');
              if ($path.length === 0) {
                $path = $heart.find('span svg path');
              }
              if ($path.length === 0) {
                $path = $heart.find('svg g path');
              }
              if ($path.length === 0) {
                $path = $heart.find('path');
              }
              if ($path.length > 0) {
                // Apply to all paths found
                $path.each(function () {
                  $(this).attr('fill', 'none').attr('stroke', strokeColor);
                });
                $heart.find('svg').removeClass('filled');
              } else {}

              // Also update aria-label for accessibility
              $heart.attr('aria-label', 'הוסף למועדפים');
            });

            // OPTIMIZATION: Update count immediately
            self.updateWishlistCount(response.data.count);

            // Get product data from response or item element
            var _productData2 = response.data.product_data || {};
            if (!_productData2 || !_productData2.color_name && !_productData2.color_id) {
              // Fallback to item element data (include hue image and texture fan for notification swatch)
              if ($itemElement) {
                var textureFanNamesRemove = ['זמש', 'ג\'ינס', 'גליטר', 'בטון', 'משי פראי', 'פשתן', 'טיח ערבה', 'רובה'];
                var fanDeckNameRemove = ($itemElement.data('fan-deck-name') || '').trim();
                _productData2 = {
                  color_name: $itemElement.find('.neighbor-title').text() || '',
                  color_id: $itemElement.find('.neighbor-id').text() || '',
                  hue_image_url: $itemElement.data('hue-image-url') || '',
                  rgb_value: $itemElement.data('rgb-color') || '',
                  is_texture_fan: fanDeckNameRemove && textureFanNamesRemove.indexOf(fanDeckNameRemove) !== -1
                };
              }
            }
            // Ensure is_texture_fan is set when using response product_data (backend may send it)
            if (_productData2 && _productData2.hue_image_url && _productData2.is_texture_fan === undefined && $itemElement && $itemElement.length) {
              var fanDeckNameFromEl = ($itemElement.data('fan-deck-name') || '').trim();
              var _textureFanNamesRemove = ['זמש', 'ג\'ינס', 'גליטר', 'בטון', 'משי פראי', 'פשתן', 'טיח ערבה', 'רובה'];
              _productData2.is_texture_fan = fanDeckNameFromEl && _textureFanNamesRemove.indexOf(fanDeckNameFromEl) !== -1;
            }

            // Only show notification if explicitly requested
            if (showNotification) {
              self.showNotification('גוון הוסר מרשימת המועדפים', 'removed', _productData2, $heartElement);
            }
            heartProductIds.forEach(function (pid) {
              $(document).trigger('wishlist-item-removed', [pid]);
            });

            // OPTIMIZATION: Find and remove item from drawer by product/variation ID if not already found
            if (!$itemElement && self.isOpen() && response.data.product_id) {
              // Try to find the item in the drawer by product ID
              var $drawerItem = $('#wishlist-items-grid .neighbor-item').has('.neighbor-icon-heart[data-product-id="' + response.data.product_id + '"]');
              if ($drawerItem.length > 0) {
                // Filter by variation ID if specified
                if (response.data.variation_id && response.data.variation_id > 0) {
                  var $filtered = $drawerItem.filter(function () {
                    var $heart = $(this).find('.neighbor-icon-heart[data-variation-id="' + response.data.variation_id + '"]');
                    return $heart.length > 0;
                  });
                  if ($filtered.length > 0) {
                    $itemElement = $filtered.first();
                  } else {
                    $itemElement = $drawerItem.first();
                  }
                } else {
                  $itemElement = $drawerItem.first();
                }
              }
            }

            // OPTIMIZATION: Remove item from DOM directly instead of reloading entire wishlist (keeps other checkboxes selected)
            if ($itemElement && $itemElement.hasClass('neighbor-item')) {
              $itemElement.removeClass('wishlist-removing');

              // Smooth fade-out then remove (no FLIP to avoid layout jump)
              $itemElement.css('transition', 'opacity 0.2s ease');
              $itemElement.css('opacity', '0');
              setTimeout(function () {
                $itemElement.remove();
                var $remainingItems = $('#wishlist-items-grid .neighbor-item');
                if ($remainingItems.length === 0) {
                  self.toggleEmptyState(true);
                } else {
                  self.updateSelectAllState();
                  self.updateOrderSamplesCount();
                }
              }, 220);
            } else if ($itemElement) {
              // For non-neighbor items, use fadeOut
              $itemElement.fadeOut(300, function () {
                $(this).remove();

                // Check if wishlist is now empty
                var $remainingItems = $('#wishlist-items-grid .wishlist-item, #wishlist-items-grid .neighbor-item');
                if ($remainingItems.length === 0) {
                  self.toggleEmptyState(true);
                }
              });
            } else {
              // If no item element found, check if we need to reload
              // Only reload if drawer is open and we can't find the item
              if (self.isOpen()) {
                var $remainingItems = $('#wishlist-items-grid .neighbor-item, #wishlist-items-grid .wishlist-item');
                if ($remainingItems.length === 0) {
                  self.toggleEmptyState(true);
                } else {
                  // Keep UI stable: avoid full reload flicker on remove fallback
                }
              }
            }
          } else {
            self.showNotification('שגיאה בהסרת הגוון', 'error');

            // Remove loading state on error
            if ($itemElement && $itemElement.hasClass('neighbor-item')) {
              $itemElement.removeClass('wishlist-removing');
              $itemElement.css({
                'opacity': '',
                'transform': ''
              });
            }
          }
        },
        error: function error(xhr, status, _error3) {
          self.showNotification('שגיאה בהסרת הגוון', 'error');

          // Remove loading state on error
          if ($itemElement && $itemElement.hasClass('neighbor-item')) {
            $itemElement.removeClass('wishlist-removing');
            $itemElement.css({
              'opacity': '',
              'transform': ''
            });
          }
        },
        complete: function complete() {
          if ($heartElement) {
            $heartElement.removeClass('loading');
          }
        }
      });
    },
    /**
     * Update wishlist count in UI
     */
    updateWishlistCount: function updateWishlistCount(count) {
      // Update wishlistDrawerData for future reference (badge is hidden)
      wishlistDrawerData.wishlistCount = count;
      // Update count number in header
      $('#wishlist-count-number').text(count);
      // Also update stat-card count on my-account page
      $('.stat-card-wishlist .stat-card-number').text(count);

      // Show/hide red circle badge on header wishlist button
      var $wishlistButtons = $('.btn-clear.btn-icon.btn-wishlist-trigger');
      if (count > 0) {
        $wishlistButtons.addClass('has-items');
      } else {
        $wishlistButtons.removeClass('has-items');
      }
    },
    /**
     * Get product IDs of currently checked wishlist items (for preserving selection on refresh)
     */
    getCheckedWishlistProductIds: function getCheckedWishlistProductIds() {
      var ids = [];
      $('#wishlist-items-grid .wishlist-item-checkbox:checked').each(function () {
        var id = parseInt($(this).data('product-id'), 10);
        if (id && !isNaN(id)) ids.push(id);
      });
      return ids;
    },
    /**
     * Restore checked state for wishlist checkboxes by product ID (after grid HTML replace)
     */
    restoreWishlistCheckboxes: function restoreWishlistCheckboxes(productIds) {
      if (!productIds || !productIds.length) return;
      productIds.forEach(function (id) {
        $('#wishlist-items-grid .wishlist-item-checkbox[data-product-id="' + id + '"]').prop('checked', true);
      });
    },
    /**
     * Update select all checkbox state based on individual checkboxes
     */
    updateSelectAllState: function updateSelectAllState() {
      var $allCheckboxes = $('.wishlist-item-checkbox');
      var $checkedCheckboxes = $allCheckboxes.filter(':checked');
      var $selectAllCheckbox = $('#wishlist-select-all-checkbox');
      if ($allCheckboxes.length === 0) {
        $selectAllCheckbox.prop('checked', false);
        return;
      }

      // If all are checked, check select all; otherwise uncheck it
      var allChecked = $checkedCheckboxes.length === $allCheckboxes.length;
      $selectAllCheckbox.prop('checked', allChecked);
      $('#wishlist-select-all').attr('aria-checked', allChecked ? 'true' : 'false');
    },
    /**
     * Show or hide empty state and toggle header/footer visibility
     * @param {boolean} show - Whether to show empty state
     */
    toggleEmptyState: function toggleEmptyState(show) {
      if (show) {
        $('#wishlist-empty').show();
        $('#wishlist-content').hide();
        $('.wishlist-drawer-header').hide();
        $('.wishlist-divider').hide();
        $('.wishlist-drawer-footer').hide();
      } else {
        $('#wishlist-empty').hide();
        $('#wishlist-content').show();
        $('.wishlist-drawer-header').show();
        $('.wishlist-divider').show();
        $('.wishlist-drawer-footer').show();
      }
    },
    /**
     * Update the order samples button count and disabled state
     */
    updateOrderSamplesCount: function updateOrderSamplesCount() {
      var $checkedCheckboxes = $('.wishlist-item-checkbox:checked');
      var selectedCount = $checkedCheckboxes.length;
      var $countElement = $('#order-samples-count');
      var $button = $('#wishlist-order-samples');
      if (selectedCount > 0) {
        $countElement.text('(' + selectedCount + ')').show();
        $button.prop('disabled', false).removeClass('disabled');
      } else {
        $countElement.hide();
        $button.prop('disabled', true).addClass('disabled');
      }
    },
    /**
     * Check if product is in wishlist (for initial state)
     * Called on page load to set initial heart icon states
     */
    checkWishlistState: function checkWishlistState() {
      var self = this;

      // Get localStorage items if user is not logged in
      var localStorageItems = [];
      if (!wishlistDrawerData.isLoggedIn) {
        localStorageItems = this.getLocalStorageItems();
      }

      // Check all heart icons on the page (including floating action buttons)
      $('.neighbor-icon-heart, [data-wishlist-heart], .floating-action-btn.favorite').each(function () {
        var $heart = $(this);
        var productId = $heart.data('product-id');
        var variationId = $heart.data('variation-id') || 0;

        // Check actual wishlist state first (regardless of cart status)
        var isInWishlist = $heart.hasClass('in-wishlist') || $heart.data('in-wishlist') === 'true' || $heart.data('in-wishlist') === true;

        // For logged-out users, also check localStorage
        if (!wishlistDrawerData.isLoggedIn && productId) {
          var inLocalStorage = localStorageItems.some(function (item) {
            return item.product_id == productId && item.variation_id == variationId;
          });
          if (inLocalStorage) {
            isInWishlist = true;
          }
        }

        // SIMPLE LOGIC: If hue is in wishlist, heart should be filled
        if (isInWishlist) {
          // Ensure the class is set
          $heart.addClass('in-wishlist').data('in-wishlist', true);

          // Determine fill color based on element type and parent text color class
          var fillColor = '#333032'; // Default dark gray/black
          var strokeColor = '#333032';

          // Floating action button always uses white fill
          if ($heart.hasClass('floating-action-btn') || $heart.hasClass('favorite')) {
            fillColor = '#FFF';
            strokeColor = '#FFF';
          } else {
            // For neighbor-square hearts, determine color based on parent text color class
            var $parent = $heart.closest('.neighbor-square, .neighbor-item');
            if ($parent.hasClass('light-text')) {
              fillColor = '#FFF'; // White for light text (white text = white fill)
              strokeColor = '#FFF';
            } else if ($parent.hasClass('dark-text')) {
              fillColor = '#000'; // Black for dark text (black text = black fill)
              strokeColor = '#000';
            }
          }

          // Fill the heart icon - try multiple selectors (SVG might be nested in span)
          var $path = $heart.find('svg path');
          if ($path.length === 0) {
            $path = $heart.find('span svg path');
          }
          if ($path.length === 0) {
            $path = $heart.find('svg g path');
          }
          if ($path.length === 0) {
            $path = $heart.find('path');
          }
          if ($path.length === 0) {
            $path = $heart.find('> svg > path');
          }
          if ($path.length > 0) {
            // Apply fill and stroke to all paths found
            $path.each(function () {
              $(this).attr('fill', fillColor).attr('stroke', strokeColor);
            });
            $heart.find('svg').addClass('filled');
          } else {}
        } else {
          // If not in wishlist, clear the fill
          $heart.removeClass('in-wishlist').data('in-wishlist', false);

          // Try multiple selectors for path (SVG might be nested in span)
          var _$path2 = $heart.find('svg path');
          if (_$path2.length === 0) {
            _$path2 = $heart.find('span svg path');
          }
          if (_$path2.length === 0) {
            _$path2 = $heart.find('svg g path');
          }
          if (_$path2.length === 0) {
            _$path2 = $heart.find('path');
          }
          if (_$path2.length === 0) {
            _$path2 = $heart.find('> svg > path');
          }
          if (_$path2.length > 0) {
            // Reset to default (no fill, stroke only)
            var _$parent2 = $heart.closest('.neighbor-square, .neighbor-item');
            var _strokeColor2 = '#333032'; // Default dark gray

            if (_$parent2.hasClass('light-text')) {
              _strokeColor2 = '#FFF'; // White stroke for light text
            } else if (_$parent2.hasClass('dark-text')) {
              _strokeColor2 = '#000'; // Black stroke for dark text
            }

            // Apply to all paths found
            _$path2.each(function () {
              $(this).attr('fill', 'none').attr('stroke', _strokeColor2);
            });
            $heart.find('svg').removeClass('filled');
          }
        }
      });
    },
    /**
     * Show notification message
     * @param {string} message - Message to display (optional, will be generated from product data if provided)
     * @param {string} type - Notification type: 'success', 'info', 'error'
     * @param {object} productData - Product data object with color_name, color_id, hue_image_url, rgb_value
     */
    showNotification: function showNotification(message, type, productData, triggerEl) {
      type = type || 'info';
      productData = productData || {};

      // Remember the element that opened this toast (usually the heart button),
      // so focus can be returned there when the toast closes (WCAG 2.4.3).
      // Callers (heart-click handlers) should pass the heart DOM node as
      // triggerEl, since document.activeElement after an AJAX round-trip is
      // unreliable (focus may have moved or been lost).
      var resolvedTrigger = null;
      if (triggerEl) {
        resolvedTrigger = triggerEl.jquery && triggerEl.length ? triggerEl[0] : triggerEl;
      }
      if (!resolvedTrigger && document.activeElement && document.activeElement !== document.body) {
        resolvedTrigger = document.activeElement;
      }
      var triggerElement = resolvedTrigger;

      // Remove existing notification if any
      $('.wishlist-notification').remove();

      // Check if this is a merge notification (has "מהביקור" or "נוספו" in message)
      var isMergeNotification = message && (message.indexOf('מהביקור') !== -1 || message.indexOf('נוספו') !== -1 || message.indexOf('כל הגוונים') !== -1);

      // If product data is provided OR it's a merge notification, create the new design
      if (productData && (productData.color_name || productData.color_id) || isMergeNotification) {
        var colorName = productData.color_name || '';
        var colorId = productData.color_id || '';
        var hueImageUrl = productData.hue_image_url || '';
        var rgbValue = productData.rgb_value || '';
        var hexValue = productData.hex_value || '';
        var isRemoved = type === 'removed' || message && message.indexOf('הוסר') !== -1;

        // Debug: Log RGB value to see what we're receiving

        // Helper function to check if RGB is black (0,0,0)
        var isRgbBlack = function isRgbBlack(rgb) {
          if (!rgb) return false;

          // Handle object format (ACF color picker returns {r, g, b, a})
          if (_typeof(rgb) === 'object' && rgb.r !== undefined && rgb.g !== undefined && rgb.b !== undefined) {
            return parseInt(rgb.r, 10) === 0 && parseInt(rgb.g, 10) === 0 && parseInt(rgb.b, 10) === 0;
          }

          // Handle string formats
          if (typeof rgb !== 'string') return false;

          // Handle rgb() format: rgb(0, 0, 0) or rgb(0,0,0)
          var rgbMatch = rgb.match(/rgb\s*\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*\)/i);
          if (rgbMatch) {
            var r = parseInt(rgbMatch[1], 10);
            var g = parseInt(rgbMatch[2], 10);
            var b = parseInt(rgbMatch[3], 10);
            return r === 0 && g === 0 && b === 0;
          }

          // Handle hex format: #000000 or 000000
          var hexMatch = rgb.match(/^#?([0-9a-f]{6})$/i);
          if (hexMatch) {
            return hexMatch[1].toLowerCase() === '000000';
          }
          return false;
        };

        // Convert rgbValue to CSS string if it's an object (ACF format)
        var rgbValueString = '';
        if (rgbValue) {
          if (_typeof(rgbValue) === 'object' && rgbValue !== null && rgbValue.r !== undefined && rgbValue.g !== undefined && rgbValue.b !== undefined) {
            var r = parseInt(rgbValue.r, 10);
            var g = parseInt(rgbValue.g, 10);
            var b = parseInt(rgbValue.b, 10);
            var a = rgbValue.a !== undefined ? parseFloat(rgbValue.a) : 1;
            rgbValueString = a < 1 ? "rgba(".concat(r, ", ").concat(g, ", ").concat(b, ", ").concat(a, ")") : "rgb(".concat(r, ", ").concat(g, ", ").concat(b, ")");
          } else if (typeof rgbValue === 'string' && rgbValue.trim() !== '') {
            rgbValueString = rgbValue;
          }
        }

        // If rgbValueString is still empty, use hexValue as fallback
        if (!rgbValueString && hexValue) {
          rgbValueString = hexValue.startsWith('#') ? hexValue : '#' + hexValue;
        }

        // Check if RGB is black (use rgbValueString if available, otherwise original rgbValue)
        var rgbToCheck = rgbValueString || rgbValue;
        var rgbIsBlack = isRgbBlack(rgbToCheck);
        var isTextureFan = !!(productData && productData.is_texture_fan);

        // Build color square style
        // Logic: If hue image URL is available → show it (texture/roba/arava hues pass it; collections do not)
        //        Otherwise show RGB/hex color
        var colorSquareStyle = '';
        if (hueImageUrl) {
          // Show texture/hue image when available
          colorSquareStyle = 'background-image: url(\'' + hueImageUrl + '\'); background-size: cover; background-position: center;';
        } else if (rgbValueString) {
          // No hue image → show RGB/hex
          colorSquareStyle = 'background-color: ' + rgbValueString + ';';
        } else {
          // For merge notifications without product data, use a neutral gray
          colorSquareStyle = 'background-color: #e0e0e0;';
        }

        // Announce to screen readers via persistent live region (WCAG 3.2.1)
        var $srAnnouncement = $('#wishlist-sr-announcement');
        if ($srAnnouncement.length) {
          $srAnnouncement.text('');
          setTimeout(function () {
            $srAnnouncement.text(message);
          }, 50);
        }

        // Create notification element with new design.
        // No aria-live/role="alert" here — the #wishlist-sr-announcement live region
        // already announced the message cleanly to screen readers. Keeping aria-live
        // on this element too would cause a double-announcement that reads all the
        // complex HTML content (color name, ID, buttons, links).
        var $notification = $('<div>').addClass('wishlist-notification').addClass('wishlist-notification-' + type).addClass('wishlist-notification-new-design').attr('tabindex', '-1').css('outline', 'none');

        // Close button
        var $closeBtn = $('<button>').addClass('wishlist-notification-close').attr('type', 'button').attr('aria-label', 'סגור');

        // Close icon SVG (rotated plus icon to make X)
        $closeBtn.html('<svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M10 4V16M4 10H16" stroke="#333032" stroke-width="1.5" stroke-linecap="round"/></svg>');

        // Content container
        var $content = $('<div>').addClass('wishlist-notification-content');

        // Text container
        var $textContainer = $('<div>').addClass('wishlist-notification-text');

        // Color name and ID (only show if we have product data)
        var $nameIdContainer = $('<div>').addClass('wishlist-notification-name-id');
        if (colorName) {
          $nameIdContainer.append($('<p>').addClass('wishlist-notification-name').text(colorName.toUpperCase()));
        }
        if (colorId) {
          $nameIdContainer.append($('<p>').addClass('wishlist-notification-id').text(colorId));
        }

        // Message container
        var $messageContainer = $('<div>').addClass('wishlist-notification-message');
        if (isRemoved) {
          $messageContainer.append($('<p>').addClass('wishlist-notification-removed').text('גוון הוסר מהמועדפים'));
        } else if (isMergeNotification) {
          // For merge notifications, show the message text
          var $mergeText = $('<p>').addClass('wishlist-notification-saved');
          $mergeText.text(message);
          $messageContainer.append($mergeText);
        } else {
          // Saved to favorites text (appears first)
          var $savedText = $('<p>').addClass('wishlist-notification-saved');
          $savedText.append($('<span>').text('נשמר '));
          // Real <button> so keyboard / screen-reader users can Tab to it inside the toast.
          var $savedLink = $('<button>').attr('type', 'button').addClass('wishlist-notification-saved-link').attr('aria-label', 'פתח רשימת מועדפים').attr('aria-haspopup', 'dialog').text('למועדפים');
          $savedLink.on('click', function (e) {
            e.preventDefault();
            e.stopPropagation();
            // Propagate the original heart-icon trigger into the drawer
            // so closing the drawer restores focus to the heart the user
            // started from (WCAG 2.4.3 focus order).
            if (triggerElement && typeof WishlistDrawer !== 'undefined') {
              WishlistDrawer._trigger = triggerElement;
            }
            WishlistDrawer.openDrawer();
          });
          $savedText.append($savedLink);
          $savedText.append($('<span>').text('!'));

          // Order sample text or "not available" (appears second) - only show "הזמן דוגמא" when hue is purchasable
          var canOrder = typeof productData.can_order === 'undefined' ? true : productData.can_order !== false && productData.can_order !== 0 && productData.can_order !== '0';
          // Real <button> when actionable so keyboard users can Tab to it.
          // When not orderable it stays a plain <div> (informational text only).
          var $orderSample = canOrder ? $('<button>').attr('type', 'button').addClass('wishlist-notification-order-sample').attr('aria-label', 'הזמן דוגמא') : $('<div>').addClass('wishlist-notification-order-sample');
          if (canOrder) {
            $orderSample.append($('<span>').addClass('wishlist-notification-heart-icon').attr('aria-hidden', 'true').html('<svg width="22" height="22" viewBox="0 0 26 26" fill="none" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#clip0_763_5540)"><path d="M5.2998 13H20.6998" stroke="#333032" stroke-width="1.5" stroke-linejoin="round"/><path d="M13 5.30005V20.7" stroke="#333032" stroke-width="1.5" stroke-linejoin="round"/></g><defs><clipPath id="clip0_763_5540"><rect width="26" height="26" fill="white"/></clipPath></defs></svg>'));
            $orderSample.append($('<span>').addClass('wishlist-notification-order-text').text('הזמן דוגמא'));
          } else {
            $orderSample.append($('<span>').addClass('wishlist-notification-order-text').text('לא ניתן להזמנה'));
          }

          // Add click handler only when hue can be ordered
          if (canOrder) {
            $orderSample.on('click', function (e) {
              e.preventDefault();
              e.stopPropagation();

              // Get product_id and hue_post_id from productData
              var productId = productData.product_id || 0;
              var huePostId = productData.hue_post_id || productData.hue_id || 0;
              if (productId > 0 || huePostId > 0) {
                // Set selected hues for order samples drawer (just this one hue)
                if (typeof window !== 'undefined') {
                  window.selectedHuesForOrder = [{
                    hue_id: huePostId || 0,
                    hue_post_id: huePostId || 0,
                    product_id: productId || 0
                  }];

                  // Close wishlist drawer first if it's open
                  if (typeof WishlistDrawer !== 'undefined' && typeof WishlistDrawer.closeDrawer === 'function') {
                    WishlistDrawer.closeDrawer();
                  }

                  // Close mini cart drawer if it's open
                  if (typeof window.MiniCartDrawer !== 'undefined' && typeof window.MiniCartDrawer.closeDrawer === 'function') {
                    window.MiniCartDrawer.closeDrawer();
                  }

                  // Close notification
                  $notification.css({
                    animation: getSlideUpAnimation()
                  });
                  setTimeout(function () {
                    $notification.remove();
                  }, 300);

                  // Small delay to ensure other drawers close first
                  setTimeout(function () {
                    if (typeof OrderSamplesDrawer !== 'undefined' && typeof OrderSamplesDrawer.openDrawer === 'function') {
                      OrderSamplesDrawer.openDrawer(false); // false = not edit mode
                    } else {}
                  }, 100);
                } else {}
              } else {}
            });
          }
          $messageContainer.append($savedText);
          $messageContainer.append($orderSample);
        }
        $textContainer.append($nameIdContainer);
        $textContainer.append($messageContainer);

        // Color square
        var $colorSquare = $('<div>').addClass('wishlist-notification-color-square').attr('style', colorSquareStyle);

        // Hue (color square) first on the right, then text on the left
        $content.append($colorSquare);
        $content.append($textContainer);
        $notification.append($closeBtn);
        $notification.append($content);

        // Helper function to get the correct slide up animation based on screen size
        var getSlideUpAnimation = function getSlideUpAnimation() {
          return window.innerWidth > 768 ? 'slideUpDesktop 0.3s ease forwards' : 'slideUp 0.3s ease forwards';
        };

        // Dismissal helper — animate out, remove, and conditionally restore
        // focus to the trigger. Both manual close (button / Esc) and the
        // auto-dismiss timer call this; the guard below prevents auto-dismiss
        // from yanking focus out of a control the user moved to (e.g., a
        // drawer/dialog opened after the toast appeared).
        var dismissed = false;
        var dismissNotification = function dismissNotification() {
          if (dismissed) return;
          dismissed = true;
          $notification.css({
            animation: getSlideUpAnimation()
          });
          setTimeout(function () {
            // Capture active element BEFORE removal — .remove() fires
            // focusout and changes document.activeElement.
            var active = document.activeElement;
            var focusInsideToast = $notification[0] && $notification[0].contains(active);
            var focusOnBody = active === document.body;
            var focusStillOnTrigger = active === triggerElement;
            var shouldRestoreFocus = focusInsideToast || focusOnBody || focusStillOnTrigger;
            $notification.remove();
            // WCAG 2.4.3: return focus to the element that opened the toast,
            // but only if the user hasn't moved focus elsewhere meanwhile.
            if (shouldRestoreFocus && triggerElement && document.body.contains(triggerElement)) {
              try {
                triggerElement.focus();
              } catch (e) {}
            }
          }, 300);
        };

        // Close button handler
        $closeBtn.on('click', dismissNotification);

        // Add to body
        $('body').append($notification);

        // Focus trap inside the toast — Tab cycles through focusable elements,
        // Esc dismisses. Without this, Tab would leave the toast immediately and
        // the auditor's "doesn't allow navigation inside it" finding remains.
        $notification.on('keydown', function (e) {
          if (e.key === 'Escape') {
            e.preventDefault();
            dismissNotification();
            return;
          }
          if (e.key !== 'Tab') return;
          var focusables = $notification.find('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])').filter(':visible').toArray();
          if (!focusables.length) return;
          var first = focusables[0];
          var last = focusables[focusables.length - 1];
          var active = document.activeElement;
          // When focus is on the toast wrapper itself (tabindex=-1), the next Tab
          // would escape; jump it into the first/last child so the trap engages.
          if (active === $notification[0]) {
            e.preventDefault();
            (e.shiftKey ? last : first).focus();
            return;
          }
          if (e.shiftKey && active === first) {
            e.preventDefault();
            last.focus();
          } else if (!e.shiftKey && active === last) {
            e.preventDefault();
            first.focus();
          }
        });

        // Move focus to notification for WCAG 2.4.3 only when the drawer is NOT open.
        // When the drawer is active, focus must stay inside it (focus trap);
        // screen-reader users still hear the announcement via #wishlist-sr-announcement.
        if (!$('#wishlist-drawer').hasClass('active')) {
          setTimeout(function () {
            $notification[0].focus();
          }, 50);
        }

        // Auto-remove timer — paused while the toast has focus so keyboard users
        // can navigate inside it without it disappearing mid-interaction.
        var autoDismissTimer = null;
        var startAutoDismiss = function startAutoDismiss() {
          if (autoDismissTimer) return;
          autoDismissTimer = setTimeout(dismissNotification, 7000);
        };
        var cancelAutoDismiss = function cancelAutoDismiss() {
          if (autoDismissTimer) {
            clearTimeout(autoDismissTimer);
            autoDismissTimer = null;
          }
        };
        $notification.on('focusin', cancelAutoDismiss);
        $notification.on('focusout', function (e) {
          // Restart timer only if focus left the toast entirely.
          setTimeout(function () {
            if (!$notification.is(':focus') && !$notification.find(':focus').length) {
              startAutoDismiss();
            }
          }, 0);
        });
        startAutoDismiss();
      } else {
        // Fallback to old simple notification if no product data
        var _$notification = $('<div>').addClass('wishlist-notification').addClass('wishlist-notification-' + type).text(message).css({
          position: 'fixed',
          top: '20px',
          left: '20px',
          padding: '15px 20px',
          backgroundColor: type === 'success' ? '#4CAF50' : type === 'error' ? '#f44336' : '#2196F3',
          color: '#fff',
          borderRadius: '4px',
          boxShadow: '0 2px 8px rgba(0,0,0,0.2)',
          zIndex: 10000,
          fontSize: '14px',
          fontWeight: '500',
          maxWidth: '300px',
          animation: 'slideInLeft 0.3s ease'
        });

        // Add to body
        $('body').append(_$notification);

        // Auto-remove after 30 seconds (increased for style adjustment)
        setTimeout(function () {
          _$notification.fadeOut(300, function () {
            $(this).remove();
          });
        }, 30000);
      }
    }
  };

  // Initialize when document is ready
  $(document).ready(function () {
    WishlistDrawer.init();

    // Also check wishlist state after a short delay to ensure all elements are loaded
    setTimeout(function () {
      WishlistDrawer.checkWishlistState();
    }, 100);

    // Check wishlist state after AJAX content loads (for dynamically loaded hues)
    $(document).ajaxComplete(function () {
      setTimeout(function () {
        WishlistDrawer.checkWishlistState();
      }, 100);
    });
  });

  // Make WishlistDrawer available globally
  window.WishlistDrawer = WishlistDrawer;
})(jQuery);
/******/ })()
;