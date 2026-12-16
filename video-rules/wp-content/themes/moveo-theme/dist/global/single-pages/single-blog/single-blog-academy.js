/******/ (() => { // webpackBootstrap
var __webpack_exports__ = {};
/*!****************************************************************!*\
  !*** ./global/single-pages/single-blog/single-blog-academy.js ***!
  \****************************************************************/
function _slicedToArray(r, e) { return _arrayWithHoles(r) || _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (null != t) { var e, n, i, u, a = [], f = !0, o = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; f = !1; } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0); } catch (r) { o = !0, n = r; } finally { try { if (!f && null != t["return"] && (u = t["return"](), Object(u) !== u)) return; } finally { if (o) throw n; } } return a; } }
function _arrayWithHoles(r) { if (Array.isArray(r)) return r; }
function _createForOfIteratorHelper(r, e) { var t = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (!t) { if (Array.isArray(r) || (t = _unsupportedIterableToArray(r)) || e && r && "number" == typeof r.length) { t && (r = t); var _n = 0, F = function F() {}; return { s: F, n: function n() { return _n >= r.length ? { done: !0 } : { done: !1, value: r[_n++] }; }, e: function e(r) { throw r; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var o, a = !0, u = !1; return { s: function s() { t = t.call(r); }, n: function n() { var r = t.next(); return a = r.done, r; }, e: function e(r) { u = !0, o = r; }, f: function f() { try { a || null == t["return"] || t["return"](); } finally { if (u) throw o; } } }; }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
/**
 * Academy Course Page - Accordion functionality
 */

function showAcademySfErrorPopup() {
  var existing = document.getElementById('academy-sf-error-popup-overlay');
  if (existing) {
    existing.style.display = 'flex';
    return;
  }
  var overlay = document.createElement('div');
  overlay.id = 'academy-sf-error-popup-overlay';
  overlay.className = 'academy-sf-error-popup-overlay';
  var arrowSvg = '<svg xmlns="http://www.w3.org/2000/svg" width="25" height="24" viewBox="0 0 25 24" fill="none"><g clip-path="url(#sf-popup-arrow-clip)"><path d="M16.7812 8L7.78125 17" stroke="currentColor" stroke-width="2" stroke-linecap="square" stroke-linejoin="round"/><path d="M15.7813 18H6.78125V9" stroke="currentColor" stroke-width="2" stroke-linecap="square"/></g><defs><clipPath id="sf-popup-arrow-clip"><rect width="24" height="24" fill="currentColor" transform="translate(0.78125)"/></clipPath></defs></svg>';
  overlay.innerHTML = '<div class="academy-sf-error-popup">' + '<p class="academy-sf-error-popup__message">נתקלנו בבעיה אנא נסה מאוחר יותר</p>' + '<button type="button" class="academy-sf-error-popup__close btn primary">' + '<div class="text-container"><span class="btn-text">סגור</span></div>' + '<div class="icon-container red flip-english">' + arrowSvg + '</div>' + '</button>' + '</div>';
  document.body.appendChild(overlay);
  overlay.querySelector('.academy-sf-error-popup__close').addEventListener('click', function () {
    overlay.style.display = 'none';
  });
  overlay.addEventListener('click', function (e) {
    if (e.target === overlay) overlay.style.display = 'none';
  });
}

// Reset the academy submit button if the page is restored from the browser
// bfcache (e.g. after the user goes to checkout and hits the back arrow). Without
// this, the button stays in its "מעבר לתשלום..." disabled state.
window.addEventListener('pageshow', function (event) {
  document.querySelectorAll('[data-academy-form] .academy-form__submit').forEach(function (btn) {
    btn.disabled = false;
    var originalText = btn.getAttribute('data-original-btn-text');
    if (originalText) {
      var textSpan = btn.querySelector('.btn-text');
      if (textSpan) {
        textSpan.textContent = originalText;
      } else {
        btn.textContent = originalText;
      }
    }
  });
});
document.addEventListener('DOMContentLoaded', function () {
  // Cache each academy submit button's original text so it can be restored
  // after a bfcache back-navigation from checkout.
  document.querySelectorAll('[data-academy-form] .academy-form__submit').forEach(function (btn) {
    if (!btn.getAttribute('data-original-btn-text')) {
      var textSpan = btn.querySelector('.btn-text');
      var originalText = textSpan ? textSpan.textContent : btn.textContent;
      btn.setAttribute('data-original-btn-text', (originalText || '').trim());
    }
  });

  // Check course date registration status and mark disabled dates
  function checkCourseDateRegistrations() {
    var dateSelects = document.querySelectorAll('select[data-course-date-ids]');
    dateSelects.forEach(function (select) {
      var blogPostId = select.getAttribute('data-blog-post-id');
      var dateIdsJson = select.getAttribute('data-course-date-ids');
      if (!blogPostId || !dateIdsJson) return;
      try {
        var dateIds = JSON.parse(dateIdsJson);
        if (!Array.isArray(dateIds) || dateIds.length === 0) return;

        // Check if user is logged in
        var sidebar = select.closest('.academy-registration-sidebar');
        var isLoggedIn = sidebar && sidebar.getAttribute('data-user-logged-in') === '1';
        if (!isLoggedIn) return;

        // Get nonce from page
        var pageElement = document.querySelector('[data-academy-nonce]');
        var nonce = pageElement ? pageElement.getAttribute('data-academy-nonce') : '';
        if (!nonce) return;

        // Call AJAX to check registration status
        jQuery.ajax({
          url: typeof moveoAjax !== 'undefined' && moveoAjax.ajaxurl ? moveoAjax.ajaxurl : typeof ajaxurl !== 'undefined' ? ajaxurl : '/wp-admin/admin-ajax.php',
          type: 'POST',
          data: {
            action: 'check_course_date_registration',
            nonce: nonce,
            blog_post_id: blogPostId,
            course_date_ids: dateIds
          },
          success: function success(response) {
            if (response.success && response.data && Array.isArray(response.data.registered_dates)) {
              var registeredDates = response.data.registered_dates;

              // Mark registered dates as disabled
              registeredDates.forEach(function (dateId) {
                var option = select.querySelector('option[data-date-id="' + dateId + '"]');
                if (option) {
                  // Check if already marked as registered to avoid duplicate messages
                  if (option.classList.contains('academy-date-registered')) {
                    return; // Already processed, skip
                  }
                  option.disabled = true;
                  var currentText = option.textContent.trim();
                  var registrationMessage = ' *הנך רשום לקורס בתאריך זה';

                  // Only add message if it's not already there
                  if (!currentText.includes(registrationMessage)) {
                    // Store original text in data attribute for future reference
                    if (!option.dataset.originalText) {
                      option.dataset.originalText = currentText.replace(registrationMessage, '').trim();
                    }
                    var originalText = option.dataset.originalText || currentText.replace(registrationMessage, '').trim();
                    option.textContent = originalText + registrationMessage;
                  }
                  option.classList.add('academy-date-registered');
                }
              });

              // Show notice that user is registered for a specific date (can still register for another)
              if (registeredDates.length > 0) {
                var dateField = select.closest('.academy-form__field');
                if (dateField && !dateField.querySelector('.academy-date-registered-notice')) {
                  var notice = document.createElement('p');
                  notice.className = 'academy-date-registered-notice';
                  notice.textContent = 'הנך רשום לאחד מתאריכי הקורס. ניתן לבחור תאריך אחר להרשמה נוספת.';
                  dateField.appendChild(notice);
                }
              }
            }
          },
          error: function error() {
            // Silently fail - don't break the form if check fails
          }
        });
      } catch (e) {}
    });
  }

  // Check registration status on page load
  checkCourseDateRegistrations();

  // Initialize accordions
  var accordionToggles = document.querySelectorAll('[data-accordion-toggle]');
  accordionToggles.forEach(function (toggle) {
    toggle.addEventListener('click', function () {
      var content = this.nextElementSibling;
      var isExpanded = this.getAttribute('aria-expanded') === 'true';

      // Toggle aria-expanded
      this.setAttribute('aria-expanded', !isExpanded);

      // Toggle content visibility
      if (isExpanded) {
        content.classList.remove('is-open');
      } else {
        content.classList.add('is-open');
      }
    });

    // Handle keyboard navigation
    toggle.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        this.click();
      }
    });
  });

  // Handle notify-me form submission (for unavailable courses – uses logged-in user email)
  // Attach to ALL notify forms (sidebar + modal) so mobile modal submit works
  var notifyForms = document.querySelectorAll('[data-academy-notify-form]');
  notifyForms.forEach(function (notifyForm) {
    notifyForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var formEl = this;
      var sidebar = formEl.closest('.academy-registration-sidebar');
      var isLoggedIn = sidebar && sidebar.getAttribute('data-user-logged-in') === '1';
      if (!isLoggedIn) {
        if (typeof window.openAuthModal === 'function') {
          window.openAuthModal('input');
        } else if (typeof window.openAuthModalFallback === 'function') {
          window.openAuthModalFallback();
        }
        return;
      }
      var submitBtn = formEl.querySelector('.academy-notify-form__submit');
      var originalBtnHTML = submitBtn ? submitBtn.innerHTML : '';
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<span>שולח...</span>';
      }
      var formData = new FormData(formEl);
      var mainElement = document.querySelector('.single-academy-page');
      var academyNonce = (mainElement === null || mainElement === void 0 ? void 0 : mainElement.dataset.academyNonce) || '';
      var recaptchaPromise = typeof window.moveoExecuteRecaptcha === 'function' ? window.moveoExecuteRecaptcha('academy_notify_me') : Promise.resolve('');
      recaptchaPromise.then(function (recaptchaToken) {
        jQuery.ajax({
          url: typeof moveoAjax !== 'undefined' && moveoAjax.ajaxurl ? moveoAjax.ajaxurl : typeof ajaxurl !== 'undefined' ? ajaxurl : '/wp-admin/admin-ajax.php',
          type: 'POST',
          data: {
            action: 'academy_notify_me',
            nonce: academyNonce,
            linked_course_id: formData.get('linked_course_id') || '',
            post_id: formData.get('post_id') || '',
            recaptcha_token: recaptchaToken
          },
          success: function success(response) {
            if (response.success) {
              // Use the form that was submitted to find its success block (modal or sidebar)
              var notifyBlock = formEl.closest('.academy-notify-form');
              var initialEl = notifyBlock ? notifyBlock.querySelector('[data-academy-notify-initial]') : null;
              var successEl = notifyBlock ? notifyBlock.querySelector('[data-academy-notify-success]') : null;
              if (initialEl) initialEl.style.display = 'none';
              if (successEl) successEl.style.display = 'block';
            } else {
              var _response$data;
              alert(((_response$data = response.data) === null || _response$data === void 0 ? void 0 : _response$data.message) || 'שגיאה בשליחת הטופס. אנא נסה שנית.');
              if (submitBtn) {
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalBtnHTML;
              }
            }
          },
          error: function error(xhr, status, _error) {
            alert('שגיאה בשליחת הטופס. אנא נסה שנית.');
            if (submitBtn) {
              submitBtn.disabled = false;
              submitBtn.innerHTML = originalBtnHTML;
            }
          }
        });
      });
    });
  });

  // Render a server-validation error inline under a specific field (matches the existing
  // .academy-form__field-error-text styling used for client-side validation, so failures
  // like "מספר רכב חייב להכיל 7-9 ספרות" appear under the input instead of as alert().
  // Returns true on success, false if the field couldn't be located (caller falls back to alert).
  function showAcademyServerFieldError(formEl, fieldKey, message) {
    if (!formEl || !fieldKey) return false;
    var fieldEl = formEl.querySelector('[name="academy[' + fieldKey + ']"]');
    if (!fieldEl) return false;
    var wrapper = fieldEl.closest('.academy-form__field') || fieldEl.closest('.academy-form__checkbox-field');
    if (!wrapper) return false;

    // Clear any existing inline error on this field, then add fresh state + text.
    var prev = wrapper.querySelector('.academy-form__field-error-text');
    if (prev) prev.remove();
    wrapper.classList.add('field-error');
    if (fieldEl.type !== 'checkbox' && fieldEl.type !== 'radio') {
      var errorEl = document.createElement('p');
      errorEl.className = 'academy-form__field-error-text';
      errorEl.textContent = message || 'שדה לא תקין';
      fieldEl.insertAdjacentElement('afterend', errorEl);
    }
    if (typeof wrapper.scrollIntoView === 'function') {
      wrapper.scrollIntoView({
        behavior: 'smooth',
        block: 'center'
      });
    }
    if (typeof fieldEl.focus === 'function') {
      try {
        fieldEl.focus({
          preventScroll: true
        });
      } catch (_) {
        fieldEl.focus();
      }
    }
    return true;
  }

  // Handle academy form submission (both sidebar and modal forms)
  var academyForms = document.querySelectorAll('[data-academy-form]');
  academyForms.forEach(function (academyForm) {
    academyForm.addEventListener('submit', function (e) {
      var _document$querySelect, _submitBtn$querySelec;
      e.preventDefault();

      // Clear per-field error messages and reset field-error state
      this.querySelectorAll('.academy-form__field-error-text').forEach(function (el) {
        el.remove();
      });
      this.querySelectorAll('.academy-form__field.field-error, .academy-form__checkbox-field.field-error').forEach(function (el) {
        el.classList.remove('field-error');
      });

      // Per-field error messages keyed by field name
      var fieldErrorMessages = {
        'course_date_id': 'נא לבחור תאריך',
        'coming_by_car': 'נא לבחור',
        'car_number': 'נא להזין מספר רכב',
        'car_type': 'נא להזין סוג רכב',
        'car_color': 'נא להזין צבע רכב'
      };

      // Basic validation: only validate visible required fields
      var requiredFields = this.querySelectorAll('[data-required]');
      var isValid = true;
      requiredFields.forEach(function (field) {
        var container = field.closest('[data-academy-car-details]');
        if (container && container.style.display === 'none') {
          return;
        }
        var fieldIsValid = false;
        if (field.tagName === 'INPUT' && (field.type === 'checkbox' || field.type === 'radio')) {
          fieldIsValid = field.checked;
        } else {
          fieldIsValid = field.value.trim() !== '';
        }
        var fieldWrapper = field.closest('.academy-form__field') || field.closest('.academy-form__checkbox-field');
        if (!fieldIsValid) {
          isValid = false;
          if (fieldWrapper) {
            fieldWrapper.classList.add('field-error');
            // Checkboxes: label text turns red via .field-error class; no inline error text appended.
            if (field.type !== 'checkbox' && field.type !== 'radio' && !fieldWrapper.querySelector('.academy-form__field-error-text')) {
              var fieldName = (field.getAttribute('name') || '').replace('academy[', '').replace(']', '');
              var errorMsg = fieldErrorMessages[fieldName] || 'שדה חובה';
              var errorEl = document.createElement('p');
              errorEl.className = 'academy-form__field-error-text';
              errorEl.textContent = errorMsg;
              field.insertAdjacentElement('afterend', errorEl);
            }
          }
        } else {
          if (fieldWrapper) {
            fieldWrapper.classList.remove('field-error');
          }
        }
      });
      if (!isValid) {
        var firstError = this.querySelector('.field-error');
        if (firstError) {
          firstError.scrollIntoView({
            behavior: 'smooth',
            block: 'center'
          });
        }
        return;
      }

      // Collect form data (used for both free and paid)
      var formData = new FormData(this);
      var academyData = {};
      var _iterator = _createForOfIteratorHelper(formData.entries()),
        _step;
      try {
        for (_iterator.s(); !(_step = _iterator.n()).done;) {
          var _step$value = _slicedToArray(_step.value, 2),
            key = _step$value[0],
            value = _step$value[1];
          var fieldName = key.replace('academy[', '').replace(']', '');
          academyData[fieldName] = value;
        }
      } catch (err) {
        _iterator.e(err);
      } finally {
        _iterator.f();
      }
      var mainElement = document.querySelector('.single-academy-page');
      var blogPostId = (mainElement === null || mainElement === void 0 ? void 0 : mainElement.dataset.postId) || '';
      var academyNonce = (mainElement === null || mainElement === void 0 ? void 0 : mainElement.dataset.academyNonce) || '';
      var courseTitle = ((_document$querySelect = document.querySelector('.academy-title')) === null || _document$querySelect === void 0 ? void 0 : _document$querySelect.textContent) || '';
      academyData.blog_post_id = blogPostId;
      academyData.course_name = courseTitle;
      var submitBtn = this.querySelector('.academy-form__submit');
      var originalBtnText = submitBtn ? ((_submitBtn$querySelec = submitBtn.querySelector('.btn-text')) === null || _submitBtn$querySelec === void 0 ? void 0 : _submitBtn$querySelec.textContent) || submitBtn.textContent : '';

      // Free course: send to API then show success message (no checkout redirect)
      if (this.getAttribute('data-free-course') === '1') {
        if (submitBtn) {
          submitBtn.disabled = true;
          var btnTextSpan = submitBtn.querySelector('.btn-text');
          if (btnTextSpan) btnTextSpan.textContent = 'שולח...';
        }
        var freeCourseRecaptchaPromise = typeof window.moveoExecuteRecaptcha === 'function' ? window.moveoExecuteRecaptcha('register_free_course') : Promise.resolve('');
        freeCourseRecaptchaPromise.then(function (recaptchaToken) {
          jQuery.ajax({
            url: typeof moveoAjax !== 'undefined' && moveoAjax.ajaxurl ? moveoAjax.ajaxurl : typeof ajaxurl !== 'undefined' ? ajaxurl : '/wp-admin/admin-ajax.php',
            type: 'POST',
            dataType: 'json',
            data: {
              action: 'register_free_course',
              nonce: academyNonce,
              order_data: academyData,
              recaptcha_token: recaptchaToken
            },
            success: function success(response) {
              // Normalize: ensure we have an object (jQuery may pass string if parsing failed)
              if (typeof response === 'string') {
                try {
                  response = JSON.parse(response);
                } catch (e) {
                  response = {
                    success: false
                  };
                }
              }
              // Treat as success if server said success (allow both response.success and response.data.success)
              var isSuccess = response && (response.success === true || response.data && response.data.success === true);
              if (isSuccess) {
                // SF succeeded: hide form, show success message
                var wrapper = academyForm.closest('.academy-form-wrapper');
                var successEl = wrapper ? wrapper.querySelector('[data-academy-success-message]') : null;
                academyForm.style.display = 'none';
                if (successEl) successEl.style.display = 'block';
                // Add is-success class to modal content for larger top padding on mobile
                var modalContent = academyForm.closest('.academy-modal-content');
                if (modalContent) modalContent.classList.add('is-success');
              } else {
                // SF failed: show popup, keep form open so user can retry
                if (response && response.data && response.data.sf_failed) {
                  showAcademySfErrorPopup();
                } else {
                  var errorMsg = response && response.data && response.data.message ? response.data.message : 'שגיאה בשליחת ההרשמה. אנא נסה שנית.';
                  alert(errorMsg);
                }
                if (submitBtn) {
                  submitBtn.disabled = false;
                  var _btnTextSpan = submitBtn.querySelector('.btn-text');
                  if (_btnTextSpan) _btnTextSpan.textContent = originalBtnText;
                }
              }
            },
            error: function error(xhr, status, _error2) {
              alert('שגיאה בשליחת ההרשמה. אנא נסה שנית.');
              if (submitBtn) {
                submitBtn.disabled = false;
                var _btnTextSpan2 = submitBtn.querySelector('.btn-text');
                if (_btnTextSpan2) _btnTextSpan2.textContent = originalBtnText;
              }
            }
          });
        });
        return;
      }

      // Paid course: create order and redirect to checkout
      if (submitBtn) {
        submitBtn.disabled = true;
        var _btnTextSpan3 = submitBtn.querySelector('.btn-text');
        if (_btnTextSpan3) _btnTextSpan3.textContent = 'מעבר לתשלום...';
      }
      var paidCourseRecaptchaPromise = typeof window.moveoExecuteRecaptcha === 'function' ? window.moveoExecuteRecaptcha('create_course_order') : Promise.resolve('');
      paidCourseRecaptchaPromise.then(function (recaptchaToken) {
        jQuery.ajax({
          url: typeof moveoAjax !== 'undefined' && moveoAjax.ajaxurl ? moveoAjax.ajaxurl : typeof ajaxurl !== 'undefined' ? ajaxurl : '/wp-admin/admin-ajax.php',
          type: 'POST',
          data: {
            action: 'create_course_order',
            nonce: academyNonce,
            order_data: academyData,
            recaptcha_token: recaptchaToken
          },
          success: function success(response) {
            if (response.success) {
              window.location.href = response.data.payment_url;
            } else {
              var _response$data2;
              alert('שגיאה ביצירת הזמנה: ' + (((_response$data2 = response.data) === null || _response$data2 === void 0 ? void 0 : _response$data2.message) || 'אנא נסה שנית.'));
              if (submitBtn) {
                submitBtn.disabled = false;
                var _btnTextSpan4 = submitBtn.querySelector('.btn-text');
                if (_btnTextSpan4) {
                  _btnTextSpan4.textContent = originalBtnText;
                }
              }
            }
          },
          error: function error(xhr, status, _error3) {
            alert('שגיאה בשליחת הטופס. אנא נסה שנית.\n' + _error3);
            if (submitBtn) {
              submitBtn.disabled = false;
              var _btnTextSpan5 = submitBtn.querySelector('.btn-text');
              if (_btnTextSpan5) {
                _btnTextSpan5.textContent = originalBtnText;
              }
            }
          }
        });
      });
    });
  });

  // Swap the sidebar intro (price + CTA) for the registration form
  function showAcademyForm(sidebar) {
    var intro = sidebar ? sidebar.querySelector('.academy-registration-intro') : null;
    var formWrapper = sidebar ? sidebar.querySelector('.academy-form-wrapper') : null;
    if (!intro || !formWrapper) return false;
    intro.style.display = 'none';
    formWrapper.style.display = 'block';
    // Check registration status when form becomes visible
    setTimeout(function () {
      checkCourseDateRegistrations();
    }, 100);
    return true;
  }

  // Academy CTA: logged in → show form; not logged in → open auth (sign-up) modal.
  // A successful login reloads the page, so remember that the user was heading to the
  // form and reopen it on the next load (see below).
  var ACADEMY_RESUME_KEY = 'academyOpenFormAfterLogin';
  document.querySelectorAll('[data-academy-cta]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var sidebar = this.closest('.academy-registration-sidebar');
      var isLoggedIn = sidebar && sidebar.getAttribute('data-user-logged-in') === '1';
      if (isLoggedIn && showAcademyForm(sidebar)) {
        return;
      }
      try {
        sessionStorage.setItem(ACADEMY_RESUME_KEY, '1');
      } catch (e) {}
      if (typeof window.openAuthModal === 'function') {
        window.openAuthModal('input');
      } else if (typeof window.openAuthModalFallback === 'function') {
        window.openAuthModalFallback();
      }
    });
  });

  // Car dropdown: show/hide car-details and toggle required on car number/type
  document.querySelectorAll('[data-academy-car-select]').forEach(function (selectEl) {
    selectEl.addEventListener('change', function () {
      var form = this.closest('form');
      var detailsBlock = form ? form.querySelector('[data-academy-car-details]') : null;
      var carFields = detailsBlock ? detailsBlock.querySelectorAll('[data-academy-car-field]') : [];
      var isYes = (this.value || '').toLowerCase() === 'yes';
      if (detailsBlock) {
        detailsBlock.style.display = isYes ? '' : 'none';
      }
      carFields.forEach(function (field) {
        if (isYes) {
          field.setAttribute('required', 'required');
          field.setAttribute('data-required', '');
        } else {
          field.removeAttribute('required');
          field.removeAttribute('data-required');
          field.value = '';
        }
      });
    });
  });

  // Live validation for the car-number field: as soon as the user stops typing
  // (300 ms debounce), check the format. The server requires 7–9 digits, so we
  // mirror that here and surface the error inline (.field-error + the standard
  // .academy-form__field-error-text the rest of the form uses) without waiting
  // for the user to hit Submit.
  (function bindAcademyCarNumberLiveValidation() {
    var CAR_NUMBER_PATTERN = /^[0-9]{7,9}$/;
    var ERROR_MSG_FORMAT = 'מספר רכב חייב להכיל 7-9 ספרות';
    function setCarNumberError(input, message) {
      var wrapper = input.closest('.academy-form__field');
      if (!wrapper) return;
      wrapper.classList.add('field-error');
      var errorEl = wrapper.querySelector('.academy-form__field-error-text');
      if (!errorEl) {
        errorEl = document.createElement('p');
        errorEl.className = 'academy-form__field-error-text';
        input.insertAdjacentElement('afterend', errorEl);
      }
      errorEl.textContent = message;
    }
    function clearCarNumberError(input) {
      var wrapper = input.closest('.academy-form__field');
      if (!wrapper) return;
      wrapper.classList.remove('field-error');
      var errorEl = wrapper.querySelector('.academy-form__field-error-text');
      if (errorEl) errorEl.remove();
    }
    document.querySelectorAll('input[name="academy[car_number]"]').forEach(function (input) {
      var debounceId;
      var validate = function validate() {
        var raw = (input.value || '').trim();
        if (raw === '') {
          // Empty field: don't surface an error until submit. Required-state is
          // handled by the submit-time validator.
          clearCarNumberError(input);
          return;
        }
        if (CAR_NUMBER_PATTERN.test(raw)) {
          clearCarNumberError(input);
        } else {
          setCarNumberError(input, ERROR_MSG_FORMAT);
        }
      };
      input.addEventListener('input', function () {
        clearTimeout(debounceId);
        debounceId = setTimeout(validate, 300);
      });

      // On blur, validate immediately (no debounce) — feels snappier when the
      // user tabs out / clicks away.
      input.addEventListener('blur', function () {
        clearTimeout(debounceId);
        validate();
      });
    });
  })();

  // Modal functionality for mobile registration form
  var modalTrigger = document.querySelector('[data-open-academy-modal]');
  var modal = document.getElementById('academy-form-modal');
  var modalOverlay = document.querySelector('.academy-modal-overlay');

  // Open modal
  if (modalTrigger && modal) {
    modalTrigger.addEventListener('click', function (e) {
      e.preventDefault();
      modal.classList.add('is-open');
      document.body.style.overflow = 'hidden'; // Prevent body scroll
    });
  }

  // Resume after login: the auth modal reloads the page, so open the form straight away
  // instead of showing the intro + CTA a second time (on mobile, also open the modal).
  try {
    if (sessionStorage.getItem(ACADEMY_RESUME_KEY)) {
      sessionStorage.removeItem(ACADEMY_RESUME_KEY);
      document.querySelectorAll('.academy-registration-sidebar[data-user-logged-in="1"]').forEach(function (sidebar) {
        showAcademyForm(sidebar);
      });
      if (modal && window.matchMedia('(max-width: 768px)').matches) {
        modal.classList.add('is-open');
        document.body.style.overflow = 'hidden';
      }
    }
  } catch (e) {}

  // Close modal function
  var closeModal = function closeModal() {
    if (modal) {
      modal.classList.remove('is-open');
      document.body.style.overflow = ''; // Restore body scroll
    }
  };

  // Close on X button click (all close buttons in modal)
  var modalCloseButtons = document.querySelectorAll('.academy-modal-close');
  modalCloseButtons.forEach(function (btn) {
    btn.addEventListener('click', closeModal);
  });

  // Close on overlay click (outside the form)
  if (modalOverlay) {
    modalOverlay.addEventListener('click', function (e) {
      if (e.target === modalOverlay) {
        closeModal();
      }
    });
  }

  // Close on Escape key
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && modal && modal.classList.contains('is-open')) {
      closeModal();
    }
  });

  // Hide mobile enrollment button when footer is visible
  var mobileEnrollment = document.querySelector('.academy-mobile-enrollment');
  var footer = document.querySelector('.site-footer');
  if (mobileEnrollment && footer) {
    var observerOptions = {
      root: null,
      rootMargin: '0px',
      threshold: 0
    };
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          // Footer is visible, hide the button
          mobileEnrollment.classList.add('hidden-by-footer');
        } else {
          // Footer is not visible, show the button
          mobileEnrollment.classList.remove('hidden-by-footer');
        }
      });
    }, observerOptions);
    observer.observe(footer);
  }
});
/******/ })()
;