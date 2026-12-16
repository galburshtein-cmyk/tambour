// Partners video demo: option switcher. A / G / H: video stopped on its poster, hero-style corner play + mute; plays only when clicked.
(function () {
  var ID = '1249587776', HASH = '15feb74dac';
  var SRC = 'https://player.vimeo.com/video/' + ID + '?h=' + HASH +
    '&background=1&autoplay=1&muted=1&loop=1&autopause=0&controls=0&title=0&byline=0&portrait=0&dnt=1';
  var DESC = {
    d: 'D · כמו בלוק "סרטונים" בעונת האיטום, חצי רוחב. לחיצה פותחת את חלון הווידאו של האתר.',
    e: 'E · כמו D, הסרטון ברוחב המסגרת כולה. לחיצה פותחת את חלון הווידאו של האתר.',
    h: 'סרטון השותפים · בתוך "הסיפור שלנו", ברוחב המסגרת, קווי גריד בקצה העליון והתחתון עד קצה המסך. מתחיל רק בלחיצה, ואז הנגן של Vimeo עם פס הנגן.'
  };
  var MODAL_SRC = 'https://player.vimeo.com/video/' + ID + '?h=' + HASH + '&autoplay=1&title=0&byline=0&portrait=0&color=db0032&dnt=1';
  function openModal() {
    var md = document.querySelector('.pvs-modal'), box = md.querySelector('.pvs-box');
    var f = document.createElement('iframe'); f.src = MODAL_SRC; f.allow = 'autoplay; fullscreen; picture-in-picture'; f.allowFullscreen = true; f.title = 'וידאו';
    box.appendChild(f); md.classList.add('is-open'); md.querySelector('.pvs-close').focus();
  }
  function closeModal() {
    var md = document.querySelector('.pvs-modal'); if (!md.classList.contains('is-open')) return;
    md.classList.remove('is-open'); var f = md.querySelector('iframe'); if (f) f.remove();
    var t = document.querySelector('.pvs--' + document.body.dataset.pv + ' [data-pv-modal]'); if (t) t.focus();
  }
  var players = {};

  function fit(media) {
    var f = media.querySelector('iframe'); if (!f) return;
    var w = media.clientWidth, h = media.clientHeight;
    if (w / h > 16 / 9) { f.style.width = w + 'px'; f.style.height = Math.ceil(w * 9 / 16) + 'px'; }
    else { f.style.height = h + 'px'; f.style.width = Math.ceil(h * 16 / 9) + 'px'; }
  }
  function mount(media) {
    if (media.querySelector('iframe')) return players[media.dataset.k];
    var f = document.createElement('iframe');
    f.src = SRC; f.allow = 'autoplay; fullscreen; picture-in-picture'; f.title = 'שותפים'; f.setAttribute('tabindex', '-1');
    media.insertBefore(f, media.firstChild); fit(media);
    var p = new Vimeo.Player(f);
    p.on('play', function () { media.classList.add('is-ready'); media.classList.remove('is-paused');
      var snd = media.classList.contains('is-sound'); p.setMuted(!snd).then(function () { if (snd) return p.setVolume(1); }); syncLabels(); });
    p.on('pause', function () { media.classList.add('is-paused'); });
    players[media.dataset.k] = p;
    return p;
  }
  function unmountAll() {
    Object.keys(players).forEach(function (k) {
      var m = document.querySelector('.pvs-media[data-k="' + k + '"]'); var f = m && m.querySelector('iframe');
      if (f) f.remove(); if (m) m.classList.remove('is-ready', 'is-sound', 'user-paused');
      delete players[k];
    });
    syncLabels();
  }
  function visibleMedia() {
    var v = document.body.dataset.pv;
    return document.querySelector('.pvs--' + v + ' .pvs-media, .pvs-story--' + v + ' .pvs-media');
  }
  function syncLabels() {
    document.querySelectorAll('.pvs-ctrl').forEach(function (c) {
      var m = mediaOf(c); if (!m) return;
      var pb = c.querySelector('[data-act="pause"]'), mb = c.querySelector('[data-act="mute"]');
      if (pb) pb.setAttribute('aria-label', m.classList.contains('is-paused') ? 'הפעלת וידאו' : 'השהיית וידאו');
      if (mb) mb.setAttribute('aria-label', m.classList.contains('is-sound') ? 'השתקת וידאו' : 'הפעלת סאונד');
    });
  }
  function mediaOf(el) {
    var c = el.closest('.pvs-ctrl--below');
    return c ? document.querySelector('.pvs-media[data-k="' + c.dataset.for + '"]') : el.closest('.pvs-media');
  }
  function setBtn(v) {
    document.body.setAttribute('data-btn', v);
    document.querySelectorAll('.pv-switch [data-b]').forEach(function (x) { x.setAttribute('aria-pressed', x.dataset.b === v); });
  }
  // never starts by itself; pauses when scrolled away
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      var m = e.target, p = players[m.dataset.k];
      if (!e.isIntersecting && p && !m.classList.contains('is-paused')) p.pause().catch(function () {});
    });
  }, { threshold: 0.25 });

  function set(v) {
    unmountAll();
    document.body.setAttribute('data-pv', v);
    document.querySelectorAll('.pv-switch [data-v]').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.v === v); });
    document.querySelector('.pv-switch .pv-desc').textContent = DESC[v];
    history.replaceState(null, '', '#' + v);
    document.querySelectorAll('.pvs-media').forEach(function (m) { m.classList.add('is-paused'); }); syncLabels();
    closeModal(); document.querySelectorAll('.pvs-inl iframe, iframe.pv-full').forEach(function (f) { f.remove(); }); document.querySelectorAll('.pvs-media.is-full').forEach(function (m) { m.classList.remove('is-full'); }); var m = visibleMedia(); io.disconnect(); if (m) io.observe(m);
  }

  document.addEventListener('click', function (e) {
    var sw = e.target.closest('.pv-switch [data-v]'); if (sw) { set(sw.dataset.v); return; }
    var sb = e.target.closest('.pv-switch [data-b]'); if (sb) { setBtn(sb.dataset.b); return; }
    if (e.target.closest('.pv-go')) {
      var s = document.querySelector('.pvs--' + document.body.dataset.pv + ', .pvs-story--' + document.body.dataset.pv);
      scrollTo({ top: s.getBoundingClientRect().top + scrollY - 110, behavior: 'smooth' }); return;
    }
    if (e.target.closest('[data-pv-modal]')) { openModal(); return; }
    var inl = e.target.closest('[data-pv-inline]');
    if (inl) { var w = inl.parentElement; if (w.querySelector('iframe')) return;
      var f = document.createElement('iframe'); f.src = MODAL_SRC; f.allow = 'autoplay; fullscreen; picture-in-picture'; f.allowFullscreen = true; f.title = 'וידאו';
      w.appendChild(f); return; }
    if (e.target.closest('.pvs-close') || (e.target.classList && e.target.classList.contains('pvs-modal'))) { closeModal(); return; }
    // H: the whole video is the play button -> Vimeo's own player (seek, volume, fullscreen) in place
    var hm = e.target.closest('.pvs-media'); if (hm && hm.querySelector('.vx-pbtn')) {
      preloadH(hm).play().catch(function () {}); return;   // keyboard / fallback – a mouse click lands inside the preloaded player itself
    }
    var b = e.target.closest('.pvs-ctrl button'), m = mediaOf(e.target); if (!m) return;
    var act = b ? b.dataset.act : 'pause';
    if (act === 'pause') {
      if (m.classList.contains('is-paused')) { var p = mount(m); m.classList.remove('is-paused'); p.play().catch(function () {}); }
      else { m.classList.add('is-paused'); players[m.dataset.k].pause(); }
    } else {
      var on = !m.classList.contains('is-sound'), q = players[m.dataset.k];
      m.classList.toggle('is-sound', on);
      if (q) q.setMuted(!on).then(function () { if (on) return q.setVolume(1); });
    }
    setTimeout(syncLabels, 50); syncLabels();
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeModal(); });
  addEventListener('resize', function () { document.querySelectorAll('.pvs-media').forEach(fit); });

  // H: Vimeo's player is loaded in advance, invisible, on top of the cover – the click lands inside it, so it starts WITH SOUND
  var hPlayer = null;
  function preloadH(hm) {
    if (hPlayer && hm.querySelector('iframe.pv-full')) return hPlayer;
    var ff = document.createElement('iframe'); ff.className = 'pv-full';
    ff.src = MODAL_SRC.replace('&autoplay=1', '') + '&playsinline=1';
    ff.allow = 'autoplay; fullscreen; picture-in-picture'; ff.allowFullscreen = true; ff.title = 'וידאו';
    hm.appendChild(ff); hPlayer = new Vimeo.Player(ff);
    hPlayer.on('play', function () { hm.classList.add('is-full'); });
    return hPlayer;
  }
  function start() {
    set('h'); setBtn('red');
    var hm = document.querySelector('.pvs-story--h .pvs-media'); if (!hm || !hm.querySelector('.vx-pbtn')) return;
    var io2 = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { io2.disconnect(); preloadH(hm); } }, { rootMargin: '600px' });
    io2.observe(hm);
  }
  if (window.Vimeo) start(); else document.querySelector('script[data-vimeo-api]').addEventListener('load', start);
})();
