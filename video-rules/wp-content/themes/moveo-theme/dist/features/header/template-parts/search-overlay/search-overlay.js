/******/ (() => { // webpackBootstrap
var __webpack_exports__ = {};
/*!*************************************************************************!*\
  !*** ./features/header/template-parts/search-overlay/search-overlay.js ***!
  \*************************************************************************/
jQuery(document).ready(function ($) {
  var $overlay = $('#search-overlay');
  var $input = $('#search-overlay-input');
  var $idle = $('#search-overlay-idle');
  var $loading = $('#search-overlay-loading');
  var $empty = $('#search-overlay-empty');
  var $emptyMsg = $('#search-overlay-empty-msg');
  var $results = $('#search-overlay-results');
  var $resultsHeading = $('#search-results-heading');
  var $resultsTitle = $('#search-results-title');
  var $resultsCount = $('#search-results-count');
  var $sectionHues = $('#search-section-hues');
  var $sectionProducts = $('#search-section-products');
  var $sectionBlogs = $('#search-section-blogs');
  var $huesGrid = $('#search-hues-grid');
  var $productsList = $('#search-products-list');
  var $blogsList = $('#search-blogs-list');
  var $huesCount = $('#hues-count');
  var $productsCount = $('#products-count');
  var $blogsCount = $('#blogs-count');
  var $huesSeeAll = $('#hues-see-all');
  var $productsSeeAll = $('#products-see-all');
  var $blogsSeeAll = $('#blogs-see-all');
  var searchTimer = null;
  var currentXhr = null;
  var isOpen = false;
  function isMobile() {
    return window.innerWidth < 768;
  }

  // ─── Open / Close ───────────────────────────────────────────────────────────

  function openOverlay() {
    $overlay.removeAttr('hidden').addClass('is-open');
    setTimeout(function () {
      $input.trigger('focus');
    }, 200);
    isOpen = true;
  }
  function closeOverlay() {
    $overlay.removeClass('is-open is-expanded');
    $('body').removeClass('search-results-open');
    setTimeout(function () {
      $overlay.attr('hidden', '');
      $input.val('');
      $('#search-overlay-submit').attr('hidden', '');
      showState('idle');
    }, 250);
    isOpen = false;
  }

  // Collapse back to compact bar (clear input)
  function collapseToBar() {
    $overlay.removeClass('is-expanded');
    $('body').removeClass('search-results-open');
  }

  // Expand to full-height to show results (mobile + desktop)
  function expandToFull() {
    if (!$overlay.hasClass('is-expanded')) {
      $overlay.addClass('is-expanded');
      $('body').addClass('search-results-open');
    }
  }

  // ─── Triggers ───────────────────────────────────────────────────────────────

  $(document).on('click', '.btn-search', function (e) {
    e.preventDefault();
    if (isOpen) {
      closeOverlay();
    } else {
      openOverlay();
    }
  });
  $(document).on('click', '#search-overlay-close', function () {
    closeOverlay();
  });
  $(document).on('keydown', function (e) {
    if (e.key === 'Escape' && isOpen) {
      closeOverlay();
    }
  });

  // Accordion toggles for all sections
  $(document).on('click', '#hues-see-all, #products-see-all, #blogs-see-all', function (e) {
    e.preventDefault();
    var sectionId = $(this).attr('id').replace('-see-all', '');
    var $accordion = $('#search-' + sectionId + '-accordion');
    if (!$accordion.length) return;
    $(this).toggleClass('is-open');
    $accordion.toggleClass('is-open');
  });

  // Clear button: clears the input and resets to idle state
  $(document).on('click', '#search-overlay-submit', function () {
    $input.val('').trigger('input').trigger('focus');
  });

  // ─── Search input ───────────────────────────────────────────────────────────

  $input.on('input', function () {
    var query = $(this).val().trim();
    clearTimeout(searchTimer);

    // Show/hide the clear (X) button based on whether there is any input
    if (query.length > 0) {
      $('#search-overlay-submit').removeAttr('hidden');
    } else {
      $('#search-overlay-submit').attr('hidden', '');
    }
    if (query.length < 2) {
      collapseToBar();
      showState('idle');
      return;
    }

    // Expand to full screen on mobile as soon as typing starts
    expandToFull();
    showState('loading');
    searchTimer = setTimeout(function () {
      doSearch(query);
    }, 350);
  });
  $input.on('keydown', function (e) {
    if (e.key === 'Enter') {
      e.preventDefault();
      $(this).trigger('blur');
    }
  });

  // ─── AJAX search ────────────────────────────────────────────────────────────

  function showEmpty(query) {
    $emptyMsg.html('לא מצאנו תוצאות התואמות את הערך שהזנת <strong>' + escHtml(query) + '</strong>. נסה לחפש מונח אחר.');
    showState('empty');
  }
  function doSearch(query) {
    // Abort any in-flight request so stale results can't overwrite newer ones
    if (currentXhr) {
      currentXhr.abort();
      currentXhr = null;
    }
    currentXhr = $.ajax({
      url: searchOverlayVars.ajaxurl,
      type: 'POST',
      data: {
        action: 'site_search',
        nonce: searchOverlayVars.nonce,
        query: query
      },
      success: function success(response) {
        currentXhr = null;
        if (response.success && response.data) {
          renderResults(response.data, query);
        } else {
          showEmpty(query);
        }
      },
      error: function error(jqXHR, textStatus) {
        currentXhr = null;
        if (textStatus === 'abort') return;
        showEmpty($input.val().trim());
      }
    });
  }

  // ─── Render results ──────────────────────────────────────────────────────────

  function renderResults(data, query) {
    var hasHues = data.hues_total > 0;
    var hasProducts = data.products && data.products.length > 0;
    var hasBlogs = data.blogs && data.blogs.length > 0;
    if (!hasHues && !hasProducts && !hasBlogs) {
      showEmpty(query);
      return;
    }

    // Show results container and hide loading/idle/empty first,
    // then individually show sections below
    showState('results');
    var totalCount = (data.hues_total || 0) + (data.products_total || 0) + (data.blogs_total || 0);

    // Results heading
    $resultsTitle.text('תוצאות חיפוש עבור "' + query + '"');
    $resultsCount.text('מציג ' + totalCount + ' תוצאות');
    $resultsHeading.removeAttr('hidden');

    // ── Hues (HTML rendered server-side using neighbor-square template) ──
    $huesGrid.empty();
    $('#search-hues-accordion').remove();
    $huesSeeAll.removeClass('is-open');
    if (hasHues) {
      $huesCount.text(data.hues_total);
      $huesGrid.html(data.hues_html || '');

      // Desktop shows 7 per row, mobile shows 4; rest go into accordion
      var huesInitial = isMobile() ? 4 : 7;
      var $allItems = $huesGrid.find('.neighbor-item');
      var $extraItems = $allItems.slice(huesInitial);
      if ($extraItems.length > 0) {
        var $accordion = $('<div class="search-hues-accordion" id="search-hues-accordion"></div>');
        $extraItems.appendTo($accordion);
        $huesGrid.after($accordion);
        $huesSeeAll.removeAttr('hidden');
      } else {
        $huesSeeAll.attr('hidden', '');
      }
      $sectionHues.removeAttr('hidden');
    } else {
      $sectionHues.attr('hidden', '');
    }

    // ── Products ──
    $productsList.empty();
    $('#search-products-accordion').remove();
    $productsSeeAll.removeClass('is-open');
    if (hasProducts) {
      $productsCount.text(data.products_total || data.products.length);
      // Desktop: 4 per row × 2 rows = 8 initially; mobile: 4
      var productsInitial = isMobile() ? 4 : 8;
      var firstProducts = data.products.slice(0, productsInitial);
      var extraProducts = data.products.slice(productsInitial);
      $.each(firstProducts, function (i, product) {
        $productsList.append(buildRowCard(product));
      });
      if (extraProducts.length > 0) {
        var $productsAccordion = $('<div class="search-rows-accordion search-rows-accordion--products" id="search-products-accordion"></div>');
        $.each(extraProducts, function (i, product) {
          $productsAccordion.append(buildRowCard(product));
        });
        $productsList.after($productsAccordion);
        $productsSeeAll.removeAttr('hidden');
      } else {
        $productsSeeAll.attr('hidden', '');
      }
      $sectionProducts.removeAttr('hidden');
    } else {
      $sectionProducts.attr('hidden', '');
    }

    // ── Blogs ──
    $blogsList.empty();
    $('#search-blogs-accordion').remove();
    $blogsSeeAll.removeClass('is-open');
    if (hasBlogs) {
      $blogsCount.text(data.blogs_total || data.blogs.length);
      // Desktop: 4 per row × 2 rows = 8 initially; mobile: 4
      var blogsInitial = isMobile() ? 4 : 8;
      var firstBlogs = data.blogs.slice(0, blogsInitial);
      var extraBlogs = data.blogs.slice(blogsInitial);
      $.each(firstBlogs, function (i, blog) {
        $blogsList.append(buildRowCard(blog));
      });
      if (extraBlogs.length > 0) {
        var $blogsAccordion = $('<div class="search-rows-accordion search-rows-accordion--products" id="search-blogs-accordion"></div>');
        $.each(extraBlogs, function (i, blog) {
          $blogsAccordion.append(buildRowCard(blog));
        });
        $blogsList.after($blogsAccordion);
        $blogsSeeAll.removeAttr('hidden');
      } else {
        $blogsSeeAll.attr('hidden', '');
      }
      $sectionBlogs.removeAttr('hidden');
    } else {
      $sectionBlogs.attr('hidden', '');
    }
  }

  // ─── Row card builder ────────────────────────────────────────────────────────

  var placeholderSvg = '<div class="search-row-card__img-placeholder">' + '<svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">' + '<path d="M21 19V5C21 3.9 20.1 3 19 3H5C3.9 3 3 3.9 3 5V19C3 20.1 3.9 21 5 21H19C20.1 21 21 20.1 21 19ZM8.5 13.5L11 16.51L14.5 12L19 18H5L8.5 13.5Z" fill="#CCCCCC"/>' + '</svg>' + '</div>';
  function buildRowCard(item) {
    var alt = escAttr(item.image_alt || item.title);
    var imgHtml = item.image ? '<img class="search-row-card__img" src="' + escAttr(item.image) + '" alt="' + alt + '" loading="lazy">' : placeholderSvg;
    var categoryHtml = item.category ? '<span class="search-row-card__category">' + escHtml(item.category) + '</span>' : '';
    var descHtml = item.desc ? '<span class="search-row-card__desc">' + escHtml(item.desc) + '</span>' : '';
    return '<a href="' + escAttr(item.url) + '" class="search-row-card">' + '<div class="search-row-card__img-wrap">' + imgHtml + '</div>' + '<div class="search-row-card__text">' + categoryHtml + '<span class="search-row-card__title">' + escHtml(item.title) + '</span>' + descHtml + '</div>' + '</a>';
  }

  // ─── State helpers ────────────────────────────────────────────────────────

  function showState(state) {
    $idle.attr('hidden', '');
    $loading.attr('hidden', '');
    $empty.attr('hidden', '');
    $results.attr('hidden', '');
    $resultsHeading.attr('hidden', '');
    $sectionHues.attr('hidden', '');
    $sectionProducts.attr('hidden', '');
    $sectionBlogs.attr('hidden', '');
    switch (state) {
      case 'idle':
        $idle.removeAttr('hidden');
        break;
      case 'loading':
        $loading.removeAttr('hidden');
        break;
      case 'empty':
        $empty.removeAttr('hidden');
        break;
      case 'results':
        $results.removeAttr('hidden');
        break;
    }
  }

  // ─── Escape helpers ───────────────────────────────────────────────────────

  function escHtml(str) {
    return $('<div>').text(str || '').html();
  }
  function escAttr(str) {
    return String(str || '').replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/'/g, '&#39;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }
});
/******/ })()
;