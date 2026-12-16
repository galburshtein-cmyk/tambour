/******/ (() => { // webpackBootstrap
var __webpack_exports__ = {};
/*!*******************************************************************************!*\
  !*** ./features/hue-page/template-parts/floating-actions/floating-actions.js ***!
  \*******************************************************************************/
document.addEventListener('DOMContentLoaded', function () {
  var floatingActions = document.querySelector('.hue-floating-actions');
  if (floatingActions) {
    floatingActions.style.transition = 'none';
    floatingActions.style.opacity = '0';
    floatingActions.style.pointerEvents = 'none';
    floatingActions.style.transform = 'translateY(20px)';
  }
  var floatingButtons = document.querySelectorAll('.floating-action-btn');
  var hero = document.querySelector('.hue-hero');
  var footer = document.querySelector('.site-footer');
  if (!floatingActions) return;

  // Initialize favorite button state if already in wishlist
  // Note: This is a fallback - checkWishlistState() in wishlist-drawer.js will also handle this
  var favoriteButton = document.querySelector('.floating-action-btn.favorite');
  if (favoriteButton) {
    var $favoriteBtn = jQuery(favoriteButton);
    var isInWishlist = $favoriteBtn.hasClass('in-wishlist') || $favoriteBtn.data('in-wishlist') === 'true' || $favoriteBtn.data('in-wishlist') === true;

    // Only fill if in wishlist AND not in cart (checkWishlistState will handle cart logic)
    if (isInWishlist) {
      // Fill the heart icon white
      fillHeartIconWhite($favoriteBtn);
    }
  }
  var transitionsEnabled = false;
  var enableTransitions = function enableTransitions() {
    if (!transitionsEnabled) {
      floatingActions.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
      transitionsEnabled = true;
    }
  };
  var updateButtonVisibility = function updateButtonVisibility(isVisible) {
    enableTransitions();
    if (isVisible) {
      floatingActions.style.opacity = '1';
      floatingActions.style.pointerEvents = 'auto';
      floatingActions.style.transform = 'translateY(0)';
    } else {
      floatingActions.style.opacity = '0';
      floatingActions.style.pointerEvents = 'none';
      floatingActions.style.transform = 'translateY(20px)';
    }
  };

  // Handle click events
  floatingButtons.forEach(function (button, index) {
    button.addEventListener('click', function (e) {
      e.preventDefault();
      e.stopPropagation();

      // Add click animation
      button.style.transform = 'scale(0.9)';
      setTimeout(function () {
        button.style.transform = '';
      }, 150);

      // Handle heart icon (favorites/wishlist)
      if (button.classList.contains('favorite')) {
        handleWishlistToggle(button);
      }

      // Handle plus icon (add) - open order samples drawer
      if (button.classList.contains('add')) {
        var $button = jQuery(button);
        var huePostId = parseInt($button.data('hue-id') || $button.data('hue-post-id') || 0);
        var productId = parseInt($button.data('product-id') || 0);
        if (huePostId > 0 || productId > 0) {
          // Set selected hues for order samples drawer (just this one hue)
          if (typeof window !== 'undefined') {
            window.selectedHuesForOrder = [{
              hue_id: huePostId,
              hue_post_id: huePostId,
              product_id: productId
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
              if (typeof OrderSamplesDrawer !== 'undefined' && typeof OrderSamplesDrawer.openDrawer === 'function') {
                OrderSamplesDrawer.openDrawer(false); // false = not edit mode
              } else {}
            }, 100);
          } else {}
        } else {}
      }
    });
  });

  /**
   * Fill heart icon white (for floating action button)
   */
  function fillHeartIconWhite($button) {
    // Try multiple selectors to find SVG paths
    var $path = $button.find('svg path');
    if ($path.length === 0) {
      $path = $button.find('span svg path');
    }
    if ($path.length === 0) {
      $path = $button.find('svg g path');
    }
    if ($path.length === 0) {
      $path = $button.find('path');
    }
    if ($path.length > 0) {
      // Fill all paths with white
      $path.each(function () {
        jQuery(this).attr('fill', '#FFF').attr('stroke', '#FFF');
      });
      $button.find('svg').addClass('filled');
    }
  }

  /**
   * Clear heart icon fill (for floating action button)
   */
  function clearHeartIconFill($button) {
    // Try multiple selectors to find SVG paths
    var $path = $button.find('svg path');
    if ($path.length === 0) {
      $path = $button.find('span svg path');
    }
    if ($path.length === 0) {
      $path = $button.find('svg g path');
    }
    if ($path.length === 0) {
      $path = $button.find('path');
    }
    if ($path.length > 0) {
      // Clear fill, keep white stroke
      $path.each(function () {
        jQuery(this).attr('fill', 'none').attr('stroke', '#FFF');
      });
      $button.find('svg').removeClass('filled');
    }
  }

  /**
   * Update neighbor-square heart icons on the page
   */
  function updateNeighborSquareHearts(productId, variationId, isInWishlist) {
    if (typeof jQuery === 'undefined') return;
    var $ = jQuery;
    var $neighborHearts = $('.neighbor-icon-heart[data-product-id="' + productId + '"]');
    $neighborHearts.each(function () {
      var $heart = $(this);
      var heartVariationId = parseInt($heart.data('variation-id') || 0);

      // Only update if variation IDs match (or both are 0)
      if (parseInt(variationId) === heartVariationId) {
        if (isInWishlist) {
          $heart.addClass('in-wishlist').data('in-wishlist', true);
          $heart.attr('data-in-wishlist', 'true');

          // Determine fill color based on parent text color class
          var $parent = $heart.closest('.neighbor-square, .neighbor-item');
          var fillColor = '#333032';
          var strokeColor = '#333032';
          if ($parent.hasClass('light-text')) {
            fillColor = '#FFF';
            strokeColor = '#FFF';
          } else if ($parent.hasClass('dark-text')) {
            fillColor = '#000';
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
              $(this).attr('fill', fillColor).attr('stroke', strokeColor);
            });
          }
        } else {
          $heart.removeClass('in-wishlist').data('in-wishlist', false);
          $heart.attr('data-in-wishlist', 'false');
          var _$path = $heart.find('svg path');
          if (_$path.length === 0) {
            _$path = $heart.find('span svg path');
          }
          if (_$path.length === 0) {
            _$path = $heart.find('svg g path');
          }
          if (_$path.length === 0) {
            _$path = $heart.find('path');
          }
          if (_$path.length > 0) {
            _$path.each(function () {
              $(this).attr('fill', 'none').attr('stroke', 'currentColor');
            });
          }
        }
      }
    });
  }

  /**
   * Handle wishlist toggle for favorite button
   */
  function handleWishlistToggle(button) {
    // Check if wishlist drawer is available
    if (typeof WishlistDrawer === 'undefined' || typeof wishlistDrawerData === 'undefined') {
      return;
    }
    var $button = jQuery(button);
    var productId = parseInt($button.data('product-id')) || 0;
    var variationId = 0; // Simple products don't have variations
    var productFamilyId = $button.data('product-family-id') || '';
    var productFamilyName = $button.data('product-family-name') || '';

    // Check current wishlist state
    // IMPORTANT: If product is in cart, check actual wishlist state from data attribute
    // Otherwise check from class/data attributes
    var isInWishlist = false;
    var actualWishlistState = $button.data('actual-wishlist-state');
    if (actualWishlistState !== undefined) {
      // Product is in cart - use stored actual state
      isInWishlist = actualWishlistState === true || actualWishlistState === 'true';
    } else {
      // Product not in cart - check normal state
      isInWishlist = $button.hasClass('in-wishlist') || $button.data('in-wishlist') === 'true' || $button.data('in-wishlist') === true;
    }
    if (!productId || productId <= 0) {
      return;
    }

    // Add loading state
    $button.addClass('loading');
    if (isInWishlist) {
      // Remove from wishlist
      WishlistDrawer.removeFromWishlist(productId, variationId, null, $button);

      // Update button state immediately
      $button.removeClass('in-wishlist').data('in-wishlist', false);
      $button.attr('aria-label', 'הוסף למועדפים');
      clearHeartIconFill($button);

      // Update ALL neighbor-square heart icons on the page immediately
      updateNeighborSquareHearts(productId, variationId, false);

      // Remove loading state
      setTimeout(function () {
        $button.removeClass('loading');
      }, 500);
    } else {
      // Add to wishlist

      // Update button state immediately
      $button.addClass('in-wishlist').data('in-wishlist', true);
      $button.attr('aria-label', 'הסר ממועדפים');
      fillHeartIconWhite($button);

      // Update ALL neighbor-square heart icons on the page immediately
      updateNeighborSquareHearts(productId, variationId, true);

      // Function signature: addToWishlist(productId, variationId, $heartElement, openDrawer, productFamilyId, productFamilyName)
      try {
        WishlistDrawer.addToWishlist(productId, variationId, $button,
        // $heartElement
        false,
        // openDrawer (don't auto-open)
        productFamilyId, productFamilyName);

        // Remove loading state after AJAX completes
        setTimeout(function () {
          $button.removeClass('loading');
        }, 500);
      } catch (error) {
        // Fallback: try direct AJAX call
        addToWishlistDirect($button, productId, variationId, productFamilyId, productFamilyName);
      }
    }
  }

  /**
   * Fallback: Direct AJAX call to add to wishlist
   */
  function addToWishlistDirect($button, productId, variationId, productFamilyId, productFamilyName) {
    if (typeof wishlistDrawerData === 'undefined') {
      $button.removeClass('loading');
      return;
    }

    // When the heart is clicked from a collections-fans hue lobby, send the
    // page's collection name so the SF FanName follows the wishlist entry.
    var heartSourceColorFan = window.orderSamplesParams && window.orderSamplesParams.currentCollectionFan ? String(window.orderSamplesParams.currentCollectionFan) : '';
    jQuery.ajax({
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
        if (response && response.success) {
          $button.addClass('in-wishlist').data('in-wishlist', true);
          $button.attr('aria-label', 'הסר ממועדפים');
          fillHeartIconWhite($button);

          // Update wishlist count if available
          if (response.data && response.data.count !== undefined && typeof WishlistDrawer !== 'undefined') {
            WishlistDrawer.updateWishlistCount(response.data.count);
          }
        } else {}
        $button.removeClass('loading');
      },
      error: function error(xhr, status, _error) {
        $button.removeClass('loading');
      }
    });
  }

  /**
   * Update favorite button state based on wishlist status
   * Called when wishlist state changes
   */
  function updateFavoriteButtonState(productId, isInWishlist) {
    var favoriteButton = document.querySelector('.floating-action-btn.favorite[data-product-id="' + productId + '"]');
    if (!favoriteButton) return;
    var $button = jQuery(favoriteButton);
    if (isInWishlist) {
      $button.addClass('in-wishlist').data('in-wishlist', true);
      $button.attr('aria-label', 'הסר ממועדפים');
      fillHeartIconWhite($button);
    } else {
      $button.removeClass('in-wishlist').data('in-wishlist', false);
      $button.attr('aria-label', 'הוסף למועדפים');
      clearHeartIconFill($button);
    }
  }

  // Listen for wishlist state changes from wishlist drawer
  if (typeof jQuery !== 'undefined') {
    // Override wishlist drawer's fill color logic for floating action buttons
    // This ensures the heart always fills white for floating action buttons
    var originalAjaxSuccess = jQuery(document).ajaxSuccess;
    jQuery(document).ajaxSuccess(function (event, xhr, settings) {
      if (settings.data && typeof settings.data === 'string') {
        // Check if this is a wishlist add request
        if (settings.data.indexOf('action=tambour_add_to_wishlist') !== -1) {
          // Extract product ID from the request
          var productIdMatch = settings.data.match(/product_id=(\d+)/);
          if (productIdMatch) {
            var productId = parseInt(productIdMatch[1]);
            var _favoriteButton = document.querySelector('.floating-action-btn.favorite[data-product-id="' + productId + '"]');
            if (_favoriteButton) {
              var $button = jQuery(_favoriteButton);

              // Check response to determine if it was successfully added
              try {
                var response = typeof xhr.responseJSON !== 'undefined' ? xhr.responseJSON : JSON.parse(xhr.responseText);
                if (response && response.success) {
                  // Item was added - ensure white fill for floating action button
                  setTimeout(function () {
                    $button.addClass('in-wishlist').data('in-wishlist', true);
                    $button.attr('aria-label', 'הסר ממועדפים');
                    fillHeartIconWhite($button);
                    $button.removeClass('loading');
                  }, 50);
                }
              } catch (e) {}
            }
          }
        } else if (settings.data.indexOf('action=tambour_remove_from_wishlist') !== -1) {
          // Extract product ID from the request
          var _productIdMatch = settings.data.match(/product_id=(\d+)/);
          if (_productIdMatch) {
            var _productId = parseInt(_productIdMatch[1]);
            var _favoriteButton2 = document.querySelector('.floating-action-btn.favorite[data-product-id="' + _productId + '"]');
            if (_favoriteButton2) {
              var _$button = jQuery(_favoriteButton2);

              // Check response to determine if it was successfully removed
              try {
                var _response = typeof xhr.responseJSON !== 'undefined' ? xhr.responseJSON : JSON.parse(xhr.responseText);
                if (_response && _response.success) {
                  // Item was removed
                  setTimeout(function () {
                    _$button.removeClass('in-wishlist').data('in-wishlist', false);
                    _$button.attr('aria-label', 'הוסף למועדפים');
                    clearHeartIconFill(_$button);
                    _$button.removeClass('loading');
                  }, 50);
                }
              } catch (e) {}
            }
          }
        }
      }
    });

    // Also listen for custom events
    jQuery(document).on('wishlist-item-added', function (e, productId) {
      updateFavoriteButtonState(productId, true);
    });
    jQuery(document).on('wishlist-item-removed', function (e, productId) {
      updateFavoriteButtonState(productId, false);
    });
  }
  var isHeroVisible = true;
  var isFooterVisible = false;
  var checkScrollPosition = function checkScrollPosition() {
    if (!hero) return;
    var heroRect = hero.getBoundingClientRect();
    var heroTop = heroRect.top;
    var scrollY = window.scrollY || window.pageYOffset;
    var shouldShow = scrollY > 0 && heroTop < window.innerHeight;
    isHeroVisible = !shouldShow;
    updateButtonVisibility(shouldShow && !isFooterVisible);
  };
  if (hero) {
    var heroObserverOptions = {
      root: null,
      rootMargin: '0px 0px -90% 0px',
      threshold: 0
    };
    var heroObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        isHeroVisible = entry.isIntersecting;
        checkScrollPosition();
      });
    }, heroObserverOptions);
    heroObserver.observe(hero);
    var scrollTimeout;
    window.addEventListener('scroll', function () {
      clearTimeout(scrollTimeout);
      scrollTimeout = setTimeout(checkScrollPosition, 10);
    }, {
      passive: true
    });

    // Also check on initial scroll
    var initialScrollChecked = false;
    var checkInitialScroll = function checkInitialScroll() {
      if (!initialScrollChecked) {
        checkScrollPosition();
        initialScrollChecked = true;
      }
    };
    window.addEventListener('scroll', checkInitialScroll, {
      once: true,
      passive: true
    });
  }
  if (footer) {
    var footerObserverOptions = {
      root: null,
      rootMargin: '0px',
      threshold: 0.1
    };
    var footerObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        isFooterVisible = entry.isIntersecting;
        updateButtonVisibility(!isHeroVisible && !isFooterVisible);
      });
    }, footerObserverOptions);
    footerObserver.observe(footer);
  }
  var checkInitialState = function checkInitialState() {
    floatingActions.style.transition = 'none';
    checkScrollPosition();
    if (footer) {
      var footerRect = footer.getBoundingClientRect();
      isFooterVisible = footerRect.top < window.innerHeight && footerRect.bottom > 0;
    }
    if (!isHeroVisible && !isFooterVisible) {
      floatingActions.style.opacity = '1';
      floatingActions.style.pointerEvents = 'auto';
      floatingActions.style.transform = 'translateY(0)';
    } else {
      floatingActions.style.opacity = '0';
      floatingActions.style.pointerEvents = 'none';
      floatingActions.style.transform = 'translateY(20px)';
    }
    setTimeout(function () {
      floatingActions.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
      transitionsEnabled = true;
    }, 50);
  };
  setTimeout(checkInitialState, 100);
});
/******/ })()
;