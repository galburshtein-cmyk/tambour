/******/ (() => { // webpackBootstrap
var __webpack_exports__ = {};
/*!*********************************************************************************************************!*\
  !*** ./features/product-page/template-parts/product-page-info-documents/product-page-info-documents.js ***!
  \*********************************************************************************************************/
(function ($) {
  'use strict';

  // Resolve URL of an external download document via the AJAX endpoint, then trigger
  // a same-tab download. Replaces the previous behaviour of fetching every available
  // document at page-load time and rendering pre-resolved <a download> links.
  //
  // The button markup in product-page-info-documents.php carries:
  //   data-product-sku   — the MainSKU resolved server-side
  //   data-document-code — one of ZTD | ZMS | TGN | TSA
  //   data-document-label — the Hebrew label, used for the saved filename
  //
  // Settings (ajaxurl + nonce) come from window.productDocumentsAjax, set by
  // wp_localize_script in the template.
  function getSettings() {
    return window.productDocumentsAjax || null;
  }
  function setLoadingState($button, isLoading) {
    if (isLoading) {
      $button.attr('aria-busy', 'true');
      $button.addClass('is-loading');
      $button.prop('disabled', true);
    } else {
      $button.removeAttr('aria-busy');
      $button.removeClass('is-loading');
      $button.prop('disabled', false);
    }
  }
  function showError($button, message) {
    var $item = $button.closest('.document-item');
    $item.find('.document-error').remove();
    var $err = $('<span/>', {
      "class": 'document-error',
      role: 'alert',
      text: message
    });
    $item.append($err);
    // Auto-clear after 6s so a transient error doesn't permanently clutter the UI.
    setTimeout(function () {
      $err.fadeOut(200, function () {
        $(this).remove();
      });
    }, 6000);
  }
  function clearError($button) {
    $button.closest('.document-item').find('.document-error').remove();
  }

  // The document URLs are cross-origin (Workato presigned links). For cross-origin
  // URLs the browser IGNORES the <a download> attribute and treats the click as a
  // navigation — so an <a> click can replace the current page with the PDF viewer
  // instead of downloading (what happened on staging). A hidden iframe pointed at the
  // URL lets Workato's Content-Disposition: attachment drive a real download without
  // touching the current page. Mirrors the technical-docs page's triggerDownload.
  // `filename` is accepted for call-site clarity but only a same-origin download could
  // honour it — these URLs can't, so the server's Content-Disposition wins.
  function triggerDownload(url, filename) {
    var iframe = document.createElement('iframe');
    iframe.style.display = 'none';
    iframe.src = url;
    document.body.appendChild(iframe);
    // Keep it attached long enough for the download to start, then clean up.
    setTimeout(function () {
      if (iframe.parentNode) iframe.parentNode.removeChild(iframe);
    }, 60000);
  }

  // Click anywhere on the document-item (icon, label, download button) fires the
  // same AJAX call. We resolve to the .document-link button inside the same item so
  // the data-product-sku / data-document-code attributes always come from one
  // canonical place. Direct clicks on the button still work — jQuery's delegated
  // matcher resolves to whichever element actually matched.
  $(document).on('click', '.document-item .document-link, .document-item .document-icon, .document-item .document-download', function (e) {
    e.preventDefault();
    var $clicked = $(this);
    var $button = $clicked.hasClass('document-link') ? $clicked : $clicked.closest('.document-item').find('.document-link[data-document-code]').first();
    if (!$button.length || $button.prop('disabled')) {
      return;
    }
    var settings = getSettings();
    if (!settings || !settings.ajaxurl || !settings.nonce) {
      showError($button, 'שירות המסמכים אינו זמין כרגע');
      return;
    }
    var productSku = $button.data('product-sku') || '';
    var documentCode = $button.data('document-code') || '';
    var documentLabel = $button.data('document-label') || documentCode;
    if (!productSku || !documentCode) {
      showError($button, 'מסמך לא זמין להורדה');
      return;
    }
    clearError($button);
    setLoadingState($button, true);
    $.ajax({
      url: settings.ajaxurl,
      method: 'POST',
      dataType: 'json',
      data: {
        action: 'get_product_document_url',
        nonce: settings.nonce,
        product_sku: productSku,
        document_code: documentCode
      }
    }).done(function (response) {
      if (response && response.success && response.data && response.data.url) {
        triggerDownload(response.data.url, documentLabel + '.pdf');
      } else {
        var msg = response && response.data && response.data.message || 'לא ניתן להוריד את המסמך כעת';
        showError($button, msg);
      }
    }).fail(function () {
      showError($button, 'תקלת רשת. נסו שוב מאוחר יותר');
    }).always(function () {
      setLoadingState($button, false);
    });
  });

  // "Watch" the document: open it inline in a NEW TAB instead of downloading. Uses the
  // clean /tech-doc/<sku>/<code>/ proxy route (streams the PDF with
  // Content-Disposition: inline). window.open runs inside the click gesture so it isn't
  // popup-blocked; the route resolves + caches the URL server-side.
  $(document).on('click', '.document-item .document-view', function (e) {
    e.preventDefault();
    var $btn = $(this);
    if ($btn.prop('disabled')) {
      return;
    }
    var settings = getSettings();
    var productSku = $btn.data('product-sku') || '';
    var documentCode = $btn.data('document-code') || '';
    if (!productSku || !documentCode) {
      showError($btn, 'מסמך לא זמין לצפייה');
      return;
    }
    var base = settings && settings.viewBase || window.location.origin + '/tech-doc/';
    var viewUrl = base + encodeURIComponent(productSku) + '/' + encodeURIComponent(documentCode) + '/';
    window.open(viewUrl, '_blank', 'noopener');
  });
})(jQuery);
/******/ })()
;