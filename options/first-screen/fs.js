/* 2HUNDRED first screen, version 3 (Your age): the slider places the visitor's age on the 0 to 200 arc.
   It only places the age on the scale. The arc is drawn to the width of its box, flatter when wide. */
(function () {
  'use strict';
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function f(n) { return n.toFixed(1); }

  function draw(svg, age) {
    var w = svg.clientWidth, h = svg.clientHeight;
    if (!w || !h) return;
    var narrow = w < 520;
    var span = narrow ? 64 : 30;                        // half the arc's opening, in degrees
    var pad = narrow ? 42 : 40;
    var r = (w / 2 - pad) / Math.sin(span * Math.PI / 180);
    var top = narrow ? 34 : 40;                         // room for the labels above the ticks
    var cx = w / 2, cy = top + r;
    var ang = function (x) { return 90 + span - x / 200 * span * 2; };
    var at = function (rad, deg) { return [cx + rad * Math.cos(deg * Math.PI / 180), cy - rad * Math.sin(deg * Math.PI / 180)]; };
    var arc = function (a, b) { var p = at(r, a), q = at(r, b); return 'M' + f(p[0]) + ' ' + f(p[1]) + 'A' + f(r) + ' ' + f(r) + ' 0 0 1 ' + f(q[0]) + ' ' + f(q[1]); };
    var s = '<path class="rest" d="' + arc(ang(age), ang(200)) + '"/>';
    s += '<path class="lived" d="' + arc(ang(0), ang(age)) + '"/>';
    for (var x = 0; x <= 200; x += 10) {
      var long = x % 50 === 0, a = at(r + 8, ang(x)), b = at(r + 8 + (long ? 14 : 8), ang(x));
      s += '<line class="t' + (x <= age ? ' on' : '') + '" x1="' + f(a[0]) + '" y1="' + f(a[1]) + '" x2="' + f(b[0]) + '" y2="' + f(b[1]) + '"/>';
      if (long) { var l = at(r + 34, ang(x)); s += '<text class="lab' + (x === 200 ? ' b' : '') + '" x="' + f(l[0]) + '" y="' + f(l[1] + 4) + '" text-anchor="middle">' + x + '</text>'; }
    }
    var g = at(r, ang(200)), d = at(r, ang(age));
    s += '<circle class="goal" cx="' + f(g[0]) + '" cy="' + f(g[1]) + '" r="5"/>';
    s += '<circle class="halo" cx="' + f(d[0]) + '" cy="' + f(d[1]) + '" r="11"/><circle class="dot" cx="' + f(d[0]) + '" cy="' + f(d[1]) + '" r="5"/>';
    svg.setAttribute('viewBox', '0 0 ' + w + ' ' + h);
    svg.innerHTML = s;
  }

  function setUp(root) {
    var svg = root.querySelector('.fs-age-arc'), input = root.querySelector('input[type=range]'), out = root.querySelector('.fs-age-n');
    var shown = +input.value;
    function show(age) {
      shown = age;
      out.textContent = Math.round(age);
      input.style.setProperty('--fs-p', ((input.value - input.min) / (input.max - input.min) * 100) + '%');
      draw(svg, age);
    }
    input.addEventListener('input', function () {
      input.setAttribute('aria-valuetext', input.value + ' today, on a scale to 200');
      show(+input.value);
    });
    new ResizeObserver(function () { draw(svg, shown); }).observe(svg);
    // The first time it is seen, the line grows from 0 to the age, once and slowly.
    if (reduce || !('IntersectionObserver' in window)) { show(+input.value); return; }
    show(0); out.textContent = input.value;
    var io = new IntersectionObserver(function (entries) {
      if (!entries[0].isIntersecting) return;
      io.disconnect();
      var to = +input.value, t0 = performance.now();
      (function step(now) {
        var k = Math.min(1, (now - t0) / 1600), e = 1 - Math.pow(1 - k, 3);
        draw(svg, to * e); shown = to * e;
        if (k < 1 && +input.value === to) requestAnimationFrame(step); else show(+input.value);
      })(t0);
    }, {threshold: .4});
    io.observe(root);
  }

  document.querySelectorAll('[data-fs-age]').forEach(setUp);
})();
