/******/ (() => { // webpackBootstrap
var __webpack_exports__ = {};
/*!**********************************!*\
  !*** ./global/js/auto-events.js ***!
  \**********************************/
/**
 * GA4 click events (McCann measurement plan, phase 2). Every event is
 *   { event: 'auto_event', Category, Action, Label?, Element? }
 * pushed through tambourAnalytics.push (global/js/analytics.js). Per the plan,
 * a level the click doesn't have is sent as 'click'.
 *
 * Listeners run in the capture phase on document, so handlers that call
 * stopPropagation (drawers, menus) don't hide clicks, and markup injected
 * later by AJAX is covered.
 */
(function () {
  'use strict';

  var CLICK = 'click';
  function clean(str) {
    return (str || '').replace(/\s+/g, ' ').trim();
  }
  function text(el) {
    return el ? clean(el.textContent) : '';
  }
  function send(category, action, label, element) {
    if (!window.tambourAnalytics) return;
    // Every key is pushed, undefined when the click has no such level: GTM keeps a key's
    // last value, so a missing Label would otherwise repeat the previous event's Label.
    var params = {
      Category: category,
      Action: action || CLICK,
      Label: undefined,
      Element: undefined
    };
    if (label !== undefined) params.Label = label || CLICK;
    if (element !== undefined) params.Element = element || CLICK;
    window.tambourAnalytics.push('auto_event', null, params);
  }

  /* Page URL as the plan writes it: no protocol, readable (decoded) Hebrew. */
  function pageUrl(url) {
    url = (url || window.location.href).replace(/^https?:\/\//, '');
    try {
      return decodeURI(url);
    } catch (e) {
      return url;
    }
  }

  /* Header: icon buttons. Fixed Hebrew names so EN-site clicks report the same values. */
  var HEADER_BUTTONS = [['.btn-cart-trigger', 'סל קניות'], ['.btn-wishlist-trigger', 'מועדפים'], ['.btn-icon-user', 'איזור אישי'], ['.mobile-navigation .btns-container .btn-icon', 'איזור אישי'], ['.btn-search', 'חיפוש'], ['.btn-hamburger', 'תפריט'], ['.btn-hardhat-trigger', 'פתרונות לתעשייה']];
  function header(target) {
    if (!target.closest('#site-navigation, .mobile-navigation')) return false;
    for (var i = 0; i < HEADER_BUTTONS.length; i++) {
      if (target.closest(HEADER_BUTTONS[i][0])) {
        send('Header', HEADER_BUTTONS[i][1]);
        return true;
      }
    }
    return false;
  }

  /*
   * Top_bar: main menu, desktop mega-menu and mobile drawer. Only links count:
   * buttons that just open a sub-menu are the path to the link, not a choice.
   * Action = tab, Label = inner item, Element = deeper item.
   */
  function topBar(target) {
    var link = target.closest('a[href]');
    if (!link) return false;

    // Tab that is itself a link
    if (link.matches('.main-menu-tab-link, .mobile-navigation-tab-link')) {
      send('Top_bar', text(link), CLICK, CLICK);
      return true;
    }
    var desktop = link.closest('.menu-part');
    var mobile = link.closest('.menu-part-mobile');
    if (!desktop && !mobile) return false;
    var tab = desktop ? text(desktop.querySelector('.parent-items-section > .title-container h2')) : text(mobile.querySelector('.title-container h3'));
    var name = text(link.querySelector('.category-link-name')) || text(link);

    // Promotional CTA next to the desktop menu image
    if (desktop && link.closest('.promotional-section')) {
      send('Top_bar', tab, name, CLICK);
      return true;
    }
    var sub = link.closest('.sub-menu-container');
    if (sub) {
      var parent = desktop ? sub.getAttribute('data-parent-name') : text(sub.closest('.navigation-item').querySelector('.btn-parent'));
      send('Top_bar', tab, clean(parent), name);
    } else {
      send('Top_bar', tab, name, CLICK);
    }
    return true;
  }

  /* Footer: navigation columns. Action = column title, Label = link. */
  function footer(target) {
    var link = target.closest('a.footer-nav-link');
    if (!link) return false;
    var section = link.closest('.footer-nav-section');
    send('Footer', text(section && section.querySelector('.footer-nav-title')), text(link));
    return true;
  }
  function whatsapp(target) {
    if (!target.closest('a.whatsapp-float')) return false;
    window.tambourAnalytics && window.tambourAnalytics.push('auto_event', null, {
      Category: 'Whatsapp',
      Action: undefined,
      Label: undefined,
      Element: undefined
    });
    return true;
  }

  /* News / Course_info: article and course cards carry data-ga-card + data-ga-title. */
  function card(target) {
    var link = target.closest('a[data-ga-card]');
    if (!link) return false;
    send(link.getAttribute('data-ga-card'), clean(link.getAttribute('data-ga-title')));
    return true;
  }

  /* Banner_click: CTA inside an element carrying data-ga-banner (the banner title). */
  function banner(target) {
    var wrap = target.closest('[data-ga-banner]');
    var btn = wrap && target.closest('.btn');
    if (!btn || !wrap.contains(btn)) return false;
    send('Banner_click', clean(wrap.getAttribute('data-ga-banner')), text(btn.querySelector('.btn-text')) || text(btn));
    return true;
  }

  /*
   * Download_file: links to a file (download attribute or a document extension),
   * plus the certificates page's two-language button. Action = the section's
   * heading, Label = the file's name as shown on the card.
   */
  var FILE_RE = /\.(pdf|docx?|xlsx?|pptx?|zip|dwg)(\?|#|$)/i;
  var FILE_CARD = '.item-block, .gb-certificates__card, .ready-made-item, .file';
  var FILE_NAME = '.item-header, .gb-certificates__card-title, .ready-made-item-title, .file-text';
  function closestHeading(el) {
    for (var node = el.parentElement; node && node !== document.body; node = node.parentElement) {
      var h = node.querySelector('h1, h2');
      if (h) return text(h);
    }
    return '';
  }
  function download(target) {
    var link = target.closest('a[href], .download-both');
    // Skip the throwaway <a> that certificates-and-awards.js appends to <body> to start a download
    if (!link || link.parentElement === document.body) return false;
    var href = link.getAttribute('href') || '';
    if (!link.classList.contains('download-both') && !link.hasAttribute('download') && !FILE_RE.test(href)) return false;

    // Card title + the link's own label (certificates list several files per card)
    var fileCard = link.closest(FILE_CARD);
    var name = [text(fileCard && fileCard.querySelector(FILE_NAME)), text(link.querySelector('.file-labels'))].filter(Boolean).join(' - ');
    if (!name) name = text(link) || decodeURIComponent(href.split('/').pop().split(/[?#]/)[0]);
    send('Download_file', closestHeading(link), name);
    return true;
  }

  /*
   * Share_btn: remember which page the opened popup shares (same rule as
   * share-popup.js), then report the platform picked in it.
   */
  var shareUrl = null;
  function share(target) {
    var trigger = target.closest('.share');
    if (trigger) {
      shareUrl = trigger.getAttribute('data-share-url') || window.location.href;
      // Phones get the OS share sheet instead of the popup (same test as share-popup.js);
      // the app picked there is unknown
      var isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) && window.innerWidth <= 768 && ('ontouchstart' in window || navigator.maxTouchPoints > 0);
      if (isMobile && navigator.share) send('Share_btn', pageUrl(shareUrl), 'native_share');
      return true;
    }
    var platform = target.closest('.share-popup .copy-btn, .share-popup .platform-icon[data-platform]');
    if (!platform) return false;
    send('Share_btn', pageUrl(shareUrl), platform.classList.contains('copy-btn') ? 'copy link' : platform.getAttribute('data-platform'));
    return true;
  }

  /*
   * Order_example ("+" on a swatch) and Color_click (the swatch itself): page title /
   * group title / "name code", as written on the page (McCann's mock-up marks the
   * lobby's title, the group header, and the swatch label). Group cards only exist on
   * the hue lobby pages; elsewhere (homepage, hue page) the values fall back to
   * data-ga-swatch (tambour_ga4_swatch_attr): [catalog, color family, "name code"].
   */
  function swatchData(el) {
    var holder = el && el.closest('[data-ga-swatch]');
    if (!holder) return null;
    var d;
    try {
      d = JSON.parse(holder.getAttribute('data-ga-swatch'));
    } catch (e) {
      return null;
    }
    if (document.querySelector('.color-group-card-wrapper')) {
      d[0] = text(document.querySelector('h1')) || d[0];
      var group = holder.closest('.color-group-card-wrapper');
      // innerText: as displayed (the English name is upper-cased by CSS, e.g. "RED אדומים")
      var title = group && group.querySelector('.color-group-name-container');
      d[1] = title && clean(title.innerText) || d[1];
    }
    return d;
  }
  function swatch(target) {
    var plus = target.closest('[data-order-samples-trigger]');
    if (plus) {
      var d = swatchData(plus);
      if (!d) return false;
      send('Order_example', d[0], d[1], d[2]);
      return true;
    }
    var square = target.closest('a[data-ga-swatch]');
    if (!square || target.closest('.neighbor-icons') || square.closest('.wishlist-item-square')) return false;
    var c = swatchData(square);
    send('Color_click', c[0], c[1], c[2]);
    return true;
  }

  /* Filter_color: hue lobby filter popup "הצג תוצאות". Action = color families, Label = finishes. */
  function filterColor(target) {
    if (!target.closest('#hue-filter-popup-show-results')) return false;
    function pressed(sel, labelSel) {
      return Array.prototype.map.call(document.querySelectorAll(sel + '[aria-pressed="true"]'), function (b) {
        return text(labelSel ? b.querySelector(labelSel) : b);
      }).filter(Boolean).join(', ');
    }
    send('Filter_color', pressed('.hue-filter-color-btn'), pressed('.hue-filter-finish-btn', '.hue-filter-finish-label'));
    return true;
  }

  /*
   * Search_term: the overlay searches live while typing, so there is no submit. A term
   * counts once the user stops typing for SEARCH_PAUSE ms, presses Enter, or opens a
   * result; each term is sent once.
   */
  var SEARCH_PAUSE = 1500;
  var lastSearch = '';
  var searchTimer = null;

  /*
   * No personal data in GA4: an email becomes [email], and a run of 9+ digits (spaces,
   * dashes, brackets and +972 allowed) becomes [phone]. Color/product codes such as
   * GL4112 or 0077A have at most 5 digits, so they pass through.
   */
  var EMAIL_RE = /[^\s@]+@[^\s@]+\.[^\s@]+/g;
  var PHONE_RE = /\+?\(?\d[\d\s().-]{7,}\d/g;
  function maskPersonal(term) {
    return term.replace(EMAIL_RE, '[email]').replace(PHONE_RE, function (m) {
      return m.replace(/\D/g, '').length >= 9 ? '[phone]' : m;
    });
  }
  function searchTerm(term) {
    term = maskPersonal(clean(term));
    if (term.length < 2 || term === lastSearch) return;
    lastSearch = term;
    send('Search_term', term);
  }
  function searchResult(target) {
    if (!target.closest('#search-overlay a[href]')) return false;
    var input = document.querySelector('#search-overlay input');
    clearTimeout(searchTimer);
    searchTerm(input && input.value);
    return true;
  }
  function isSearchInput(el) {
    return el && el.closest && el.closest('#search-overlay input');
  }
  document.addEventListener('input', function (e) {
    if (!isSearchInput(e.target)) return;
    var input = e.target;
    clearTimeout(searchTimer);
    searchTimer = setTimeout(function () {
      searchTerm(input.value);
    }, SEARCH_PAUSE);
  }, true);
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' && isSearchInput(e.target)) {
      clearTimeout(searchTimer);
      searchTerm(e.target.value);
    }
  }, true);

  /*
   * HP_click / AboutP_click: every link or button in the page content of the homepage /
   * About page (inc/analytics.php sets the category). Sent in addition to the specific
   * event (the plan's HP_click examples include banner CTAs). Action = section title,
   * Label = button text; with no section title the button text is the Action, as in the
   * plan's 'הסיפור שלנו' / 'click'. Only links and CTA buttons count: carousel arrows,
   * tabs and video controls are left out.
   */
  var PAGE_CATEGORY = (window.tambourAutoEvents || {}).pageCategory || '';
  var NOT_CONTENT = 'header, footer, .mobile-navigation, #search-overlay, [role="dialog"], [aria-modal="true"], ' + '[class*="drawer"], .whatsapp-float, .share-popup, [class^="cky"], [class*=" cky"], ' + '[class*="breadcrumb"], [data-ga-swatch]'; // swatches report Color_click / Order_example

  function pageClick(target) {
    var control = target.closest('a[href], button.btn');
    if (!control || control.closest(NOT_CONTENT)) return;
    var section = control.closest('section, [class*="-block"], [class*="-section"]');
    var heading = text(section && section.querySelector('h1, h2, h3, .header'));
    var label = text(control.querySelector('.btn-text')) || text(control) || clean(control.getAttribute('aria-label'));
    if (heading) send(PAGE_CATEGORY, heading, label);else send(PAGE_CATEGORY, label, CLICK);
  }
  var HANDLERS = [header, topBar, footer, whatsapp, swatch, filterColor, searchResult, card, banner, download, share];
  document.addEventListener('click', function (e) {
    var target = e.target;
    if (!target || !target.closest) return;
    for (var i = 0; i < HANDLERS.length; i++) {
      if (HANDLERS[i](target)) break;
    }
    if (PAGE_CATEGORY) pageClick(target);
  }, true);

  // For pushes that ride on a success callback (forms, search)
  if (window.tambourAnalytics) {
    window.tambourAnalytics.autoEvent = send;
    window.tambourAnalytics.pageUrl = pageUrl;
  }
})();
/******/ })()
;