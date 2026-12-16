/**
 * Collections Fan Results JavaScript
 * Handles accordion expand/collapse and tab scrolling for collections fans
 */

jQuery(document).ready(function($) {
    // Track if we're in the middle of an animation
    var isAnimating = false;
    
    // Handle clicks on collections fan cards
    // Use higher priority by binding earlier and stopping propagation
    $(document).on('click', '.color-group-card[data-product-family-id]', function(e) {
        var $card = $(this);
        var fanDeckName = $card.data('product-family-id'); // Now contains names like 'נוסטלגיה'

        // Check if this is a collections fan card FIRST
        var collectionsFanNames = ['Spaces', 'SPACES', 'spaces', 'Balance', 'באלאנס', 'נוסטלגיה', 'נוסטלגית', 'סופרקריל 200', 'סופרקריל 2000'];
        if (collectionsFanNames.indexOf(fanDeckName) === -1) {
            // Not a collections fan, let other handlers process it
            return;
        }
        
        // This IS a collections fan - stop all other handlers
        e.preventDefault();
        e.stopPropagation();
        e.stopImmediatePropagation();
        
        // Prevent multiple rapid clicks
        if (isAnimating) {
            return false;
        }
        
        var $wrapper = $card.closest('.color-group-card-wrapper');
        var $huesList = $wrapper.find('.color-group-hues-list');
        var $expandedContent = $('.collections-fan-expanded-content[data-fan-deck-name="' + fanDeckName + '"]');
        var $iconPlus = $card.find('.icon-plus');
        var $iconMinus = $card.find('.icon-minus');
        var $cardContent = $card.find('.color-group-card-content');
        
        var isExpanded = $wrapper.hasClass('expanded');
        
        isAnimating = true;
        
        if (isExpanded) {
            // Collapse
            $wrapper.removeClass('expanded');
            $card.removeClass('active').attr('aria-expanded', 'false');
            $iconPlus.show();
            $iconMinus.hide();

            // Slide up the hues list with animation
            $huesList.slideUp(300, function() {
                // After animation completes, hide the expanded content
                $expandedContent.hide();
                isAnimating = false;
            });

            // Ensure card content is visible
            $cardContent.show();
        } else {
            // Expand
            $wrapper.addClass('expanded');
            $card.addClass('active').attr('aria-expanded', 'true');
            $iconPlus.hide();
            $iconMinus.show();
            // Ensure card content is visible
            $cardContent.show();

            // Move expanded content to hues list if not already there
            if ($expandedContent.length) {
                var currentParent = $expandedContent.parent();
                if (currentParent[0] !== $huesList[0]) {
                    $huesList.empty();
                    $huesList.append($expandedContent);
                }
                // Show the expanded content (display: block)
                $expandedContent.css('display', 'block');
            }

            // Make sure huesList starts hidden, then slide it down
            if ($huesList.is(':hidden')) {
                $huesList.slideDown(300, function() {
                    isAnimating = false;
                    // Move focus into the expanded content for keyboard/screen-reader users
                    var $firstFocusable = $expandedContent.find('button, [href], input, [tabindex="0"]').first();
                    if ($firstFocusable.length) {
                        $firstFocusable.focus();
                    } else {
                        // No focusable child — make the container briefly focusable
                        $expandedContent.attr('tabindex', '-1').focus();
                    }
                });
            } else {
                // If already visible (shouldn't happen), just show it
                $huesList.show();
                isAnimating = false;
            }
        }
        
        return false;
    });
    
    // Setup tab clicking - scroll to color group section
    $(document).on('click', '.color-group-tab', function(e) {
        e.preventDefault();
        e.stopPropagation();
        
        var $tab = $(this);
        var groupSlug = $tab.data('group-slug');
        
        if (!groupSlug) {
            return;
        }
        
        // Update active tab
        $tab.siblings('.color-group-tab').removeClass('active');
        $tab.addClass('active');
        
        // Find the target section
        var $expandedContent = $tab.closest('.collections-fan-expanded-content');
        if ($expandedContent.length === 0) {
            // Fallback: search globally if tab is somehow detached
            var fanDeckName = $tab.closest('.color-group-card-wrapper').find('.color-group-card').data('product-family-id');
            if (fanDeckName) {
                $expandedContent = $('.collections-fan-expanded-content[data-fan-deck-name="' + fanDeckName + '"]');
            }
        }
        
        if ($expandedContent.length === 0) {
            return;
        }
        
        var $targetSection = $expandedContent.find('.collection-color-group-section[data-group-slug="' + groupSlug + '"]');
        
        if ($targetSection.length > 0) {
            // Find the title element within the section (or use the section itself if no title)
            var $targetElement = $targetSection.find('.collection-color-group-title');
            
            // If no title found, use the section itself
            if ($targetElement.length === 0) {
                $targetElement = $targetSection;
            }
            
            // Calculate scroll position - scroll to the target element with offset
            var scrollTo = $targetElement.offset().top - 100; // 100px offset from top of viewport
            
            // Smooth scroll the page to the target
            $('html, body').animate({
                scrollTop: scrollTo
            }, 500);
        }
    });
});
