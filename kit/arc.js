/* 2HUNDRED arc.js: the brand's instrument, drawn in SVG with the app's own geometry
   (src/ui/charts.jsx LifeArc and src/pages/Join.jsx GoalArc). Needs brand.css.

   Use:
     TwoHundred.arc(element, {kind: 'life', age: 36, life: 78, goal: 200, tone: 'white'});
     TwoHundred.arc(element, {kind: 'goal', tone: 'ink'});         // the 0 to 200 scale
     TwoHundred.arc(element, {kind: 'day', tone: 'ink'});          // a day on a shallow arc
   Options: kind 'life' | 'goal' | 'day'; age, life, goal (numbers; life must sit above age and up to
   goal, otherwise it is clamped and a warning is logged); tone 'white' (on pictures) or 'ink' (on light
   grounds); mini true drops the words at the ends; draw true draws the line once, when the arc first
   comes into view (skipped with reduced motion). Words that would be smaller than 11 px on screen are
   left out. HTML added after the page loaded: call TwoHundred.drawArcs(container).

   Or in HTML, no script of your own:
     <div data-arc="life" data-age="36" data-life="78" data-goal="200" data-tone="ink" data-draw></div>
   Every [data-arc] element is drawn when the page loads. */
(function () {
  'use strict';
  var CX = 170, CY = 164, R = 122;
  function polar(cx, cy, r, deg) { return [cx + r * Math.cos(deg * Math.PI / 180), cy - r * Math.sin(deg * Math.PI / 180)]; }
  function f(n) { return n.toFixed(1); }
  function arcPath(cx, cy, r, from, to) {
    var a = polar(cx, cy, r, from), b = polar(cx, cy, r, to);
    return 'M' + f(a[0]) + ' ' + f(a[1]) + 'A' + r + ' ' + r + ' 0 ' + (Math.abs(from - to) > 180 ? 1 : 0) + ' 1 ' + f(b[0]) + ' ' + f(b[1]);
  }
  function line(a, b, cls) { return '<line x1="' + f(a[0]) + '" y1="' + f(a[1]) + '" x2="' + f(b[0]) + '" y2="' + f(b[1]) + '" class="' + cls + '"/>'; }
  function dotAt(p, r) { return '<circle cx="' + f(p[0]) + '" cy="' + f(p[1]) + '" r="9" class="th-halo"/><circle cx="' + f(p[0]) + '" cy="' + f(p[1]) + '" r="' + r + '" class="th-handle"/>'; }

  /* The life gauge: from your age today to the goal, a tick every ten years, the hand at your projected lifespan. */
  function life(o) {
    var age = o.age, lifeAge = o.life, goal = o.goal, s = '';
    var angle = function (x) { return 180 - (x - age) / (goal - age) * 180; };
    var now = angle(lifeAge), h = polar(CX, CY, R, now), n = polar(CX, CY, 44, now);
    s += '<path d="' + arcPath(CX, CY, R, now, 0) + '" class="th-rest"/>';
    s += '<path d="' + arcPath(CX, CY, R, 180, now) + '" class="th-lived" pathLength="1"/>';
    for (var x = Math.ceil((age + 1) / 10) * 10; x <= goal; x += 10) {
      var a = angle(x);
      s += line(polar(CX, CY, R + 8, a), polar(CX, CY, R + 8 + (x % 50 === 0 ? 12 : 8), a), x <= lifeAge ? 'th-tick th-lit' : 'th-tick');
    }
    s += '<g class="th-hand" style="transform-origin:' + CX + 'px ' + CY + 'px;--th-sweep:' + f(now - 180) + 'deg">' + line(n, h, 'th-needle') + dotAt(h, 4) + '</g>';
    if (!o.mini) {
      var l = polar(CX, CY, R + 34, now + 3);
      s += '<text x="' + f(l[0]) + '" y="' + f(l[1]) + '" class="th-age th-strong" text-anchor="middle">' + lifeAge + '</text>';
      s += '<text x="8" y="192" class="th-end"><tspan class="th-b">' + age + '</tspan> today</text>';
      s += '<text x="332" y="192" class="th-end" text-anchor="end">goal <tspan class="th-b">' + goal + '</tspan></text>';
    }
    s += '<circle cx="170" cy="162" r="58" class="th-core-ring"/><circle cx="170" cy="162" r="46" class="th-core"/>';
    s += '<text x="170" y="168" class="th-core-num" text-anchor="middle">' + lifeAge + '</text><text x="170" y="184" class="th-core-unit" text-anchor="middle">years</text>';
    return {box: '0 -8 340 232', label: 'Age ' + age + ' today. Projected lifespan ' + lifeAge + '. Our goal ' + goal + '.', body: s};
  }

  /* The brand's scale: a whole life, from 0 to 200. */
  function goal() {
    var angle = function (x) { return 180 - x / 200 * 180; }, s = '';
    s += '<path d="' + arcPath(CX, CY, R, 180, 0.01) + '" class="th-lived" pathLength="1"/>';
    for (var x = 0; x <= 200; x += 10) {
      var a = angle(x);
      s += line(polar(CX, CY, R + 8, a), polar(CX, CY, R + 8 + (x % 50 === 0 ? 12 : 8), a), 'th-tick th-lit');
    }
    var m = polar(CX, CY, R + 34, 90);
    s += dotAt(polar(CX, CY, R, 0), 4);
    s += '<text x="' + f(m[0]) + '" y="' + f(m[1]) + '" class="th-age" text-anchor="middle">100</text>';
    s += '<text x="48" y="196" class="th-end" text-anchor="middle"><tspan class="th-b">0</tspan></text>';
    s += '<circle cx="170" cy="166" r="70" class="th-core-ring"/><circle cx="170" cy="166" r="56" class="th-core"/>';
    s += '<text x="170" y="174" class="th-core-num th-big" text-anchor="middle">200</text><text x="170" y="194" class="th-core-unit" text-anchor="middle">years</text>';
    return {box: '0 -8 340 252', label: 'A life from 0 to 200 years', body: s};
  }

  /* A day on a shallow arc, as DayArc in the app. The values only shape the ticks. */
  function day() {
    var values = [.18, .3, .52, .74, .6, .42, .5, .82, .66, .38, .24, .16], shown = 7;
    var cx = 170, cy = 372, r = 300, span = 30, s = '';
    var angleAt = function (p) { return 90 + span - p / (values.length - 1) * span * 2; };
    s += '<path d="' + arcPath(cx, cy, r + 62, 90 + span + 2, 90 - span - 2) + '" class="th-ghost"/>';
    s += '<path d="' + arcPath(cx, cy, r, 90 + span + 2, 90 - span - 2) + '" class="th-rest"/>';
    s += '<path d="' + arcPath(cx, cy, r, 90 + span + 2, angleAt(shown)) + '" class="th-lived" pathLength="1"/>';
    for (var i = 0, steps = (values.length - 1) * 3; i <= steps; i++) {
      var p = i / 3, lo = Math.floor(p), hi = Math.min(values.length - 1, lo + 1);
      var v = values[lo] + (values[hi] - values[lo]) * (p - lo), w = [0, .09, -.07, .04, -.1, .06][i % 6];
      var past = p <= shown, len = past ? 4 + Math.pow(Math.max(0, (v + w - .16) / .5), 1.35) * 46 : 3, a = angleAt(p);
      s += line(polar(cx, cy, r + 8, a), polar(cx, cy, r + 8 + len, a), past ? 'th-tick th-lit' : 'th-tick');
    }
    s += dotAt(polar(cx, cy, r, angleAt(shown)), 3.5);
    for (var j = 0; j < values.length; j += 2) {
      var aa = angleAt(j), t = polar(cx, cy, r - 18, aa), hour = 7 + j;
      s += '<text x="' + f(t[0]) + '" y="' + f(t[1]) + '" class="th-hour" text-anchor="middle" transform="rotate(' + f(90 - aa) + ' ' + f(t[0]) + ' ' + f(t[1]) + ')">' + (hour > 12 ? hour - 12 : hour) + (hour >= 12 ? ' pm' : ' am') + '</text>';
    }
    return {box: '-16 0 372 150', label: 'A day drawn as ticks on an arc', body: s};
  }

  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var watcher = null;
  function watch(svg) {
    if (reduce || !('IntersectionObserver' in window)) return;
    watcher = watcher || new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('th-drawn'); watcher.unobserve(e.target); } });
    }, {threshold: 0.3});
    watcher.observe(svg);
  }

  /* Words drawn in the arc stay 11 px or larger on screen. Where the arc is drawn too small for a word, the word is left out. */
  function trimLabels(el, box) {
    var width = el.getBoundingClientRect().width;
    if (!width) return;
    var scale = width / parseFloat(box.split(' ')[2]);
    el.querySelectorAll('text').forEach(function (t) {
      var size = parseFloat(getComputedStyle(t).fontSize) || 11;
      t.style.display = size * scale < 11 ? 'none' : '';
    });
  }

  function num(v, d) { var n = parseFloat(v); return isNaN(n) ? d : n; }

  function arc(el, options) {
    var d = el.dataset || {}, o = options || {};
    var opts = {
      kind: o.kind || d.arc || 'life',
      age: num(o.age, num(d.age, 36)), life: num(o.life, num(d.life, 78)), goal: num(o.goal, num(d.goal, 200)),
      tone: o.tone || d.tone || 'white',
      mini: o.mini != null ? !!o.mini : 'mini' in d,
      draw: o.draw != null ? !!o.draw : 'draw' in d
    };
    if (opts.life <= opts.age || opts.life > opts.goal) {
      var fixed = Math.max(opts.age + 1, Math.min(opts.goal, opts.life));
      if (window.console) console.warn('TwoHundred.arc: life ' + opts.life + ' is outside ' + (opts.age + 1) + ' to ' + opts.goal + '; drawn at ' + fixed + '.');
      opts.life = fixed;
    }
    if (['life', 'goal', 'day'].indexOf(opts.kind) < 0 && window.console) console.warn('TwoHundred.arc: unknown kind "' + opts.kind + '"; drawing "life".');
    var g = opts.kind === 'goal' ? goal() : opts.kind === 'day' ? day() : life(opts);
    el.innerHTML = '<svg class="th-arc' + (opts.tone === 'ink' ? ' th-tone-ink' : '') + '" viewBox="' + g.box + '" role="img" aria-label="' + g.label + '">' + g.body + '</svg>';
    trimLabels(el, g.box);
    if (el.dataset) el.dataset.arcDrawn = '';
    if (opts.draw) watch(el.firstChild);
    return el.firstChild;
  }

  function drawAll(root) { (root || document).querySelectorAll('[data-arc]').forEach(function (el) { arc(el); }); }
  /* When the window changes size, the words are checked again. */
  var resizeTimer;
  window.addEventListener('resize', function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function () {
      document.querySelectorAll('svg.th-arc').forEach(function (svg) { trimLabels(svg.parentNode, svg.getAttribute('viewBox')); });
    }, 150);
  });

  window.TwoHundred = window.TwoHundred || {};
  window.TwoHundred.arc = arc;
  window.TwoHundred.drawArcs = drawAll;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { drawAll(); }); else drawAll();
})();
