/******/ (() => { // webpackBootstrap
var __webpack_exports__ = {};
/*!********************************************************************!*\
  !*** ./global/template-parts/mini-cart-drawer/mini-cart-drawer.js ***!
  \********************************************************************/
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
/**
 * Mini Cart Drawer JavaScript
 * Handles opening/closing drawer and AJAX cart updates
 */

(function ($) {
  'use strict';

  var MiniCartDrawer = {
    // Incremented on each fragment request after remove; only apply response if it matches (avoids race when removing multiple items)
    _fragmentRequestId: 0,
    // Tracks cart item keys currently pending removal to prevent stale fragments from re-adding them
    _pendingRemovalKeys: {},
    // Tracks the element that opened the drawer so focus can return on close
    _trigger: null,
    init: function init() {
      this.bindEvents();
      this.enableAjaxAddToCart();
      // Initialize cart button state on page load
      this.initializeCartButtonState();
    },
    /**
     * Initialize cart button state on page load
     */
    initializeCartButtonState: function initializeCartButtonState() {
      var self = this;
      // Get initial cart count from the count element
      var $countElement = $('#mini-cart-count-number');
      if ($countElement.length) {
        var cartCount = parseInt($countElement.text().trim()) || 0;
        self.updateCartButtonState(cartCount);
      } else {
        // Fallback: check cart count from WooCommerce
        if (typeof wc_add_to_cart_params !== 'undefined' && wc_add_to_cart_params.cart_count !== undefined) {
          var _cartCount = parseInt(wc_add_to_cart_params.cart_count) || 0;
          self.updateCartButtonState(_cartCount);
        }
      }
    },
    /**
     * Bind event handlers
     */
    bindEvents: function bindEvents() {
      var self = this;

      // Open drawer when cart button is clicked
      $(document).on('click', '.btn-cart-trigger, .cart-icon, [data-cart-trigger]', function (e) {
        e.preventDefault();
        self._trigger = e.currentTarget;
        self.openDrawer();
      });

      // Close drawer when close button is clicked
      $(document).on('click', '#mini-cart-close', function (e) {
        e.preventDefault();
        self.closeDrawer();
      });

      // Close drawer when "Continue shopping" button is clicked
      $(document).on('click', '[data-mini-cart-close]', function (e) {
        e.preventDefault();
        self.closeDrawer();
      });

      // Close drawer when overlay is clicked
      $(document).on('click', '#mini-cart-overlay', function (e) {
        if ($(e.target).is('#mini-cart-overlay')) {
          self.closeDrawer();
        }
      });

      // Close drawer on ESC key + focus trap
      $(document).off('keydown.miniCartDrawer').on('keydown.miniCartDrawer', function (e) {
        if (!self.isOpen()) return;
        if (e.key === 'Escape') {
          self.closeDrawer();
          return;
        }
        if (e.key === 'Tab') {
          var focusableSelectors = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
          var $drawer = $('#mini-cart-drawer');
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

      // Handle ALL remove links inside mini cart drawer.
      // This prevents full-page navigation fallback (which can redirect to homepage)
      // when remove links are clicked in environments where other handlers race/fail.
      $(document).on('click', '#mini-cart-drawer a[href*="remove_item="], #mini-cart-drawer .woocommerce-mini-cart-item__remove, #mini-cart-drawer .mini-cart-item-remove', function (e) {
        e.preventDefault();
        e.stopPropagation();
        e.stopImmediatePropagation();
        var $button = $(this);
        var url = $button.attr('href');

        // Get cart item key from parent element
        var $cartItem = $button.closest('.mini-cart-item-custom');
        var cartItemKey = $cartItem.data('cart-item-key') || $cartItem.attr('data-cart-item-key');
        if (url) {
          self.removeItem(url, cartItemKey);
        }
        return false;
      });

      // Handle edit icon click - open order samples drawer to edit hue variants
      $(document).on('click', '.mini-cart-item-icon-edit', function (e) {
        e.preventDefault();
        e.stopPropagation();
        var $icon = $(this);
        var huePostId = parseInt($icon.data('hue-post-id')) || 0;
        var productId = parseInt($icon.data('product-id')) || 0;
        var variationId = parseInt($icon.data('variation-id')) || 0;
        var productFamilyName = $icon.data('product-family-name') || '';
        var cartItemKey = $icon.data('cart-item-key') || '';

        // Get variant data from icon attributes
        var variant1 = $icon.data('variant-1') || $icon.data('hue-variant-1') || '';
        var variant2 = $icon.data('variant-2') || $icon.data('hue-variant-2') || '';
        var variant3 = $icon.data('variant-3') || $icon.data('hue-variant-3') || '';
        if (!huePostId || !productId) {
          return;
        }
        if (!variant1 || !variant2) {
          // Continue anyway - variants might be loaded from server
        }

        // Close mini cart drawer
        self.closeDrawer();

        // Set global edit data
        window.editCartItemData = {
          cart_item_key: cartItemKey,
          product_id: parseInt(productId),
          hue_post_id: parseInt(huePostId),
          variant_1: variant1,
          variant_2: variant2,
          variant_3: variant3
        };

        // Store the cart item key to replace when adding to cart
        if (cartItemKey) {
          window.editingCartItemKey = cartItemKey;
        }

        // Set selected hues for order samples drawer immediately (just this one hue)
        // Use both hue_post_id and product_id to ensure it's found
        window.selectedHuesForOrder = [{
          hue_id: huePostId,
          hue_post_id: huePostId,
          product_id: productId
        }];

        // Preload content before opening drawer for faster experience
        var selectedHueIds = [huePostId].filter(function (id) {
          return id > 0;
        });
        var selectedProductIds = [productId].filter(function (id) {
          return id > 0;
        });

        // Open order samples drawer in edit mode after a short delay
        setTimeout(function () {
          if (typeof window.OrderSamplesDrawer !== 'undefined' && typeof window.OrderSamplesDrawer.openDrawer === 'function') {
            window.OrderSamplesDrawer.openDrawer(true); // Pass true for edit mode
          } else {}
        }, 150);
      });

      // Handle generic edit cart item button clicks
      $(document).on('click', '.edit-cart-item-btn, .cart-item-edit-btn, [data-action="edit-cart-item"]', function (e) {
        e.preventDefault();
        e.stopPropagation();
        var $button = $(this);

        // Get data from button attributes
        var cartItemKey = $button.data('cart-item-key') || $button.attr('data-cart-item-key');
        var productId = $button.data('product-id') || $button.attr('data-product-id');
        var huePostId = $button.data('hue-post-id') || $button.attr('data-hue-post-id');
        var variant1 = $button.data('variant-1') || $button.attr('data-variant-1') || $button.data('hue-variant-1');
        var variant2 = $button.data('variant-2') || $button.attr('data-variant-2') || $button.data('hue-variant-2');
        var variant3 = $button.data('variant-3') || $button.attr('data-variant-3') || $button.data('hue-variant-3') || '';

        // Validation
        if (!cartItemKey) {
          return;
        }
        if (!productId) {
          return;
        }
        if (!huePostId) {
          return;
        }
        if (!variant1 || !variant2) {
          return;
        }

        // Set global edit data
        window.editCartItemData = {
          cart_item_key: cartItemKey,
          product_id: parseInt(productId),
          hue_post_id: parseInt(huePostId),
          variant_1: variant1,
          variant_2: variant2,
          variant_3: variant3
        };

        // Set editing cart item key (used when saving to replace instead of add new)
        window.editingCartItemKey = cartItemKey;

        // Set selected hues for order (so drawer knows which hue to load)
        window.selectedHuesForOrder = [{
          hue_id: parseInt(huePostId),
          hue_post_id: parseInt(huePostId),
          product_id: parseInt(productId)
        }];

        // Close mini cart drawer
        if (typeof window.MiniCartDrawer !== 'undefined' && typeof window.MiniCartDrawer.closeDrawer === 'function') {
          window.MiniCartDrawer.closeDrawer();
        } else {
          // Fallback: close manually
          $('#mini-cart-drawer').removeClass('active');
          $('#mini-cart-overlay').removeClass('active');
          $('body').removeClass('mini-cart-open');
        }

        // Open order samples drawer in edit mode after a short delay
        setTimeout(function () {
          if (typeof window.OrderSamplesDrawer !== 'undefined' && typeof window.OrderSamplesDrawer.openDrawer === 'function') {
            window.OrderSamplesDrawer.openDrawer(true); // Pass true for edit mode
          } else {}
        }, 150);
      });

      // Intercept "View Cart" button clicks and redirect to checkout instead
      $(document).on('click', '.woocommerce-mini-cart__buttons .button.wc-forward:not(.checkout)', function (e) {
        e.preventDefault();
        var checkoutUrl = $(this).closest('.woocommerce-mini-cart__buttons').find('.checkout').attr('href') || wc_add_to_cart_params.checkout_url;
        if (checkoutUrl) {
          window.location.href = checkoutUrl;
        }
      });

      // Update cart when quantity is changed (if you add quantity controls)
      $(document).on('change', '.mini-cart-quantity', function () {
        var $input = $(this);
        var productId = $input.data('product-id');
        var quantity = $input.val();
        self.updateQuantity(productId, quantity);
      });
    },
    /**
     * Open the mini cart drawer
     */
    openDrawer: function openDrawer() {
      $('#mini-cart-drawer').addClass('active');
      $('#mini-cart-overlay').addClass('active');
      $('body').addClass('mini-cart-open'); // Prevent body scroll
      $('[data-cart-trigger]').attr('aria-expanded', 'true');

      // Move focus to the close button so screen readers / keyboard users land on
      // a single predictable element when the drawer opens.
      requestAnimationFrame(function () {
        $('#mini-cart-close').focus();
      });

      // Reset flag so we only reload checkout when cart was actually modified in this session
      window.checkoutCartModifiedWhileDrawerOpen = false;

      // Ensure the correct title is displayed (not affected by order-samples-drawer)
      var $title = $('#mini-cart-drawer .mini-cart-title');
      if ($title.length) {
        var correctTitle = $title.data('cart-title') || 'סל הקניות שלי';
        if ($title.text().trim() !== correctTitle) {
          $title.text(correctTitle);
        }
      }
      this.updateCart(); // Refresh cart content
    },
    /**
     * Check if current page is checkout (order summary page)
     */
    isCheckoutPage: function isCheckoutPage() {
      if (typeof $ === 'undefined') return false;
      return $('body').hasClass('woocommerce-checkout') || $('form.checkout').length > 0 || window.location.href && window.location.href.indexOf('/checkout') !== -1;
    },
    /**
     * Close the mini cart drawer
     */
    closeDrawer: function closeDrawer() {
      var self = this;
      var wasOnCheckout = this.isCheckoutPage();
      $('#mini-cart-drawer').removeClass('active');
      $('#mini-cart-overlay').removeClass('active');
      $('body').removeClass('mini-cart-open');
      $('[data-cart-trigger]').attr('aria-expanded', 'false');

      // Return focus to the element that opened the drawer
      if (self._trigger && typeof self._trigger.focus === 'function') {
        self._trigger.focus();
        self._trigger = null;
      }

      // Reset hueAddedToCartInCurrentFlow flag when cart is closed
      if (typeof window.OrderSamplesDrawer !== 'undefined' && window.OrderSamplesDrawer.hueAddedToCartInCurrentFlow !== undefined) {
        window.OrderSamplesDrawer.hueAddedToCartInCurrentFlow = false;
      }

      // On checkout page, order summary is server-rendered and does not update when cart
      // changes in the drawer. Reload only if cart was modified while drawer was open, so
      // the order summary reflects the current cart (e.g. user removed samples and closed by clicking outside).
      if (wasOnCheckout && window.checkoutCartModifiedWhileDrawerOpen) {
        window.checkoutCartModifiedWhileDrawerOpen = false;
        window.location.reload();
      }
    },
    /**
     * Check if drawer is open
     */
    isOpen: function isOpen() {
      return $('#mini-cart-drawer').hasClass('active');
    },
    /**
     * Update cart button has-items class based on cart count
     */
    updateCartButtonState: function updateCartButtonState(count) {
      var $cartButtons = $('.btn-cart-trigger, [data-cart-trigger]');
      if (count > 0) {
        $cartButtons.addClass('has-items');
      } else {
        $cartButtons.removeClass('has-items');
      }
    },
    /**
     * Update cart content via AJAX
     * @param {function} callback - Optional callback to execute after cart is updated
     */
    updateCart: function updateCart(callback) {
      var self = this;
      $.ajax({
        type: 'POST',
        url: wc_add_to_cart_params.ajax_url,
        data: {
          action: 'woocommerce_get_refreshed_fragments'
        },
        success: function success(response) {
          if (response && response.fragments) {
            var cartContentFragment = response.fragments['div.widget_shopping_cart_content'];
            if (cartContentFragment) {
              // Try to extract variant text from fragment for debugging
              var $temp = $('<div>').html(cartContentFragment);
              var variantTexts = $temp.find('.mini-cart-item-variant-text').map(function () {
                return $(this).text();
              }).get();
            }
            // Update header content FIRST (before body) to ensure it's visible
            // Always check for header fragment, even if it's an empty string
            var headerFragmentKey = '.mini-cart-drawer .order-samples-header-content';
            if (response.fragments.hasOwnProperty(headerFragmentKey)) {
              var headerContentFragment = response.fragments[headerFragmentKey];
              if (headerContentFragment && headerContentFragment.trim() !== '') {
                // Find the header wrapper - try multiple selectors
                var _$drawer = $('#mini-cart-drawer');
                var $headerWrapper = _$drawer.find('.mini-cart-drawer-header, .order-samples-drawer-header');

                // If not found in drawer, try global selector
                if (!$headerWrapper.length) {
                  $headerWrapper = $('.mini-cart-drawer-header, .order-samples-drawer-header');
                }

                // Check if header content already exists
                var $existingHeaderContent = _$drawer.find('.order-samples-header-content');
                if ($existingHeaderContent.length) {
                  // Replace existing content
                  $existingHeaderContent.replaceWith(headerContentFragment);
                } else if ($headerWrapper.length) {
                  // Header content doesn't exist, insert it into the header wrapper
                  $headerWrapper.html(headerContentFragment);
                } else {
                  // Header wrapper doesn't exist, create it
                  var $closeButton = _$drawer.find('#mini-cart-close');
                  if ($closeButton.length) {
                    $headerWrapper = $('<div class="order-samples-drawer-header mini-cart-drawer-header"></div>');
                    $closeButton.after($headerWrapper);
                    $headerWrapper.html(headerContentFragment);
                  }
                }
              } else {
                // Cart is empty, remove header content (only from mini cart drawer)
                $('.mini-cart-drawer .order-samples-header-content').remove();
              }
            }

            // Update mini cart content
            if (response.fragments['div.widget_shopping_cart_content']) {
              var $fragment = $(response.fragments['div.widget_shopping_cart_content']);
              var content = $fragment.html();
              $('#mini-cart-body').html(content);

              // Log variant texts after update
              setTimeout(function () {
                var $updatedItems = $('#mini-cart-body .mini-cart-item-variant-text');
                var updatedVariantTexts = $updatedItems.map(function () {
                  return $(this).text();
                }).get();
              }, 50);
            }

            // Update cart count in header (if exists)
            if (response.fragments['.cart-count']) {
              $('.cart-count').replaceWith(response.fragments['.cart-count']);
            }

            // Update mini cart header count
            if (response.fragments['#mini-cart-count-number']) {
              $('#mini-cart-count-number').replaceWith(response.fragments['#mini-cart-count-number']);
              // Update cart button state
              var $countFragment = $(response.fragments['#mini-cart-count-number']);
              var _cartCount2 = parseInt($countFragment.text().trim()) || 0;
              self.updateCartButtonState(_cartCount2);
            }

            // Update shipment-info if it exists in fragments
            var shipmentFragmentKey = '.mini-cart-drawer .shipment-info';
            if (response.fragments.hasOwnProperty(shipmentFragmentKey)) {
              var shipmentFragment = response.fragments[shipmentFragmentKey];
              if (shipmentFragment && shipmentFragment.trim() !== '') {
                var $existingShipment = $('.mini-cart-drawer .shipment-info');
                if ($existingShipment.length) {
                  $existingShipment.replaceWith(shipmentFragment);
                } else {
                  // Shipment-info doesn't exist, insert it after the body
                  var $body = $('#mini-cart-body');
                  if ($body.length) {
                    $body.after(shipmentFragment);
                  }
                }
              } else {
                // Cart is empty, remove shipment-info
                $('.mini-cart-drawer .shipment-info').remove();
              }
            }

            // Update footer if it exists in fragments
            var footerFragmentKey = '.mini-cart-drawer .order-samples-drawer-footer';
            if (response.fragments.hasOwnProperty(footerFragmentKey)) {
              var footerFragment = response.fragments[footerFragmentKey];
              if (footerFragment && footerFragment.trim() !== '') {
                var $existingFooter = $('.mini-cart-drawer .order-samples-drawer-footer');
                if ($existingFooter.length) {
                  $existingFooter.replaceWith(footerFragment);
                } else {
                  // Footer doesn't exist, append it to the drawer
                  var _$drawer2 = $('#mini-cart-drawer');
                  if (_$drawer2.length) {
                    _$drawer2.append(footerFragment);
                  }
                }
              } else {
                // Cart is empty, remove footer
                $('.mini-cart-drawer .order-samples-drawer-footer').remove();
              }
            }

            // Fallback: If cart has items but header is missing, force insert it
            var $drawer = $('#mini-cart-drawer');
            var $headerContent = $drawer.find('.order-samples-header-content');
            var $cartItems = $drawer.find('.mini-cart-item-custom, .woocommerce-mini-cart-item');
            var cartCount = parseInt($('#mini-cart-count-number').text().trim()) || 0;
            if (cartCount > 0 && $cartItems.length > 0 && !$headerContent.length) {
              // Cart has items but header is missing - force insert it
              var _$headerWrapper = $drawer.find('.mini-cart-drawer-header, .order-samples-drawer-header');
              if (_$headerWrapper.length) {
                var headerHTML = '<div class="order-samples-header-content"><div class="order-samples-order-info"><div class="order-samples-title-wrapper"><h2 class="order-samples-title mini-cart-title" data-cart-title="סל הקניות שלי">סל הקניות שלי</h2><span class="order-samples-count-number mini-cart-count-number" id="mini-cart-count-number">' + cartCount + '</span></div></div></div>';
                _$headerWrapper.html(headerHTML);
              }
            }
          }

          // Execute callback if provided, passing the response
          if (typeof callback === 'function') {
            callback(response);
          }
        },
        error: function error() {
          // Execute callback even on error
          if (typeof callback === 'function') {
            callback(null);
          }
        }
      });
    },
    /**
     * Enable AJAX add to cart functionality
     */
    enableAjaxAddToCart: function enableAjaxAddToCart() {
      var self = this;

      // Handle WooCommerce AJAX add to cart
      $(document).on('added_to_cart', function (event, fragments, cart_hash, $button) {
        var $cartBody = $('#mini-cart-body');
        var $drawer = $('#mini-cart-drawer');

        // Check if fragments already contain cart items
        var hasCartItems = false;
        if (fragments && fragments['div.widget_shopping_cart_content']) {
          var $fragment = $(fragments['div.widget_shopping_cart_content']);
          var content = $fragment.html();
          // Check if content has cart items (not empty state)
          if (content && content.indexOf('woocommerce-mini-cart-item') !== -1) {
            hasCartItems = true;
          }
        }

        // Only show loading if cart doesn't have items yet
        if ($cartBody.length && !hasCartItems) {
          $cartBody.html('<div class="mini-cart-loading"><div class="mini-cart-loading-spinner"></div><p>טוען...</p></div>');
        }

        // Open drawer immediately
        $drawer.addClass('active');
        $('#mini-cart-overlay').addClass('active');
        $('body').addClass('mini-cart-open');

        // Function to apply fragments and hide loading
        var applyFragmentsAndHideLoading = function applyFragmentsAndHideLoading(responseFragments) {
          var fragsToUse = responseFragments || fragments;

          // Apply cart body fragment
          if (fragsToUse && fragsToUse['div.widget_shopping_cart_content']) {
            var _$fragment = $(fragsToUse['div.widget_shopping_cart_content']);
            var _content = _$fragment.html();
            if ($cartBody.length && _content) {
              $cartBody.html(_content);
            }
          }

          // Apply other WooCommerce fragments
          if (fragsToUse && _typeof(fragsToUse) === 'object') {
            $.each(fragsToUse, function (key, value) {
              // Skip cart body - we already handled it above
              if (key === 'div.widget_shopping_cart_content') {
                return;
              }
              var $target = $(key);
              if ($target.length && value) {
                $target.replaceWith(value);
              }
            });
          }

          // Update cart button state
          var $countElement = $('#mini-cart-count-number');
          if ($countElement.length) {
            var cartCount = parseInt($countElement.text().trim()) || 0;
            self.updateCartButtonState(cartCount);
          }

          // Ensure the correct title is displayed
          var $title = $drawer.find('.mini-cart-title');
          if ($title.length) {
            var correctTitle = $title.data('cart-title') || 'סל הקניות שלי';
            if ($title.text().trim() !== correctTitle) {
              $title.text(correctTitle);
            }
          }
        };

        // If fragments already have cart items, apply them immediately
        if (hasCartItems && fragments) {
          applyFragmentsAndHideLoading(fragments);
        }

        // Always update cart to get fresh fragments (header, footer, body)
        // This ensures we have the latest cart state
        self.updateCart(function (response) {
          // Apply fragments from the updateCart response
          if (response && response.fragments) {
            // Check if response has cart items
            var responseHasItems = response.fragments['div.widget_shopping_cart_content'] && response.fragments['div.widget_shopping_cart_content'].indexOf('woocommerce-mini-cart-item') !== -1;
            if (responseHasItems || !hasCartItems) {
              applyFragmentsAndHideLoading(response.fragments);
            }
          } else if (fragments && !hasCartItems) {
            // Fallback to original fragments if updateCart didn't return them and we don't have items yet
            applyFragmentsAndHideLoading(fragments);
          }
        });
      });

      // Handle custom add to cart buttons (if not using WooCommerce default)
      $(document).on('click', '.add_to_cart_button:not(.product_type_variable)', function (e) {
        var $button = $(this);

        // Only proceed if it's not already processing
        if ($button.hasClass('loading')) {
          return false;
        }

        // Let WooCommerce handle the AJAX request
        // The 'added_to_cart' event will fire automatically
      });
    },
    /**
     * Remove item from cart - Optimistic update for instant removal
     * @param {string} url - Remove URL
     * @param {string} cartItemKey - Cart item key (optional, will be extracted from URL if not provided)
     */
    removeItem: function removeItem(url, cartItemKey) {
      var self = this;

      // Extract cart item key from URL if not provided
      if (!cartItemKey) {
        var urlParams = new URLSearchParams(url.split('?')[1]);
        cartItemKey = urlParams.get('remove_item');
      }

      // Prevent duplicate remove requests for the same cart item key
      if (cartItemKey && self._pendingRemovalKeys[cartItemKey]) {
        return;
      }
      if (cartItemKey) {
        self._pendingRemovalKeys[cartItemKey] = true;
      }

      // Find the cart item element to remove
      var $cartItem = $('.mini-cart-item-custom[data-cart-item-key="' + cartItemKey + '"]');

      // GA4 remove_from_cart — read the row's item (data-ga4-item) before the node goes away
      if (window.tambourAnalytics && $cartItem.length) {
        var ga4Item = $cartItem.data('ga4-item');
        if (ga4Item && _typeof(ga4Item) === 'object') {
          window.tambourAnalytics.itemEvent('remove_from_cart', [ga4Item]);
        }
      }

      // OPTIMISTIC UPDATE: Remove from DOM and update count immediately (before AJAX)
      if ($cartItem.length) {
        // Get current count from the most specific element (ID selector is most specific)
        var $countElement = $('#mini-cart-count-number');
        var currentCount = 0;

        // Try to get count from ID element first
        if ($countElement.length) {
          var countText = $countElement.text().trim();
          currentCount = parseInt(countText) || 0;
        } else {
          // Fallback to other count elements
          var $fallbackCount = $('.mini-cart-drawer .order-samples-count-number').first();
          if ($fallbackCount.length) {
            var _countText = $fallbackCount.text().trim();
            currentCount = parseInt(_countText) || 0;
          }
        }

        // Calculate new count
        var newCount = Math.max(0, currentCount - 1);

        // Update all count elements at once with the same value
        $('#mini-cart-count-number, .mini-cart-drawer .order-samples-count-number').text(newCount);
        $('.cart-count').text(newCount);

        // Update cart button state
        self.updateCartButtonState(newCount);

        // Remove item from DOM immediately
        $cartItem.remove();

        // Check if cart is now empty
        var $remainingItems = $('.mini-cart-item-custom, .woocommerce-mini-cart-item');
        if ($remainingItems.length === 0 || newCount === 0) {
          // Hide header content when cart is empty (optimistic update)
          $('.mini-cart-drawer .order-samples-header-content').remove();

          // Remove footer and shipment-info when cart is empty (optimistic update)
          $('.mini-cart-drawer .order-samples-drawer-footer').remove();
          $('.mini-cart-drawer .shipment-info').remove();

          // Show empty state - will be updated by fragments from server
          // Match PHP structure: text first, then icon; include arrow icon so it shows without refresh
          var hueLobbyUrl = window.miniCartDrawerParams && window.miniCartDrawerParams.hueLobbyUrl || '/המניפה/';
          var emptyBtnIcon = window.miniCartDrawerParams && window.miniCartDrawerParams.emptyCartButtonIcon || '';
          var emptyCartHtml = '<div class="mini-cart-empty"><div class="mini-cart-empty-content"><div class="mini-cart-empty-text"><h2 class="mini-cart-empty-title">סל הקניות שלך ריק!</h2><p class="mini-cart-empty-description">זמן לשוטט במניפת הגוונים של טמבור הכוללת 1650 גוונים ולהתחיל לשמור גוונים ולהזמין דוגמאות.</p></div><a href="' + hueLobbyUrl + '" class="mini-cart-empty-btn"><span class="mini-cart-empty-btn-text">לקטלוג המלא</span><span class="mini-cart-empty-btn-icon">' + emptyBtnIcon + '</span></a><div class="mini-cart-empty-placeholders"><div class="mini-cart-empty-placeholder"></div><div class="mini-cart-empty-placeholder"></div><div class="mini-cart-empty-placeholder"></div></div></div></div>';
          $('#mini-cart-body').html(emptyCartHtml);
        }
      }

      // Make one AJAX call to remove + get refreshed fragments (faster than remove + second refresh request)
      var nonce = window.miniCartDrawerParams && window.miniCartDrawerParams.updateCartItemNonce ? window.miniCartDrawerParams.updateCartItemNonce : '';
      $.ajax({
        type: 'POST',
        url: wc_add_to_cart_params.ajax_url,
        data: {
          action: 'tambour_remove_cart_item',
          cart_item_key: cartItemKey || '',
          security: nonce
        },
        success: function success(response) {
          if (cartItemKey) {
            delete self._pendingRemovalKeys[cartItemKey];
          }
          // Apply lightweight pricing update immediately (no heavy fragments roundtrip)
          if (response && response.success && response.data) {
            var serverCount = parseInt(response.data.cart_count || 0, 10);
            if (!Number.isNaN(serverCount)) {
              $('#mini-cart-count-number, .mini-cart-drawer .order-samples-count-number').text(serverCount);
              $('.cart-count').text(serverCount);
              self.updateCartButtonState(serverCount);
            }
            if (response.data.formatted_total) {
              $('.mini-cart-drawer .mini-cart-footer-total-price').text(response.data.formatted_total);
            }
            if (response.data.formatted_shipping) {
              $('.mini-cart-drawer .shipment-info-label-price').text(response.data.formatted_shipping);
            }
            if (response.data.shipping_banner_text) {
              $('.mini-cart-drawer .shipment-info-free-shipping-text').text(response.data.shipping_banner_text);
            }
          }
          // Mark that cart was modified so checkout page can reload order summary when drawer closes
          if (self.isCheckoutPage()) {
            window.checkoutCartModifiedWhileDrawerOpen = true;
          }
          var requestId = ++self._fragmentRequestId;
          var fragmentResponse = response && response.success && response.data ? response.data : response;
          // Only apply if this is still the latest request (avoid race: rapid removes can bring back deleted items)
          if (requestId !== self._fragmentRequestId) {
            return;
          }
          if (fragmentResponse && fragmentResponse.fragments) {
            var pendingKeys = Object.keys(self._pendingRemovalKeys);
            var pendingCount = pendingKeys.length;

            // Filter fragment HTML so items pending removal cannot reappear due to out-of-order responses.
            if (pendingCount > 0 && fragmentResponse.fragments['div.widget_shopping_cart_content']) {
              var $fragmentWrapper = $('<div>').html(fragmentResponse.fragments['div.widget_shopping_cart_content']);
              pendingKeys.forEach(function (key) {
                if (!key) return;
                $fragmentWrapper.find('[data-cart-item-key="' + key + '"]').remove();
                $fragmentWrapper.find('a[href*="remove_item=' + key + '"]').closest('.mini-cart-item-custom, .woocommerce-mini-cart-item').remove();
              });
              fragmentResponse.fragments['div.widget_shopping_cart_content'] = $fragmentWrapper.html();
            }

            // Update count from server (in case it differs)
            var _serverCount = null;
            if (fragmentResponse.fragments['#mini-cart-count-number']) {
              var $countFragment = $(fragmentResponse.fragments['#mini-cart-count-number']);
              _serverCount = parseInt($countFragment.text().trim()) || 0;
            } else if (fragmentResponse.fragments['.cart-count']) {
              var _$countFragment = $(fragmentResponse.fragments['.cart-count']);
              _serverCount = parseInt(_$countFragment.text().trim()) || 0;
            }

            // Update all count elements at once with server value
            if (_serverCount !== null) {
              var adjustedCount = Math.max(0, _serverCount - pendingCount);
              $('#mini-cart-count-number, .mini-cart-drawer .order-samples-count-number').text(adjustedCount);
              $('.cart-count').text(adjustedCount);

              // Update cart button state
              self.updateCartButtonState(adjustedCount);
            }

            // Update cart count in header/button (replace entire element to avoid conflicts)
            if (fragmentResponse.fragments['.cart-count']) {
              $('.cart-count').replaceWith(fragmentResponse.fragments['.cart-count']);
            }

            // Update mini cart count (replace entire element)
            if (fragmentResponse.fragments['#mini-cart-count-number']) {
              $('#mini-cart-count-number').replaceWith(fragmentResponse.fragments['#mini-cart-count-number']);
            }

            // Update header content (show/hide based on cart state)
            var headerFragmentKey = '.mini-cart-drawer .order-samples-header-content';
            if (fragmentResponse.fragments.hasOwnProperty(headerFragmentKey)) {
              var headerContentFragment = fragmentResponse.fragments[headerFragmentKey];
              if (headerContentFragment && headerContentFragment.trim() !== '') {
                $('.mini-cart-drawer .order-samples-header-content').replaceWith(headerContentFragment);
              } else {
                // Cart is empty, remove header content
                $('.mini-cart-drawer .order-samples-header-content').remove();
              }
            }

            // Update shipment-info if it exists in fragments
            var shipmentFragmentKey = '.mini-cart-drawer .shipment-info';
            if (fragmentResponse.fragments.hasOwnProperty(shipmentFragmentKey)) {
              var shipmentFragment = fragmentResponse.fragments[shipmentFragmentKey];
              if (shipmentFragment && shipmentFragment.trim() !== '') {
                var $existingShipment = $('.mini-cart-drawer .shipment-info');
                if ($existingShipment.length) {
                  $existingShipment.replaceWith(shipmentFragment);
                } else {
                  // Shipment-info doesn't exist, insert it after the body
                  var $body = $('#mini-cart-body');
                  if ($body.length) {
                    $body.after(shipmentFragment);
                  }
                }
              } else {
                // Cart is empty, remove shipment-info
                $('.mini-cart-drawer .shipment-info').remove();
              }
            }

            // Update footer if it exists in fragments
            var footerFragmentKey = '.mini-cart-drawer .order-samples-drawer-footer';
            if (fragmentResponse.fragments.hasOwnProperty(footerFragmentKey)) {
              var footerFragment = fragmentResponse.fragments[footerFragmentKey];
              if (footerFragment && footerFragment.trim() !== '') {
                var $existingFooter = $('.mini-cart-drawer .order-samples-drawer-footer');
                if ($existingFooter.length) {
                  $existingFooter.replaceWith(footerFragment);
                } else {
                  // Footer doesn't exist, append it to the drawer
                  var $drawer = $('#mini-cart-drawer');
                  if ($drawer.length) {
                    $drawer.append(footerFragment);
                  }
                }
              } else {
                // Cart is empty, remove footer
                $('.mini-cart-drawer .order-samples-drawer-footer').remove();
              }
            }

            // Update cart content if drawer is still open (silent background update)
            if (self.isOpen() && fragmentResponse.fragments['div.widget_shopping_cart_content']) {
              var $fragment = $(fragmentResponse.fragments['div.widget_shopping_cart_content']);
              var content = $fragment.html();
              var $tempDiv = $('<div>').html(content);
              var hasItems = $tempDiv.find('.cart-items, .woocommerce-mini-cart-item, .mini-cart-item-custom').length > 0;
              var isEmpty = $tempDiv.find('.mini-cart-empty').length > 0;
              if (isEmpty) {
                // Use the empty cart HTML from fragments (server-generated)
                $('#mini-cart-body').html(content);
              } else if (hasItems) {
                $('#mini-cart-body').html(content);
              }
            }
          }
        },
        error: function error() {
          if (cartItemKey) {
            delete self._pendingRemovalKeys[cartItemKey];
          }
          // Revert optimistic update on error
          if ($cartItem.length) {
            // Reload cart to restore state
            self.updateCart();
          }
        }
      });
    },
    /**
     * Update item quantity
     */
    updateQuantity: function updateQuantity(productId, quantity) {
      var self = this;

      // Get nonce from window.miniCartDrawerParams or fallback
      var nonce = window.miniCartDrawerParams && window.miniCartDrawerParams.updateCartItemNonce ? window.miniCartDrawerParams.updateCartItemNonce : '';
      $.ajax({
        type: 'POST',
        url: wc_add_to_cart_params.ajax_url,
        data: {
          action: 'woocommerce_update_cart_item',
          product_id: productId,
          quantity: quantity,
          security: nonce
        },
        success: function success() {
          self.updateCart();
        },
        error: function error() {}
      });
    }
  };

  // Expose globally so other scripts can access it
  window.MiniCartDrawer = MiniCartDrawer;

  // Initialize when document is ready
  $(document).ready(function () {
    MiniCartDrawer.init();

    // Ensure mini-cart title is correct (not affected by order-samples-drawer)
    var $miniCartTitle = $('#mini-cart-drawer .mini-cart-title');
    if ($miniCartTitle.length) {
      var correctTitle = $miniCartTitle.data('cart-title') || 'סל הקניות שלי';
      var currentText = $miniCartTitle.text().trim();
      if (currentText !== correctTitle && currentText !== '') {
        $miniCartTitle.text(correctTitle);
      }
    }
  });

  // Also initialize after AJAX cart updates
  $(document.body).on('wc_fragment_refresh', function () {
    // Cart fragments refreshed, ensure drawer is still functional
    MiniCartDrawer.init();
  });
})(jQuery);
/******/ })()
;