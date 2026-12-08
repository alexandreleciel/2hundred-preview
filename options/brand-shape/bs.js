/* 2HUNDRED brand shape: six candidate marks, drawn in SVG with exact geometry (8 December 2026).
   Every mark sits in a 100 x 100 box and uses currentColor, so it is ink on pearl and white on mist.
   Line widths are set in screen pixels, so a mark stays thin when large and still holds when small.
   Detail drops with size: l (96 px and up), m (40 to 95), s (22 to 39), xs (under 22).

   In HTML:  <span class="bs-mark" data-size="200"></span> inside an element with data-shape="gauge".
             data-line="1.4" sets the line width in pixels (for very large crops).
   The Health menu: <div class="bs-menu" data-menu></div> inside the same element. */
(function () {
  'use strict';
  var f = function (n) { return +n.toFixed(2); };
  var pol = function (cx, cy, r, deg) { return [cx + r * Math.cos(deg * Math.PI / 180), cy - r * Math.sin(deg * Math.PI / 180)]; };
  // An arc drawn clockwise on screen, from one angle to another (degrees, 0 = right, 90 = up).
  var arc = function (cx, cy, r, from, to) {
    var a = pol(cx, cy, r, from), b = pol(cx, cy, r, to);
    return 'M' + f(a[0]) + ' ' + f(a[1]) + 'A' + r + ' ' + r + ' 0 ' + (from - to > 180 ? 1 : 0) + ' 1 ' + f(b[0]) + ' ' + f(b[1]);
  };
  var ln = function (a, b, w, extra) { return '<line x1="' + f(a[0]) + '" y1="' + f(a[1]) + '" x2="' + f(b[0]) + '" y2="' + f(b[1]) + '" stroke="currentColor" stroke-width="' + f(w) + '" stroke-linecap="round"' + (extra || '') + '/>'; };
  var detail = function (size) { return size >= 96 ? 'l' : size >= 40 ? 'm' : size >= 22 ? 's' : 'xs'; };
  var lineOf = function (size) { return size >= 160 ? 2 : size >= 96 ? 1.8 : size >= 40 ? 1.6 : size >= 22 ? 1.75 : 1.5; };
  var uid = 0;

  /* ---------- 1. Gauge: the 0 to 200 arc, a tick every ten years, the dot at 200. ---------- */
  function gauge(size, px) {
    var d = detail(size), k = 100 / size, L = px * k, T = Math.max(1, px * .6) * k, s = '';
    var r = d === 'l' ? 32 : d === 'm' ? 34 : 36;
    var out = d === 'l' ? 12 : d === 'm' ? 10 : L / 2;
    var dot = d === 'l' ? 3.4 : d === 'm' ? Math.max(4, L * 1.5) : Math.max(5, L * 1.45);
    var halo = d === 'l' || d === 'm' ? dot * 2.3 : dot;
    var cy = 50 + (r + out - halo) / 2;
    s += '<path d="' + arc(50, cy, r, 180, 0) + '" fill="none" stroke="currentColor" stroke-width="' + f(L) + '" stroke-linecap="round"/>';
    if (d === 'l') for (var x = 0; x <= 200; x += 10) {
      var a = 180 - x * .9; s += ln(pol(50, cy, r + 4.5, a), pol(50, cy, r + 4.5 + (x % 50 ? 4.5 : 7.5), a), T);
    }
    if (d === 'm') for (var y = 0; y <= 200; y += 50) {
      var b = 180 - y * .9; s += ln(pol(50, cy, r + 4.5, b), pol(50, cy, r + 10, b), T * 1.15);
    }
    if (halo > dot) s += '<circle cx="' + f(50 + r) + '" cy="' + f(cy) + '" r="' + f(halo) + '" fill="currentColor" opacity=".16"/>';
    s += '<circle cx="' + f(50 + r) + '" cy="' + f(cy) + '" r="' + f(dot) + '" fill="currentColor"/>';
    return s;
  }

  /* ---------- 2. Dial: a ring of 200 fine ticks, one per year. The long tick at the top is 0 and 200. ---------- */
  function dial(size, px) {
    var d = detail(size), k = 100 / size, s = '';
    var n = {l: 200, m: 40, s: 20, xs: 12}[d];
    var w = {l: Math.max(.85, px * .45), m: 1.15, s: 1.6, xs: 1.5}[d] * k;
    var inner = {l: 39, m: 37, s: 33, xs: 31}[d], decade = {l: 35.5, m: 37, s: 33, xs: 31}[d], top = {l: 27, m: 26, s: 22, xs: 20}[d];
    for (var i = 0; i < n; i++) {
      var a = 90 - i * 360 / n, from = i === 0 ? top : (d === 'l' && i % 10 === 0 ? decade : inner);
      s += ln(pol(50, 50, from, a), pol(50, 50, 45, a), i === 0 ? w * (d === 'l' ? 1.8 : 1.25) : w);
    }
    return s;
  }

  /* ---------- 3. Two zeros: the zeros of 200, linked. Two things: prevent, and stay at your peak. ---------- */
  function twin(size, px) {
    var d = detail(size), L = px * 100 / size, s = '';
    var rx = d === 'l' || d === 'm' ? 19 : 20, ry = d === 'l' || d === 'm' ? 25 : 26.5, dx = d === 'l' || d === 'm' ? 14 : 15;
    if (d === 'l' || d === 'm') {
      var h = ry * Math.sqrt(1 - (dx / rx) * (dx / rx));
      s += '<path d="M50 ' + f(50 - h) + 'A' + rx + ' ' + ry + ' 0 0 1 50 ' + f(50 + h) + 'A' + rx + ' ' + ry + ' 0 0 1 50 ' + f(50 - h) + 'Z" fill="currentColor" opacity="' + (d === 'l' ? .16 : .2) + '"/>';
    }
    s += '<ellipse cx="' + (50 - dx) + '" cy="50" rx="' + rx + '" ry="' + ry + '" fill="none" stroke="currentColor" stroke-width="' + f(L) + '"/>';
    s += '<ellipse cx="' + (50 + dx) + '" cy="50" rx="' + rx + '" ry="' + ry + '" fill="none" stroke="currentColor" stroke-width="' + f(L) + '"/>';
    return s;
  }

  /* ---------- 4. Petal: one petal of the Health menu, drawn clean. The tip points to the centre. ---------- */
  var PETAL = 'M50 84C47 84 44.5 82 42.5 79L20.5 46C13 34.5 19.5 19 33.5 17C44.5 15.5 55.5 15.5 66.5 17C80.5 19 87 34.5 79.5 46L57.5 79C55.5 82 53 84 50 84Z';
  function petal(size, px) {
    var d = detail(size), L = px * 100 / size;
    if (d === 's' || d === 'xs') return '<path d="' + PETAL + '" fill="currentColor"/>';
    return '<path d="' + PETAL + '" fill="currentColor" fill-opacity="' + (d === 'l' ? .1 : .16) + '" stroke="currentColor" stroke-width="' + f(L) + '" stroke-linejoin="round"/>' +
      (d === 'l' ? '<path d="M29.5 25.5C36 22.6 43 21.6 50 21.6" fill="none" stroke="currentColor" stroke-width="' + f(L * .85) + '" stroke-linecap="round" opacity=".45"/>' : '');
  }

  /* ---------- 5. Horizon: a half circle rising out of the mist, on one thin line. ---------- */
  function horizon(size, px) {
    var d = detail(size), L = px * 100 / size, s = '';
    if (d === 's' || d === 'xs') {
      var y0 = 50 + (28 - L / 2) / 2;
      return '<path d="M22 ' + f(y0) + 'A28 28 0 0 1 78 ' + f(y0) + 'Z" fill="currentColor"/>' + ln([8, y0], [92, y0], L);
    }
    var mist = d === 'l' ? [[9, 26, 74, .5], [17, 38, 62, .28]] : [[10, 30, 70, .5]];
    var low = mist[mist.length - 1][0], y = 50 + (24 - low) / 2;
    s += '<path d="' + arc(50, y, 24, 180, 0) + '" fill="currentColor" fill-opacity=".1" stroke="currentColor" stroke-width="' + f(L) + '"/>';
    s += ln([12, y], [88, y], L);
    mist.forEach(function (m) { s += ln([m[1], y + m[0]], [m[2], y + m[0]], L, ' opacity="' + m[3] + '"'); });
    return s;
  }

  /* ---------- 6. Glass drop: a drop of clear glass, like the app's thick glass cards. ---------- */
  var DROP = 'M50 13C50 13 77 43 77 61C77 76 65 87 50 87C35 87 23 76 23 61C23 43 50 13 50 13Z';
  function drop(size, px) {
    var d = detail(size), L = px * 100 / size;
    if (d === 's' || d === 'xs') return '<path d="' + DROP + '" fill="currentColor"/>';
    var id = 'bs-drop-' + (++uid), s = '';
    s += '<defs><linearGradient id="' + id + '" x1="0" y1="0" x2=".8" y2="1"><stop offset="0" stop-color="currentColor" stop-opacity=".02"/><stop offset="1" stop-color="currentColor" stop-opacity="' + (d === 'l' ? .2 : .26) + '"/></linearGradient></defs>';
    s += '<path d="' + DROP + '" fill="url(#' + id + ')" stroke="currentColor" stroke-width="' + f(L) + '" stroke-linejoin="round"/>';
    s += '<path d="M33.5 63C33.5 53 38.5 45 44 38" fill="none" stroke="currentColor" stroke-width="' + f(L * .9) + '" stroke-linecap="round" opacity=".5"/>';
    return s;
  }

  var SHAPES = {gauge: gauge, dial: dial, twin: twin, petal: petal, horizon: horizon, drop: drop};
  var NAMES = {gauge: 'Gauge', dial: 'Dial', twin: 'Two zeros', petal: 'Petal', horizon: 'Horizon', drop: 'Glass drop'};

  function mark(shape, size, px) {
    return '<svg viewBox="0 0 100 100" width="' + size + '" height="' + size + '" aria-hidden="true" focusable="false">' + SHAPES[shape](size, px || lineOf(size)) + '</svg>';
  }

  /* ========== The Health menu, drawn with each shape ========== */
  // The five parts of the body in the app (src/data/journey-data.js), in the petals' order.
  var AREAS = [
    {id: 'heart', short: 'Heart', strong: 'Heart', light: '& circulation', summary: 'See your cholesterol results and resting heart rate.', icon: 'heart'},
    {id: 'brain', short: 'Brain', strong: 'Brain', light: '& mental health', summary: 'Follow your sleep, stress and daily check-ins.', icon: 'brain'},
    {id: 'sleep', short: 'Sleep', strong: 'Sleep', light: '& breathing', summary: 'See how long you sleep and your breathing patterns at night.', icon: 'moon'},
    {id: 'metabolism', short: 'Metabolism', strong: 'Metabolic', light: 'health', summary: 'See your blood sugar and blood fat results.', icon: 'flame'},
    {id: 'strength', short: 'Strength', strong: 'Strength', light: '& body composition', summary: 'Track your movement and plan your next physical assessment.', icon: 'strength'}
  ];
  // The app's own icons (src/ui/icons.jsx), 24 grid.
  var ICONS = {
    heart: '<path d="M12 20s-7.5-4.5-7.5-10A4.3 4.3 0 0 1 12 7.5 4.3 4.3 0 0 1 19.5 10c0 5.5-7.5 10-7.5 10z"/>',
    brain: '<path d="M12 5.5v13M12 5.5A3.2 3.2 0 0 0 6.2 7 3.3 3.3 0 0 0 4.5 12.5 3.3 3.3 0 0 0 7 17.8a3 3 0 0 0 5 .7M12 5.5A3.2 3.2 0 0 1 17.8 7a3.3 3.3 0 0 1 1.7 5.5 3.3 3.3 0 0 1-2.5 5.3 3 3 0 0 1-5 .7"/><path d="M8 11.5c1.2 0 2.2.6 2.2 2M16 11.5c-1.2 0-2.2.6-2.2 2"/>',
    moon: '<path d="M19.5 14.5A7.8 7.8 0 0 1 9.5 4.5a7.8 7.8 0 1 0 10 10z"/>',
    flame: '<path d="M12 3.5c.5 3.5 5 5.5 5 10.5a5 5 0 0 1-10 0c0-2 1-3.5 2-4.5.3 1.5 1 2.3 2 2.5C10.5 9 11 6 12 3.5z"/>',
    strength: '<path d="M3.5 9.5v5M6.5 7v10M17.5 7v10M20.5 9.5v5M6.5 12h11"/>'
  };
  var icon = function (name, cx, cy, size, cls) {
    return '<svg class="bs-ic ' + (cls || '') + '" x="' + f(cx - size / 2) + '" y="' + f(cy - size / 2) + '" width="' + size + '" height="' + size + '" viewBox="0 0 24 24">' + ICONS[name] + '</svg>';
  };
  var label = function (text, x, y, cls) { return '<text class="bs-lab ' + (cls || '') + '" x="' + f(x) + '" y="' + f(y) + '" text-anchor="middle">' + text + '</text>'; };
  // One choice in a menu: a focusable tab, its hit area and focus ring drawn by the caller.
  var item = function (area, on, body) {
    return '<g class="bs-item' + (on ? ' on' : '') + '" role="tab" tabindex="' + (on ? 0 : -1) + '" aria-selected="' + on + '" aria-label="' + area.short + '" data-area="' + area.id + '">' + body + '</g>';
  };

  var MENUS = {
    /* 1. Gauge: the five parts sit on the arc; the line is drawn up to the chosen one, like a life on the gauge. */
    gauge: function (sel) {
      var cx = 160, cy = 146, r = 118, s = '', ang = function (i) { return 162 - i * 36; };
      for (var x = 0; x <= 200; x += 10) { var a = 180 - x * .9; s += '<line class="bs-tk" x1="' + f(pol(cx, cy, r + 7, a)[0]) + '" y1="' + f(pol(cx, cy, r + 7, a)[1]) + '" x2="' + f(pol(cx, cy, r + (x % 50 ? 12 : 16), a)[0]) + '" y2="' + f(pol(cx, cy, r + (x % 50 ? 12 : 16), a)[1]) + '"/>'; }
      s += '<path class="bs-rest" d="' + arc(cx, cy, r, ang(sel), 0) + '"/><path class="bs-lived" d="' + arc(cx, cy, r, 180, ang(sel)) + '"/>';
      s += '<circle class="bs-ring" cx="' + cx + '" cy="' + cy + '" r="44"/><circle class="bs-core" cx="' + cx + '" cy="' + cy + '" r="34"/>' + icon(AREAS[sel].icon, cx, cy, 26, 'bs-in');
      AREAS.forEach(function (area, i) {
        var a = ang(i), dot = pol(cx, cy, r, a), lab = pol(cx, cy, r - 36, a), hit = pol(cx, cy, r - 17, a), on = i === sel;
        s += item(area, on, '<circle class="bs-hit" cx="' + f(hit[0]) + '" cy="' + f(hit[1]) + '" r="31"/>' +
          (on ? '<circle class="bs-halo" cx="' + f(dot[0]) + '" cy="' + f(dot[1]) + '" r="13"/>' : '') +
          '<circle class="bs-dot" cx="' + f(dot[0]) + '" cy="' + f(dot[1]) + '" r="' + (on ? 6.5 : 4.5) + '"/>' + label(area.short, lab[0], lab[1] + 4.5));
      });
      return {box: '0 0 320 196', body: s};
    },
    /* 2. Dial: the 200 ticks split in five equal parts; the chosen part is lit. */
    dial: function (sel) {
      var cx = 160, cy = 160, R = 128, s = '<circle class="bs-ring" cx="160" cy="160" r="56"/><circle class="bs-core" cx="160" cy="160" r="44"/>' + icon(AREAS[sel].icon, cx, cy, 28, 'bs-in');
      AREAS.forEach(function (area, seg) {
        var on = seg === sel, ticks = '', mid = 90 - seg * 72;
        for (var j = 2; j < 39; j++) {
          var a = mid + 36 - j * 1.8, i = (seg * 40 - 20 + j + 200) % 200, len = (on ? 15 : 9) + (i % 10 === 0 ? 5 : 0);
          var p = pol(cx, cy, R - len, a), q = pol(cx, cy, R, a);
          ticks += '<line class="bs-dt" x1="' + f(p[0]) + '" y1="' + f(p[1]) + '" x2="' + f(q[0]) + '" y2="' + f(q[1]) + '"/>';
        }
        var o1 = pol(cx, cy, R + 4, mid + 36), o2 = pol(cx, cy, R + 4, mid - 36), i1 = pol(cx, cy, 62, mid - 36), i2 = pol(cx, cy, 62, mid + 36), lab = pol(cx, cy, 90, mid);
        var sector = 'M' + f(o1[0]) + ' ' + f(o1[1]) + 'A' + (R + 4) + ' ' + (R + 4) + ' 0 0 1 ' + f(o2[0]) + ' ' + f(o2[1]) + 'L' + f(i1[0]) + ' ' + f(i1[1]) + 'A62 62 0 0 0 ' + f(i2[0]) + ' ' + f(i2[1]) + 'Z';
        s += item(area, on, '<path class="bs-hit" d="' + sector + '"/>' + ticks + label(area.short, lab[0], lab[1] + 4.5));
      });
      return {box: '0 0 320 320', body: s};
    },
    /* 3. Two zeros: five rings linked in a row; the chosen ring is filled like a pearl card. */
    twin: function (sel) {
      var s = '', y = 84, rx = 32, ry = 40, gap = 58, x0 = 44, dx = gap / 2, h = ry * Math.sqrt(1 - (dx / rx) * (dx / rx));
      for (var m = 0; m < 4; m++) { var mx = x0 + gap * m + dx; s += '<path class="bs-lens" d="M' + mx + ' ' + f(y - h) + 'A' + rx + ' ' + ry + ' 0 0 1 ' + mx + ' ' + f(y + h) + 'A' + rx + ' ' + ry + ' 0 0 1 ' + mx + ' ' + f(y - h) + 'Z"/>'; }
      AREAS.forEach(function (area, i) {
        var x = x0 + gap * i, on = i === sel;
        s += item(area, on, '<rect class="bs-hit" x="' + (x - gap / 2) + '" y="' + (y - ry - (i % 2 ? 30 : 6)) + '" width="' + gap + '" height="' + (ry * 2 + 36) + '" rx="22"/>' +
          '<ellipse class="bs-sh" cx="' + x + '" cy="' + y + '" rx="' + rx + '" ry="' + ry + '"/>' + icon(area.icon, x, y, 22, 'bs-in') + label(area.short, x, i % 2 ? y - ry - 12 : y + ry + 24));
      });
      return {box: '0 0 320 160', body: s};
    },
    /* 4. Petal: five of the mark around a centre, tips inward. */
    petal: function (sel) {
      var cx = 160, cy = 132, k = 1.56, s = '';
      AREAS.forEach(function (area, i) {
        var t = i * 72, on = i === sel, d = 8 + (84 - 47) * k, x = cx + d * Math.sin(t * Math.PI / 180), y = cy - d * Math.cos(t * Math.PI / 180);
        s += item(area, on, '<path class="bs-sh" vector-effect="non-scaling-stroke" transform="translate(' + cx + ' ' + cy + ') rotate(' + t + ') translate(0 -8) scale(' + k + ') translate(-50 -84)" d="' + PETAL + '"/>' +
          icon(area.icon, x, y - 9, 20, 'bs-in') + label(area.short, x, y + 17, 'bs-in') + '<circle class="bs-hit" cx="' + f(x) + '" cy="' + f(y + 2) + '" r="38"/>');
      });
      return {box: '0 0 320 268', body: s};
    },
    /* 5. Horizon: five half circles on one line; the chosen one rises higher and fills with light. */
    horizon: function (sel) {
      var y = 104, s = '<path class="bs-glow" d="' + arc(160, y, 96, 180, 0) + 'Z"/><line class="bs-hz" x1="4" y1="' + y + '" x2="316" y2="' + y + '"/><line class="bs-mist" x1="52" y1="146" x2="268" y2="146"/><line class="bs-mist bs-far" x1="104" y1="158" x2="216" y2="158"/>';
      AREAS.forEach(function (area, i) {
        var x = 32 + 64 * i, on = i === sel, r = on ? 34 : 26;
        s += item(area, on, '<rect class="bs-hit" x="' + (x - 30) + '" y="' + (y - 44) + '" width="60" height="80" rx="20"/>' +
          '<path class="bs-sh" d="M' + (x - r) + ' ' + y + 'A' + r + ' ' + r + ' 0 0 1 ' + (x + r) + ' ' + y + 'Z"/>' +
          icon(area.icon, x, y - (on ? 15 : 11), on ? 20 : 16, 'bs-in') + label(area.short, x, y + 24));
      });
      return {box: '0 0 320 168', body: s};
    },
    /* 6. Glass drop: the chosen part in one large glass drop; five small drops to choose. */
    drop: function (sel) {
      var k = 1.86, s = '<defs><linearGradient id="bs-glass" x1="0" y1="0" x2=".7" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".98"/><stop offset="1" stop-color="#e3ebf4" stop-opacity=".94"/></linearGradient></defs>';
      s += '<path class="bs-big" transform="translate(' + f(160 - 50 * k) + ' ' + f(6 - 13 * k) + ') scale(' + k + ')" d="' + DROP + '"/>';
      s += '<path class="bs-shine" transform="translate(' + f(160 - 50 * k) + ' ' + f(6 - 13 * k) + ') scale(' + k + ')" d="M33.5 63C33.5 53 38.5 45 44 38"/>';
      s += icon(AREAS[sel].icon, 160, 6 + (62 - 13) * k, 34, 'bs-in bs-ink');
      AREAS.forEach(function (area, i) {
        var x = 32 + 64 * i, on = i === sel, q = .46;
        s += item(area, on, '<rect class="bs-hit" x="' + (x - 32) + '" y="170" width="64" height="76" rx="20"/>' +
          '<path class="bs-sh" vector-effect="non-scaling-stroke" transform="translate(' + f(x - 50 * q) + ' ' + f(178 - 13 * q) + ') scale(' + q + ')" d="' + DROP + '"/>' + label(area.short, x, 234));
      });
      return {box: '0 0 320 248', body: s};
    }
  };

  function drawMenu(box, shape, sel, focus) {
    var m = MENUS[shape](sel);
    box.innerHTML = '<svg class="bs-menu-svg bs-m-' + shape + '" viewBox="' + m.box + '" role="tablist" aria-label="Parts of the body">' + m.body + '</svg>';
    box.dataset.sel = sel;
    var read = box.closest('.bs-app-screen') && box.closest('.bs-app-screen').querySelector('.bs-read');
    if (read) {
      var a = AREAS[sel];
      read.innerHTML = '<h3 class="bs-read-h"><b>' + a.strong + '</b> ' + a.light + '</h3><p>' + a.summary + '</p>';
    }
    if (focus) { var g = box.querySelector('.bs-item.on'); if (g) g.focus({preventScroll: true}); }
  }

  function wireMenu(box, shape) {
    var pick = function (i, focus) { drawMenu(box, shape, (i + AREAS.length) % AREAS.length, focus); };
    box.addEventListener('click', function (e) {
      var g = e.target.closest('.bs-item'); if (!g) return;
      pick(AREAS.findIndex(function (a) { return a.id === g.dataset.area; }), true);
    });
    box.addEventListener('keydown', function (e) {
      var step = {ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1}[e.key], g = e.target.closest('.bs-item');
      if (!g) return;
      var i = AREAS.findIndex(function (a) { return a.id === g.dataset.area; });
      if (step) { e.preventDefault(); pick(+box.dataset.sel + step, true); }
      else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(i, true); }
    });
    pick(0, false);
  }

  function drawAll(root) {
    (root || document).querySelectorAll('[data-shape]').forEach(function (holder) {
      var shape = holder.dataset.shape;
      holder.querySelectorAll('.bs-mark').forEach(function (el) {
        el.innerHTML = mark(shape, +el.dataset.size, el.dataset.line ? +el.dataset.line : 0);
      });
      holder.querySelectorAll('[data-menu]').forEach(function (box) { wireMenu(box, shape); });
    });
  }

  window.TwoHundredShapes = {mark: mark, shapes: Object.keys(SHAPES), names: NAMES, drawAll: drawAll};
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { drawAll(); }); else drawAll();
})();
