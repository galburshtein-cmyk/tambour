/******/ (() => { // webpackBootstrap
var __webpack_exports__ = {};
/*!*********************************************************************!*\
  !*** ./features/about-us/acf-blocks/about-us-hero/about-us-hero.js ***!
  \*********************************************************************/
jQuery(document).ready(function ($) {
  var $video = $('.about-us-hero .hero-video');
  var $toggleBtn = $('.about-us-hero .pause-button-container');
  var $container = $('.about-us-hero .video-container-wrapper');
  var $descriptions = $('.about-us-hero .grid-blur-item .blur-description');
  var $desktopDescriptions = $('.about-us-hero .hero-content .blur-description');
  var $images = $('.about-us-hero .repeater-image');
  if (!$video.length || !$toggleBtn.length) {
    return;
  }
  var $videoAnnouncement = $('#video-state-announcement');
  var video = $video.get(0);
  var hasRotation = ($descriptions.length > 0 || $desktopDescriptions.length > 0) && $images.length > 0;
  if (hasRotation) {
    var applyScene = function applyScene(index) {
      $descriptions.hide().filter('[data-index="' + index + '"]').show();
      $desktopDescriptions.hide().filter('[data-index="' + index + '"]').show();
      $images.hide().eq(index).show();
    };
    var getSceneIndex = function getSceneIndex(currentTime) {
      var t = currentTime % totalDuration;
      for (var _i = sceneTimes.length - 1; _i >= 0; _i--) {
        if (t >= sceneTimes[_i]) return _i;
      }
      return 0;
    }; // Drive scene changes from the actual video time at ~60fps
    var _tick = function tick() {
      var sceneIndex = getSceneIndex(video.currentTime);
      if (sceneIndex !== currentIndex) {
        currentIndex = sceneIndex;
        applyScene(currentIndex);
      }
      requestAnimationFrame(_tick);
    };
    var defaultIntervalSec = parseInt($container.data('interval'), 10) || 5;
    var sceneCount = $images.length;

    // Build cumulative start times for each scene from data-time attributes
    var sceneTimes = [];
    var t = 0;
    for (var i = 0; i < sceneCount; i++) {
      sceneTimes.push(t);
      var $desc = $desktopDescriptions.filter('[data-index="' + i + '"]');
      var $mobileDesc = $descriptions.filter('[data-index="' + i + '"]');
      var $d = $desc.length ? $desc : $mobileDesc;
      var itemTime = parseInt($d.attr('data-time'), 10);
      t += !isNaN(itemTime) && itemTime > 0 ? itemTime : defaultIntervalSec;
    }
    var totalDuration = t;

    // Show first scene, hide the rest
    $descriptions.hide().filter('[data-index="0"]').show();
    $desktopDescriptions.hide().filter('[data-index="0"]').show();
    $images.hide().eq(0).show();
    var currentIndex = -1;
    requestAnimationFrame(_tick);
  }
  $toggleBtn.on('click', function () {
    if (video.paused) {
      var playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise.then(function () {
          $toggleBtn.find('.pause-icon').show();
          $toggleBtn.find('.play-icon').hide();
          $toggleBtn.attr('aria-pressed', 'true').attr('aria-label', 'עצור סרטון');
          $videoAnnouncement.text('הסרטון מתנגן');
        })["catch"](function () {});
      }
    } else {
      video.pause();
      $toggleBtn.find('.pause-icon').hide();
      $toggleBtn.find('.play-icon').show();
      $toggleBtn.attr('aria-pressed', 'false').attr('aria-label', 'הפעל סרטון');
      $videoAnnouncement.text('הסרטון הושהה');
    }
  });
});
/******/ })()
;