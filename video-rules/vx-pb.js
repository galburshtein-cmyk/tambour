// play-button option switch (?pb=a|b|c, remembered) – for pages that don't load vx.js (About, comparison)
(function () {
  var pb = 'a'; // decided: outline-only button, no options
  // cover treatment: ?fx=blur|dark (remembered), default blur
  var fx = 'dark'; // decided 2026-12-13: darkening, not blur
  if (!/^(blur|dark)$/.test(fx)) fx = 'blur';
  localStorage.setItem('vx-fx', fx); document.documentElement.dataset.fx = fx;
  var markFx = function () { document.querySelectorAll('[data-fx-opt]').forEach(function (a) { if (a.dataset.fxOpt === fx) a.setAttribute('aria-current', 'true'); }); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', markFx); else markFx();

  if (!/^[abc]$/.test(pb)) pb = 'a';
  localStorage.setItem('vx-pb', pb); document.documentElement.dataset.pb = pb;
  document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('[data-pb-opt]').forEach(function (a) { if (a.dataset.pbOpt === pb) a.setAttribute('aria-current', 'true'); });
  });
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
      if (!m.offsetWidth || m.closest('.vx-modal,.vr-modal,[hidden],.vp-row')) return;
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
