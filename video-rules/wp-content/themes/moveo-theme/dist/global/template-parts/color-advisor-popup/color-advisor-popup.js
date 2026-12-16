/******/ (() => { // webpackBootstrap
var __webpack_exports__ = {};
/*!**************************************************************************!*\
  !*** ./global/template-parts/color-advisor-popup/color-advisor-popup.js ***!
  \**************************************************************************/
jQuery(document).ready(function ($) {
  var $popup = $('#color-advisor-popup');
  if (!$popup.length) return;
  var _trigger = null;

  // Banner CTAs rendered via the btn part can't carry extra attributes — add the
  // dialog ARIA wiring here so every trigger announces correctly.
  $('[data-color-advisor-trigger], .js-color-advisor-trigger').attr({
    'aria-haspopup': 'dialog',
    'aria-controls': 'color-advisor-popup'
  });
  $(document).on('click', '[data-color-advisor-trigger], .js-color-advisor-trigger', function (e) {
    e.preventDefault();
    _trigger = this;
    openPopup();
  });
  $(document).on('click', '.color-advisor-popup__close', function () {
    closePopup();
  });
  $(document).on('click', '.color-advisor-popup', function (e) {
    if ($(e.target).hasClass('color-advisor-popup')) {
      closePopup();
    }
  });
  $(document).on('keydown', function (e) {
    if (!$popup.is(':visible')) return;
    if (e.key === 'Escape') {
      closePopup();
      return;
    }
    if (e.key === 'Tab') {
      var focusableSelectors = 'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])';
      var $content = $popup.find('.color-advisor-popup__content');
      var $focusable = $content.find(focusableSelectors).filter(':visible');
      if ($focusable.length === 0) return;
      var first = $focusable.first()[0];
      var last = $focusable.last()[0];
      if (!$.contains($content[0], document.activeElement)) {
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
  function openPopup() {
    /* התמונה מסומנת lazy בכוונה — הפופאפ קיים בכל עמוד באתר, ולא נכון
       להוריד 285KB לכל מבקר בשביל דיאלוג שרובם לא יפתחו. אבל תמונה
       עצלה בתוך אלמנט display:none לעולם אינה "נכנסת לוויופורט", ולכן
       היא לא מתחילה להיטען — ובפתיחה הראשונה חצי הפופאפ נשאר ריק.
       החלפה ל-eager ברגע הפתיחה מאלצת את ההורדה עכשיו, ומשאירה את
       החיסכון בכל שאר העמודים. */
    $popup.find('.color-advisor-popup__media img').each(function () {
      if (!this.complete) this.loading = 'eager';
    });
    $popup.css('display', 'flex').hide().fadeIn(300);
    $('body').addClass('color-advisor-popup-open');
    // Park focus on the close button so screen readers land on a single,
    // predictable element instead of drifting through the dialog while it fades in.
    requestAnimationFrame(function () {
      $popup.find('.color-advisor-popup__close').focus();
    });
  }
  function closePopup() {
    $popup.fadeOut(300, function () {
      $('body').removeClass('color-advisor-popup-open');
      if (_trigger) {
        $(_trigger).focus();
        _trigger = null;
      }
    });
  }
  window.ColorAdvisorPopup = {
    open: openPopup,
    close: closePopup
  };
});
/******/ })()
;