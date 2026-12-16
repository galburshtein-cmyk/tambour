/******/ (() => { // webpackBootstrap
var __webpack_exports__ = {};
/*!**********************************************************!*\
  !*** ./global/template-parts/share-popup/share-popup.js ***!
  \**********************************************************/
jQuery(document).ready(function ($) {
  var sharePopupUrl = null;
  var sharePopupTitle = null;
  var _shareTrigger = null;
  $(document).on('click', '.share a, .share img, .share .career-lobby-row__share-icon, .share .career-lobby-row__share-trigger, .share button', function (e) {
    e.preventDefault();
    e.stopPropagation();
    _shareTrigger = this;
    var $share = $(this).closest('.share');
    var url = $share.length && $share.attr('data-share-url') ? $share.attr('data-share-url') : window.location.href;
    var title = $share.length && $share.attr('data-share-title') ? $share.attr('data-share-title') : document.title;
    var isMobileDevice = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
    var isMobileScreen = window.innerWidth <= 768;
    var isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    var isMobile = isMobileDevice && isMobileScreen && isTouchDevice;
    if (isMobile && navigator.share) {
      navigator.share({
        title: title,
        text: title,
        url: url
      }).then(function () {})["catch"](function (error) {
        if (error.name !== 'AbortError') {
          openSharePopup(url, title);
        }
      });
    } else {
      openSharePopup(url, title);
    }
    return false;
  });
  $(document).on('click', '.close-popup', function () {
    closeSharePopup();
  });
  $(document).on('click', '.share-popup', function (e) {
    if ($(e.target).hasClass('share-popup')) {
      closeSharePopup();
    }
  });
  $(document).on('keydown', function (e) {
    if (!$('.share-popup').is(':visible')) return;
    if (e.key === 'Escape') {
      closeSharePopup();
      return;
    }
    if (e.key === 'Tab') {
      var focusableSelectors = 'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])';
      var $popup = $('.share-popup .share-popup-content');
      var $focusable = $popup.find(focusableSelectors).filter(':visible');
      if ($focusable.length === 0) return;
      var first = $focusable.first()[0];
      var last = $focusable.last()[0];
      if (!$.contains($popup[0], document.activeElement)) {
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
  $(document).on('click', '.copy-btn', function () {
    var url = sharePopupUrl !== null ? sharePopupUrl : window.location.href;
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(url).then(function () {})["catch"](function (err) {
        fallbackCopyText(url);
      });
    } else {
      fallbackCopyText(url);
    }
  });
  $(document).on('click', '.platform-icon[data-platform]', function () {
    var platform = $(this).data('platform');
    var url = sharePopupUrl !== null ? sharePopupUrl : window.location.href;
    var title = sharePopupTitle !== null ? sharePopupTitle : document.title;
    var urlEnc = encodeURIComponent(url);
    var titleEnc = encodeURIComponent(title);
    var shareUrl = '';
    switch (platform) {
      case 'facebook':
        shareUrl = "https://www.facebook.com/sharer/sharer.php?u=".concat(urlEnc);
        break;
      case 'whatsapp':
        shareUrl = "https://wa.me/?text=".concat(titleEnc, "%20").concat(urlEnc);
        break;
      case 'email':
        shareUrl = "mailto:?subject=".concat(titleEnc, "&body=").concat(titleEnc, "%20").concat(urlEnc);
        break;
      case 'instagram':
        if (navigator.clipboard && window.isSecureContext) {
          navigator.clipboard.writeText(url).then(function () {
            alert('Link copied to clipboard! You can now paste it in Instagram.');
          });
        } else {
          fallbackCopyText(url);
          alert('Link copied to clipboard! You can now paste it in Instagram.');
        }
        return;
    }
    if (shareUrl) {
      window.open(shareUrl, '_blank', 'width=600,height=400,toolbar=no,menubar=no,scrollbars=yes');
    }
  });
  function openSharePopup(url, title) {
    url = url || window.location.href;
    title = title || document.title;
    sharePopupUrl = url;
    sharePopupTitle = title;
    $('.link-url').text(url);
    $('.share-popup').css('display', 'flex').hide().fadeIn(300);
    $('body').addClass('share-popup-open');
    // Park focus on the close button so screen readers land on a single, predictable
    // element instead of drifting through the dialog while it fades in.
    requestAnimationFrame(function () {
      $('.close-popup').focus();
    });
  }
  function closeSharePopup() {
    $('.share-popup').fadeOut(300, function () {
      $('body').removeClass('share-popup-open');
      sharePopupUrl = null;
      if (_shareTrigger) {
        $(_shareTrigger).focus();
        _shareTrigger = null;
      }
      sharePopupTitle = null;
    });
  }
  function fallbackCopyText(text) {
    var textArea = document.createElement('textarea');
    textArea.value = text;
    textArea.style.position = 'fixed';
    textArea.style.left = '-999999px';
    textArea.style.top = '-999999px';
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();
    try {
      document.execCommand('copy');
    } catch (err) {}
    document.body.removeChild(textArea);
  }
});
/******/ })()
;