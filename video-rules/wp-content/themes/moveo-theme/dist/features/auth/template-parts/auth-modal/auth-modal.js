/******/ (() => { // webpackBootstrap
var __webpack_exports__ = {};
/*!***************************************************************!*\
  !*** ./features/auth/template-parts/auth-modal/auth-modal.js ***!
  \***************************************************************/
function _createForOfIteratorHelper(r, e) { var t = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (!t) { if (Array.isArray(r) || (t = _unsupportedIterableToArray(r)) || e && r && "number" == typeof r.length) { t && (r = t); var _n = 0, F = function F() {}; return { s: F, n: function n() { return _n >= r.length ? { done: !0 } : { done: !1, value: r[_n++] }; }, e: function e(r) { throw r; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var o, a = !0, u = !1; return { s: function s() { t = t.call(r); }, n: function n() { var r = t.next(); return a = r.done, r; }, e: function e(r) { u = !0, o = r; }, f: function f() { try { a || null == t["return"] || t["return"](); } finally { if (u) throw o; } } }; }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var e, t, r = "function" == typeof Symbol ? Symbol : {}, n = r.iterator || "@@iterator", o = r.toStringTag || "@@toStringTag"; function i(r, n, o, i) { var c = n && n.prototype instanceof Generator ? n : Generator, u = Object.create(c.prototype); return _regeneratorDefine2(u, "_invoke", function (r, n, o) { var i, c, u, f = 0, p = o || [], y = !1, G = { p: 0, n: 0, v: e, a: d, f: d.bind(e, 4), d: function d(t, r) { return i = t, c = 0, u = e, G.n = r, a; } }; function d(r, n) { for (c = r, u = n, t = 0; !y && f && !o && t < p.length; t++) { var o, i = p[t], d = G.p, l = i[2]; r > 3 ? (o = l === n) && (u = i[(c = i[4]) ? 5 : (c = 3, 3)], i[4] = i[5] = e) : i[0] <= d && ((o = r < 2 && d < i[1]) ? (c = 0, G.v = n, G.n = i[1]) : d < l && (o = r < 3 || i[0] > n || n > l) && (i[4] = r, i[5] = n, G.n = l, c = 0)); } if (o || r > 1) return a; throw y = !0, n; } return function (o, p, l) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && d(p, l), c = p, u = l; (t = c < 2 ? e : u) || !y;) { i || (c ? c < 3 ? (c > 1 && (G.n = -1), d(c, u)) : G.n = u : G.v = u); try { if (f = 2, i) { if (c || (o = "next"), t = i[o]) { if (!(t = t.call(i, u))) throw TypeError("iterator result is not an object"); if (!t.done) return t; u = t.value, c < 2 && (c = 0); } else 1 === c && (t = i["return"]) && t.call(i), c < 2 && (u = TypeError("The iterator does not provide a '" + o + "' method"), c = 1); i = e; } else if ((t = (y = G.n < 0) ? u : r.call(n, G)) !== a) break; } catch (t) { i = e, c = 1, u = t; } finally { f = 1; } } return { value: t, done: y }; }; }(r, o, i), !0), u; } var a = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} t = Object.getPrototypeOf; var c = [][n] ? t(t([][n]())) : (_regeneratorDefine2(t = {}, n, function () { return this; }), t), u = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(c); function f(e) { return Object.setPrototypeOf ? Object.setPrototypeOf(e, GeneratorFunctionPrototype) : (e.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(e, o, "GeneratorFunction")), e.prototype = Object.create(u), e; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(u, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, o, "GeneratorFunction"), _regeneratorDefine2(u), _regeneratorDefine2(u, o, "Generator"), _regeneratorDefine2(u, n, function () { return this; }), _regeneratorDefine2(u, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: f }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
/**
 * Auth Modal JavaScript
 * Handles login/registration popup functionality
 */
jQuery(document).ready(function ($) {
  if (window.__moveoAuthModalJsInitialized) {
    return;
  }
  window.__moveoAuthModalJsInitialized = true;

  // Kill-switch: set to false to disable the "new site" welcome popup and remove all related behavior
  var ENABLE_NEW_SITE_WELCOME = true;

  // Elements
  var $modal = $('#auth-modal');
  var $overlay = $('#auth-modal-overlay');
  var $closeBtn = $('#auth-modal-close');
  var $steps = $('.auth-modal-step');
  var $loading = $('#auth-modal-loading');

  // Step elements
  var $stepWelcome = $('#auth-step-welcome');
  var $stepInput = $('#auth-step-input');
  var $stepVerify = $('#auth-step-verify');
  var $stepSuccess = $('#auth-step-success');
  var $stepRegister = $('#auth-step-register');
  var $stepRegisterSuccess = $('#auth-step-register-success');
  var $stepForgotEmail = $('#auth-step-forgot-email');
  var $stepForgotCheck = $('#auth-step-forgot-check');
  var $stepForgotReset = $('#auth-step-forgot-reset');
  var $stepForgotSuccess = $('#auth-step-forgot-success');

  // Form elements
  var $formInput = $('#auth-form-input');
  var $formPassword = $('#auth-form-password');
  var $formVerify = $('#auth-form-verify');
  var $formRegister = $('#auth-form-register');
  var $phoneEmailInput = $('#auth-phone-email');
  var $emailInput = $('#auth-email');
  var $passwordInput = $('#auth-password');
  var $otpInputs = $('.auth-otp-input');

  // Form wrappers
  var $formProfessional = $('#auth-form-professional-wrapper');
  var $formPrivate = $('#auth-form-private-wrapper');
  var $btnProfessional = $('.auth-btn-professional');
  var $btnPrivate = $('.auth-btn-private');

  // Error elements
  var $inputError = $('#auth-input-error');
  var $emailError = $('#auth-email-error');
  var $passwordError = $('#auth-password-error');
  var $otpError = $('#auth-otp-error');
  var $registerError = $('#auth-register-error');

  // Links
  var $linkRegister = $('#auth-link-register');
  var $linkLogin = $('#auth-link-login');
  var $linkBack = $('#auth-link-back');
  var $linkResend = $('#auth-link-resend');
  var $linkForgot = $('#auth-link-forgot');
  var $resendTimer = $('#auth-resend-timer');
  var $btnContinueToVerify = $('#auth-btn-continue-to-verify');
  var $successSentTo = $('#auth-success-sent-to');

  // Tabs (only login tabs, not registration tabs)
  var $tabs = $('.auth-modal-tabs:not(.auth-modal-tabs-register) .auth-modal-tab');

  // State
  var currentStep = 'input';
  var currentUserType = 'private'; // Default to private (password login) - left tab (first tab)
  var currentPhoneEmail = '';
  var resendCountdown = null;
  var sessionToken = null;
  var otpTransientKey = null;
  var isRegistrationOTP = false; // Flag to track if OTP is for registration
  // iOS One-Time Code AutoFill can fire `paste` + multiple `input` events for a single fill,
  // each scheduling $formVerify.submit() via setTimeout. Without this guard the verify AJAX
  // (which calls SF registration on the registration path) gets sent more than once.
  var otpVerifyInFlight = false;

  /** Same rules as server: 8+ chars, Latin upper, lower, digit. */
  var PASSWORD_POLICY_ERROR_HE = 'על הסיסמה לכלול 8 תווים באנגלית בלבד,  אות גדולה, קטנה ומספרים';
  function passwordMeetsPolicy(pwd) {
    if (typeof pwd !== 'string' || pwd.length < 8) {
      return false;
    }
    return /[A-Z]/.test(pwd) && /[a-z]/.test(pwd) && /\d/.test(pwd);
  }

  // =====================
  // New site welcome (cookie gate) - only used when ENABLE_NEW_SITE_WELCOME is true
  // =====================
  var WELCOME_COOKIE_NAME = 'moveo_new_site_welcome_seen';
  var WELCOME_COOKIE_MAX_AGE_DAYS = 3650; // ~10 years (persistent until feature removed)

  function getWelcomeSeenCookie() {
    if (!document.cookie) return false;
    var parts = document.cookie.split(';');
    for (var i = 0; i < parts.length; i++) {
      var part = parts[i].replace(/^\s+|\s+$/g, '');
      if (part.indexOf(WELCOME_COOKIE_NAME + '=') === 0) {
        return part.substring((WELCOME_COOKIE_NAME + '=').length) === '1';
      }
    }
    return false;
  }
  function setWelcomeSeenCookie() {
    var d = new Date();
    d.setTime(d.getTime() + WELCOME_COOKIE_MAX_AGE_DAYS * 24 * 60 * 60 * 1000);
    document.cookie = WELCOME_COOKIE_NAME + '=1;path=/;expires=' + d.toUTCString() + ';SameSite=Lax';
  }

  // =====================
  // Modal Open/Close
  // =====================

  // Track the element that triggered the modal so focus can return on close
  var _authModalTrigger = null;
  function openAuthModalInternal(step) {
    currentStep = step;
    if ((step === 'forgot-check' || step === 'forgot-reset') && window.authModalVars && window.authModalVars.isLoggedIn && window.authModalVars.userEmail) {
      $('#auth-forgot-email-display').text(window.authModalVars.userEmail);
      $('#auth-forgot-email-display-reset').text(window.authModalVars.userEmail);
    }
    showStep(step);
    $modal.addClass('active');
    $('body').addClass('auth-modal-open');
    // auth-modal.php loads the Google Maps/Places API on demand from this event.
    $(document).trigger('auth:modal:opened');
    // Park focus on the close button so screen readers / keyboard users land on a
    // single predictable element instead of drifting through the modal contents.
    requestAnimationFrame(function () {
      $closeBtn.focus();
    });
  }

  // Open modal
  window.openAuthModal = function () {
    var step = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : 'input';
    if (!$modal.length) {
      return;
    }
    _authModalTrigger = document.activeElement;
    refreshAuthVars(function () {
      var isLoggedIn = window.authModalVars && window.authModalVars.isLoggedIn;
      var showWelcomeGate = ENABLE_NEW_SITE_WELCOME && step === 'input' && !isLoggedIn && !getWelcomeSeenCookie();
      if (showWelcomeGate) {
        openAuthModalInternal('welcome');
        return;
      }
      openAuthModalInternal(step);
    });
  };

  // Set once a registration's OTP is verified: the server has logged the user in, but the
  // page was rendered logged-out (course CTAs, header icon, wishlist…). Closing the modal in
  // any way — X, overlay, Escape — reloads the page, the same as a login does.
  var reloadOnClose = false;

  // Close modal
  window.closeAuthModal = function () {
    if (reloadOnClose) {
      reloadOnClose = false;
      window.location.reload();
      return;
    }
    if (ENABLE_NEW_SITE_WELCOME && currentStep === 'welcome') {
      setWelcomeSeenCookie();
    }
    $modal.removeClass('active');
    $('body').removeClass('auth-modal-open');

    // Return focus to the element that opened the modal
    if (_authModalTrigger && typeof _authModalTrigger.focus === 'function') {
      setTimeout(function () {
        _authModalTrigger.focus();
        _authModalTrigger = null;
      }, 50);
    }
    var modalEl = $modal[0];
    if (modalEl && modalEl.querySelectorAll) {
      modalEl.querySelectorAll('gmp-place-autocomplete').forEach(function (el) {
        if (el._moveoFocusRingObserver) {
          el._moveoFocusRingObserver.disconnect();
          el._moveoFocusRingObserver = null;
        }
      });
    }
    resetForms();
    // Reset resend button so it works next time
    $('#auth-btn-forgot-resend').removeData('authForgotResendInProgress').prop('disabled', false);
  };

  // Close button click
  $closeBtn.on('click', function (e) {
    e.preventDefault();
    closeAuthModal();
  });

  // Overlay click
  $overlay.on('click', function () {
    closeAuthModal();
  });

  // Escape key + focus trap
  $(document).on('keydown', function (e) {
    if (!$modal.hasClass('active')) return;
    if (e.key === 'Escape') {
      closeAuthModal();
      return;
    }
    if (e.key === 'Tab') {
      var focusableSelectors = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
      var $modalContent = $modal.find('.auth-modal-content');
      var $focusable = $modalContent.find(focusableSelectors).filter(':visible');
      if ($focusable.length === 0) return;
      var first = $focusable.first()[0];
      var last = $focusable.last()[0];
      // If focus escaped the modal, bring it back
      if (!$.contains($modalContent[0], document.activeElement)) {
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

  // Welcome step CTAs (only relevant when ENABLE_NEW_SITE_WELCOME is true)
  $('#auth-welcome-btn-register').on('click', function (e) {
    e.preventDefault();
    if (ENABLE_NEW_SITE_WELCOME && currentStep === 'welcome') {
      setWelcomeSeenCookie();
      showStep('register');
      currentStep = 'register';
    }
  });
  $(document).on('click', '#auth-welcome-link-login', function (e) {
    e.preventDefault();
    if (ENABLE_NEW_SITE_WELCOME && currentStep === 'welcome') {
      setWelcomeSeenCookie();
      showStep('input');
      currentStep = 'input';
      setTimeout(function () {
        $phoneEmailInput.focus();
      }, 100);
    }
  });

  // Function to refresh auth modal vars
  function refreshAuthVars(callback) {
    // Check if authModalVars is available
    if (typeof authModalVars === 'undefined') {
      if (typeof callback === 'function') {
        callback();
      }
      return;
    }
    $.ajax({
      url: authModalVars.ajaxurl,
      type: 'POST',
      data: {
        action: 'refresh_auth_vars',
        nonce: authModalVars.nonce || '' // Include nonce even though handler doesn't require it
      },
      success: function success(response) {
        if (response && response.success && response.data) {
          // Update authModalVars with fresh data
          if (typeof authModalVars !== 'undefined') {
            authModalVars.nonce = response.data.nonce;
            authModalVars.isLoggedIn = response.data.isLoggedIn;
            authModalVars.currentUser = response.data.currentUser || '';
            authModalVars.userEmail = response.data.userEmail || '';
            authModalVars.myAccountUrl = response.data.myAccountUrl || '';
          }
          if (typeof callback === 'function') {
            callback();
          }
        } else {
          if (typeof callback === 'function') {
            callback();
          }
        }
      },
      error: function error(xhr, status, _error) {
        // If refresh fails, still execute callback
        if (typeof callback === 'function') {
          callback();
        }
      }
    });
  }

  // Open modal from header user icon
  $(document).on('click', '.btn-icon-user, .auth-trigger', function (e) {
    e.preventDefault();
    e.stopPropagation();

    // Refresh auth vars first to get current login status
    refreshAuthVars(function () {
      // Check if user is logged in
      if (authModalVars && authModalVars.isLoggedIn && authModalVars.myAccountUrl) {
        // User is logged in - redirect to My Account page
        window.location.href = authModalVars.myAccountUrl;
        return;
      }

      // User is not logged in - open login modal
      openAuthModal('input');
    });
  });

  // Also handle clicks on child elements (img inside button)
  $(document).on('click', '.btn-icon-user img, .auth-trigger img', function (e) {
    e.preventDefault();
    e.stopPropagation();
    $(this).closest('.btn-icon-user, .auth-trigger').trigger('click');
  });

  // =====================
  // Step Navigation
  // =====================

  function showStep(step) {
    $steps.removeClass('active');
    switch (step) {
      case 'welcome':
        if ($stepWelcome.length) {
          $stepWelcome.addClass('active');
        }
        break;
      case 'input':
        $stepInput.addClass('active');
        break;
      case 'success':
        $stepSuccess.addClass('active');
        break;
      case 'verify':
        $stepVerify.addClass('active');
        startResendCountdown();

        // Ensure OTP inputs are always editable (avoid browser "אינך רשאי לערוך שדה זה" after autofill)
        $otpInputs.each(function () {
          var el = this;
          if (el.removeAttribute) el.removeAttribute('readonly');
          el.readOnly = false;
        });

        // Update OTP description and phone display based on context
        updateOTPStepDisplay();

        // Registration OTP: show only OTP screen – hide tabs, action bar, set "complete registration" title/note
        if (isRegistrationOTP) {
          $('#auth-step-verify-tabs').hide();
          $('#auth-step-verify-action-bar').hide();
          $('#auth-step-verify-title').text('השלמת הרשמה');
          $('#auth-otp-description').text('על מנת להשלים את ההרשמה יש להזין את הקוד שקיבלת לנייד');
        } else {
          $('#auth-step-verify-tabs').show();
          $('#auth-step-verify-action-bar').show();
          $('#auth-step-verify-title').text('התחברות');
        }

        // Focus first OTP input so user can type immediately
        setTimeout(function () {
          $otpInputs.first().focus();
        }, 100);
        break;
      case 'register':
        $stepRegister.addClass('active');
        // Reset registration form to initial state
        registerUserType = 'professional';
        registerStep = 1;
        if (typeof updateRegisterUI === 'function') {
          updateRegisterUI();
        }
        // auth-modal.php loads the Google Maps/Places API on demand from this event.
        $(document).trigger('auth:step:register:shown');
        // Initialize Google Places autocomplete when register step is shown
        // Wait a bit for DOM to be ready
        setTimeout(function () {
          if (typeof window.initAuthGooglePlaces === 'function') {
            window.initAuthGooglePlaces();
          }
        }, 300);
        break;
      case 'register-success':
        $stepRegisterSuccess.addClass('active');
        // Update tabs to show correct active tab based on user type
        updateRegisterSuccessTabs();
        break;
      case 'forgot-email':
        $stepForgotEmail.addClass('active');
        break;
      case 'forgot-check':
        $stepForgotCheck.addClass('active');
        break;
      case 'forgot-reset':
        $stepForgotReset.addClass('active');
        break;
      case 'forgot-success':
        $stepForgotSuccess.addClass('active');
        break;
    }
    currentStep = step;
  }

  // =====================
  // Tab Switching
  // =====================

  function switchUserType(userType) {
    currentUserType = userType;

    // Update active tab
    $tabs.removeClass('active').attr('aria-selected', 'false');
    $tabs.filter('[data-user-type="' + userType + '"]').addClass('active').attr('aria-selected', 'true');

    // Show/hide forms
    if (userType === 'professional') {
      // Show professional form (code login)
      $formProfessional.show();
      $formPrivate.hide();
      $btnProfessional.show();
      $btnPrivate.hide();
    } else {
      // Show private form (password login)
      $formProfessional.hide();
      $formPrivate.show();
      $btnProfessional.hide();
      $btnPrivate.show();
    }

    // Clear errors
    hideError($inputError);
    hideError($emailError);
    hideError($passwordError);
  }
  $tabs.on('click', function () {
    var $tab = $(this);
    var userType = $tab.data('user-type');

    // If switching tabs, always go back to input step
    // This ensures that if user is on verify step and switches tabs,
    // they see the correct form (email/password or phone input)
    if (currentStep !== 'input') {
      showStep('input');
      // Clear forms and reset OTP inputs
      $formInput[0].reset();
      $formPassword[0].reset();
      $formVerify[0].reset();
      clearOTP();
      hideError($inputError);
      hideError($emailError);
      hideError($passwordError);
      hideError($otpError);
      $otpInputs.removeClass('error');

      // Clear OTP-related state
      if (resendCountdown) {
        clearInterval(resendCountdown);
      }
      sessionToken = null;
      otpTransientKey = null;
      currentPhoneEmail = '';
    }
    switchUserType(userType);
  });

  // =====================
  // Form Submissions
  // =====================

  // Step 1: Phone/Email submission
  $formInput.on('submit', function (e) {
    e.preventDefault();

    // Clear previous errors
    hideError($inputError);
    $phoneEmailInput.removeClass('error').removeAttr('aria-invalid');
    var phoneEmail = $phoneEmailInput.val().trim();

    // Validate
    if (!phoneEmail) {
      showError($inputError, 'נא להזין טלפון או מייל');
      $phoneEmailInput.addClass('error').attr('aria-invalid', 'true').focus();
      return;
    }
    if (!isValidPhoneOrEmail(phoneEmail)) {
      showError($inputError, 'נא להזין טלפון נייד תקין או מייל תקין');
      $phoneEmailInput.addClass('error').attr('aria-invalid', 'true').focus();
      return;
    }
    var identifierForOtp = phoneEmail;
    if (!isValidEmail(phoneEmail)) {
      identifierForOtp = normalizeIsraeliPhone(phoneEmail);
    }
    currentPhoneEmail = identifierForOtp;

    // Send OTP request
    sendOTP(identifierForOtp);
  });

  // Step 1: Password login submission (Private users)
  $formPassword.on('submit', function (e) {
    e.preventDefault();

    // Clear previous errors
    clearAllLoginErrors();
    var email = $emailInput.val().trim();
    var password = $passwordInput.val();
    var remember = $('#auth-remember').is(':checked');
    var hasError = false;

    // Validate email
    if (!email) {
      showError($emailError, 'נא להזין מייל תקין');
      $emailInput.addClass('error').attr('aria-invalid', 'true');
      hasError = true;
    } else if (!isValidEmail(email)) {
      showError($emailError, 'נא להזין מייל תקין');
      $emailInput.addClass('error').attr('aria-invalid', 'true');
      hasError = true;
    }

    // Validate password
    if (!password) {
      showError($passwordError, 'נא להזין סיסמה');
      $passwordInput.addClass('error').attr('aria-invalid', 'true');
      hasError = true;
    }
    if (hasError) {
      // Focus first field with error
      if (!$email || !isValidEmail(email)) {
        $emailInput.focus();
      } else if (!$password) {
        $passwordInput.focus();
      }
      return;
    }

    // Login with password
    loginWithPassword(email, password, remember);
  });

  // Step 2: OTP verification
  $formVerify.on('submit', function (e) {
    e.preventDefault();
    if (otpVerifyInFlight) {
      return;
    }
    var otpCode = getOTPValue();
    if (otpCode.length !== 6) {
      showError($otpError, 'נא להזין קוד בן 6 ספרות');
      return;
    }
    hideError($otpError);
    otpVerifyInFlight = true;
    verifyOTP(otpCode);
  });

  // =====================
  // Registration - State & Elements
  // =====================

  var $registerTabs = $('.auth-modal-tabs-register .auth-modal-tab');
  var $registerForm = $('#auth-form-register');
  var $registerStep1 = $('#auth-register-step-1');
  var $registerStep2 = $('#auth-register-step-2');
  var $registerInfoPrivate = $('#auth-register-info-private');
  var $registerInfoProfessional = $('#auth-register-info-professional');
  var $registerConsentPrivate = $('#auth-register-consent-private');
  var $registerConsentProfessional = $('#auth-register-consent-professional');
  var $registerStepIndicator = $('#auth-register-step-indicator');
  var $registerStepCurrent = $('#auth-register-step-current');
  var $btnRegisterSubmit = $('#auth-btn-register-submit');
  var $btnRegisterNext = $('#auth-btn-register-next');
  var $btnRegisterBack = $('#auth-btn-register-back');
  var registerUserType = 'professional';
  var registerStep = 1;
  /** True only after a validated Places street pick (city match); cleared when street is enabled for typing or edited. */
  var registerStreetConfirmed = false;

  // =====================
  // Registration - UI Updates
  // =====================

  function updateRegisterUI() {
    // Update tabs
    $registerTabs.removeClass('active').attr('aria-selected', 'false');
    $registerTabs.filter('[data-user-type="' + registerUserType + '"]').addClass('active').attr('aria-selected', 'true');

    // Update info text
    if (registerUserType === 'private') {
      $registerInfoPrivate.show();
      $registerInfoProfessional.hide();
    } else {
      $registerInfoPrivate.hide();
      // Show professional info only on step 1, hide on step 2
      if (registerStep === 1) {
        $registerInfoProfessional.show();
      } else {
        $registerInfoProfessional.hide();
      }
    }

    // Update steps visibility based on user type (tab selection)
    if (registerUserType === 'private') {
      // Private: Show step 1 only, with consent checkboxes
      $registerStep1.show();
      $registerStep2.hide();
      $registerConsentPrivate.show();
      $registerConsentProfessional.hide();
      // Hide step indicator for private (single page registration)
      $registerStepIndicator.hide();

      // Buttons: Show submit only
      $btnRegisterSubmit.show();
      $btnRegisterNext.hide();
      $btnRegisterBack.hide();
    } else {
      // Professional: Show based on current step
      if (registerStep === 1) {
        $registerStep1.show();
        $registerStep2.hide();
        $registerConsentPrivate.hide();
        $registerConsentProfessional.hide();
        $registerStepIndicator.show();
        $registerStepCurrent.text('1');

        // Buttons: Show next only
        $btnRegisterSubmit.hide();
        $btnRegisterNext.show();
        $btnRegisterBack.hide();
      } else {
        // Step 2
        $registerStep1.hide();
        $registerStep2.show();
        $registerConsentPrivate.hide();
        $registerConsentProfessional.show();
        $registerStepIndicator.show();
        $registerStepCurrent.text('2');

        // Buttons: Show submit and back
        $btnRegisterSubmit.show();
        $btnRegisterNext.hide();
        $btnRegisterBack.show();
      }
    }

    // Clear errors
    hideError($registerError);
    // Hide general error message
    $('#auth-register-general-error').hide();
  }
  function resetRegisterForm() {
    $registerForm[0].reset();
    registerStep = 1;
    registerStreetConfirmed = false;
    clearAllRegisterErrors();
    updateRegisterUI();
  }
  function registerStreetUsesPlacesAutocomplete() {
    var el = document.getElementById('auth-register-street');
    if (!el) return false;
    var tag = el.tagName ? el.tagName.toUpperCase() : '';
    if (tag === 'GMP-PLACE-AUTOCOMPLETE') return true;
    return !!(el.dataset && el.dataset.autocompleteInitialized === 'true');
  }

  // =====================
  // Registration - Validation
  // =====================

  function validateStep1() {
    // Clear all step 1 errors
    hideRegisterFieldError('firstname');
    hideRegisterFieldError('lastname');
    hideRegisterFieldError('phone');
    hideRegisterFieldError('email');
    hideRegisterFieldError('password');
    var firstName = $('#auth-register-firstname').val().trim();
    var lastName = $('#auth-register-lastname').val().trim();
    var phone = $('#auth-register-phone').val().trim();
    var email = $('#auth-register-email').val().trim();
    var password = $('#auth-register-password').val();
    var hasError = false;

    // Validate first name
    if (!firstName) {
      showRegisterFieldError('firstname', 'נא להזין שם פרטי');
      hasError = true;
    }

    // Validate last name
    if (!lastName) {
      showRegisterFieldError('lastname', 'נא להזין שם משפחה');
      hasError = true;
    }

    // Validate phone
    if (!phone) {
      showRegisterFieldError('phone', 'נא להזין טלפון נייד תקין');
      hasError = true;
    } else if (!isValidPhone(phone)) {
      showRegisterFieldError('phone', getIsraeliMobileFormatError(phone));
      hasError = true;
    } else {
      // Check if phone number already exists (asynchronous Promise-based check)
      // This is a quick check, but we'll also validate on server side
      return new Promise(function (resolve) {
        $.ajax({
          url: authModalVars.ajaxurl,
          type: 'POST',
          data: {
            action: 'check_phone_exists',
            nonce: authModalVars.nonce,
            phone: normalizeIsraeliPhone(phone)
          },
          success: function success(response) {
            if (response.success && response.data) {
              if (response.data.invalid_phone) {
                showRegisterFieldError('phone', response.data.message || 'נא להזין טלפון נייד תקין');
                hasError = true;
              } else if (response.data.exists) {
                showRegisterFieldError('phone', response.data.message || 'מספר הטלפון כבר רשום במערכת');
                hasError = true;
              }
            }
            // Continue with remaining validation after phone check
            validateStep1Remaining(firstName, lastName, phone, email, password, hasError, resolve);
          },
          error: function error() {
            // On error, continue validation (server will catch it)
            validateStep1Remaining(firstName, lastName, phone, email, password, hasError, resolve);
          }
        });
      });
    }

    // If phone validation didn't require async check, continue with remaining validation
    return validateStep1Remaining(firstName, lastName, phone, email, password, hasError);
  }
  function validateStep1Remaining(firstName, lastName, phone, email, password, hasError, resolve) {
    // Validate email (required — matches server is_email)
    if (!email) {
      showRegisterFieldError('email', 'נא להזין מייל תקין');
      hasError = true;
    } else if (!isValidEmail(email)) {
      showRegisterFieldError('email', 'נא להזין מייל תקין');
      hasError = true;
    }

    // Validate password
    if (!password) {
      showRegisterFieldError('password', 'נא להזין סיסמה');
      hasError = true;
    } else if (!passwordMeetsPolicy(password)) {
      showRegisterFieldError('password', PASSWORD_POLICY_ERROR_HE);
      hasError = true;
    }
    if (hasError) {
      // Focus first field with error
      if (!firstName) {
        $('#auth-register-firstname').focus();
      } else if (!lastName) {
        $('#auth-register-lastname').focus();
      } else if (!phone || !isValidPhone(phone)) {
        $('#auth-register-phone').focus();
      } else if (!email || !isValidEmail(email)) {
        $('#auth-register-email').focus();
      } else if (!password || !passwordMeetsPolicy(password)) {
        $('#auth-register-password').focus();
      }
      var result = false;
      if (resolve) {
        resolve(result);
      } else {
        return Promise.resolve(result);
      }
    } else {
      var _result = true;
      if (resolve) {
        resolve(_result);
      } else {
        return Promise.resolve(_result);
      }
    }
  }
  function validateStep2() {
    // Clear all step 2 errors
    hideRegisterFieldError('company-name');
    hideRegisterFieldError('company-id');
    hideRegisterFieldError('office-phone');
    hideRegisterFieldError('company-field');
    hideRegisterFieldError('role');
    hideRegisterFieldError('city');
    hideRegisterFieldError('street');
    hideRegisterFieldError('house');
    hideRegisterFieldError('apartment');
    hideRegisterFieldError('zipcode');
    var companyName = $('#auth-register-company-name').val().trim();
    var companyId = $('#auth-register-company-id').val().trim();
    var officePhone = $('#auth-register-office-phone').val().trim();
    var companyField = $('#auth-register-company-field-hidden').val();
    var role = $('#auth-register-role-hidden').val();
    var city = getRegisterAddressFieldValue('auth-register-city');
    var street = getRegisterAddressFieldValue('auth-register-street');
    var house = $('#auth-register-house').val().trim();
    var apartment = $('#auth-register-apartment').val().trim();
    var zipcode = $('#auth-register-zipcode').val().trim();
    var privacyConsent = $('#auth-register-privacy-pro').is(':checked');
    var hasError = false;

    // Validate company name
    if (!companyName) {
      showRegisterFieldError('company-name', 'נא להזין שם החברה');
      hasError = true;
    }

    // Validate company ID (ח.פ or ת.ז — same 9-digit checksum)
    if (!companyId) {
      showRegisterFieldError('company-id', 'נא להזין ח.פ/ת.ז');
      hasError = true;
    } else {
      var companyDigits = companyId.replace(/\D/g, '');
      if (companyDigits.length !== 9 || !isValidCompanyNumber(companyDigits)) {
        showRegisterFieldError('company-id', 'מספר ח.פ/ת.ז אינו תקין');
        hasError = true;
      }
    }
    if (officePhone && !isValidIsraeliOfficePhone(officePhone)) {
      showRegisterFieldError('office-phone', 'נא להזין מספר טלפון קווי ישראלי תקין (02/03/04/08/09 ועוד 7 ספרות)');
      hasError = true;
    }

    // Validate company field
    if (!companyField) {
      showRegisterFieldError('company-field', 'נא לבחור תחום עיסוק');
      hasError = true;
    }

    // Validate role
    if (!role) {
      showRegisterFieldError('role', 'נא לבחור תפקיד בחברה');
      hasError = true;
    }

    // Validate city
    if (!city) {
      showRegisterFieldError('city', 'נא להזין עיר');
      hasError = true;
    }

    // Validate street
    if (!street) {
      showRegisterFieldError('street', 'נא להזין רחוב');
      hasError = true;
    } else if (registerStreetUsesPlacesAutocomplete() && !registerStreetConfirmed) {
      showRegisterFieldError('street', 'נא לבחור רחוב מהרשימה (לא להזין ידנית).');
      hasError = true;
    }

    // Validate house number
    if (!house) {
      showRegisterFieldError('house', 'נא להזין מספר בית');
      hasError = true;
    }

    // Apartment number is optional (דירה לא חובה) — but cap at 5 chars
    if (apartment && apartment.length > 5) {
      showRegisterFieldError('apartment', 'מקסימום 5 תווים');
      hasError = true;
    }

    // Zipcode is optional (מיקוד לא חובה)

    // Clear checkbox errors
    hideError('auth-register-error-privacy-pro');
    hideError('auth-register-error-marketing-pro');

    // Validate privacy consent (mandatory) — label text turns red; no inline message
    if (!privacyConsent) {
      $('#auth-register-privacy-pro').addClass('error').attr('aria-invalid', 'true');
      hasError = true;
    }

    // Validate marketing consent (mandatory) — label text turns red; no inline message
    var marketingConsent = $('#auth-register-marketing-pro').is(':checked');
    if (!marketingConsent) {
      $('#auth-register-marketing-pro').addClass('error').attr('aria-invalid', 'true');
      hasError = true;
    }
    if (hasError) {
      // Focus first field with error
      if (!companyName) {
        $('#auth-register-company-name').focus();
      } else if (!companyId) {
        $('#auth-register-company-id').focus();
      } else {
        var companyDigitsErr = companyId.replace(/\D/g, '');
        if (companyDigitsErr.length !== 9 || !isValidCompanyNumber(companyDigitsErr)) {
          $('#auth-register-company-id').focus();
        } else if (officePhone && !isValidIsraeliOfficePhone(officePhone)) {
          $('#auth-register-office-phone').focus();
        } else if (!companyField) {
          $('#auth-register-company-field').trigger('click');
        } else if (!role) {
          $('#auth-register-role').focus();
        } else if (!city) {
          $('#auth-register-city').focus();
        } else if (!street) {
          $('#auth-register-street').focus();
        } else if (registerStreetUsesPlacesAutocomplete() && !registerStreetConfirmed) {
          $('#auth-register-street').focus();
        } else if (!house) {
          $('#auth-register-house').focus();
        } else if (!privacyConsent) {
          var privacyEl = $('#auth-register-privacy-pro')[0];
          if (privacyEl) privacyEl.focus(window.matchMedia('(min-width: 768px)').matches ? {
            preventScroll: true
          } : undefined);
        } else if (!marketingConsent) {
          var marketingEl = $('#auth-register-marketing-pro')[0];
          if (marketingEl) marketingEl.focus(window.matchMedia('(min-width: 768px)').matches ? {
            preventScroll: true
          } : undefined);
        }
      }
      return false;
    }
    return true;
  }
  function validatePrivateForm() {
    return _validatePrivateForm.apply(this, arguments);
  } // Update success page tabs based on user type
  function _validatePrivateForm() {
    _validatePrivateForm = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee4() {
      var step1Valid, hasError, privacyConsent, marketingConsent, isDesktop, focusOpts, el, _el;
      return _regenerator().w(function (_context4) {
        while (1) switch (_context4.n) {
          case 0:
            _context4.n = 1;
            return validateStep1();
          case 1:
            step1Valid = _context4.v;
            if (step1Valid) {
              _context4.n = 2;
              break;
            }
            return _context4.a(2, false);
          case 2:
            // Clear previous checkbox errors
            hideError('auth-register-error-privacy');
            hideError('auth-register-error-marketing');
            hasError = false; // Validate privacy consent (mandatory) — label text turns red; no inline message
            privacyConsent = $('#auth-register-privacy').is(':checked');
            if (!privacyConsent) {
              $('#auth-register-privacy').addClass('error').attr('aria-invalid', 'true');
              hasError = true;
            }

            // Validate marketing consent (mandatory) — label text turns red; no inline message
            marketingConsent = $('#auth-register-marketing').is(':checked');
            if (!marketingConsent) {
              $('#auth-register-marketing').addClass('error').attr('aria-invalid', 'true');
              hasError = true;
            }
            if (!hasError) {
              _context4.n = 3;
              break;
            }
            // Focus first unchecked checkbox (on desktop don't scroll so user stays in place)
            isDesktop = window.matchMedia('(min-width: 768px)').matches;
            focusOpts = isDesktop ? {
              preventScroll: true
            } : undefined;
            if (!privacyConsent) {
              el = $('#auth-register-privacy')[0];
              if (el) el.focus(focusOpts);
            } else if (!marketingConsent) {
              _el = $('#auth-register-marketing')[0];
              if (_el) _el.focus(focusOpts);
            }
            return _context4.a(2, false);
          case 3:
            return _context4.a(2, true);
        }
      }, _callee4);
    }));
    return _validatePrivateForm.apply(this, arguments);
  }
  function updateRegisterSuccessTabs() {
    var $successTabs = $('.auth-modal-tabs-register-success .auth-modal-tab');
    $successTabs.removeClass('active').attr('aria-selected', 'false');
    $successTabs.filter('[data-user-type="' + registerUserType + '"]').addClass('active').attr('aria-selected', 'true');

    // Show/hide promotional image based on user type
    var $promoImage = $('#auth-register-success-promo-image');
    if (registerUserType === 'professional') {
      $promoImage.show();
    } else {
      $promoImage.hide();
    }
  }

  // =====================
  // Registration - Event Handlers
  // =====================

  // Tab switching - resets form state
  $registerTabs.on('click', function () {
    var userType = $(this).data('user-type');
    if (userType !== registerUserType) {
      registerUserType = userType;
      resetRegisterForm();
    }
  });

  // Next button (Professional Step 1 -> Step 2)
  $btnRegisterNext.on('click', /*#__PURE__*/function () {
    var _ref = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee(e) {
      var isValid;
      return _regenerator().w(function (_context) {
        while (1) switch (_context.n) {
          case 0:
            e.preventDefault();
            _context.n = 1;
            return validateStep1();
          case 1:
            isValid = _context.v;
            if (isValid) {
              registerStep = 2;
              updateRegisterUI();
            }
          case 2:
            return _context.a(2);
        }
      }, _callee);
    }));
    return function (_x) {
      return _ref.apply(this, arguments);
    };
  }());

  // Back button (Professional Step 2 -> Step 1)
  $btnRegisterBack.on('click', function (e) {
    e.preventDefault();
    registerStep = 1;
    updateRegisterUI();
  });

  // Form submission
  $registerForm.on('submit', /*#__PURE__*/function () {
    var _ref2 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2(e) {
      var firstName, lastName, phone, email, password, isStudent, userRole, isValid, privacyConsent, marketingConsent, fullName, step1Valid, companyName, companyId, officePhone, companyField, roleAtCompany, city, street, house, apartment, zipcode, _privacyConsent, _marketingConsent, _fullName, companyData;
      return _regenerator().w(function (_context2) {
        while (1) switch (_context2.n) {
          case 0:
            e.preventDefault();

            // Get shared data from step 1
            firstName = $('#auth-register-firstname').val().trim();
            lastName = $('#auth-register-lastname').val().trim();
            phone = $('#auth-register-phone').val().trim();
            email = $('#auth-register-email').val().trim();
            password = $('#auth-register-password').val();
            isStudent = $('#auth-register-student').is(':checked'); // Map tab selection to WordPress role (both private and professional are customers)
            userRole = 'customer'; // Both tabs create customer role users
            if (!(registerUserType === 'private')) {
              _context2.n = 3;
              break;
            }
            _context2.n = 1;
            return validatePrivateForm();
          case 1:
            isValid = _context2.v;
            if (isValid) {
              _context2.n = 2;
              break;
            }
            return _context2.a(2);
          case 2:
            privacyConsent = $('#auth-register-privacy').is(':checked');
            marketingConsent = $('#auth-register-marketing').is(':checked');
            fullName = firstName + ' ' + lastName; // Pass registerUserType ('private' or 'professional') as userType parameter
            registerUser(fullName, firstName, lastName, email, phone, password, isStudent, registerUserType, null, privacyConsent, marketingConsent);
            _context2.n = 7;
            break;
          case 3:
            _context2.n = 4;
            return validateStep1();
          case 4:
            step1Valid = _context2.v;
            if (step1Valid) {
              _context2.n = 5;
              break;
            }
            // Should not happen, but safety check
            registerStep = 1;
            updateRegisterUI();
            return _context2.a(2);
          case 5:
            if (validateStep2()) {
              _context2.n = 6;
              break;
            }
            return _context2.a(2);
          case 6:
            companyName = $('#auth-register-company-name').val().trim();
            companyId = $('#auth-register-company-id').val().trim();
            officePhone = $('#auth-register-office-phone').val().trim();
            companyField = $('#auth-register-company-field-hidden').val();
            roleAtCompany = $('#auth-register-role-hidden').val();
            city = getRegisterAddressFieldValue('auth-register-city');
            street = getRegisterAddressFieldValue('auth-register-street');
            house = $('#auth-register-house').val().trim();
            apartment = $('#auth-register-apartment').val().trim();
            zipcode = $('#auth-register-zipcode').val().trim();
            _privacyConsent = $('#auth-register-privacy-pro').is(':checked');
            _marketingConsent = $('#auth-register-marketing-pro').is(':checked');
            _fullName = firstName + ' ' + lastName;
            companyData = {
              company_name: companyName,
              company_id: companyId.replace(/\D/g, ''),
              office_phone: officePhone ? normalizeIsraeliOfficePhone(officePhone) : '',
              company_field: companyField,
              role: roleAtCompany,
              city: city,
              street: street,
              house: house,
              apartment: apartment,
              zipcode: zipcode
            }; // Pass registerUserType ('private' or 'professional') as userType parameter
            registerUser(_fullName, firstName, lastName, email, phone, password, isStudent, registerUserType, companyData, _privacyConsent, _marketingConsent);
          case 7:
            return _context2.a(2);
        }
      }, _callee2);
    }));
    return function (_x2) {
      return _ref2.apply(this, arguments);
    };
  }());

  // Initialize register UI on page load
  updateRegisterUI();

  // =====================
  // Real-time Validation - Clear errors on input
  // =====================

  // Login form - clear errors on input
  $phoneEmailInput.on('input', function () {
    hideError($inputError);
    $(this).removeClass('error').removeAttr('aria-invalid');
  });
  $emailInput.on('input', function () {
    hideError($emailError);
    $(this).removeClass('error').removeAttr('aria-invalid');
  });
  $passwordInput.on('input', function () {
    hideError($passwordError);
    $(this).removeClass('error').removeAttr('aria-invalid');
  });

  // Registration form - clear errors on input
  $('#auth-register-firstname, #auth-register-lastname, #auth-register-password').on('input', function () {
    var fieldId = $(this).attr('id');
    var fieldName = fieldId.replace('auth-register-', '');
    hideRegisterFieldError(fieldName);
  });

  // Registration email: format + duplicate check (debounced on input, immediate on blur)
  var registerEmailRemoteTimeout = null;
  function runRegisterEmailRemoteCheck(email) {
    if (!email) {
      hideRegisterFieldError('email');
      return;
    }
    if (!isValidEmail(email)) {
      showRegisterFieldError('email', 'נא להזין מייל תקין');
      return;
    }
    $.ajax({
      url: authModalVars.ajaxurl,
      type: 'POST',
      data: {
        action: 'check_email_exists',
        nonce: authModalVars.nonce,
        email: email
      },
      success: function success(response) {
        if (response.success && response.data) {
          if (response.data.invalid_email) {
            showRegisterFieldError('email', response.data.message || 'נא להזין מייל תקין');
          } else if (response.data.exists) {
            showRegisterFieldError('email', response.data.message || 'כתובת המייל כבר רשומה במערכת');
          } else {
            hideRegisterFieldError('email');
          }
        }
      },
      error: function error() {
        // Server-side registration will still validate
      }
    });
  }
  function scheduleRegisterEmailRemoteCheck(email, delayMs) {
    if (registerEmailRemoteTimeout) {
      clearTimeout(registerEmailRemoteTimeout);
      registerEmailRemoteTimeout = null;
    }
    if (delayMs <= 0) {
      runRegisterEmailRemoteCheck(email);
      return;
    }
    registerEmailRemoteTimeout = setTimeout(function () {
      registerEmailRemoteTimeout = null;
      runRegisterEmailRemoteCheck(email);
    }, delayMs);
  }
  $('#auth-register-email').on('input', function () {
    var email = $(this).val().trim();
    if (registerEmailRemoteTimeout) {
      clearTimeout(registerEmailRemoteTimeout);
      registerEmailRemoteTimeout = null;
    }
    if (!email) {
      hideRegisterFieldError('email');
      return;
    }
    // Don't show format errors mid-typing; wait for valid format before remote check
    if (!isValidEmail(email)) {
      hideRegisterFieldError('email');
      return;
    }
    scheduleRegisterEmailRemoteCheck(email, 450);
  });
  $('#auth-register-email').on('blur', function () {
    var email = $(this).val().trim();
    if (registerEmailRemoteTimeout) {
      clearTimeout(registerEmailRemoteTimeout);
      registerEmailRemoteTimeout = null;
    }
    if (!email) {
      hideRegisterFieldError('email');
      return;
    }
    if (!isValidEmail(email)) {
      showRegisterFieldError('email', 'נא להזין מייל תקין');
      return;
    }
    scheduleRegisterEmailRemoteCheck(email, 0);
  });

  // Registration mobile: format + duplicate check (debounced on input, immediate on blur)
  var registerPhoneRemoteTimeout = null;
  function runRegisterPhoneRemoteCheck(phone) {
    if (!phone) {
      hideRegisterFieldError('phone');
      return;
    }
    if (!isValidPhone(phone)) {
      showRegisterFieldError('phone', getIsraeliMobileFormatError(phone));
      return;
    }
    var normalized = normalizeIsraeliPhone(phone);
    $.ajax({
      url: authModalVars.ajaxurl,
      type: 'POST',
      data: {
        action: 'check_phone_exists',
        nonce: authModalVars.nonce,
        phone: normalized
      },
      success: function success(response) {
        if (response.success && response.data) {
          if (response.data.invalid_phone) {
            showRegisterFieldError('phone', response.data.message || 'נא להזין טלפון נייד תקין');
          } else if (response.data.exists) {
            showRegisterFieldError('phone', response.data.message || 'מספר הטלפון כבר רשום במערכת');
          } else {
            hideRegisterFieldError('phone');
          }
        }
      },
      error: function error() {
        // Server-side registration will still validate
      }
    });
  }
  function scheduleRegisterPhoneRemoteCheck(phone, delayMs) {
    if (registerPhoneRemoteTimeout) {
      clearTimeout(registerPhoneRemoteTimeout);
      registerPhoneRemoteTimeout = null;
    }
    if (delayMs <= 0) {
      runRegisterPhoneRemoteCheck(phone);
      return;
    }
    registerPhoneRemoteTimeout = setTimeout(function () {
      registerPhoneRemoteTimeout = null;
      runRegisterPhoneRemoteCheck(phone);
    }, delayMs);
  }
  $('#auth-register-phone').on('blur', function () {
    var phone = $(this).val().trim();
    if (registerPhoneRemoteTimeout) {
      clearTimeout(registerPhoneRemoteTimeout);
      registerPhoneRemoteTimeout = null;
    }
    scheduleRegisterPhoneRemoteCheck(phone, 0);
  });
  $('#auth-register-phone').on('input', function () {
    var phone = $(this).val().trim();
    if (registerPhoneRemoteTimeout) {
      clearTimeout(registerPhoneRemoteTimeout);
      registerPhoneRemoteTimeout = null;
    }
    if (!phone) {
      hideRegisterFieldError('phone');
      return;
    }
    var raw = String(phone);
    var looksWrongFormat = /[-+]/.test(raw) || /^(972|\+972)/.test(raw);
    if (looksWrongFormat) {
      showRegisterFieldError('phone', getIsraeliMobileFormatError(phone));
      return;
    }
    if (!isValidPhone(phone)) {
      hideRegisterFieldError('phone');
      return;
    }
    scheduleRegisterPhoneRemoteCheck(phone, 450);
  });
  $('#auth-register-company-name, #auth-register-city, #auth-register-street, #auth-register-house, #auth-register-apartment, #auth-register-zipcode').on('input', function () {
    var fieldId = $(this).attr('id');
    var fieldName = fieldId.replace('auth-register-', '');
    hideRegisterFieldError(fieldName);
  });
  $('#auth-register-apartment').on('input', function () {
    var value = $(this).val().trim();
    if (value.length > 5) {
      showRegisterFieldError('apartment', 'מקסימום 5 תווים');
    }
  });

  // House number: digits-only. Salesforce defines HouseNumber as a Double and rejects
  // non-numeric values with "Incorrect format for double".
  $('#auth-register-house').on('keydown', function (e) {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key && e.key.length === 1 && !/[0-9]/.test(e.key)) {
      e.preventDefault();
      showRegisterFieldError('house', 'יש להזין מספרים בלבד');
    }
  });
  $('#auth-register-house').on('input', function () {
    var before = this.value;
    var cleaned = before.replace(/\D/g, '');
    if (before !== cleaned) {
      this.value = cleaned;
      showRegisterFieldError('house', 'יש להזין מספרים בלבד');
    } else if (cleaned !== '') {
      hideRegisterFieldError('house');
    }
  });
  $('#auth-register-company-id').on('input', function () {
    updateCompanyIdLiveValidation();
  });
  $('#auth-register-office-phone').on('input', function () {
    var raw = $(this).val().trim();
    if (!raw || isValidIsraeliOfficePhone(raw)) {
      hideRegisterFieldError('office-phone');
    }
  });
  $('#auth-register-office-phone').on('blur', function () {
    updateOfficePhoneLiveValidation();
  });

  // Auto-fill postal code when house number is filled (street + city + house only; apartment is not used)
  function getRegisterAddressFieldValue(fieldId) {
    var el = document.getElementById(fieldId);
    if (!el) return '';
    if (el.tagName === 'GMP-PLACE-AUTOCOMPLETE') {
      // PlaceAutocompleteElement uses closed Shadow DOM – use data-value we set on selection
      var dataVal = el.getAttribute('data-value');
      if (dataVal) return dataVal.trim();
      if (typeof el.value === 'string') return el.value.trim();
      var input = el.querySelector('input');
      if (input) return input.value.trim();
      var shadowInput = el.shadowRoot && el.shadowRoot.querySelector('input');
      return shadowInput ? shadowInput.value.trim() : '';
    }
    return (el.value || '').trim();
  }
  function tryFillPostalFromAddress() {
    return _tryFillPostalFromAddress.apply(this, arguments);
  }
  function _tryFillPostalFromAddress() {
    _tryFillPostalFromAddress = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee5() {
      return _regenerator().w(function (_context5) {
        while (1) switch (_context5.n) {
          case 0:
            return _context5.a(2);
        }
      }, _callee5);
    }));
    return _tryFillPostalFromAddress.apply(this, arguments);
  }
  $('#auth-register-house').on('blur', function () {
    tryFillPostalFromAddress();
  });

  // Custom Dropdown Functionality
  function initCustomDropdowns() {
    $('.auth-form-select-trigger').each(function () {
      var $trigger = $(this);
      var $wrapper = $trigger.closest('.auth-form-select-wrapper');
      var $dropdown = $wrapper.find('.auth-form-select-dropdown');
      var $hiddenInput = $wrapper.find('input[type="hidden"]');
      var $valueSpan = $trigger.find('.auth-form-select-value');
      var placeholder = $valueSpan.data('placeholder') || '';

      // Initialize with placeholder if no value
      if (!$hiddenInput.val()) {
        $valueSpan.text(placeholder).addClass('placeholder');
      }

      // Toggle dropdown on trigger click
      $trigger.on('click', function (e) {
        e.stopPropagation();
        var isOpen = $trigger.attr('aria-expanded') === 'true';

        // Close all other dropdowns
        $('.auth-form-select-dropdown').removeClass('open');
        $('.auth-form-select-trigger').attr('aria-expanded', 'false');
        if (!isOpen) {
          $dropdown.addClass('open');
          $trigger.attr('aria-expanded', 'true');
        }
      });

      // Handle option selection
      $dropdown.find('.auth-form-select-option').on('click', function (e) {
        e.stopPropagation();
        var $option = $(this);
        var value = $option.data('value');
        var text = $option.text();

        // Update hidden input
        $hiddenInput.val(value);

        // Update display
        if (value) {
          $valueSpan.text(text).removeClass('placeholder');
        } else {
          $valueSpan.text(placeholder).addClass('placeholder');
        }

        // Update selected state
        $dropdown.find('.auth-form-select-option').removeClass('selected');
        $option.addClass('selected');

        // Close dropdown
        $dropdown.removeClass('open');
        $trigger.attr('aria-expanded', 'false');

        // Clear error
        var fieldId = $trigger.attr('id');
        var fieldName = fieldId.replace('auth-register-', '');
        hideRegisterFieldError(fieldName);

        // Trigger change event for validation
        $hiddenInput.trigger('change');
      });
    });

    // Close dropdowns when clicking outside
    $(document).on('click', function (e) {
      if (!$(e.target).closest('.auth-form-select-wrapper').length) {
        $('.auth-form-select-dropdown').removeClass('open');
        $('.auth-form-select-trigger').attr('aria-expanded', 'false');
      }
    });
  }

  // Initialize custom dropdowns
  initCustomDropdowns();

  // Re-initialize when modal opens (in case of dynamic content)
  $(document).on('authModalOpened', function () {
    initCustomDropdowns();
  });

  // Clear errors on select change (for hidden inputs)
  $('#auth-register-company-field-hidden, #auth-register-role-hidden').on('change', function () {
    var fieldId = $(this).attr('id');
    var fieldName = fieldId.replace('auth-register-', '').replace('-hidden', '');
    hideRegisterFieldError(fieldName);
  });

  // Clear errors on checkbox change
  $('#auth-register-privacy, #auth-register-privacy-pro, #auth-register-marketing, #auth-register-marketing-pro').on('change', function () {
    var fieldId = $(this).attr('id');
    var errorId = fieldId + '-error';
    var $error = $('#' + errorId);
    if ($error.length) {
      hideError($error);
    }
    // Remove error class and aria-invalid
    $(this).removeClass('error').removeAttr('aria-invalid');
  });

  // =====================
  // Link Handlers
  // =====================

  // Go to registration
  $linkRegister.on('click', function (e) {
    e.preventDefault();
    showStep('register');
  });

  // Go to login
  $linkLogin.on('click', function (e) {
    e.preventDefault();
    showStep('input');
  });

  // Back from OTP
  $linkBack.on('click', function (e) {
    e.preventDefault();
    showStep('input');
    clearOTP();
  });

  // Registration Success handlers
  $('#auth-register-success-back, #auth-modal-close-register-success').on('click', function (e) {
    e.preventDefault();
    refreshAuthVars(function () {
      closeAuthModal();
    });
  });

  // Login link from registration success
  $('#auth-link-login-success').on('click', function (e) {
    e.preventDefault();
    showStep('input');
  });

  // Resend OTP – clear fields so user can type or paste the new code
  $linkResend.on('click', function (e) {
    e.preventDefault();
    if (!$(this).prop('disabled')) {
      clearOTP();
      hideError($otpError);
      $otpInputs.removeClass('error');
      $otpInputs.first().focus();
      resendCode();
    }
  });

  // Registration has no user yet, so its resend goes through the pending-registration handler
  function resendCode() {
    if (isRegistrationOTP) {
      resendRegistrationOTP();
    } else {
      sendOTP(currentPhoneEmail);
    }
  }

  // Forgot password
  // Forgot password link - use modal instead of redirecting
  $linkForgot.on('click', function (e) {
    e.preventDefault();
    showStep('forgot-email');
  });

  // Back to login from forgot password
  $('#auth-link-back-to-login, #auth-link-back-to-login-reset').on('click', function (e) {
    e.preventDefault();
    showStep('input');
  });

  // Register link from reset password
  $('#auth-link-register-from-reset').on('click', function (e) {
    e.preventDefault();
    showStep('register');
  });

  // Forgot password - Continue (send email). Single code path: only form submit sends the request.
  var $forgotEmailForm = $('#auth-form-forgot-email');
  var FORGOT_IN_PROGRESS_KEY = 'authForgotPasswordInProgress';
  $forgotEmailForm.on('submit', function (e) {
    e.preventDefault();
    if ($forgotEmailForm.data(FORGOT_IN_PROGRESS_KEY)) {
      return false;
    }
    var email = $('#auth-forgot-email').val().trim();
    if (!email || !isValidEmail(email)) {
      showError('auth-forgot-error-email', 'נא להזין מייל תקין');
      $('#auth-forgot-email').addClass('error').attr('aria-invalid', 'true').focus();
      return false;
    }
    $forgotEmailForm.data(FORGOT_IN_PROGRESS_KEY, true);
    var $btn = $('#auth-btn-forgot-continue');
    $btn.prop('disabled', true);
    $('#auth-forgot-email-display').text(email);
    $('#auth-forgot-email-display-reset').text(email);
    showStep('forgot-check');
    showLoading();
    var forgotRecaptchaPromise = typeof window.moveoExecuteRecaptcha === 'function' ? window.moveoExecuteRecaptcha('forgot_password') : Promise.resolve('');
    forgotRecaptchaPromise.then(function (recaptchaToken) {
      $.ajax({
        url: authModalVars.ajaxurl,
        type: 'POST',
        data: {
          action: 'sf_forgot_password',
          email: email,
          nonce: authModalVars.nonce,
          recaptcha_token: recaptchaToken
        },
        success: function success(response) {
          hideLoading();
          $btn.prop('disabled', false);
          $forgotEmailForm.removeData(FORGOT_IN_PROGRESS_KEY);
          if (response.success) {
            // Already on forgot-check; email display already set
          } else {
            var message = response.data && response.data.message ? response.data.message : response.data && response.data.code ? response.data.code : 'אירעה שגיאה בשליחת המייל. נסה שוב.';
            showError('auth-forgot-error-email', message);
            $('#auth-forgot-email').addClass('error').attr('aria-invalid', 'true');
            showStep('forgot-email');
          }
        },
        error: function error() {
          hideLoading();
          $btn.prop('disabled', false);
          $forgotEmailForm.removeData(FORGOT_IN_PROGRESS_KEY);
          showStep('forgot-email');
          showError('auth-forgot-error-email', 'אירעה שגיאה בשליחת המייל. נסה שוב.');
        }
      });
    });
    return false;
  });
  // Button click only triggers submit once (no separate handler that could run twice)
  $('#auth-btn-forgot-continue').on('click', function (e) {
    e.preventDefault();
    $forgotEmailForm.trigger('submit');
  });

  // Forgot password - Resend: sends to Workato again to trigger a new reset email (new link each time)
  var RESEND_IN_PROGRESS_KEY = 'authForgotResendInProgress';
  $('#auth-btn-forgot-resend').on('click', function (e) {
    e.preventDefault();
    var $btn = $(this);
    if ($btn.data(RESEND_IN_PROGRESS_KEY)) {
      return;
    }
    if (!window.authModalVars || !window.authModalVars.ajaxurl) {
      alert('שגיאה בהגדרות. נא לרענן את הדף ולנסות שוב.');
      return;
    }

    // When logged in, backend uses current user – no need for email from form
    var isLoggedIn = !!(window.authModalVars && window.authModalVars.isLoggedIn);
    var email = '';
    if (!isLoggedIn) {
      var _$modal = $('#auth-modal');
      email = (_$modal.find('#auth-forgot-email').val() || '').trim();
      if (!email) {
        email = (_$modal.find('#auth-forgot-email-display').text() || '').trim();
      }
      if (!email) {
        email = (_$modal.find('#auth-forgot-email-display-reset').text() || '').trim();
      }
      if (!email) {
        alert('לא נמצאה כתובת מייל. נא לחזור לשלב הקודם ולהזין מייל.');
        return;
      }
      if (!isValidEmail(email)) {
        alert('כתובת המייל אינה תקינה. נא לחזור לשלב הקודם ולהזין מייל תקין.');
        return;
      }
    }
    $btn.data(RESEND_IN_PROGRESS_KEY, true);
    $btn.prop('disabled', true);
    showLoading();
    var resendRecaptchaPromise = typeof window.moveoExecuteRecaptcha === 'function' ? window.moveoExecuteRecaptcha('forgot_password') : Promise.resolve('');
    resendRecaptchaPromise.then(function (recaptchaToken) {
      $.ajax({
        url: authModalVars.ajaxurl,
        type: 'POST',
        data: {
          action: 'sf_forgot_password',
          email: email,
          nonce: authModalVars.nonce,
          resend: 1,
          recaptcha_token: recaptchaToken
        },
        success: function success(response) {
          hideLoading();
          $btn.prop('disabled', false);
          $btn.removeData(RESEND_IN_PROGRESS_KEY);
          if (response.success) {
            try {
              sessionStorage.setItem('authModalOpenStep', 'forgot-check');
            } catch (e) {}
            window.location.reload();
          } else {
            hideError('auth-forgot-error-resend');
            var message = response.data && response.data.message ? response.data.message : response.data && response.data.code ? response.data.code : 'אירעה שגיאה בשליחת המייל. נסה שוב.';
            showError('auth-forgot-error-resend', message);
          }
        },
        error: function error() {
          hideLoading();
          $btn.prop('disabled', false);
          $btn.removeData(RESEND_IN_PROGRESS_KEY);
          hideError('auth-forgot-error-resend');
          showError('auth-forgot-error-resend', 'אירעה שגיאה בשליחת המייל. נסה שוב.');
        }
      });
    });
  });

  // Forgot password - Reset password (prevent form submit so page doesn't refresh; handle via AJAX only)
  var $forgotResetForm = $('#auth-form-forgot-reset');
  $forgotResetForm.on('submit', function (e) {
    e.preventDefault();
    $('#auth-btn-forgot-reset').trigger('click');
    return false;
  });
  $('#auth-btn-forgot-reset').on('click', function (e) {
    e.preventDefault();
    var password = $('#auth-forgot-password').val();
    var passwordConfirm = $('#auth-forgot-password-confirm').val();

    // Clear previous errors
    hideError('auth-forgot-error-password');
    hideError('auth-forgot-error-password-confirm');
    $('#auth-forgot-password, #auth-forgot-password-confirm').removeClass('error').removeAttr('aria-invalid');

    // Validation
    var hasError = false;
    if (!password) {
      showError('auth-forgot-error-password', 'נא להזין סיסמה חדשה');
      $('#auth-forgot-password').addClass('error').attr('aria-invalid', 'true');
      hasError = true;
    }
    if (!passwordConfirm) {
      showError('auth-forgot-error-password-confirm', 'נא לאמת את הסיסמה');
      $('#auth-forgot-password-confirm').addClass('error').attr('aria-invalid', 'true');
      hasError = true;
    }
    if (password && passwordConfirm && password !== passwordConfirm) {
      showError('auth-forgot-error-password-confirm', 'הסיסמאות אינן תואמות');
      $('#auth-forgot-password-confirm').addClass('error').attr('aria-invalid', 'true');
      hasError = true;
    }
    if (password && !passwordMeetsPolicy(password)) {
      showError('auth-forgot-error-password', PASSWORD_POLICY_ERROR_HE);
      $('#auth-forgot-password').addClass('error').attr('aria-invalid', 'true');
      hasError = true;
    }
    if (hasError) {
      return;
    }

    // Get reset key and login from hidden fields
    var resetKey = $('#auth-forgot-reset-key').val();
    var resetLogin = $('#auth-forgot-reset-login').val();
    if (!resetKey || !resetLogin) {
      showError('auth-forgot-error-password', 'קישור האיפוס לא תקין. נא לבקש קישור חדש.');
      return;
    }

    // Reset password via AJAX
    showLoading();
    var resetPayload = {
      action: 'wp_reset_password',
      reset_key: resetKey,
      reset_login: resetLogin,
      password: password,
      nonce: authModalVars.nonce
    };
    var resetRecaptchaPromise = typeof window.moveoExecuteRecaptcha === 'function' ? window.moveoExecuteRecaptcha('reset_password') : Promise.resolve('');
    resetRecaptchaPromise.then(function (recaptchaToken) {
      resetPayload.recaptcha_token = recaptchaToken;
      $.ajax({
        url: authModalVars.ajaxurl,
        type: 'POST',
        data: resetPayload,
        success: function success(response) {
          hideLoading();
          if (response.success) {
            // Show success step
            showStep('forgot-success');
          } else {
            var errorMsg = response.data && response.data.message ? response.data.message : 'אירעה שגיאה באיפוס הסיסמה. נא לנסות שוב.';
            showError('auth-forgot-error-password', errorMsg);
            $('#auth-forgot-password').addClass('error').attr('aria-invalid', 'true').focus();
          }
        },
        error: function error(xhr, status, errMsg) {
          hideLoading();
          showError('auth-forgot-error-password', 'אירעה שגיאה באיפוס הסיסמה. נא לנסות שוב.');
          $('#auth-forgot-password').addClass('error').attr('aria-invalid', 'true');
        }
      });
    });
  });

  // Forgot password success - Back to login
  $('#auth-btn-forgot-back-to-login').on('click', function (e) {
    e.preventDefault();
    showStep('input');
    // Reset forgot password forms
    $('#auth-form-forgot-email, #auth-form-forgot-reset')[0].reset();
    hideError('auth-forgot-error-email');
    hideError('auth-forgot-error-password');
    hideError('auth-forgot-error-password-confirm');
  });

  // Close buttons for forgot password steps
  $('#auth-modal-close-forgot-email, #auth-modal-close-forgot-check, #auth-modal-close-forgot-reset, #auth-modal-close-forgot-success').on('click', function (e) {
    e.preventDefault();
    $modal.removeClass('active');
    $('body').removeClass('auth-modal-open');
    $('#auth-btn-forgot-resend').removeData('authForgotResendInProgress').prop('disabled', false);
  });

  // Continue to verify from success screen
  $btnContinueToVerify.on('click', function (e) {
    e.preventDefault();
    showStep('verify');
  });

  // =====================
  // OTP Input Handling
  // =====================

  // Auto-focus next input; when multiple digits (e.g. paste), distribute across all 6 boxes (delegated so it works when step is shown)
  $(document).on('input', '.auth-otp-input', function (e) {
    var $input = $(this);
    var value = ($input.val() || '').replace(/\s/g, '').replace(/[^0-9]/g, '');
    if (value.length > 1) {
      // Pasted or autofilled full code – distribute across 6 inputs
      var digits = value.substring(0, 6);
      var $all = $('#auth-otp-inputs').find('.auth-otp-input');
      if ($all.length !== 6) return;
      $all.each(function (i) {
        $(this).val(digits[i] || '');
      });
      if (digits.length >= 6) {
        $all.eq(5).focus();
        setTimeout(function () {
          $formVerify.submit();
        }, 50);
      } else {
        $all.eq(Math.min(digits.length, 5)).focus();
      }
      return;
    }

    // Single digit: limit to one character
    if (value.length > 1) value = value.slice(-1);
    if ($input.val() !== value) $input.val(value);
    if (value && $input.next('.auth-otp-input').length) {
      setTimeout(function () {
        $input.next('.auth-otp-input').focus().select();
      }, 10);
    }
    if ($('#auth-otp-inputs').find('.auth-otp-input').length === 6 && getOTPValue().length === 6) {
      setTimeout(function () {
        $formVerify.submit();
      }, 100);
    }
  });

  // Keep OTP inputs editable (some browsers set readonly after one-time-code autofill, causing "אינך רשאי לערוך שדה זה")
  $otpInputs.on('focus', function () {
    var el = this;
    if (el.readOnly) {
      el.removeAttribute('readonly');
      el.readOnly = false;
    }
  });

  // Handle keydown for better control
  $otpInputs.on('keydown', function (e) {
    var $input = $(this);

    // Backspace: when current is empty, move focus to previous input and clear it
    if (e.key === 'Backspace' || e.keyCode === 8) {
      if (!$input.val() && $input.prev('.auth-otp-input').length) {
        e.preventDefault();
        $input.prev('.auth-otp-input').val('').focus();
      }
      return;
    }

    // Allow: delete, tab, escape, enter, and numbers
    if ([46, 9, 27, 13, 110, 190].indexOf(e.keyCode) !== -1 ||
    // Allow: Ctrl/Cmd + A, C, V, X (Cmd on Mac for paste)
    e.keyCode === 65 && (e.ctrlKey || e.metaKey) || e.keyCode === 67 && (e.ctrlKey || e.metaKey) || e.keyCode === 86 && (e.ctrlKey || e.metaKey) || e.keyCode === 88 && (e.ctrlKey || e.metaKey) ||
    // Allow: home, end, left, right
    e.keyCode >= 35 && e.keyCode <= 39) {
      return;
    }

    // Ensure that it is a number and stop the keypress
    if ((e.shiftKey || e.keyCode < 48 || e.keyCode > 57) && (e.keyCode < 96 || e.keyCode > 105)) {
      e.preventDefault();
    }
  });

  // Handle paste – allow pasting full OTP code from email/SMS into any of the 6 inputs (delegated so it always works).
  // On mobile, clipboardData can be missing or delayed; all inputs have maxlength="6" so native paste can insert full code and the input handler will distribute.
  $(document).on('paste', '.auth-otp-input', function (e) {
    var ev = e.originalEvent || e;
    var clipboard = ev.clipboardData || window.clipboardData || null;
    if (!clipboard) return;
    var pastedData = clipboard.getData && (clipboard.getData('text/plain') || clipboard.getData('text')) || '';
    var digits = String(pastedData).replace(/\s/g, '').replace(/[^0-9]/g, '').substring(0, 6);
    if (digits.length === 0) return;
    e.preventDefault();
    e.stopPropagation();
    var $inputs = $('#auth-otp-inputs').find('.auth-otp-input');
    if ($inputs.length !== 6) return;
    $inputs.each(function (index) {
      $(this).val(digits[index] || '');
    });
    if (digits.length >= 6) {
      $inputs.eq(5).focus();
      setTimeout(function () {
        $formVerify.trigger('submit');
      }, 0);
    } else {
      $inputs.eq(Math.min(digits.length, 5)).focus();
    }
  });
  function getOTPValue() {
    var otp = '';
    $otpInputs.each(function () {
      otp += $(this).val();
    });
    return otp;
  }
  function clearOTP() {
    // verifyOTP() disables these boxes while a verification request is in
    // flight. Success paths (showStep('register-success'), onLoginSuccess
    // with wishlist-merge skipping refresh) don't reload the page, so the
    // disabled state can persist across modal re-opens. Reset every time
    // we re-enter the OTP step.
    $otpInputs.val('').prop('disabled', false).removeClass('error');
  }
  function maskPhoneNumber(phone) {
    if (!phone || phone.length < 5) {
      return phone;
    }

    // Remove all non-digit characters
    var digits = phone.replace(/\D/g, '');
    if (digits.length < 5) {
      return phone;
    }

    // Handle Israeli phone numbers
    // If starts with 972 (country code), remove it and use the rest
    // If starts with 0, keep as is
    if (digits.startsWith('972') && digits.length > 10) {
      digits = digits.substring(3); // Remove country code
    }

    // For RTL display, we need to show: first 2 digits, then stars, then last 3 digits
    // But wrap in LTR direction to prevent reversal
    var firstTwo = digits.substring(0, 2);
    var lastThree = digits.substring(digits.length - 3);
    var middleLength = digits.length - 5; // Number of digits to mask
    var stars = '*'.repeat(middleLength);

    // Use LTR direction to prevent RTL from reversing the phone number
    return "\u202D" + firstTwo + stars + lastThree + "\u202C";
  }

  /**
   * Update OTP step display based on context (registration vs login)
   */
  function maskEmailAddress(email) {
    if (!email || !isValidEmail(email)) {
      return email;
    }
    var parts = email.split('@');
    if (parts.length !== 2) {
      return email;
    }
    var username = parts[0];
    var domain = parts[1];

    // Show first 2 characters, then stars, then last character of username
    if (username.length <= 3) {
      // If username is very short, just show stars
      var maskedUsername = '*'.repeat(username.length);
      return "\u202D" + maskedUsername + '@' + domain + "\u202C";
    } else {
      var firstTwo = username.substring(0, 2);
      var lastOne = username.substring(username.length - 1);
      var middleLength = username.length - 3;
      var stars = '*'.repeat(middleLength);
      return "\u202D" + firstTwo + stars + lastOne + '@' + domain + "\u202C";
    }
  }
  function updateOTPStepDisplay() {
    var $otpDescription = $('#auth-otp-description');
    if (currentPhoneEmail) {
      var maskedValue;
      var displayText;
      if (isValidEmail(currentPhoneEmail)) {
        // It's an email address
        maskedValue = maskEmailAddress(currentPhoneEmail);
        displayText = 'הכניסו את הקוד שנשלח אליכם לכתובת המייל : ';
      } else {
        // It's a phone number
        maskedValue = maskPhoneNumber(currentPhoneEmail);
        displayText = 'הכניסו את הקוד שנשלח אליכם לטלפון הנייד : ';
      }
      if (isRegistrationOTP) {
        // Registration OTP
        $otpDescription.text(displayText + maskedValue);
      } else {
        // Login OTP
        $otpDescription.text(displayText + maskedValue);
      }
    } else {
      // Fallback if no phone/email
      if (isRegistrationOTP) {
        $otpDescription.text('על מנת להשלים את ההרשמה יש להזין את הקוד שקיבלת לנייד');
      } else {
        $otpDescription.text('נא הכנס את הקוד שקיבלת ע״מ להתחבר למערכת');
      }
    }
  }

  // =====================
  // Resend Countdown
  // =====================

  function startResendCountdown() {
    var seconds = 60;
    $linkResend.prop('disabled', true);
    $resendTimer.text('(' + seconds + ')').show();
    if (resendCountdown) {
      clearInterval(resendCountdown);
    }
    resendCountdown = setInterval(function () {
      seconds--;
      $resendTimer.text('(' + seconds + ')');
      if (seconds <= 0) {
        clearInterval(resendCountdown);
        $linkResend.prop('disabled', false);
        $resendTimer.hide();
      }
    }, 1000);
  }

  // =====================
  // API Calls (Placeholders)
  // =====================

  function sendOTP(phoneEmail) {
    // A resend runs while the code screen is showing, so its errors belong there
    var $sendError = $stepVerify.hasClass('active') ? $otpError : $inputError;
    showLoading();
    var recaptchaPromise = typeof window.moveoExecuteRecaptcha === 'function' ? window.moveoExecuteRecaptcha('send_otp') : Promise.resolve('');
    recaptchaPromise.then(function (recaptchaToken) {
      $.ajax({
        url: authModalVars.ajaxurl,
        type: 'POST',
        data: {
          action: 'sf_send_otp',
          phone_email: phoneEmail,
          user_type: currentUserType,
          nonce: authModalVars.nonce,
          recaptcha_token: recaptchaToken
        },
        success: function success(response) {
          hideLoading();
          if (response.success) {
            sessionToken = response.data.session_token;
            otpTransientKey = response.data.otp_transient_key || null;
            currentPhoneEmail = phoneEmail;

            // Go directly to verify step (skip success screen)
            showStep('verify');
          } else {
            showError($sendError, response.data.message || 'אירעה שגיאה, נסה שוב');
          }
        },
        error: function error() {
          hideLoading();
          showError($sendError, 'אירעה שגיאה בשליחת הקוד');
        }
      });
    });
  }
  function resendRegistrationOTP() {
    showLoading();
    var recaptchaPromise = typeof window.moveoExecuteRecaptcha === 'function' ? window.moveoExecuteRecaptcha('send_otp') : Promise.resolve('');
    recaptchaPromise.then(function (recaptchaToken) {
      $.ajax({
        url: authModalVars.ajaxurl,
        type: 'POST',
        data: {
          action: 'sf_resend_otp_register',
          otp_transient_key: otpTransientKey,
          nonce: authModalVars.nonce,
          recaptcha_token: recaptchaToken
        },
        success: function success(response) {
          hideLoading();
          if (response.success) {
            showStep('verify'); // restarts the resend countdown
          } else {
            showError($otpError, response.data.message || 'אירעה שגיאה, נסה שוב');
          }
        },
        error: function error() {
          hideLoading();
          showError($otpError, 'אירעה שגיאה בשליחת הקוד');
        }
      });
    })["catch"](function () {
      // reCAPTCHA rejected upstream — the AJAX never fires, so clear the loader here
      hideLoading();
      showError($otpError, 'אירעה שגיאה בשליחת הקוד');
    });
  }
  function verifyOTP(code) {
    showLoading();
    // Lock the 6 OTP boxes while verification is in flight so the user
    // can't keep typing into them mid-request. Re-enabled below on any
    // failure path so they can correct the code.
    $otpInputs.prop('disabled', true);
    var reenableOtpInputs = function reenableOtpInputs() {
      $otpInputs.prop('disabled', false);
    };

    // Determine if this is for registration or login based on transient key
    var isRegistration = otpTransientKey && otpTransientKey.indexOf('auth_register_otp_') !== -1;
    var action = isRegistration ? 'sf_verify_otp_register' : 'sf_verify_otp';
    var recaptchaAction = isRegistration ? 'verify_otp_register' : 'verify_otp';
    var recaptchaPromise = typeof window.moveoExecuteRecaptcha === 'function' ? window.moveoExecuteRecaptcha(recaptchaAction) : Promise.resolve('');
    recaptchaPromise.then(function (recaptchaToken) {
      $.ajax({
        url: authModalVars.ajaxurl,
        type: 'POST',
        // Bounded timeout so a hung mobile connection can't lock the
        // in-flight flag forever — jQuery aborts after 30s and fires
        // error → complete, restoring the form for a retry.
        timeout: 30000,
        data: {
          action: action,
          code: code,
          campaign_id: isRegistration ? '' : campaignId,
          // campaign sign-in; '' on regular visits
          session_token: sessionToken,
          phone_email: currentPhoneEmail,
          otp_transient_key: otpTransientKey,
          nonce: authModalVars.nonce,
          recaptcha_token: recaptchaToken
        },
        success: function success(response) {
          if (response.success) {
            if (isRegistration || isRegistrationOTP) {
              // Registration OTP verified - show success screen immediately (no wait for refreshAuthVars)
              isRegistrationOTP = false; // Reset flag
              reloadOnClose = true; // the user is logged in now; the page catches up when the modal closes
              showStep('register-success');
              refreshAuthVars(); // Update auth vars in background for later (e.g. My Account link)
            } else {
              // Login successful
              onLoginSuccess(response.data);
            }
          } else {
            showError($otpError, response.data.message || 'קוד שגוי, נסה שוב');
            $otpInputs.addClass('error');
          }
        },
        error: function error() {
          showError($otpError, 'אירעה שגיאה באימות הקוד');
        },
        complete: function complete() {
          // Always-fires cleanup (success, error, timeout, abort) — the
          // single place that releases the in-flight lock so a stalled
          // request can never leave the verify form permanently disabled.
          otpVerifyInFlight = false;
          hideLoading();
          // Re-enable unconditionally so the disabled state can't leak
          // past a successful verify if the modal is reopened without
          // hitting clearOTP() (e.g. wishlist-merge skips refresh).
          reenableOtpInputs();
        }
      });
    })["catch"](function () {
      // reCAPTCHA rejected upstream — the AJAX (and its `complete`)
      // never fires, so clear the lock manually here.
      otpVerifyInFlight = false;
      hideLoading();
      reenableOtpInputs();
      showError($otpError, 'אירעה שגיאה באימות הקוד');
    });
  }
  function loginWithPassword(email, password, remember) {
    showLoading();
    var recaptchaPromise = typeof window.moveoExecuteRecaptcha === 'function' ? window.moveoExecuteRecaptcha('login_password') : Promise.resolve('');
    recaptchaPromise.then(function (recaptchaToken) {
      $.ajax({
        url: authModalVars.ajaxurl,
        type: 'POST',
        data: {
          action: 'sf_login_password',
          email: email,
          password: password,
          remember: remember ? 1 : 0,
          user_type: currentUserType,
          campaign_id: campaignId,
          // campaign sign-in; '' on regular visits
          nonce: authModalVars.nonce,
          recaptcha_token: recaptchaToken
        },
        success: function success(response) {
          hideLoading();
          if (response.success) {
            // Login successful - close modal immediately for email/password login
            // Refresh auth vars after successful login to update login status and nonce
            refreshAuthVars(function () {
              // Trigger custom event for other components (like wishlist) to listen to
              $(document).trigger('auth:login:success', [response.data]);

              // Close modal immediately without showing success state
              closeAuthModal();

              // Check if wishlist has items to merge (if so, skip refresh - wishlist will handle it)
              var shouldRefresh = true;
              try {
                var wishlistItems = localStorage.getItem('tambour_wishlist_items');
                if (wishlistItems) {
                  var items = JSON.parse(wishlistItems);
                  if (items && items.length > 0) {
                    // Wishlist has items to merge - skip refresh, wishlist will handle it
                    shouldRefresh = false;
                  }
                }
              } catch (e) {
                // If localStorage check fails, proceed with refresh
              }

              // Only refresh if wishlist is not handling the merge
              if (shouldRefresh) {
                // Start smooth page refresh transition
                setTimeout(function () {
                  // Create full-page fade overlay for smooth transition
                  var $fadeOverlay = $('<div>').addClass('page-refresh-overlay');
                  $('body').append($fadeOverlay);

                  // Fade out the entire page content smoothly
                  $('body').addClass('page-refreshing');

                  // After fade-out animation completes, refresh the page
                  setTimeout(function () {
                    // Refresh the page to update all user-specific content (wishlist drawer, etc.)
                    window.location.reload();
                  }, 500); // Give enough time for smooth fade
                }, 100); // Small delay to ensure modal is closed
              }
            });
          } else {
            // Show error - try to determine which field has the issue
            var errorMsg = response.data.message || 'מייל או סיסמה שגויים';
            // If error mentions email, show on email field, otherwise on password
            if (errorMsg.toLowerCase().indexOf('מייל') !== -1 || errorMsg.toLowerCase().indexOf('email') !== -1) {
              showError($emailError, errorMsg);
              $emailInput.addClass('error').attr('aria-invalid', 'true').focus();
            } else {
              showError($passwordError, errorMsg);
              $passwordInput.addClass('error').attr('aria-invalid', 'true').focus();
            }
          }
        },
        error: function error() {
          hideLoading();
          showError($passwordError, 'אירעה שגיאה בהתחברות');
          $passwordInput.addClass('error').attr('aria-invalid', 'true');
        }
      });
    });
  }
  function registerUser(name, firstName, lastName, email, phone, password, isStudent, userType, companyData, privacyConsent, marketingConsent) {
    showLoading();

    // All frontend signups get 'customer' role
    // But user_type distinguishes: 'private' or 'professional' (from tab selection)
    var userRole = 'customer';

    // Prepare data object
    var data = {
      action: 'sf_register',
      first_name: firstName,
      last_name: lastName,
      full_name: name,
      email: email,
      phone: normalizeIsraeliPhone(phone),
      password: password,
      is_student: isStudent ? '1' : '0',
      user_type: userType,
      // 'private' or 'professional' (from tab selection)
      user_role: userRole,
      // Always 'customer' for WooCommerce
      privacy_consent: privacyConsent ? '1' : '0',
      campaign_id: $('#auth-register-campaign-id').val() || '',
      // campaign sign-up; '' on regular visits
      marketing_consent: marketingConsent ? '1' : '0',
      nonce: authModalVars.nonce
    };

    // Add company data if provided (professional user or customer)
    if (companyData) {
      data.company_name = companyData.company_name || '';
      data.company_id = companyData.company_id || '';
      data.office_phone = companyData.office_phone || '';
      data.company_field = companyData.company_field || '';
      data.role = companyData.role || '';
      data.city = companyData.city || '';
      data.street = companyData.street || '';
      data.house = companyData.house || '';
      data.apartment = companyData.apartment || '';
      data.zipcode = companyData.zipcode || '';
    }
    var recaptchaPromise = typeof window.moveoExecuteRecaptcha === 'function' ? window.moveoExecuteRecaptcha('register') : Promise.resolve('');
    recaptchaPromise.then(function (recaptchaToken) {
      data.recaptcha_token = recaptchaToken;
      $.ajax({
        url: authModalVars.ajaxurl,
        type: 'POST',
        data: data,
        success: function success(response) {
          hideLoading();
          if (response.success) {
            // Check if OTP verification is required
            if (response.data.requires_otp) {
              // Store OTP data and show OTP verification step
              currentPhoneEmail = response.data.sent_to || normalizeIsraeliPhone(phone) || email;
              sessionToken = response.data.session_token;
              otpTransientKey = response.data.otp_transient_key || null;
              isRegistrationOTP = true; // Mark as registration OTP

              // Clear OTP inputs
              clearOTP();

              // Show OTP step and sync tab to "OTP" so tab label matches body (not "password")
              switchUserType('professional');
              showStep('verify');
            } else {
              // Registration successful without OTP (legacy flow) - show success immediately
              currentPhoneEmail = phone || email;
              sessionToken = response.data.session_token;
              otpTransientKey = response.data.otp_transient_key || null;
              showStep('register-success');
              refreshAuthVars();
            }
          } else {
            // Handle server-side validation errors
            var errorMsg = response.data.message || 'אירעה שגיאה בהרשמה';

            // Define which fields belong to which step
            var step1Fields = ['firstname', 'lastname', 'phone', 'email', 'password', 'first_name', 'last_name'];
            var step2Fields = ['company-name', 'company-id', 'office-phone', 'company-field', 'role', 'city', 'street', 'house', 'apartment', 'zipcode', 'company_name', 'company_id', 'office_phone', 'company_field', 'role_at_company'];
            var hasStep1Error = false;
            var hasStep2Error = false;

            // Try to parse field-specific errors from response
            if (response.data.errors && _typeof(response.data.errors) === 'object') {
              // Server returned field-specific errors
              Object.keys(response.data.errors).forEach(function (field) {
                // Convert server field names (with underscores) to our field names (with hyphens)
                var fieldName = field.replace(/_/g, '-');
                showRegisterFieldError(fieldName, response.data.errors[field]);

                // Check which step this field belongs to
                if (step1Fields.indexOf(fieldName) !== -1 || step1Fields.indexOf(field) !== -1) {
                  hasStep1Error = true;
                } else if (step2Fields.indexOf(fieldName) !== -1 || step2Fields.indexOf(field) !== -1) {
                  hasStep2Error = true;
                }
              });
            } else if (response.data.code === 'invalid_email') {
              showRegisterFieldError('email', errorMsg);
              hasStep1Error = true;
            } else if (response.data.code === 'invalid_office_phone') {
              showRegisterFieldError('office-phone', errorMsg);
              hasStep2Error = true;
            } else if (response.data.code === 'invalid_company_id') {
              showRegisterFieldError('company-id', errorMsg);
              hasStep2Error = true;
            } else {
              // General error - try to determine field from error message
              var lowerMsg = errorMsg.toLowerCase();
              var targetField = 'firstname'; // default

              if (lowerMsg.indexOf('מייל') !== -1 || lowerMsg.indexOf('email') !== -1) {
                targetField = 'email';
                hasStep1Error = true;
              } else if (lowerMsg.indexOf('משרד') !== -1 || lowerMsg.indexOf('office') !== -1) {
                targetField = 'office-phone';
                hasStep2Error = true;
              } else if (lowerMsg.indexOf('טלפון') !== -1 || lowerMsg.indexOf('phone') !== -1) {
                targetField = 'phone';
                hasStep1Error = true;
              } else if (lowerMsg.indexOf('סיסמה') !== -1 || lowerMsg.indexOf('password') !== -1) {
                targetField = 'password';
                hasStep1Error = true;
              } else if (lowerMsg.indexOf('שם פרטי') !== -1 || lowerMsg.indexOf('first') !== -1) {
                targetField = 'firstname';
                hasStep1Error = true;
              } else if (lowerMsg.indexOf('שם משפחה') !== -1 || lowerMsg.indexOf('last') !== -1) {
                targetField = 'lastname';
                hasStep1Error = true;
              } else if (lowerMsg.indexOf('ח.פ') !== -1 || lowerMsg.indexOf('company') !== -1) {
                targetField = 'company-id';
                hasStep2Error = true;
              }
              showRegisterFieldError(targetField, errorMsg);
            }

            // If there's a step 1 error and we're on step 2, show error on step 2 first, then switch to step 1
            // Check if we're currently showing step 2 (either by variable or by UI state)
            var isCurrentlyOnStep2 = registerStep === 2 || $registerStep2.is(':visible');
            if (hasStep1Error && isCurrentlyOnStep2 && registerUserType === 'professional') {
              // Show general error message on step 2 (where the user is submitting)
              var $generalError = $('#auth-register-general-error');
              var $generalErrorMessage = $('#auth-register-error-general-message');

              // Get the error message to display
              var displayErrorMsg = errorMsg;
              if (response.data.errors && _typeof(response.data.errors) === 'object') {
                // If there are multiple errors, show the first one
                var firstErrorField = Object.keys(response.data.errors)[0];
                displayErrorMsg = response.data.errors[firstErrorField];
              }

              // Show the general error message on step 2
              $generalErrorMessage.text(displayErrorMsg);
              $generalError.show();

              // Scroll to show the error message
              setTimeout(function () {
                $generalError[0].scrollIntoView({
                  behavior: 'smooth',
                  block: 'nearest'
                });
              }, 50);

              // After showing the error on step 2, switch to step 1 to show field-specific error
              setTimeout(function () {
                registerStep = 1;
                updateRegisterUI();

                // Hide the general error message when switching to step 1
                $generalError.hide();

                // After UI updates, ensure errors are still visible and scroll to them
                setTimeout(function () {
                  // Find the first field with an error in step 1
                  var $step1Fields = $registerStep1.find('.auth-form-input.error');
                  if ($step1Fields.length > 0) {
                    var $firstErrorField = $step1Fields.first();
                    // Scroll the modal content to show the error
                    var $modalContent = $('.auth-modal-content');
                    if ($modalContent.length) {
                      var fieldTop = $firstErrorField.offset().top;
                      var modalTop = $modalContent.offset().top;
                      var scrollPosition = $modalContent.scrollTop() + (fieldTop - modalTop - 50);
                      $modalContent.animate({
                        scrollTop: scrollPosition
                      }, 300);
                    }
                    // Focus the field
                    $firstErrorField.focus();
                  } else {
                    // Fallback: scroll to top of step 1
                    $registerStep1[0].scrollIntoView({
                      behavior: 'smooth',
                      block: 'start'
                    });
                  }
                }, 150);
              }, 1500); // Show error on step 2 for 1.5 seconds before switching
            } else {
              // If we're not on step 2, or it's not a step 1 error, hide the general error
              $('#auth-register-general-error').hide();
            }
          }
        },
        error: function error() {
          hideLoading();
          showError($registerError, 'אירעה שגיאה בהרשמה');
        }
      });
    });
  }
  function onLoginSuccess(data) {
    // Show success state briefly before refreshing page
    // Hide the verify step and show a success indicator
    $stepVerify.removeClass('active');

    // Add a success class to the modal for visual feedback
    $modal.addClass('login-success');

    // Refresh auth vars after successful login to update login status and nonce
    refreshAuthVars(function () {
      // Trigger custom event for other components (like wishlist) to listen to
      $(document).trigger('auth:login:success', [data]);

      // Check if wishlist has items to merge (if so, skip refresh - wishlist will handle it)
      var shouldRefresh = true;
      try {
        var wishlistItems = localStorage.getItem('tambour_wishlist_items');
        if (wishlistItems) {
          var items = JSON.parse(wishlistItems);
          if (items && items.length > 0) {
            // Wishlist has items to merge - skip refresh, wishlist will handle it
            shouldRefresh = false;
            // Close modal without refresh
            setTimeout(function () {
              $modal.removeClass('login-success');
              $modal.addClass('fade-out');
              setTimeout(function () {
                closeAuthModal();
              }, 300);
            }, 800);
          }
        }
      } catch (e) {
        // If localStorage check fails, proceed with refresh
      }

      // Only refresh if wishlist is not handling the merge
      if (shouldRefresh) {
        // Wait a moment to show the success state, then start smooth fade-out
        setTimeout(function () {
          // Create full-page fade overlay for smooth transition
          var $fadeOverlay = $('<div>').addClass('page-refresh-overlay');
          $('body').append($fadeOverlay);

          // Fade out the modal
          $modal.removeClass('login-success');
          $modal.addClass('fade-out');

          // Fade out the entire page content smoothly
          $('body').addClass('page-refreshing');

          // After fade-out animation completes, refresh the page
          setTimeout(function () {
            // Refresh the page to update all user-specific content (wishlist drawer, etc.)
            window.location.reload();
          }, 500); // Give enough time for smooth fade
        }, 800); // Reduced from 1000ms to 800ms for faster feel
      }
    });
  }

  // =====================
  // Helpers
  // =====================

  function showLoading() {
    $loading.addClass('active');
  }
  function hideLoading() {
    $loading.removeClass('active');
  }

  // =====================
  // Error Handling - Field-Specific
  // =====================

  /**
   * Show error message for a specific field
   * @param {jQuery|string} element - jQuery element or field ID
   * @param {string} message - Error message to display
   */
  function showError($element, message) {
    if (typeof $element === 'string') {
      $element = $('#' + $element);
    }
    if ($element && $element.length) {
      $element.text(message).addClass('visible');
      // Add aria attributes for accessibility
      $element.attr('role', 'alert');
      $element.attr('aria-live', 'polite');
    }
  }

  /**
   * Hide error message for a specific field
   * @param {jQuery|string} element - jQuery element or field ID
   */
  function hideError($element) {
    if (typeof $element === 'string') {
      $element = $('#' + $element);
    }
    if ($element && $element.length) {
      $element.removeClass('visible').text('');
      $element.removeAttr('role');
      $element.removeAttr('aria-live');
    }
  }

  /**
   * Show error for a registration field by field name
   * @param {string} fieldName - Name of the field (e.g., 'firstname', 'email')
   * @param {string} message - Error message
   */
  function showRegisterFieldError(fieldName, message) {
    var errorId = 'auth-register-error-' + fieldName;
    showError(errorId, message);
    // Also add error class to the input for visual feedback
    var $input = $('#auth-register-' + fieldName);
    if ($input.length) {
      $input.addClass('error');
      $input.attr('aria-invalid', 'true');
    }
  }

  /**
   * Hide error for a registration field by field name
   * @param {string} fieldName - Name of the field
   */
  function hideRegisterFieldError(fieldName) {
    var errorId = 'auth-register-error-' + fieldName;
    hideError(errorId);
    var $input = $('#auth-register-' + fieldName);
    if ($input.length) {
      $input.removeClass('error');
      $input.removeAttr('aria-invalid');
    }
  }

  /**
   * Clear all registration field errors
   */
  function clearAllRegisterErrors() {
    var fieldNames = ['firstname', 'lastname', 'phone', 'email', 'password', 'company-name', 'company-id', 'office-phone', 'company-field', 'role', 'city', 'street', 'zipcode', 'house', 'apartment'];
    fieldNames.forEach(function (fieldName) {
      hideRegisterFieldError(fieldName);
    });

    // Clear checkbox errors
    hideError('auth-register-error-privacy');
    hideError('auth-register-error-privacy-pro');
    hideError('auth-register-error-marketing');
    hideError('auth-register-error-marketing-pro');

    // Remove error classes from checkboxes
    $('#auth-register-privacy, #auth-register-privacy-pro, #auth-register-marketing, #auth-register-marketing-pro').removeClass('error').removeAttr('aria-invalid');

    // Hide general error message
    $('#auth-register-general-error').hide();
  }

  /**
   * Clear all login errors
   */
  function clearAllLoginErrors() {
    hideError($inputError);
    hideError($emailError);
    hideError($passwordError);
    hideError($otpError);
    $phoneEmailInput.removeClass('error').removeAttr('aria-invalid');
    $emailInput.removeClass('error').removeAttr('aria-invalid');
    $passwordInput.removeClass('error').removeAttr('aria-invalid');
  }
  function resetForms() {
    $formInput[0].reset();
    $formPassword[0].reset();
    $formVerify[0].reset();
    $formRegister[0].reset();
    clearOTP();
    clearAllLoginErrors();
    clearAllRegisterErrors();
    $otpInputs.removeClass('error');
    if (resendCountdown) {
      clearInterval(resendCountdown);
    }

    // Reset state
    sessionToken = null;
    otpTransientKey = null;
    currentPhoneEmail = '';
    isRegistrationOTP = false;

    // Reset to private form (password login) by default - right tab
    switchUserType('private');

    // Reset to input step
    showStep('input');
  }
  function normalizeIsraeliPhone(phone) {
    var digits = String(phone).replace(/\D/g, '');
    if (digits.indexOf('972') === 0) {
      digits = '0' + digits.slice(3);
    }
    if (digits.length === 9 && digits.charAt(0) === '5') {
      digits = '0' + digits;
    }
    return digits;
  }
  function isValidIsraeliMobile(phone) {
    var raw = String(phone || '').trim();
    // Reject formats like 052-, +972..., 972... – must enter exactly 05XXXXXXXX
    if (/[-+]/.test(raw) || /^(972|\+972)/.test(raw)) return false;
    return /^05\d{8}$/.test(raw);
  }
  function getIsraeliMobileFormatError(phone) {
    var raw = String(phone || '').trim();
    if (/^(\+972|972)/.test(raw)) return 'יש להזין מספר בפורמט ישראלי מקומי בלבד, לדוגמה: 0521234567';
    if (/-/.test(raw)) return 'אין להשתמש במקפים, לדוגמה: 0521234567';
    return 'נא להזין טלפון נייד תקין';
  }

  /** Landline / office: 0 + (2–4 or 8–9) + 7 digits — e.g. 03XXXXXXX */
  function normalizeIsraeliOfficePhone(phone) {
    var digits = String(phone).replace(/\D/g, '');
    if (digits.indexOf('972') === 0) {
      digits = '0' + digits.slice(3);
    }
    if (digits.length === 8 && /^[23489]\d{7}$/.test(digits)) {
      digits = '0' + digits;
    }
    return digits;
  }
  function isValidIsraeliOfficePhone(phone) {
    return /^0[23489]\d{7}$/.test(normalizeIsraeliOfficePhone(phone));
  }

  /** Israeli ח.פ: 9 digits, alternating 1×/2× digit sum (Luhn-style). */
  function isValidCompanyNumber(value) {
    var digits = String(value).replace(/\D/g, '');
    if (!/^\d{9}$/.test(digits)) {
      return false;
    }
    var sum = 0;
    for (var i = 0; i < 9; i++) {
      var num = Number(digits[i]);
      var factor = i % 2 === 0 ? 1 : 2;
      var result = num * factor;
      if (result > 9) {
        result -= 9;
      }
      sum += result;
    }
    return sum % 10 === 0;
  }
  function updateCompanyIdLiveValidation() {
    var raw = $('#auth-register-company-id').val();
    var rawTrim = String(raw).trim();
    var digits = rawTrim.replace(/\D/g, '');
    if (rawTrim.length === 0) {
      hideRegisterFieldError('company-id');
      return;
    }
    if (digits.length === 0) {
      showRegisterFieldError('company-id', 'נא להזין מספר ח.פ/ת.ז (ספרות בלבד)');
      return;
    }
    if (digits.length > 9) {
      showRegisterFieldError('company-id', 'מספר ח.פ/ת.ז חייב להכיל 9 ספרות');
      return;
    }
    if (digits.length < 9) {
      showRegisterFieldError('company-id', 'נא להזין 9 ספרות (מספר ח.פ/ת.ז)');
      return;
    }
    if (!isValidCompanyNumber(digits)) {
      showRegisterFieldError('company-id', 'מספר ח.פ/ת.ז אינו תקין');
    } else {
      hideRegisterFieldError('company-id');
    }
  }
  function updateOfficePhoneLiveValidation() {
    var raw = $('#auth-register-office-phone').val().trim();
    if (raw.length === 0) {
      hideRegisterFieldError('office-phone');
      return;
    }
    if (!isValidIsraeliOfficePhone(raw)) {
      showRegisterFieldError('office-phone', 'נא להזין מספר טלפון קווי תקין');
    } else {
      hideRegisterFieldError('office-phone');
    }
  }
  function isValidEmail(email) {
    var s = String(email).trim();
    if (!s || s.length > 254) {
      return false;
    }
    if (/\s/.test(s) || /[\r\n]/.test(s)) {
      return false;
    }
    if ((s.match(/@/g) || []).length !== 1) {
      return false;
    }
    var parts = s.split('@');
    var local = parts[0];
    var domain = parts[1];
    if (!local || !domain || local.length > 64 || domain.length > 253) {
      return false;
    }
    if (!domain.includes('.') || domain.startsWith('.') || domain.endsWith('.')) {
      return false;
    }
    var tld = domain.slice(domain.lastIndexOf('.') + 1);
    if (tld.length < 2 || tld.length > 63) {
      return false;
    }
    if (local.startsWith('.') || local.endsWith('.') || local.includes('..')) {
      return false;
    }
    if (!/^[a-zA-Z0-9!#$%&'*+\/=?^_`{|}~.-]+$/.test(local)) {
      return false;
    }
    var labels = domain.split('.');
    for (var i = 0; i < labels.length; i++) {
      var lab = labels[i];
      if (!lab || lab.length > 63) {
        return false;
      }
      if (lab.startsWith('-') || lab.endsWith('-')) {
        return false;
      }
      if (!/^[a-zA-Z0-9-]+$/.test(lab)) {
        return false;
      }
    }
    return true;
  }
  function updateRegisterEmailLiveValidation() {
    var s = $('#auth-register-email').val().trim();
    if (s.length === 0) {
      hideRegisterFieldError('email');
      return;
    }
    if (!isValidEmail(s)) {
      showRegisterFieldError('email', 'נא להזין מייל תקין');
    } else {
      hideRegisterFieldError('email');
    }
  }
  function isValidPhone(phone) {
    return isValidIsraeliMobile(phone);
  }
  function isValidPhoneOrEmail(value) {
    return isValidEmail(value) || isValidPhone(value);
  }

  // =====================
  // Google Places Autocomplete (using new PlaceAutocompleteElement API)
  // =====================

  var cityAutocompleteElement = null;
  var streetAutocompleteElement = null;
  function initGooglePlacesAutocomplete() {
    return _initGooglePlacesAutocomplete.apply(this, arguments);
  }
  /**
   * Initialize using new PlaceAutocompleteElement API
   * Same logic as edit-address-form: show only city (not "city, country") and only street (not "street, city, country").
   */
  function _initGooglePlacesAutocomplete() {
    _initGooglePlacesAutocomplete = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee6() {
      var apiKey, hasImportLibrary, i, placesLibrary, _t2, _t3;
      return _regenerator().w(function (_context6) {
        while (1) switch (_context6.p = _context6.n) {
          case 0:
            if (!(typeof google === 'undefined' || typeof google.maps === 'undefined')) {
              _context6.n = 1;
              break;
            }
            return _context6.a(2, false);
          case 1:
            // Get API key from global variable (set by PHP)
            apiKey = window.googleMapsApiKey || '';
            if (apiKey) {
              _context6.n = 2;
              break;
            }
            return _context6.a(2, false);
          case 2:
            // Wait for importLibrary to be available
            hasImportLibrary = typeof google.maps.importLibrary === 'function';
            if (hasImportLibrary) {
              _context6.n = 6;
              break;
            }
            i = 0;
          case 3:
            if (!(i < 30)) {
              _context6.n = 6;
              break;
            }
            _context6.n = 4;
            return new Promise(function (resolve) {
              return setTimeout(resolve, 100);
            });
          case 4:
            if (!(typeof google.maps.importLibrary === 'function')) {
              _context6.n = 5;
              break;
            }
            hasImportLibrary = true;
            return _context6.a(3, 6);
          case 5:
            i++;
            _context6.n = 3;
            break;
          case 6:
            if (!hasImportLibrary) {
              _context6.n = 12;
              break;
            }
            _context6.p = 7;
            _context6.n = 8;
            return google.maps.importLibrary('places');
          case 8:
            placesLibrary = _context6.v;
            if (!(!placesLibrary || !placesLibrary.PlaceAutocompleteElement)) {
              _context6.n = 9;
              break;
            }
            return _context6.a(2, false);
          case 9:
            _context6.n = 10;
            return initPlaceAutocompleteElementNew(placesLibrary.PlaceAutocompleteElement);
          case 10:
            return _context6.a(2, _context6.v);
          case 11:
            _context6.p = 11;
            _t2 = _context6.v;
          case 12:
            if (!(typeof google.maps.places !== 'undefined' && typeof google.maps.places.PlaceAutocompleteElement !== 'undefined')) {
              _context6.n = 16;
              break;
            }
            _context6.p = 13;
            _context6.n = 14;
            return initPlaceAutocompleteElementNew(google.maps.places.PlaceAutocompleteElement);
          case 14:
            return _context6.a(2, _context6.v);
          case 15:
            _context6.p = 15;
            _t3 = _context6.v;
          case 16:
            return _context6.a(2, false);
        }
      }, _callee6, null, [[13, 15], [7, 11]]);
    }));
    return _initGooglePlacesAutocomplete.apply(this, arguments);
  }
  function initPlaceAutocompleteElementNew(_x3) {
    return _initPlaceAutocompleteElementNew.apply(this, arguments);
  }
  /**
   * Initialize using legacy Autocomplete API (fallback)
   */
  function _initPlaceAutocompleteElementNew() {
    _initPlaceAutocompleteElementNew = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee0(PlaceAutocompleteElement) {
      var normalizeRegisterCityKey, clearRegisterSelectedCity, addRegisterCityKeysFromComponents, addRegisterCityKeysInLanguage, registerCityKeyMatches, registerPlaceInsideSelectedCity, registerStreetPlaceBelongsToCity, setRegisterStreetEnabled, getIsraelLatLngBounds, resetStreetSearchToIsraelWide, applyStreetLocationRestrictionFromCityPlace, bindCityClearsStreetScope, getPrimaryText, getInternalInput, suppressGoogleFocusRing, forceDisplayValue, bindDisplayEnforcer, bindClearButtonOnFocus, bindRegisterStreetConfirmationTracking, bindScrollToTopOnAutocompleteOpen, bindAutoFocusInternalInput, cityInput, streetInput, zipcodeInput, STREET_DISABLED_PLACEHOLDER_HE, registerStreetOriginalPlaceholder, registerStreetInputRequired, registerSelectedCityKeys, registerSelectedCityKeysComplete, registerSelectedCityBounds, initializedCount, cityInputId, cityInputName, cityInputClass, cityInputPlaceholder, cityInputRequired, cityInputParent, streetInputId, streetInputName, streetInputClass, streetInputPlaceholder, streetInputRequired, streetInputParent, _t6;
      return _regenerator().w(function (_context0) {
        while (1) switch (_context0.p = _context0.n) {
          case 0:
            _context0.p = 0;
            normalizeRegisterCityKey = function normalizeRegisterCityKey(name) {
              if (name == null || name === '') return '';
              return String(name).trim().toLowerCase().replace(/\s+/g, ' ');
            }; // Every spelling Google may use for the city the user picked. Street places come back
            // with their city transliterated to English ("Tel Aviv-Yafo") even though the Places
            // API is loaded with language=he and the city picker returns Hebrew ("תל אביב-יפו"),
            // so holding a single key rejected every street in the list.
            clearRegisterSelectedCity = function clearRegisterSelectedCity() {
              registerSelectedCityKeys = new Set();
              registerSelectedCityKeysComplete = false;
              registerSelectedCityBounds = null;
            };
            /** Returns whether these components added a spelling the set did not already hold. */
            addRegisterCityKeysFromComponents = function addRegisterCityKeysFromComponents(addressComponents) {
              if (!Array.isArray(addressComponents)) return false;
              var cityTypes = ['locality', 'postal_town'];
              var before = registerSelectedCityKeys.size;
              var _loop2 = function _loop2() {
                  var component = addressComponents[i];
                  if (!component || !component.types) return 0; // continue
                  if (!cityTypes.some(function (type) {
                    return component.types.includes(type);
                  })) return 0; // continue
                  var longKey = normalizeRegisterCityKey(component.longText);
                  var shortKey = normalizeRegisterCityKey(component.shortText);
                  if (longKey) registerSelectedCityKeys.add(longKey);
                  if (shortKey) registerSelectedCityKeys.add(shortKey);
                },
                _ret2;
              for (var i = 0; i < addressComponents.length; i++) {
                _ret2 = _loop2();
                if (_ret2 === 0) continue;
              }
              return registerSelectedCityKeys.size > before;
            };
            /**
             * Re-read the chosen city in another language so transliterated streets still match.
             * Resolves true only once a spelling we did not already hold is in: the lookup
             * outlives the selection that started it, so a city picked meanwhile must not
             * inherit the previous one's names.
             * clearRegisterSelectedCity() hands out a fresh Set per selection, which is the token.
             */
            addRegisterCityKeysInLanguage = /*#__PURE__*/function () {
              var _ref4 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee7(placeId, language) {
                var selection, placesLibrary, translated;
                return _regenerator().w(function (_context7) {
                  while (1) switch (_context7.n) {
                    case 0:
                      if (!(!placeId || typeof google === 'undefined' || !google.maps)) {
                        _context7.n = 1;
                        break;
                      }
                      return _context7.a(2, false);
                    case 1:
                      selection = registerSelectedCityKeys;
                      _context7.n = 2;
                      return google.maps.importLibrary('places');
                    case 2:
                      placesLibrary = _context7.v;
                      if (!(!placesLibrary || !placesLibrary.Place)) {
                        _context7.n = 3;
                        break;
                      }
                      return _context7.a(2, false);
                    case 3:
                      translated = new placesLibrary.Place({
                        id: placeId,
                        requestedLanguage: language
                      });
                      _context7.n = 4;
                      return translated.fetchFields({
                        fields: ['addressComponents']
                      });
                    case 4:
                      if (!(selection !== registerSelectedCityKeys)) {
                        _context7.n = 5;
                        break;
                      }
                      return _context7.a(2, false);
                    case 5:
                      return _context7.a(2, addRegisterCityKeysFromComponents(translated.addressComponents));
                  }
                }, _callee7);
              }));
              return function addRegisterCityKeysInLanguage(_x4, _x5) {
                return _ref4.apply(this, arguments);
              };
            }();
            registerCityKeyMatches = function registerCityKeyMatches(key) {
              if (!key) return false;
              if (registerSelectedCityKeys.has(key)) return true;
              var _iterator4 = _createForOfIteratorHelper(registerSelectedCityKeys),
                _step4;
              try {
                for (_iterator4.s(); !(_step4 = _iterator4.n()).done;) {
                  var selected = _step4.value;
                  if (!selected) continue;
                  if (key.length > 2 && selected.length > 2 && (key.indexOf(selected) !== -1 || selected.indexOf(key) !== -1)) {
                    return true;
                  }
                }
              } catch (err) {
                _iterator4.e(err);
              } finally {
                _iterator4.f();
              }
              return false;
            };
            registerPlaceInsideSelectedCity = function registerPlaceInsideSelectedCity(place) {
              if (!registerSelectedCityBounds || !place || !place.location) return false;
              try {
                return !!registerSelectedCityBounds.contains(place.location);
              } catch (e) {
                return false;
              }
            };
            /** Whether a street place corresponds to the user-selected city. */
            registerStreetPlaceBelongsToCity = function registerStreetPlaceBelongsToCity(place) {
              if (!place) return false;
              var types = ['locality', 'postal_town', 'administrative_area_level_2', 'administrative_area_level_3'];
              var keys = new Set();
              if (Array.isArray(place.addressComponents)) {
                for (var t = 0; t < types.length; t++) {
                  var v = extractAddressComponentFromNewAPI(place.addressComponents, types[t]);
                  if (v) keys.add(normalizeRegisterCityKey(v));
                }
              }
              var _iterator5 = _createForOfIteratorHelper(keys),
                _step5;
              try {
                for (_iterator5.s(); !(_step5 = _iterator5.n()).done;) {
                  var key = _step5.value;
                  if (registerCityKeyMatches(key)) return true;
                }
                // An unrecognised city name only proves the street is elsewhere once every spelling
                // is in; short of that the city bounds decide, and with neither there is nothing to
                // reject on — better to let the address through than to block every street again.
              } catch (err) {
                _iterator5.e(err);
              } finally {
                _iterator5.f();
              }
              if (keys.size > 0 && registerSelectedCityKeysComplete) return false;
              if (registerSelectedCityBounds && place.location) return registerPlaceInsideSelectedCity(place);
              return true;
            };
            setRegisterStreetEnabled = function setRegisterStreetEnabled(enabled) {
              if (!streetAutocompleteElement) return;
              registerStreetConfirmed = false;
              var host = streetAutocompleteElement;
              var internal = getInternalInput(host);
              if (enabled) {
                host.removeAttribute('disabled');
                host.style.pointerEvents = '';
                host.style.opacity = '';
                if (internal) {
                  internal.disabled = false;
                  internal.readOnly = false;
                  if (registerStreetInputRequired) {
                    internal.required = true;
                    host.setAttribute('required', '');
                  }
                  internal.placeholder = registerStreetOriginalPlaceholder;
                }
                host.setAttribute('placeholder', registerStreetOriginalPlaceholder);
                if (typeof hideRegisterFieldError === 'function') {
                  hideRegisterFieldError('street');
                }
              } else {
                clearRegisterSelectedCity();
                try {
                  host.locationRestriction = null;
                  host.locationBias = null;
                } catch (e) {}
                forceDisplayValue(host, '');
                host.removeAttribute('data-value');
                host.setAttribute('disabled', '');
                host.style.pointerEvents = 'none';
                host.style.opacity = '0.65';
                if (internal) {
                  internal.disabled = true;
                  internal.readOnly = true;
                  internal.required = false;
                  internal.removeAttribute('required');
                  internal.value = '';
                  internal.placeholder = STREET_DISABLED_PLACEHOLDER_HE;
                }
                host.removeAttribute('required');
                host.setAttribute('placeholder', STREET_DISABLED_PLACEHOLDER_HE);
                resetStreetSearchToIsraelWide();
                if (typeof hideRegisterFieldError === 'function') {
                  hideRegisterFieldError('street');
                }
              }
            };
            /** Israel bounding box — used to bias street search before a city is chosen. */
            getIsraelLatLngBounds = function getIsraelLatLngBounds() {
              return new google.maps.LatLngBounds(new google.maps.LatLng(29.49, 34.22), new google.maps.LatLng(33.33, 35.9));
            };
            resetStreetSearchToIsraelWide = function resetStreetSearchToIsraelWide() {
              if (!streetAutocompleteElement || typeof google === 'undefined' || !google.maps) return;
              try {
                streetAutocompleteElement.locationRestriction = null;
                streetAutocompleteElement.locationBias = getIsraelLatLngBounds();
              } catch (e) {}
            };
            applyStreetLocationRestrictionFromCityPlace = function applyStreetLocationRestrictionFromCityPlace(place) {
              if (!streetAutocompleteElement || !place || typeof google === 'undefined' || !google.maps) return;
              try {
                streetAutocompleteElement.locationBias = null;
                streetAutocompleteElement.locationRestriction = null;
                if (place.viewport) {
                  streetAutocompleteElement.locationRestriction = place.viewport;
                  registerSelectedCityBounds = place.viewport;
                } else if (place.location) {
                  var cityCircle = new google.maps.Circle({
                    center: place.location,
                    radius: 18000
                  });
                  streetAutocompleteElement.locationRestriction = cityCircle;
                  registerSelectedCityBounds = cityCircle.getBounds();
                } else {
                  resetStreetSearchToIsraelWide();
                }
              } catch (e) {
                resetStreetSearchToIsraelWide();
              }
            };
            bindCityClearsStreetScope = function bindCityClearsStreetScope() {
              if (!cityAutocompleteElement || !streetAutocompleteElement) return;
              setTimeout(function () {
                var internalInput = getInternalInput(cityAutocompleteElement);
                if (!internalInput || internalInput.dataset.moveoRegCityScopeBound === '1') return;
                internalInput.dataset.moveoRegCityScopeBound = '1';
                internalInput.addEventListener('input', function () {
                  if (cityAutocompleteElement._moveoHandlingSelect) return;
                  cityAutocompleteElement.removeAttribute('data-city-confirmed');
                  cityAutocompleteElement.removeAttribute('data-selected-city-key');
                  registerStreetConfirmed = false;
                  setRegisterStreetEnabled(false);
                });
              }, 200);
            };
            getPrimaryText = function getPrimaryText(value) {
              if (value == null) return '';
              return String(value).trim().split(',')[0].trim();
            };
            getInternalInput = function getInternalInput(hostEl) {
              if (!hostEl) return null;
              var sr = window.__getShadowRoot ? window.__getShadowRoot(hostEl) : hostEl.shadowRoot;
              return (sr ? sr.querySelector('input') : null) || hostEl.querySelector('input') || null;
            };
            /** Hide Google Places .focus-ring and constrain input-container height inside closed shadow root. */
            suppressGoogleFocusRing = function suppressGoogleFocusRing(hostEl) {
              if (!hostEl) return;
              var FOCUS_RING_CSS = '.focus-ring, .input-container .focus-ring { border:0 !important; opacity:0 !important; box-shadow:none !important; display:none !important; visibility:hidden !important; }' + ' .widget-container { min-height: 0 !important; }' + ' .input-container { min-height: 0 !important; height: 3.2rem !important; max-height: 3.2rem !important; display: flex !important; align-items: center !important; box-sizing: border-box !important; }' + ' .autocomplete-icon { width: 2rem !important; height: 2rem !important; min-width: 2rem !important; } .autocomplete-icon svg { width: 100% !important; height: 100% !important; }' + ' .clear-button { width: 2.4rem !important; height: 2.4rem !important; min-width: 2.4rem !important; padding: 0 !important; } .clear-button svg { width: 1.8rem !important; height: 1.8rem !important; }' + ' .dropdown, [role="listbox"] { max-height: 16rem !important; overflow-y: auto !important; } .dropdown ul, [role="listbox"] ul { max-height: inherit !important; }'
              // Mobile-only polish: typography + padding only. No ::backdrop, no dialog[open] rules,
              // no layout overrides — those are what broke desktop in fb0ca7f. We only soften how
              // Google\'s default fullscreen sheet looks; we do not try to make it inline.
              + ' @media (max-width: 768px) {' + ' .input-container {' + ' height: auto !important;' + ' max-height: none !important;' + ' min-height: 5.6rem !important;' + ' padding: 1.2rem 1.6rem !important;' + ' }' + ' .widget-container input, .input-container input {' + ' font-size: 1.6rem !important;' + ' font-family: inherit !important;' + ' direction: rtl !important;' + ' text-align: right !important;' + ' }' + ' .dropdown [role="option"], [role="listbox"] [role="option"] {' + ' padding: 1.4rem 1.6rem !important;' + ' font-size: 1.5rem !important;' + ' min-height: 5.6rem !important;' + ' align-items: center !important;' + ' border-bottom: 1px solid rgba(0,0,0,0.06) !important;' + ' direction: rtl !important;' + ' text-align: right !important;' + ' }' + ' .dropdown [role="option"]:active, .dropdown [role="option"][aria-selected="true"], [role="listbox"] [role="option"]:active, [role="listbox"] [role="option"][aria-selected="true"] {' + ' background: rgba(0,0,0,0.05) !important;' + ' }' + ' .dropdown [role="option"] svg, [role="listbox"] [role="option"] svg {' + ' width: 2rem !important;' + ' height: 2rem !important;' + ' flex-shrink: 0 !important;' + ' }' + ' }';
              function injectStyle(root) {
                if (!root || !root.appendChild) return;
                if (root.querySelector && root.querySelector('style[data-frs]')) return;
                var s = document.createElement('style');
                s.setAttribute('data-frs', '1');
                s.textContent = FOCUS_RING_CSS;
                root.appendChild(s);
              }
              function hideRingsInRoot(root) {
                if (!root || !root.querySelectorAll) return;
                injectStyle(root);
                root.querySelectorAll('.focus-ring').forEach(function (ring) {
                  ring.style.setProperty('border', '0', 'important');
                  ring.style.setProperty('opacity', '0', 'important');
                  ring.style.setProperty('display', 'none', 'important');
                  ring.style.setProperty('visibility', 'hidden', 'important');
                });
                root.querySelectorAll('*').forEach(function (el) {
                  var sr = window.__getShadowRoot ? window.__getShadowRoot(el) : el.shadowRoot;
                  if (sr) hideRingsInRoot(sr);
                });
              }
              var sr = window.__getShadowRoot ? window.__getShadowRoot(hostEl) : hostEl.shadowRoot;
              hideRingsInRoot(hostEl);
              if (sr) hideRingsInRoot(sr);
              function apply() {
                hideRingsInRoot(hostEl);
                var r = window.__getShadowRoot ? window.__getShadowRoot(hostEl) : hostEl.shadowRoot;
                if (r) hideRingsInRoot(r);
              }
              if (hostEl._moveoFocusRingObserver) {
                hostEl._moveoFocusRingObserver.disconnect();
                hostEl._moveoFocusRingObserver = null;
              }
              var observer = new MutationObserver(apply);
              hostEl._moveoFocusRingObserver = observer;
              observer.observe(hostEl, {
                childList: true,
                subtree: true
              });
              if (sr) observer.observe(sr, {
                childList: true,
                subtree: true
              });
              hostEl.addEventListener('focusin', apply, true);
              hostEl.addEventListener('focusout', apply, true);
              hostEl.addEventListener('input', apply, true);
              [0, 50, 120, 250, 500, 900].forEach(function (d) {
                setTimeout(apply, d);
              });
            };
            forceDisplayValue = function forceDisplayValue(hostEl, value) {
              if (!hostEl || value == null) return;
              var cleanValue = getPrimaryText(value);
              hostEl.setAttribute('data-value', cleanValue);
              try {
                hostEl.value = cleanValue;
              } catch (e) {}
              function applyValue() {
                var internalInput = getInternalInput(hostEl);
                if (internalInput) internalInput.value = cleanValue;
              }
              applyValue();
              setTimeout(applyValue, 0);
              setTimeout(applyValue, 50);
              setTimeout(applyValue, 150);
            };
            bindDisplayEnforcer = function bindDisplayEnforcer(hostEl) {
              if (!hostEl) return;
              function applyCleanValue() {
                if (hostEl._moveoHandlingSelect) return;
                if (hostEl._moveoApplyingClean) return;
                var internalInput = getInternalInput(hostEl);
                if (!internalInput) return;
                var val = (internalInput.value || '').trim();
                if (val === '') {
                  hostEl.removeAttribute('data-value');
                  return;
                }
                if (val.indexOf(',') !== -1) {
                  var primary = getPrimaryText(val);
                  hostEl._moveoApplyingClean = true;
                  internalInput.value = primary;
                  hostEl.setAttribute('data-value', primary);
                  setTimeout(function () {
                    hostEl._moveoApplyingClean = false;
                  }, 0);
                }
              }
              setTimeout(function () {
                var internalInput = getInternalInput(hostEl);
                if (!internalInput) return;
                internalInput.addEventListener('input', applyCleanValue);
                internalInput.addEventListener('change', applyCleanValue);
                internalInput.addEventListener('blur', applyCleanValue);
                hostEl.addEventListener('focusout', applyCleanValue);
                applyCleanValue();
              }, 120);
            };
            /** Avoid synthetic input dispatch on focus to prevent Google Places recursion. */
            bindClearButtonOnFocus = function bindClearButtonOnFocus(hostEl) {
              if (!hostEl) return;
              setTimeout(function () {
                var internalInput = getInternalInput(hostEl);
                if (!internalInput) return;
                if (internalInput.dataset.moveoClearFocusBound === '1') return;
                internalInput.dataset.moveoClearFocusBound = '1';
                internalInput.addEventListener('focus', function () {
                  var val = (internalInput.value || hostEl.getAttribute('data-value') || '').trim();
                  if (!val) return;
                  // Keep as a no-op on focus; dispatching "input" here can recurse via places.js.
                });
              }, 120);
            };
            /** On mobile, when the full-screen autocomplete opens, scroll so the user sees the top (address bar) instead of a blank zoomed view. */
            /** Clear street "confirmed" when the user types in the widget (shadow input); selection handler sets true after validation. */
            bindRegisterStreetConfirmationTracking = function bindRegisterStreetConfirmationTracking(hostEl) {
              if (!hostEl) return;
              setTimeout(function () {
                var internalInput = getInternalInput(hostEl);
                if (!internalInput || internalInput.dataset.moveoRegStreetConfirmBound === '1') return;
                internalInput.dataset.moveoRegStreetConfirmBound = '1';
                internalInput.addEventListener('input', function () {
                  if (hostEl._moveoHandlingSelect) return;
                  registerStreetConfirmed = false;
                });
              }, 120);
            };
            bindScrollToTopOnAutocompleteOpen = function bindScrollToTopOnAutocompleteOpen(hostEl) {
              if (!hostEl) return;
              function isMobile() {
                return window.innerWidth <= 768;
              }
              function scrollFullScreenToTop() {
                window.scrollTo(0, 0);
                document.documentElement.scrollTop = 0;
                document.body.scrollTop = 0;
                var sr = window.__getShadowRoot ? window.__getShadowRoot(hostEl) : hostEl.shadowRoot;
                if (sr) {
                  try {
                    sr.querySelectorAll('*').forEach(function (el) {
                      if (el.scrollTop !== undefined && el.scrollHeight > el.clientHeight) {
                        el.scrollTop = 0;
                      }
                    });
                  } catch (e) {}
                }
              }
              setTimeout(function () {
                var internalInput = getInternalInput(hostEl);
                if (!internalInput || internalInput.dataset.moveoScrollTopBound === '1') return;
                internalInput.dataset.moveoScrollTopBound = '1';
                internalInput.addEventListener('focus', function () {
                  if (!isMobile()) return;
                  setTimeout(scrollFullScreenToTop, 50);
                  requestAnimationFrame(function () {
                    setTimeout(scrollFullScreenToTop, 150);
                  });
                  setTimeout(scrollFullScreenToTop, 350);
                });
              }, 120);
            }; // When the user taps the <gmp-place-autocomplete> host, force focus into the
            // internal input so the keyboard comes up immediately and they can start typing
            // without a second tap. Google\'s component usually delegates focus on its own,
            // but in some Safari/Android timings the focus does not cross the shadow
            // boundary. We re-assert focus at a few intervals to cover the case where the
            // mobile fullscreen overlay is still mounting.
            bindAutoFocusInternalInput = function bindAutoFocusInternalInput(hostEl) {
              if (!hostEl || hostEl._moveoAutoFocusBound) return;
              hostEl._moveoAutoFocusBound = true;
              function focusInternal() {
                var internal = getInternalInput(hostEl);
                if (!internal) return;
                if (document.activeElement === internal) return;
                try {
                  internal.focus({
                    preventScroll: false
                  });
                } catch (e) {
                  internal.focus();
                }
              }
              hostEl.addEventListener('click', function () {
                setTimeout(focusInternal, 0);
                setTimeout(focusInternal, 80);
                setTimeout(focusInternal, 240);
              }, true);
            };
            cityInput = document.getElementById('auth-register-city');
            streetInput = document.getElementById('auth-register-street');
            zipcodeInput = document.getElementById('auth-register-zipcode'); // Idempotent: modal open, register step and the Maps onload each call this; a
            // second run would replace the live elements and drop what the user typed/picked.
            if (!(cityInput && cityInput.tagName === 'GMP-PLACE-AUTOCOMPLETE' && streetInput && streetInput.tagName === 'GMP-PLACE-AUTOCOMPLETE')) {
              _context0.n = 1;
              break;
            }
            return _context0.a(2, true);
          case 1:
            STREET_DISABLED_PLACEHOLDER_HE = 'בחרו עיר תחילה';
            registerStreetOriginalPlaceholder = streetInput && streetInput.placeholder ? streetInput.placeholder : 'רחוב';
            registerStreetInputRequired = !!(streetInput && streetInput.required);
            registerSelectedCityKeys = new Set(); // Stays false until the second-language spelling is in: until then a name that does not
            // match is not proof the street is somewhere else, so the city bounds decide instead.
            registerSelectedCityKeysComplete = false;
            registerSelectedCityBounds = null;
            initializedCount = 0;
            if (cityInput) {
              try {
                // Store original input attributes
                cityInputId = cityInput.id;
                cityInputName = cityInput.name;
                cityInputClass = cityInput.className;
                cityInputPlaceholder = cityInput.placeholder;
                cityInputRequired = cityInput.required;
                cityInputParent = cityInput.parentElement; // Cities in Israel only (new Places API)
                cityAutocompleteElement = new PlaceAutocompleteElement({
                  includedRegionCodes: ['il']
                });

                // Copy attributes to the new element
                cityAutocompleteElement.id = cityInputId;
                cityAutocompleteElement.name = cityInputName;
                cityAutocompleteElement.className = cityInputClass;
                cityAutocompleteElement.setAttribute('placeholder', cityInputPlaceholder);
                if (cityInputRequired) {
                  cityAutocompleteElement.setAttribute('required', '');
                }

                // Style the element to match existing inputs
                cityAutocompleteElement.style.width = '100%';
                cityAutocompleteElement.style.display = 'block';

                // Replace the existing input with PlaceAutocompleteElement
                cityInputParent.replaceChild(cityAutocompleteElement, cityInput);
                suppressGoogleFocusRing(cityAutocompleteElement);

                // Wait for the element to render, then style its internal input and inject shadow styles
                setTimeout(function () {
                  var internalInput = getInternalInput(cityAutocompleteElement);
                  if (internalInput) {
                    internalInput.id = cityInputId;
                    internalInput.name = cityInputName;
                    internalInput.className = cityInputClass;
                    internalInput.placeholder = cityInputPlaceholder;
                    if (cityInputRequired) {
                      internalInput.required = true;
                    }
                  }
                  bindDisplayEnforcer(cityAutocompleteElement);
                  bindClearButtonOnFocus(cityAutocompleteElement);
                  bindScrollToTopOnAutocompleteOpen(cityAutocompleteElement);
                  bindAutoFocusInternalInput(cityAutocompleteElement);
                }, 100);

                // Listen for place selection (gmp-select event) – show only city (never "city, country")
                cityAutocompleteElement.addEventListener('gmp-select', /*#__PURE__*/function () {
                  var _ref5 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee8(event) {
                    var placePrediction, sf, rawText, cityOnly, place, confirmKey, locality, postalCode, _t4;
                    return _regenerator().w(function (_context8) {
                      while (1) switch (_context8.p = _context8.n) {
                        case 0:
                          if (!cityAutocompleteElement._moveoHandlingSelect) {
                            _context8.n = 1;
                            break;
                          }
                          return _context8.a(2);
                        case 1:
                          cityAutocompleteElement._moveoHandlingSelect = true;
                          placePrediction = event.placePrediction;
                          if (placePrediction) {
                            _context8.n = 2;
                            break;
                          }
                          cityAutocompleteElement._moveoHandlingSelect = false;
                          return _context8.a(2);
                        case 2:
                          // Set display to city-only immediately so "city, country" never shows
                          sf = placePrediction.structuredFormat;
                          rawText = placePrediction.text && placePrediction.text.text ? placePrediction.text.text : '';
                          cityOnly = sf && sf.mainText && sf.mainText.text ? sf.mainText.text : getPrimaryText(rawText);
                          if (cityOnly) {
                            forceDisplayValue(cityAutocompleteElement, cityOnly);
                          }
                          _context8.p = 3;
                          clearRegisterSelectedCity();
                          place = placePrediction.toPlace();
                          _context8.n = 4;
                          return place.fetchFields({
                            fields: ['addressComponents', 'displayName', 'formattedAddress', 'location', 'viewport']
                          });
                        case 4:
                          confirmKey = '';
                          if (place.addressComponents) {
                            locality = extractAddressComponentFromNewAPI(place.addressComponents, 'locality');
                            if (locality) {
                              forceDisplayValue(cityAutocompleteElement, locality);
                            }
                            postalCode = extractAddressComponentFromNewAPI(place.addressComponents, 'postal_code');
                            if (postalCode && zipcodeInput) {
                              zipcodeInput.value = postalCode;
                            }
                            confirmKey = normalizeRegisterCityKey(locality || cityOnly || '');
                          } else {
                            confirmKey = normalizeRegisterCityKey(cityOnly || '');
                          }
                          applyStreetLocationRestrictionFromCityPlace(place);
                          if (confirmKey) {
                            cityAutocompleteElement.setAttribute('data-selected-city-key', confirmKey);
                            cityAutocompleteElement.setAttribute('data-city-confirmed', '1');
                            setRegisterStreetEnabled(true);
                            registerSelectedCityKeys.add(confirmKey);
                            addRegisterCityKeysFromComponents(place.addressComponents);
                            addRegisterCityKeysInLanguage(place.id, 'en').then(function (applied) {
                              if (applied) registerSelectedCityKeysComplete = true;
                            })["catch"](function () {});
                          } else {
                            cityAutocompleteElement.removeAttribute('data-selected-city-key');
                            cityAutocompleteElement.removeAttribute('data-city-confirmed');
                            setRegisterStreetEnabled(false);
                          }
                          _context8.n = 6;
                          break;
                        case 5:
                          _context8.p = 5;
                          _t4 = _context8.v;
                          cityAutocompleteElement.removeAttribute('data-selected-city-key');
                          cityAutocompleteElement.removeAttribute('data-city-confirmed');
                          setRegisterStreetEnabled(false);
                        case 6:
                          _context8.p = 6;
                          setTimeout(function () {
                            cityAutocompleteElement._moveoHandlingSelect = false;
                          }, 0);
                          return _context8.f(6);
                        case 7:
                          return _context8.a(2);
                      }
                    }, _callee8, null, [[3, 5, 6, 7]]);
                  }));
                  return function (_x6) {
                    return _ref5.apply(this, arguments);
                  };
                }());
                initializedCount++;
              } catch (error) {}
            }
            if (streetInput) {
              try {
                // Store original input attributes
                streetInputId = streetInput.id;
                streetInputName = streetInput.name;
                streetInputClass = streetInput.className;
                streetInputPlaceholder = streetInput.placeholder;
                streetInputRequired = streetInput.required;
                streetInputParent = streetInput.parentElement;
                streetAutocompleteElement = new PlaceAutocompleteElement({
                  includedRegionCodes: ['il']
                });

                // Copy attributes to the new element
                streetAutocompleteElement.id = streetInputId;
                streetAutocompleteElement.name = streetInputName;
                streetAutocompleteElement.className = streetInputClass;
                streetAutocompleteElement.setAttribute('placeholder', streetInputPlaceholder);
                if (streetInputRequired) {
                  streetAutocompleteElement.setAttribute('required', '');
                }

                // Style the element to match existing inputs
                streetAutocompleteElement.style.width = '100%';
                streetAutocompleteElement.style.display = 'block';

                // Replace the existing input with PlaceAutocompleteElement
                streetInputParent.replaceChild(streetAutocompleteElement, streetInput);
                suppressGoogleFocusRing(streetAutocompleteElement);
                setRegisterStreetEnabled(false);

                // Wait for the element to render, then style its internal input and inject shadow styles
                setTimeout(function () {
                  var internalInput = getInternalInput(streetAutocompleteElement);
                  if (internalInput) {
                    internalInput.id = streetInputId;
                    internalInput.name = streetInputName;
                    internalInput.className = streetInputClass;
                    internalInput.placeholder = streetInputPlaceholder;
                    if (streetInputRequired) {
                      internalInput.required = true;
                    }
                  }
                  bindDisplayEnforcer(streetAutocompleteElement);
                  bindClearButtonOnFocus(streetAutocompleteElement);
                  bindScrollToTopOnAutocompleteOpen(streetAutocompleteElement);
                  bindRegisterStreetConfirmationTracking(streetAutocompleteElement);
                  bindAutoFocusInternalInput(streetAutocompleteElement);
                }, 100);

                // Listen for place selection (gmp-select event) – show only street (never "street, city, country")
                streetAutocompleteElement.addEventListener('gmp-select', /*#__PURE__*/function () {
                  var _ref6 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee9(event) {
                    var selectedKey, confirmed, placePrediction, sf, rawText, streetOnly, place, judgeable, streetName, streetNumber, city, postalCode, houseInput, cityInputElement, _t5;
                    return _regenerator().w(function (_context9) {
                      while (1) switch (_context9.p = _context9.n) {
                        case 0:
                          selectedKey = cityAutocompleteElement && cityAutocompleteElement.getAttribute('data-selected-city-key');
                          confirmed = cityAutocompleteElement && cityAutocompleteElement.getAttribute('data-city-confirmed') === '1';
                          if (!(!confirmed || !selectedKey)) {
                            _context9.n = 1;
                            break;
                          }
                          registerStreetConfirmed = false;
                          return _context9.a(2);
                        case 1:
                          if (!streetAutocompleteElement._moveoHandlingSelect) {
                            _context9.n = 2;
                            break;
                          }
                          return _context9.a(2);
                        case 2:
                          streetAutocompleteElement._moveoHandlingSelect = true;
                          registerStreetConfirmed = false;
                          placePrediction = event.placePrediction;
                          if (placePrediction) {
                            _context9.n = 3;
                            break;
                          }
                          streetAutocompleteElement._moveoHandlingSelect = false;
                          return _context9.a(2);
                        case 3:
                          // Set display to street-only immediately so full address never shows
                          sf = placePrediction.structuredFormat;
                          rawText = placePrediction.text && placePrediction.text.text ? placePrediction.text.text : '';
                          streetOnly = sf && sf.mainText && sf.mainText.text ? sf.mainText.text : getPrimaryText(rawText);
                          if (streetOnly) {
                            forceDisplayValue(streetAutocompleteElement, streetOnly);
                          }
                          _context9.p = 4;
                          place = placePrediction.toPlace();
                          _context9.n = 5;
                          return place.fetchFields({
                            fields: ['addressComponents', 'displayName', 'formattedAddress', 'location']
                          });
                        case 5:
                          judgeable = !!(place.addressComponents || place.location);
                          if (!(judgeable && !registerStreetPlaceBelongsToCity(place))) {
                            _context9.n = 6;
                            break;
                          }
                          registerStreetConfirmed = false;
                          forceDisplayValue(streetAutocompleteElement, '');
                          streetAutocompleteElement.removeAttribute('data-value');
                          showRegisterFieldError('street', 'נא לבחור רחוב הנמצא בעיר שבחרתם.');
                          return _context9.a(2);
                        case 6:
                          hideRegisterFieldError('street');
                          registerStreetConfirmed = !!place.addressComponents;
                          if (place.addressComponents) {
                            streetName = extractAddressComponentFromNewAPI(place.addressComponents, 'route');
                            streetNumber = extractAddressComponentFromNewAPI(place.addressComponents, 'street_number');
                            city = extractAddressComponentFromNewAPI(place.addressComponents, 'locality');
                            postalCode = extractAddressComponentFromNewAPI(place.addressComponents, 'postal_code'); // route comes back transliterated for most Israeli streets
                            // ("Dizengoff Street"), while streetOnly is the label the user
                            // actually picked from the list, already in their language.
                            if (!streetOnly && streetName) {
                              forceDisplayValue(streetAutocompleteElement, streetName);
                            }
                            if (streetNumber) {
                              houseInput = document.getElementById('auth-register-house');
                              if (houseInput && !houseInput.value) {
                                houseInput.value = streetNumber;
                              }
                            }
                            if (city) {
                              cityInputElement = cityAutocompleteElement ? getInternalInput(cityAutocompleteElement) : null;
                              if (cityInputElement && !cityInputElement.value) {
                                cityInputElement.value = city;
                              }
                            }
                            if (postalCode && zipcodeInput) {
                              zipcodeInput.value = postalCode;
                            }
                          }
                          _context9.n = 8;
                          break;
                        case 7:
                          _context9.p = 7;
                          _t5 = _context9.v;
                          registerStreetConfirmed = false;
                        case 8:
                          _context9.p = 8;
                          setTimeout(function () {
                            streetAutocompleteElement._moveoHandlingSelect = false;
                          }, 0);
                          return _context9.f(8);
                        case 9:
                          return _context9.a(2);
                      }
                    }, _callee9, null, [[4, 7, 8, 9]]);
                  }));
                  return function (_x7) {
                    return _ref6.apply(this, arguments);
                  };
                }());
                initializedCount++;
              } catch (error) {}
            }
            if (!(initializedCount > 0)) {
              _context0.n = 2;
              break;
            }
            bindCityClearsStreetScope();
            return _context0.a(2, true);
          case 2:
            return _context0.a(2, false);
          case 3:
            _context0.n = 5;
            break;
          case 4:
            _context0.p = 4;
            _t6 = _context0.v;
            return _context0.a(2, false);
          case 5:
            return _context0.a(2);
        }
      }, _callee0, null, [[0, 4]]);
    }));
    return _initPlaceAutocompleteElementNew.apply(this, arguments);
  }
  function initPlaceAutocompleteLegacy() {
    try {
      var normalizeRegisterCityKeyLegacy = function normalizeRegisterCityKeyLegacy(name) {
        if (name == null || name === '') return '';
        return String(name).trim().toLowerCase().replace(/\s+/g, ' ');
      }; // The legacy picker hits the same transliteration mismatch as the new one, and it
      // cannot re-request the city in another language, so an unfamiliar spelling is settled
      // by the bounds the street search is already restricted to.
      var clearLegacyRegisterSelectedCity = function clearLegacyRegisterSelectedCity() {
        legacyRegisterCityKeys = new Set();
        legacyRegisterCityBounds = null;
      };
      var addLegacyRegisterCityKeys = function addLegacyRegisterCityKeys(address_components) {
        if (!address_components) return;
        var cityTypes = ['locality', 'postal_town'];
        var _loop = function _loop() {
            var component = address_components[i];
            if (!component || !component.types) return 0; // continue
            if (!cityTypes.some(function (type) {
              return component.types.indexOf(type) !== -1;
            })) return 0; // continue
            var longKey = normalizeRegisterCityKeyLegacy(component.long_name);
            var shortKey = normalizeRegisterCityKeyLegacy(component.short_name);
            if (longKey) legacyRegisterCityKeys.add(longKey);
            if (shortKey) legacyRegisterCityKeys.add(shortKey);
          },
          _ret;
        for (var i = 0; i < address_components.length; i++) {
          _ret = _loop();
          if (_ret === 0) continue;
        }
      };
      var legacyRegisterCityKeyMatches = function legacyRegisterCityKeyMatches(key) {
        if (!key) return false;
        if (legacyRegisterCityKeys.has(key)) return true;
        var _iterator = _createForOfIteratorHelper(legacyRegisterCityKeys),
          _step;
        try {
          for (_iterator.s(); !(_step = _iterator.n()).done;) {
            var selected = _step.value;
            if (!selected) continue;
            if (key.length > 2 && selected.length > 2 && (key.indexOf(selected) !== -1 || selected.indexOf(key) !== -1)) {
              return true;
            }
          }
        } catch (err) {
          _iterator.e(err);
        } finally {
          _iterator.f();
        }
        return false;
      };
      var registerStreetPlaceBelongsToCityLegacy = function registerStreetPlaceBelongsToCityLegacy(place) {
        if (!place) return false;
        var types = ['locality', 'postal_town', 'administrative_area_level_2', 'administrative_area_level_3'];
        var keys = new Set();
        if (place.address_components) {
          for (var t = 0; t < types.length; t++) {
            var v = extractAddressComponent(place.address_components, types[t]);
            if (v) keys.add(normalizeRegisterCityKeyLegacy(v));
          }
        }
        var _iterator2 = _createForOfIteratorHelper(keys),
          _step2;
        try {
          for (_iterator2.s(); !(_step2 = _iterator2.n()).done;) {
            var key = _step2.value;
            if (legacyRegisterCityKeyMatches(key)) return true;
          }
        } catch (err) {
          _iterator2.e(err);
        } finally {
          _iterator2.f();
        }
        if (!legacyRegisterCityBounds || !place.geometry || !place.geometry.location) return false;
        try {
          return !!legacyRegisterCityBounds.contains(place.geometry.location);
        } catch (e) {
          return false;
        }
      };
      var getIsraelLatLngBounds = function getIsraelLatLngBounds() {
        return new google.maps.LatLngBounds(new google.maps.LatLng(29.49, 34.22), new google.maps.LatLng(33.33, 35.9));
      };
      // First, check if inputs were replaced with PlaceAutocompleteElement and clean them up
      var cityInputContainer = document.getElementById('auth-register-city');
      var streetInputContainer = document.getElementById('auth-register-street');
      var cityInput = cityInputContainer;
      var streetInput = streetInputContainer;

      // If the element is a gmp-place-autocomplete, we need to find or recreate the input
      if (cityInputContainer && cityInputContainer.tagName === 'GMP-PLACE-AUTOCOMPLETE') {
        // Try to get the internal input
        var internalInput = cityInputContainer.querySelector('input');
        if (internalInput) {
          cityInput = internalInput;
        } else {
          // Need to recreate the input
          var parent = cityInputContainer.parentElement;
          if (parent) {
            cityInput = document.createElement('input');
            cityInput.type = 'text';
            cityInput.id = 'auth-register-city';
            cityInput.name = 'city';
            cityInput.className = 'auth-form-input auth-autocomplete-city';
            cityInput.placeholder = 'עיר';
            cityInput.autocomplete = 'off';
            cityInput.required = true;
            parent.replaceChild(cityInput, cityInputContainer);
          }
        }
      }
      if (streetInputContainer && streetInputContainer.tagName === 'GMP-PLACE-AUTOCOMPLETE') {
        // Try to get the internal input
        var _internalInput = streetInputContainer.querySelector('input');
        if (_internalInput) {
          streetInput = _internalInput;
        } else {
          // Need to recreate the input
          var _parent = streetInputContainer.parentElement;
          if (_parent) {
            streetInput = document.createElement('input');
            streetInput.type = 'text';
            streetInput.id = 'auth-register-street';
            streetInput.name = 'street';
            streetInput.className = 'auth-form-input auth-autocomplete-street';
            streetInput.placeholder = 'רחוב';
            streetInput.autocomplete = 'off';
            streetInput.required = true;
            _parent.replaceChild(streetInput, streetInputContainer);
          }
        }
      }
      var zipcodeInput = document.getElementById('auth-register-zipcode');
      var STREET_DISABLED_PLACEHOLDER_HE_LEGACY = 'בחרו עיר תחילה';
      var legacyRegisterStreetPlaceholder = 'רחוב';
      var legacyStreetWasRequired = false;
      if (streetInput) {
        legacyRegisterStreetPlaceholder = streetInput.placeholder || streetInput.getAttribute('placeholder') || 'רחוב';
        legacyStreetWasRequired = !!streetInput.required;
      }
      var legacyRegisterCityKeys = new Set();
      var legacyRegisterCityBounds = null;
      var initializedCount = 0;
      if (cityInput) {
        try {
          // Check if already initialized
          if (cityInput.dataset.autocompleteInitialized === 'true') {} else {
            var legacyCitySelecting = false;
            cityAutocompleteElement = new google.maps.places.Autocomplete(cityInput, {
              types: ['(cities)'],
              componentRestrictions: {
                country: 'il'
              },
              fields: ['address_components', 'geometry', 'name']
            });
            cityAutocompleteElement.addListener('place_changed', function () {
              legacyCitySelecting = true;
              try {
                registerStreetConfirmed = false;
                var place = cityAutocompleteElement.getPlace();
                clearLegacyRegisterSelectedCity();
                if (place && place.address_components) {
                  addLegacyRegisterCityKeys(place.address_components);
                  var locality = extractAddressComponent(place.address_components, 'locality');
                  if (locality) {
                    cityInput.value = locality;
                    cityInput.dataset.selectedCityKey = normalizeRegisterCityKeyLegacy(locality);
                    legacyRegisterCityKeys.add(cityInput.dataset.selectedCityKey);
                  } else {
                    delete cityInput.dataset.selectedCityKey;
                  }
                  var postalCode = extractAddressComponent(place.address_components, 'postal_code');
                  if (postalCode && zipcodeInput) {
                    zipcodeInput.value = postalCode;
                  }
                } else {
                  delete cityInput.dataset.selectedCityKey;
                }
                if (place && place.geometry) {
                  if (place.geometry.viewport) {
                    legacyRegisterCityBounds = place.geometry.viewport;
                  } else if (place.geometry.location) {
                    legacyRegisterCityBounds = new google.maps.Circle({
                      center: place.geometry.location,
                      radius: 14000
                    }).getBounds();
                  }
                }
                if (streetAutocompleteElement && legacyRegisterCityBounds) {
                  streetAutocompleteElement.setBounds(legacyRegisterCityBounds);
                  streetAutocompleteElement.setOptions({
                    strictBounds: true
                  });
                }
                if (streetInput && cityInput.dataset.selectedCityKey) {
                  streetInput.disabled = false;
                  streetInput.placeholder = legacyRegisterStreetPlaceholder;
                  if (legacyStreetWasRequired) {
                    streetInput.required = true;
                  }
                  hideRegisterFieldError('street');
                }
              } finally {
                legacyCitySelecting = false;
              }
            });
            if (!cityInput.dataset.moveoLegacyStreetScopeBound) {
              cityInput.dataset.moveoLegacyStreetScopeBound = '1';
              cityInput.addEventListener('input', function () {
                if (legacyCitySelecting) return;
                delete cityInput.dataset.selectedCityKey;
                clearLegacyRegisterSelectedCity();
                registerStreetConfirmed = false;
                if (streetInput) {
                  streetInput.disabled = true;
                  streetInput.value = '';
                  streetInput.required = false;
                  streetInput.placeholder = STREET_DISABLED_PLACEHOLDER_HE_LEGACY;
                }
                if (streetAutocompleteElement) {
                  streetAutocompleteElement.setBounds(getIsraelLatLngBounds());
                  streetAutocompleteElement.setOptions({
                    strictBounds: false
                  });
                }
                hideRegisterFieldError('street');
              });
            }

            // Mark as initialized
            cityInput.dataset.autocompleteInitialized = 'true';
            initializedCount++;
          }
        } catch (error) {}
      } else {}
      if (streetInput) {
        try {
          // Check if already initialized
          if (streetInput.dataset.autocompleteInitialized === 'true') {} else {
            streetInput.disabled = true;
            streetInput.required = false;
            streetInput.placeholder = STREET_DISABLED_PLACEHOLDER_HE_LEGACY;
            streetAutocompleteElement = new google.maps.places.Autocomplete(streetInput, {
              types: ['address'],
              componentRestrictions: {
                country: 'il'
              },
              fields: ['address_components', 'geometry', 'formatted_address']
            });
            streetAutocompleteElement.setBounds(getIsraelLatLngBounds());
            streetAutocompleteElement.setOptions({
              strictBounds: false
            });
            if (!streetInput.dataset.moveoRegStreetConfirmBound) {
              streetInput.dataset.moveoRegStreetConfirmBound = '1';
              streetInput.addEventListener('input', function () {
                registerStreetConfirmed = false;
              });
            }
            streetAutocompleteElement.addListener('place_changed', function () {
              registerStreetConfirmed = false;
              var selectedKey = cityInput && cityInput.dataset ? cityInput.dataset.selectedCityKey : '';
              if (!selectedKey) {
                streetInput.value = '';
                return;
              }
              var place = streetAutocompleteElement.getPlace();
              var judgeable = !!(place && (place.address_components || place.geometry && place.geometry.location));
              if (judgeable && !registerStreetPlaceBelongsToCityLegacy(place)) {
                streetInput.value = '';
                showRegisterFieldError('street', 'נא לבחור רחוב הנמצא בעיר שבחרתם.');
                return;
              }
              hideRegisterFieldError('street');
              registerStreetConfirmed = !!(place && place.address_components);
              if (place && place.address_components) {
                var streetName = extractAddressComponent(place.address_components, 'route');
                var streetNumber = extractAddressComponent(place.address_components, 'street_number');
                var city = extractAddressComponent(place.address_components, 'locality');
                var postalCode = extractAddressComponent(place.address_components, 'postal_code');

                // Prefer the label the picker left in the field over the
                // transliterated route, same as the new API path above.
                var pickedLabel = String(streetInput.value || '').trim().split(',')[0].trim();
                if (pickedLabel) {
                  streetInput.value = pickedLabel;
                } else if (streetName) {
                  streetInput.value = streetName;
                }
                if (streetNumber) {
                  var houseInput = document.getElementById('auth-register-house');
                  if (houseInput && !houseInput.value) houseInput.value = streetNumber;
                }
                if (city) {
                  var cityField = document.getElementById('auth-register-city');
                  if (cityField && !cityField.value) cityField.value = city;
                }
                if (postalCode && zipcodeInput) zipcodeInput.value = postalCode;
              }
            });

            // Mark as initialized
            streetInput.dataset.autocompleteInitialized = 'true';
            initializedCount++;
          }
        } catch (error) {}
      } else {}
      return initializedCount > 0;
    } catch (error) {
      return false;
    }
  }

  /**
   * Extract address component from new API format
   */
  function extractAddressComponentFromNewAPI(addressComponents, type) {
    if (!addressComponents || !Array.isArray(addressComponents)) {
      return null;
    }
    for (var i = 0; i < addressComponents.length; i++) {
      var component = addressComponents[i];
      if (component.types && component.types.includes(type)) {
        // New API uses longText, shortText, or text
        return component.longText || component.shortText || component.text || null;
      }
    }
    return null;
  }

  // Check for password reset link from email
  // WordPress password reset links have format: ?action=rp&key=...&login=...
  function checkPasswordResetLink() {
    var urlParams = new URLSearchParams(window.location.search);
    var action = urlParams.get('action');
    var resetKey = urlParams.get('key');
    var resetLogin = urlParams.get('login');
    if (action === 'rp' && resetKey && resetLogin) {
      // Decode the login (it's URL encoded)
      var decodedLogin = decodeURIComponent(resetLogin);

      // Open modal and show reset password step
      $modal.addClass('active');
      $('body').addClass('auth-modal-open');

      // Set the reset key and login in hidden fields
      $('#auth-forgot-reset-key').val(resetKey);
      $('#auth-forgot-reset-login').val(decodedLogin);

      // Try to get user email via AJAX
      $.ajax({
        url: authModalVars.ajaxurl,
        type: 'POST',
        data: {
          action: 'get_user_email_by_login',
          login: decodedLogin,
          nonce: authModalVars.nonce
        },
        success: function success(response) {
          if (response.success && response.data && response.data.email) {
            $('#auth-forgot-email-display-reset').text(response.data.email);
          } else {
            // Fallback to login if email not found
            $('#auth-forgot-email-display-reset').text(decodedLogin);
          }
        },
        error: function error() {
          // Fallback to login on error
          $('#auth-forgot-email-display-reset').text(decodedLogin);
        }
      });

      // Show reset password step
      showStep('forgot-reset');

      // Clean URL (remove reset parameters)
      var cleanUrl = window.location.pathname;
      window.history.replaceState({}, document.title, cleanUrl);
    }
  }

  // Check on page load
  checkPasswordResetLink();
  function extractAddressComponent(components, type) {
    if (!components || !Array.isArray(components)) {
      return null;
    }
    var _iterator3 = _createForOfIteratorHelper(components),
      _step3;
    try {
      for (_iterator3.s(); !(_step3 = _iterator3.n()).done;) {
        var component = _step3.value;
        if (component.types && component.types.includes(type)) {
          // Handle both new API format (longText/shortText/text) and legacy format (long_name/short_name)
          return component.longText || component.long_name || component.shortText || component.short_name || component.text || null;
        }
      }
    } catch (err) {
      _iterator3.e(err);
    } finally {
      _iterator3.f();
    }
    return null;
  }

  // Initialize Google Places when API is ready
  // Expose function globally for callback
  window.initAuthGooglePlaces = /*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee3() {
    var success, _t;
    return _regenerator().w(function (_context3) {
      while (1) switch (_context3.p = _context3.n) {
        case 0:
          _context3.p = 0;
          _context3.n = 1;
          return initGooglePlacesAutocomplete();
        case 1:
          success = _context3.v;
          if (!success) {
            initPlaceAutocompleteLegacy();
          }
          _context3.n = 3;
          break;
        case 2:
          _context3.p = 2;
          _t = _context3.v;
          try {
            initPlaceAutocompleteLegacy();
          } catch (e) {}
        case 3:
          return _context3.a(2);
      }
    }, _callee3, null, [[0, 2]]);
  }));

  // Try to initialize if API is already loaded
  if (typeof google !== 'undefined' && typeof google.maps !== 'undefined' && typeof google.maps.places !== 'undefined') {
    window.initAuthGooglePlaces();
  }

  // Also initialize when modal opens or register step is shown
  // This ensures inputs are available
  $(document).on('auth:modal:opened auth:step:register:shown', function () {
    // Wait a bit for DOM to be ready
    setTimeout(function () {
      if (typeof google !== 'undefined' && typeof google.maps !== 'undefined' && typeof google.maps.places !== 'undefined') {
        window.initAuthGooglePlaces();
      }
    }, 300);
  });

  // =====================
  // Initialization
  // =====================

  // Initialize form display based on default user type
  switchUserType(currentUserType);

  // Campaign links: /c/<code> set a short-lived cookie with the Salesforce campaign ID.
  // Move it into this tab's sessionStorage (per-tab scope), delete the cookie, and fill the
  // hidden sign-up field; sign-in requests send it too. Regular visits leave it empty.
  // Server: features/auth/campaign-signup.php.
  var campaignId = '';
  try {
    var campaignCookie = document.cookie.match(/(?:^|;\s*)tambour_campaign_id=([^;]*)/);
    if (campaignCookie) {
      campaignId = decodeURIComponent(campaignCookie[1]);
      sessionStorage.setItem('tambour_campaign_id', campaignId);
      document.cookie = 'tambour_campaign_id=; path=/; max-age=0';
    } else {
      campaignId = sessionStorage.getItem('tambour_campaign_id') || '';
    }
  } catch (e) {
    // sessionStorage blocked: still use the cookie value on this page (the cookie is kept, it expires in 10 min).
    console.warn('auth-modal: campaign sessionStorage unavailable', e);
  }
  // Course pages: the course's own campaign (authModalVars.campaignId) wins, and only on this
  // page — it is not stored, so a sign-up/sign-in elsewhere is not attributed to the course.
  if (typeof authModalVars !== 'undefined' && authModalVars.campaignId) {
    campaignId = authModalVars.campaignId;
  }
  $('#auth-register-campaign-id').val(campaignId);

  // Check if user should be shown login modal (e.g., from URL parameter)
  var urlParams = new URLSearchParams(window.location.search);
  if (urlParams.get('login') === '1' || urlParams.get('auth') === '1') {
    // Drop the parameter from the address: a successful login reloads the page, and the
    // modal must not reopen on that reload (or on a manual refresh).
    try {
      if (urlParams.get('login') === '1') urlParams["delete"]('login');
      if (urlParams.get('auth') === '1') urlParams["delete"]('auth');
      var query = urlParams.toString();
      window.history.replaceState(null, '', window.location.pathname + (query ? '?' + query : '') + window.location.hash);
    } catch (e) {}
    if (!(window.authModalVars && window.authModalVars.isLoggedIn)) {
      openAuthModal('input');
    }
  } else {
    try {
      var openStep = sessionStorage.getItem('authModalOpenStep');
      if (openStep) {
        sessionStorage.removeItem('authModalOpenStep');
        openAuthModal(openStep);
      }
    } catch (e) {}
  }
});
/******/ })()
;