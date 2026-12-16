/******/ (() => { // webpackBootstrap
var __webpack_exports__ = {};
/*!***************************************************************************!*\
  !*** ./features/about-us/template-parts/about-us-learn/about-us-learn.js ***!
  \***************************************************************************/
jQuery(document).ready(function ($) {
  if (window.__aboutUsLearnInitialized) return;
  window.__aboutUsLearnInitialized = true;
  var $learnContent = $('.about-us-learn .learn-content');
  var $joinButton = $('.about-us-learn .join-button');
  var $formContainer = $('.about-us-learn .learn-form-container');
  var $closeButton = $('.about-us-learn .learn-form-close');
  var $form = $('.about-us-learn .learn-form');

  // Custom dropdown (auth-modal style)
  function initLearnFormSelect() {
    $('.about-us-learn .learn-form-select-trigger').each(function () {
      var $trigger = $(this);
      var $wrapper = $trigger.closest('.learn-form-select-wrapper');
      var $dropdown = $wrapper.find('.learn-form-select-dropdown');
      var $hiddenInput = $wrapper.find('input[type="hidden"]');
      var $valueSpan = $trigger.find('.learn-form-select-value');
      var placeholder = $valueSpan.data('placeholder') || '';
      if (!$hiddenInput.val()) {
        $valueSpan.text(placeholder).addClass('placeholder');
      }
      $trigger.off('click.learnSelect').on('click.learnSelect', function (e) {
        e.stopPropagation();
        var isOpen = $trigger.attr('aria-expanded') === 'true';
        $('.about-us-learn .learn-form-select-dropdown').removeClass('open');
        $('.about-us-learn .learn-form-select-trigger').attr('aria-expanded', 'false');
        if (!isOpen) {
          $dropdown.addClass('open');
          $trigger.attr('aria-expanded', 'true');
        }
      });
      $dropdown.find('.learn-form-select-option').off('click.learnSelect').on('click.learnSelect', function (e) {
        e.stopPropagation();
        var $option = $(this);
        var value = $option.data('value');
        var text = $option.text().trim();
        $hiddenInput.val(value);
        if (value) {
          $valueSpan.text(text).removeClass('placeholder');
        } else {
          $valueSpan.text(placeholder).addClass('placeholder');
        }
        $dropdown.find('.learn-form-select-option').removeClass('selected');
        $option.addClass('selected');
        $dropdown.removeClass('open');
        $trigger.attr('aria-expanded', 'false');
        $trigger.removeClass('error');
        $wrapper.removeClass('error');
        $hiddenInput.trigger('change');
      });
    });
    $(document).off('click.learnSelectOut').on('click.learnSelectOut', function (e) {
      if (!$(e.target).closest('.about-us-learn .learn-form-select-wrapper').length) {
        $('.about-us-learn .learn-form-select-dropdown').removeClass('open');
        $('.about-us-learn .learn-form-select-trigger').attr('aria-expanded', 'false');
      }
    });
  }
  initLearnFormSelect();

  // Handle join button click: first click opens form, second click submits
  $joinButton.on('click', function (e) {
    e.preventDefault();
    e.stopPropagation();

    // If form is not visible, open it
    if (!$formContainer.is(':visible')) {
      $formContainer.slideDown(300);
      $learnContent.addClass('expanded');
      $joinButton.attr('aria-expanded', 'true');
      $closeButton.addClass('visible').fadeIn(300);
      setTimeout(function () {
        var formTop = $formContainer.offset().top;
        var windowHeight = $(window).height();
        var scrollPosition = formTop - windowHeight / 2 + $formContainer.outerHeight() / 2;
        $('html, body').animate({
          scrollTop: scrollPosition
        }, 500);
      }, 100);
    } else {
      // Form is visible, validate and submit
      if (validateForm()) {
        submitForm();
      }
    }
    return false;
  });

  // Close form on close button click
  $closeButton.on('click', function (e) {
    e.preventDefault();
    e.stopPropagation();
    $formContainer.slideUp(300);
    $learnContent.removeClass('expanded');
    $joinButton.attr('aria-expanded', 'false');
    $closeButton.removeClass('visible').fadeOut(300);
    $form[0].reset();
    // Remove error classes
    $form.find('.error').removeClass('error');
    $form.find('.learn-form-terms.error').removeClass('error');
    $('.about-us-learn .learn-form-select-wrapper, .about-us-learn .learn-form-select-trigger').removeClass('error');
    var $valueSpan = $('.about-us-learn .learn-form-select-value');
    if ($valueSpan.length) {
      $valueSpan.text($valueSpan.data('placeholder')).addClass('placeholder');
    }
    $('.about-us-learn .learn-form-select-option').removeClass('selected');
    return false;
  });

  // Clear terms error when user checks the checkbox
  $form.find('#terms').on('change', function () {
    var $cb = $(this);
    if ($cb.is(':checked')) {
      $cb.closest('.learn-form-terms').removeClass('error');
      $cb.removeClass('error');
    }
  });

  // Validate all form fields
  function validateForm() {
    var isValid = true;
    var $firstError = null;
    $('.about-us-learn .learn-form-select-wrapper, .about-us-learn .learn-form-select-trigger').removeClass('error');

    // Check all required inputs
    $form.find('input[required], select[required]').each(function () {
      var $field = $(this);
      var value = $field.val().trim();
      $field.removeClass('error');
      if (!value) {
        isValid = false;
        $field.addClass('error');
        if ($field.attr('name') === 'customer_attribute') {
          var $wrapper = $field.closest('.learn-form-select-wrapper');
          var $trigger = $wrapper.find('.learn-form-select-trigger');
          $wrapper.addClass('error');
          $trigger.addClass('error');
          if (!$firstError) $firstError = $trigger;
        } else if (!$firstError) {
          $firstError = $field;
        }
      }
      if ($field.attr('type') === 'email' && value) {
        var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
          isValid = false;
          $field.addClass('error');
          if (!$firstError) {
            $firstError = $field;
          }
        }
      }
    });

    // Check checkbox
    var $checkbox = $form.find('input[type="checkbox"][required]');
    var $checkboxWrapper = $checkbox.closest('.learn-form-terms');
    $checkboxWrapper.removeClass('error');
    $checkbox.removeClass('error');
    if ($checkbox.length && !$checkbox.is(':checked')) {
      isValid = false;
      $checkbox.addClass('error');
      $checkboxWrapper.addClass('error');
      if (!$firstError) {
        $firstError = $checkboxWrapper;
      }
    }

    // Scroll to first error if validation failed
    if (!isValid && $firstError) {
      $('html, body').animate({
        scrollTop: $firstError.offset().top - 100
      }, 300);
    }
    return isValid;
  }

  // Submit the form
  function submitForm() {
    var formData = $form.serialize();

    // Here you can add AJAX submission
    // Example:
    // $.ajax({
    //   url: ajaxurl,
    //   type: 'POST',
    //   data: {
    //     action: 'submit_learn_form',
    //     form_data: formData
    //   },
    //   success: function(response) {
    //     // Show success message
    //     $formContainer.slideUp(300);
    //     $learnContent.removeClass('expanded');
    //     $joinButton.attr('aria-expanded', 'false');
    //   },
    //   error: function() {
    //     alert('שגיאה בשליחת הטופס. אנא נסה שוב.');
    //   }
    // });

    // For now, just close the form after submission
    alert('הטופס נשלח בהצלחה!');
    $formContainer.slideUp(300);
    $learnContent.removeClass('expanded');
    $joinButton.attr('aria-expanded', 'false');
    $closeButton.removeClass('visible').fadeOut(300);
    $form[0].reset();
  }
});
/******/ })()
;