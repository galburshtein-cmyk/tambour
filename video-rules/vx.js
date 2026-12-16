// Shared video component for the video-rules demos.
// .pvs-media[data-vid][data-hash][data-ratio="16/9"|"9/16"]  – cover + corner play/mute, plays in place on click (Vimeo, no Vimeo chrome)
// .pvs-media[data-auto]                                      – mood video: muted loop while on screen, corner pause only (site hero pattern)
// .pvs-media[data-yt]                                        – YouTube: cover + same corner play; on click the YouTube player takes over
// [data-modal-vid][data-modal-hash]                          – card that opens the site's video window (horizontal grids of 2+)
// One video plays at a time; a video scrolled away pauses.
(function () {
  var opt = (new URLSearchParams(location.search).get('play') || localStorage.getItem('vx-play') || 'a').toLowerCase();
  opt = 'site'; // chosen: the site's video-card button (options A/B/C closed)
  localStorage.setItem('vx-play', opt); document.documentElement.dataset.play = opt;
  document.querySelectorAll('[data-play-opt]').forEach(function (a) { if (a.dataset.playOpt === opt) a.setAttribute('aria-current', 'true'); });
  var pb = 'a'; // decided: outline-only button, no options
  // cover treatment: ?fx=blur|dark (remembered), default blur
  var fx = 'dark'; // decided 2026-12-13: darkening, not blur
  if (!/^(blur|dark)$/.test(fx)) fx = 'blur';
  localStorage.setItem('vx-fx', fx); document.documentElement.dataset.fx = fx;
  var markFx = function () { document.querySelectorAll('[data-fx-opt]').forEach(function (a) { if (a.dataset.fxOpt === fx) a.setAttribute('aria-current', 'true'); }); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', markFx); else markFx();

  if (!/^[abc]$/.test(pb)) pb = 'a';
  localStorage.setItem('vx-pb', pb); document.documentElement.dataset.pb = pb;
  document.querySelectorAll('[data-pb-opt]').forEach(function (a) { if (a.dataset.pbOpt === pb) a.setAttribute('aria-current', 'true'); });
  var g = new URLSearchParams(location.search).get('g') || 'a'; if (!/^[a-f]$/.test(g)) g = 'a';
  document.documentElement.dataset.g = g;
  document.querySelectorAll('[data-g-opt]').forEach(function (a) { if (a.dataset.gOpt === g) a.setAttribute('aria-current', 'true'); });
  var players = {}, fulls = {}, seq = 0;
  function ratio(m) { var r = (m.dataset.ratio || '16/9').split('/'); return r[0] / r[1]; }
  function key(m) { if (!m.dataset.k) m.dataset.k = 'm' + (++seq); return m.dataset.k; }
  function bgSrc(m) {
    return 'https://player.vimeo.com/video/' + m.dataset.vid + '?' + (m.dataset.hash ? 'h=' + m.dataset.hash + '&' : '') +
      'background=1&autoplay=1&muted=1&loop=1&autopause=0&controls=0&title=0&byline=0&portrait=0&dnt=1';
  }
  function fit(m) {
    var f = m.querySelector('iframe.vx-bg'); if (!f) return;
    var w = m.clientWidth, h = m.clientHeight, r = ratio(m);
    if (w / h > r) { f.style.width = w + 'px'; f.style.height = Math.ceil(w / r) + 'px'; }
    else { f.style.height = h + 'px'; f.style.width = Math.ceil(h * r) + 'px'; }
  }
  function sync() {
    document.querySelectorAll('.pvs-media').forEach(function (m) {
      var pb = m.querySelector('[data-act="pause"]'), mb = m.querySelector('[data-act="mute"]');
      if (pb) pb.setAttribute('aria-label', m.classList.contains('is-paused') ? 'הפעלת וידאו' : 'השהיית וידאו');
      if (mb) mb.setAttribute('aria-label', m.classList.contains('is-sound') ? 'השתקת וידאו' : 'הפעלת סאונד');
    });
  }
  function mount(m) {
    var k = key(m); if (players[k]) return players[k];
    var f = document.createElement('iframe'); f.className = 'vx-bg'; f.src = bgSrc(m); f.tabIndex = -1;
    f.allow = 'autoplay; fullscreen; picture-in-picture'; f.title = m.dataset.title || 'וידאו';
    m.insertBefore(f, m.firstChild); fit(m);
    var p = new Vimeo.Player(f);
    p.on('play', function () {
      m.classList.add('is-ready'); m.classList.remove('is-paused');
      var snd = m.classList.contains('is-sound'); p.setMuted(!snd).then(function () { if (snd) return p.setVolume(1); }); sync();
    });
    p.on('pause', function () { m.classList.add('is-paused'); sync(); });
    players[k] = p; return p;
  }
  function pauseOthers(m) {
    document.querySelectorAll('.pvs-media').forEach(function (o) {
      if (o === m || o.hasAttribute('data-auto')) return;
      var p = players[o.dataset.k];
      if (p && !o.classList.contains('is-paused')) { o.classList.add('is-paused'); p.pause().catch(function () {}); }
      var fq = fulls[o.dataset.k]; if (fq) fq.pause().catch(function () {});
      var yt = o.querySelector('iframe.vx-yt'); if (yt) { yt.remove(); o.classList.remove('is-yt'); o.classList.add('is-paused'); }
    });
  }
  function play(m) {
    pauseOthers(m); closeModal();
    if (m.dataset.yt) {
      if (m.querySelector('iframe.vx-yt')) return;
      var f = document.createElement('iframe'); f.className = 'vx-yt'; f.title = m.dataset.title || 'וידאו';
      f.src = 'https://www.youtube.com/embed/' + m.dataset.yt + '?autoplay=1&rel=0&playsinline=1';
      f.allow = 'autoplay; fullscreen; picture-in-picture; encrypted-media'; f.allowFullscreen = true;
      m.appendChild(f); m.classList.add('is-yt'); m.classList.remove('is-paused'); return;
    }
    if (!m.hasAttribute('data-auto')) { full(m); return; }
    var p = mount(m); m.classList.remove('is-paused', 'user-paused'); p.play().catch(function () {});
  }
  // content video: Vimeo's own player (controls bar, no title/byline/portrait) is loaded in advance, invisible, ON TOP of the cover.
  // So the click lands inside Vimeo's player itself and the browser lets it start WITH SOUND (no "Unmute").
  // Once it plays, the player shows and the cover goes. Keyboard (Enter on the play button) starts it through the API.
  // touch / mobile (Gal: no hover there): Vimeo hides its bar while playing, so the player gets our own bar, visible from the start
  var TOUCH = matchMedia('(hover: none), (width <= 768px)');
  var I_PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5v14l12-7z" fill="currentColor"/></svg>',
      I_PAUSE = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" fill="currentColor"/></svg>',
      I_FS = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5" fill="none" stroke="currentColor" stroke-width="2"/></svg>';
  function tfmt(s) { s = Math.max(0, Math.floor(s || 0)); return Math.floor(s / 60) + ':' + ('0' + s % 60).slice(-2); }
  function ctl(m, fp) {
    var c = document.createElement('div'); c.className = 'vx-ctl';
    c.innerHTML = '<button type="button" class="vx-ctl-pp" aria-label="הפעלה">' + I_PLAY + '</button>' +
      '<div class="vx-ctl-track" role="slider" aria-label="מיקום בסרטון" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><i></i></div>' +
      '<span class="vx-ctl-t">0:00</span><button type="button" class="vx-ctl-fs" aria-label="מסך מלא">' + I_FS + '</button>';
    m.appendChild(c); m.classList.add('has-ctl');
    var bar = c.querySelector('.vx-ctl-track i'), tt = c.querySelector('.vx-ctl-t'), tr = c.querySelector('.vx-ctl-track'), pp = c.querySelector('.vx-ctl-pp');
    fp.getDuration().then(function (d) { m.dataset.dur = d; tt.textContent = tfmt(d); }).catch(function () {});
    fp.on('timeupdate', function (d) { bar.style.width = (d.percent * 100) + '%'; tr.setAttribute('aria-valuenow', Math.round(d.percent * 100)); tt.textContent = tfmt(d.seconds) + ' / ' + tfmt(d.duration); });
    function st(on) { m.classList.toggle('is-playing', on); pp.innerHTML = on ? I_PAUSE : I_PLAY; pp.setAttribute('aria-label', on ? 'השהיה' : 'הפעלה'); }
    fp.on('play', function () { st(true); }); fp.on('pause', function () { st(false); }); fp.on('ended', function () { st(false); });
  }
  function preload(m) {
    var k = key(m); if (fulls[k] || !m.dataset.vid) return fulls[k];
    var touch = TOUCH.matches;
    var f = document.createElement('iframe'); f.className = 'vx-full'; f.title = m.dataset.title || 'וידאו';
    f.allow = 'autoplay; fullscreen; picture-in-picture'; f.allowFullscreen = true;
    f.src = 'https://player.vimeo.com/video/' + m.dataset.vid + '?' + (m.dataset.hash ? 'h=' + m.dataset.hash + '&' : '') +
      'title=0&byline=0&portrait=0&color=db0032&playsinline=1&dnt=1' + (touch ? '&controls=0' : '');
    m.appendChild(f);
    var fp = fulls[k] = new Vimeo.Player(f);
    if (touch) ctl(m, fp);
    fp.on('play', function () {
      m.classList.add('is-full'); m.classList.remove('is-paused'); pauseOthers(m);
      if (players[k]) players[k].pause().catch(function () {});
    });
    fp.on('pause', function () { m.classList.add('is-paused'); });
    return fp;
  }
  function full(m) {
    m.classList.remove('is-paused'); var fp = preload(m);
    fp.play().catch(function () { return fp.setMuted(true).then(function () { return fp.play(); }); }).catch(function () {});   // a browser that refuses sound starts it muted
  }
  function pause(m, byUser) {
    m.classList.add('is-paused'); if (byUser) m.classList.add('user-paused');
    var p = players[m.dataset.k]; if (p) p.pause().catch(function () {});
  }

  // site video window (same as .video-modal: grey overlay, 1280x720, dark round close)
  function modalEl() {
    var md = document.querySelector('.pvs-modal'); if (md) return md;
    md = document.createElement('div'); md.className = 'pvs-modal'; md.setAttribute('role', 'dialog'); md.setAttribute('aria-modal', 'true'); md.setAttribute('aria-label', 'וידאו');
    md.innerHTML = '<div class="pvs-box"><button class="pvs-close" type="button" aria-label="סגירה"><svg width="32" height="32" viewBox="0 0 32 32" fill="none"><circle cx="16" cy="16" r="16" fill="rgba(0,0,0,0.6)"/><path d="M21 11L11 21M11 11L21 21" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></button></div>';
    document.body.appendChild(md); return md;
  }
  var lastTrigger = null;
  function openModal(t) {
    pauseOthers(null); lastTrigger = t;
    var md = modalEl(), box = md.querySelector('.pvs-box');
    var f = document.createElement('iframe'); f.title = 'וידאו'; f.allow = 'autoplay; fullscreen; picture-in-picture'; f.allowFullscreen = true;
    f.src = 'https://player.vimeo.com/video/' + t.dataset.modalVid + '?' + (t.dataset.modalHash ? 'h=' + t.dataset.modalHash + '&' : '') + 'autoplay=1&title=0&byline=0&portrait=0&color=db0032&dnt=1';
    box.classList.toggle('is-v', t.dataset.modalRatio === '9/16');
    box.appendChild(f); md.classList.add('is-open'); md.querySelector('.pvs-close').focus();
  }
  function closeModal() {
    var md = document.querySelector('.pvs-modal'); if (!md || !md.classList.contains('is-open')) return;
    md.classList.remove('is-open'); var f = md.querySelector('iframe'); if (f) f.remove();
    if (lastTrigger) lastTrigger.focus();
  }

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      var m = e.target;
      if (m.hasAttribute('data-auto')) {
        if (e.isIntersecting && !m.classList.contains('user-paused')) { mount(m).play().catch(function () {}); }
        else if (!e.isIntersecting && players[m.dataset.k]) players[m.dataset.k].pause().catch(function () {});
      } else if (!e.isIntersecting && fulls[m.dataset.k]) fulls[m.dataset.k].pause().catch(function () {});
      else if (!e.isIntersecting && players[m.dataset.k] && !m.classList.contains('is-paused')) pause(m);
    });
  }, { threshold: 0.25 });

  document.addEventListener('click', function (e) {
    var mt = e.target.closest('[data-modal-vid]'); if (mt) { openModal(mt); return; }
    if (e.target.closest('.pvs-close') || (e.target.classList && e.target.classList.contains('pvs-modal'))) { closeModal(); return; }
    var arrow = e.target.closest('.vr-head .vr-arrow');
    if (arrow) {
      var track = arrow.closest('.vr').querySelector('.vr-track, .vr-vset'), card = track.firstElementChild;
      var step = card ? card.getBoundingClientRect().width : track.clientWidth / 3;
      track.scrollBy({ left: arrow.dataset.dir === 'next' ? -step : step, behavior: 'smooth' }); return; // RTL: next = to the left
    }
    var m = e.target.closest('.pvs-media'); if (!m || m.classList.contains('is-yt') || m.classList.contains('vx-empty')) return;
    var fq = fulls[m.dataset.k];
    if (fq && m.classList.contains('has-ctl')) {
      if (e.target.closest('.vx-ctl-fs')) { fq.requestFullscreen().catch(function () {}); return; }
      var tk = e.target.closest('.vx-ctl-track');
      if (tk) { var r = tk.getBoundingClientRect(), x = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)); fq.setCurrentTime(x * (+m.dataset.dur || 0)).catch(function () {}); if (!m.classList.contains('is-playing')) play(m); return; }
      if (m.classList.contains('is-playing')) { fq.pause().catch(function () {}); return; }
    }
    if (!m.hasAttribute('data-auto')) { play(m); return; }
    var b = e.target.closest('.pvs-ctrl button'), act = b ? b.dataset.act : 'pause';
    if (act === 'pause') { if (m.classList.contains('is-paused')) play(m); else pause(m, true); }
    else {
      var on = !m.classList.contains('is-sound'), q = players[m.dataset.k];
      m.classList.toggle('is-sound', on);
      if (q) q.setMuted(!on).then(function () { if (on) return q.setVolume(1); });
    }
    setTimeout(sync, 50); sync();
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeModal(); });
  addEventListener('resize', function () { document.querySelectorAll('.pvs-media').forEach(fit); });
  // the box can also change size without a window resize (fonts, images, layout) – keep the player fitted
  if (window.ResizeObserver) { var ro = new ResizeObserver(function (es) { es.forEach(function (e) { fit(e.target); }); }); document.querySelectorAll('.pvs-media').forEach(function (m) { ro.observe(m); }); }

  // dark default thumbnail -> show a frame from inside the video as the cover (demo stand-in for a chosen cover image)
  function coverFrame(m) {
    var p = mount(m), t = parseFloat(m.dataset.coverTime), done = false;
    p.on('play', function once() {
      if (done) return; done = true;
      p.setCurrentTime(t).then(function () { return p.pause(); }).then(function () { m.classList.add('is-ready', 'is-paused'); sync(); });
    });
  }
  var coverIO = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { if (e.isIntersecting) { coverIO.unobserve(e.target); coverFrame(e.target); } });
  }, { rootMargin: '400px' });
  var preIO = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { if (e.isIntersecting) { preIO.unobserve(e.target); preload(e.target); } });
  }, { rootMargin: '600px' });
  function start() {
    document.querySelectorAll('.pvs-media').forEach(function (m) {
      key(m); if (!m.hasAttribute('data-auto')) m.classList.add('is-paused'); io.observe(m);
      if (m.dataset.coverTime) coverIO.observe(m);
      if (!m.hasAttribute('data-auto') && m.dataset.vid && !m.closest('.vx-modal,.vr-modal')) preIO.observe(m);
    });
    sync();
  }
  if (window.Vimeo) start(); else { var s = document.querySelector('script[src*="player.vimeo.com/api"]'); s.addEventListener('load', start); }
})();

/* Grid lines around every video (Gal, 2026-12-13 – "like Careers, on every page"): a pink line on the video's top and bottom edges
   running the full screen width, and one on each side running the full height of the video's section. Desktop only.
   Drawn in one layer from the videos' real positions, so it fits every layout. */
(function () {
  if (window.__vxGrid || /video-compare/.test(location.pathname)) return; window.__vxGrid = 1;
  var layer;
  // the video's own section: the closest page section around it (not the whole page)
  var SEC = '.video-block,.promotional-banner,.vx-vsec,.vx-mintsec,.story-section,.vx-moodband,.vr,section';
  function sectionOf(m) {
    var s = m.closest(SEC), h = m.getBoundingClientRect().height;
    if (s && s.getBoundingClientRect().height < h + 2 && s.parentElement) { var p = s.parentElement.closest(SEC); if (p) s = p; }
    return s || m;
  }
  function near(el, dir) { // the next (dir 1) or previous (-1) visible block after el in the page
    for (var e = el; e && e !== document.body; e = e.parentElement) {
      for (var n = dir > 0 ? e.nextElementSibling : e.previousElementSibling; n; n = dir > 0 ? n.nextElementSibling : n.previousElementSibling) {
        if (/^(SCRIPT|STYLE|LINK)$/.test(n.tagName) || n.classList.contains('border') || n.classList.contains('vx-grid')) continue;
        var cs = getComputedStyle(n); if (cs.display === 'none' || cs.position === 'absolute' || cs.position === 'fixed' || !n.offsetHeight) continue;
        return n;
      }
    }
    return null;
  }
  function draw() {
    if (!layer) {
      // Gal: the grid moved with the scroll – the layer must scroll WITH the content whatever scrolls (window, body or a wrapper),
      // so it sits in a 0-height positioned anchor at the start of the videos' own scroller (not loose in the page's initial box)
      var v0 = document.querySelector('.pvs-media'), sc = document.body;
      for (var e = v0 && v0.parentElement; e && e !== document.body; e = e.parentElement) { var oy = getComputedStyle(e).overflowY; if ((oy === 'auto' || oy === 'scroll') && e.scrollHeight > e.clientHeight) { sc = e; break; } }
      var anchor = document.createElement('div'); anchor.className = 'vx-grid-anchor'; anchor.setAttribute('aria-hidden', 'true');
      anchor.style.cssText = 'position:relative;height:0;width:100%;margin:0;padding:0;border:0;overflow:visible';
      sc.insertBefore(anchor, sc.firstChild);
      layer = document.createElement('div'); layer.className = 'vx-grid'; layer.setAttribute('aria-hidden', 'true');
      layer.style.cssText = 'position:absolute;top:0;left:0;overflow:hidden;pointer-events:none;z-index:20';
      anchor.appendChild(layer);
    }
    layer.innerHTML = '';
    if (innerWidth <= 768) return;
    var W = document.documentElement.clientWidth;
    layer.style.width = W + 'px'; layer.style.height = Math.max(document.documentElement.scrollHeight, document.body.scrollHeight) + 'px';
    // positions relative to the layer itself: right whatever scrolls (the window, or the body in some browsers / RTL setups)
    var L = layer.getBoundingClientRect(), sy = -L.top, sx = -L.left;
    var out = [], vids = [];
    document.querySelectorAll('.pvs-media').forEach(function (m) {
      if (!m.offsetWidth || m.closest('.vx-modal,.vr-modal,[hidden],.vp-row,.vx-ssv,.vr-solo')) return;
      var r = m.getBoundingClientRect(), s = sectionOf(m).getBoundingClientRect();
      var o = { t: r.top + sy, b: r.bottom + sy, l: r.left + sx, r: r.right + sx, st: s.top + sy, sb: s.bottom + sy, noUp: !!m.closest('.vx-master-banner, .promotional-banner--vertical-video, .vr-vset, .vr-vtrack, .vr-track, .vx-pair') }; // Master / course banner (Gal): no side lines in the strip above the videos
      // an empty strip between this section and the next / previous one: the side lines run through it (no gap in the grid)
      var nb = near(sectionOf(m), 1), pb = near(sectionOf(m), -1);
      if (nb) { var y = nb.getBoundingClientRect().top + sy; if (y > o.sb && y - o.sb <= 200) o.sb = y; }
      if (pb) { var y2 = pb.getBoundingClientRect().bottom + sy; if (y2 < o.st && o.st - y2 <= 200) o.st = y2; }
      vids.push(o);
    });
    // a pair: no site line in the gap between two videos (in any row) – each video's own side lines run through those rows instead
    var hidden = Array.prototype.slice.call(document.querySelectorAll('.vx-gap-hidden'));
    hidden.forEach(function (e) { e.classList.remove('vx-gap-hidden'); });
    vids.forEach(function (a) { vids.forEach(function (b) {
      if (a === b || b.l <= a.r || b.l - a.r > 120 || Math.abs(a.t - b.t) > 4) return;
      document.querySelectorAll('span.border, .border').forEach(function (e) {
        var q = e.getBoundingClientRect(); if (q.width > 2 || getComputedStyle(e).display === 'none') return;
        var x = q.left + sx; if (x <= a.r + 1 || x >= b.l - 1) return;
        e.classList.add('vx-gap-hidden');
        var row = (e.parentElement.closest('[class*="-gap"]') || e.parentElement).getBoundingClientRect(); // the line's own row, as it is sized now
        q = !q.height ? row : { top: Math.max(q.top, row.top), bottom: Math.min(q.bottom, row.bottom) }; // not animated in yet: the row; else kept inside the row
        [a, b].forEach(function (v) { v.st = Math.min(v.st, q.top + sy); v.sb = Math.max(v.sb, q.bottom + sy); });
      });
    }); });
    var siteX = [];
    document.querySelectorAll('.border').forEach(function (e) {
      if (e.classList.contains('vx-gap-hidden')) return;
      var q = e.getBoundingClientRect(); if (q.width <= 2 && q.height > 0) siteX.push(Math.round(q.left) + sx);
    });
    function snap(x) { for (var i = 0; i < siteX.length; i++) if (Math.abs(siteX[i] - x) <= 2) return siteX[i]; return x; }
    vids.forEach(function (v) {
      function Y(x) { return Math.round(x - sy) + sy; } function X(x) { return Math.round(x - sx) + sx; } // whole screen pixels (the layer may sit at a fraction)
      var t = Y(v.t) - 1, b = Y(v.b), l = snap(X(v.l) - 1), rr = snap(X(v.r)), st = Y(v.noUp ? v.t : v.st), h = Y(v.noUp ? v.b : v.sb) - st;
      out.push('<i style="top:' + t + 'px;left:0;width:100%;height:1px"></i>', '<i style="top:' + b + 'px;left:0;width:100%;height:1px"></i>',
        '<i style="left:' + l + 'px;top:' + st + 'px;height:' + h + 'px;width:1px"></i>',
        '<i style="left:' + rr + 'px;top:' + st + 'px;height:' + h + 'px;width:1px"></i>');
    });
    layer.innerHTML = out.join('');
  }
  var q; function later() { clearTimeout(q); q = setTimeout(draw, 120); }
  addEventListener('load', later); addEventListener('resize', later);
  document.addEventListener('scroll', later, { passive: true, capture: true }); // any scroller (window or body); the site's lines animate in when scrolled into view
  if (window.ResizeObserver) new ResizeObserver(later).observe(document.body);
  document.addEventListener('DOMContentLoaded', later); [800, 1500, 2500, 4000, 6000, 9000].forEach(function (t) { setTimeout(draw, t); });
  // self-check (Gal: a line was left crossing the videos): redraw whenever any video moved or resized since the last draw, whatever caused it
  var sig = ''; setInterval(function () {
    var k = innerWidth + '|' + Array.prototype.map.call(document.querySelectorAll('.pvs-media'), function (m) {
      var r = m.getBoundingClientRect(), o = layer ? layer.getBoundingClientRect() : { top: 0, left: 0 }; return Math.round(r.top - o.top) + ',' + Math.round(r.bottom - o.top) + ',' + Math.round(r.left - o.left) + ',' + Math.round(r.width);
    }).join(';');
    if (k !== sig) { sig = k; draw(); }
  }, 400);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(later);
})();

// mosaic: mark the tiles that stand on the outer left / right edge (by position, so it holds for any number of tiles and on mobile) – vx.css runs their lines to the screen edge
(function () {
  function mark(g) {
    var G = g.getBoundingClientRect(); if (!G.width) return;
    Array.prototype.forEach.call(g.children, function (t) {
      var r = t.getBoundingClientRect();
      t.classList.toggle('is-ol', r.left - G.left < 3); t.classList.toggle('is-or', G.right - r.right < 3);
    });
  }
  function init() {
    var gs = document.querySelectorAll('.vr-mix .vr-gal'); if (!gs.length) return;
    var ro = window.ResizeObserver && new ResizeObserver(function (es) { es.forEach(function (e) { mark(e.target); }); }); // also fires when a hidden case is shown
    Array.prototype.forEach.call(gs, function (g) { mark(g); if (ro) ro.observe(g); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();

// row arrows: grey (aria-disabled) on the side where the row has nowhere left to go
(function () {
  function init() {
    Array.prototype.forEach.call(document.querySelectorAll('.vr-head .vr-arrows'), function (box) {
      var t = box.closest('.vr').querySelector('.vr-track, .vr-vset'); if (!t) return;
      var prev = box.querySelector('[data-dir="prev"]'), next = box.querySelector('[data-dir="next"]');
      function set() {
        var max = t.scrollWidth - t.clientWidth, x = Math.abs(t.scrollLeft), tol = 45; // the row rests on its side padding (36px), not on 0
        prev.setAttribute('aria-disabled', String(x <= tol)); next.setAttribute('aria-disabled', String(max - x <= tol));
      }
      t.addEventListener('scroll', set, { passive: true }); addEventListener('resize', set); addEventListener('load', set);
      if (window.ResizeObserver) new ResizeObserver(set).observe(t);
      set();
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();

// mobile rows: progress dashes + arrows UNDER the row (.vr-nav; shown up to 768px). One dash per item; in the two-row mosaic (.vr-just) one dash per screenful, as its rows do not share edges. The red one is where the row stands.
(function () {
  function init() {
    Array.prototype.forEach.call(document.querySelectorAll('.vr-grid, .vr-track, .vr-vset, .vx-spec-m > .vx-pair, .vr-just'), function (row) {
      var just = row.classList.contains('vr-just'); if (!just && row.children.length < 2) return;
      var nav = document.createElement('div'); nav.className = 'vr-nav';
      nav.innerHTML = '<div class="vr-dots" aria-hidden="true"></div><div class="vr-arrows">' +
        '<button type="button" class="vr-arrow" data-dir="prev" aria-label="הקודם"></button><button type="button" class="vr-arrow vr-arrow--next" data-dir="next" aria-label="הבא"></button></div>';
      row.insertAdjacentElement('afterend', nav);
      var dots = nav.querySelector('.vr-dots'), prev = nav.querySelector('[data-dir="prev"]'), next = nav.querySelector('[data-dir="next"]'), at = 0;
      function steps() {
        if (just) { // equal moves of about one 16:9, from the start to the very end
          var mx = row.scrollWidth - row.clientWidth, k = mx > 2 ? Math.max(1, Math.round(mx / (row.clientWidth * .78))) : 0, o = [];
          for (var q = 0; q <= k; q++) o.push((k ? -mx * q / k : 0) - row.scrollLeft);
          return o;
        }
        // each step's distance from the frame line (0 = standing on it), right to left
        var edge = row.getBoundingClientRect().right - parseFloat(getComputedStyle(row).paddingRight), out = [];
        Array.prototype.forEach.call(row.children, function (c) { var d = c.getBoundingClientRect().right - edge; if (!out.some(function (o) { return Math.abs(o - d) < 4; })) out.push(d); });
        return out.sort(function (a, b) { return b - a; });
      }
      function set() {
        if (!row.offsetWidth || innerWidth > 768) return;
        var st = steps(), n = st.length, max = row.scrollWidth - row.clientWidth, x = Math.abs(row.scrollLeft);
        at = 0; for (var i = 1; i < n; i++) if (Math.abs(st[i]) < Math.abs(st[at])) at = i;
        if (max > 2 && max - x <= 2) at = n - 1;
        if (dots.children.length !== n) dots.innerHTML = new Array(n + 1).join('<i></i>');
        for (var j = 0; j < n; j++) dots.children[j].classList.toggle('is-on', j === at);
        prev.setAttribute('aria-disabled', String(at === 0)); next.setAttribute('aria-disabled', String(at === n - 1));
      }
      nav.addEventListener('click', function (e) {
        var b = e.target.closest('.vr-arrow'); if (!b) return;
        var st = steps(), to = at + (b === next ? 1 : -1); if (to < 0 || to >= st.length) return;
        row.scrollBy({ left: st[to], behavior: 'smooth' });
      });
      row.addEventListener('scroll', set, { passive: true }); addEventListener('resize', set);
      if (window.ResizeObserver) new ResizeObserver(set).observe(row);
      set();
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();

// accessibility: a row that scrolls sideways can be reached with Tab and moved with the keyboard's arrow keys (images alone take no focus); only while it really scrolls
(function () {
  function init() {
    Array.prototype.forEach.call(document.querySelectorAll('.vr-grid, .vr-track, .vr-vset, .vx-spec-m > .vx-pair, .vr-just'), function (row) {
      function set() {
        if (row.offsetWidth && row.scrollWidth - row.clientWidth > 2) { row.tabIndex = 0; row.setAttribute('role', 'group'); row.setAttribute('aria-label', 'גלריה'); }
        else { row.removeAttribute('tabindex'); row.removeAttribute('role'); row.removeAttribute('aria-label'); }
      }
      set(); addEventListener('resize', set); addEventListener('load', set);
      if (window.ResizeObserver) new ResizeObserver(set).observe(row);
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
