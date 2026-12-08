/* 2HUNDRED kit.js: this page only. Draws the colour lists and runs the small interactions.
   The arc lives in arc.js, the icons in icons.js. */
(function () {
  'use strict';

  function icon(name, size, stroke) { return window.TwoHundred && window.TwoHundred.iconSvg ? window.TwoHundred.iconSvg(name, size, stroke) : ''; }

  /* ---------- Colours, from pearl to navy ---------- */
  var GROUPS = [
    ['The light', [['Pearl', '#f7f9fb', 'Cards, the page'], ['Pearl, shade', '#edf1f5', 'Fields'], ['Frost', '#dfe7ef', 'Behind pictures'], ['Fog', '#c3d1df', 'Pale ground'], ['Haze', '#a9bccf', 'Soft ground']]],
    ['The mist', [['Mist', '#8ea3b9', 'The middle'], ['The app’s ground', '#7f97b1', 'From #6f87a2 to #8da3bb'], ['Steel', '#4f6880', 'Deep shadow'], ['Slate', '#1c2c3e', 'Initials'], ['Navy', '#101b28', 'Night only']]],
    ['Words', [['Ink', '#1a2028', 'Text on light'], ['Ink, soft', '#5b6774', 'Details, the light half'], ['Ink, faint', '#a2abb5', 'Lines only, never text'], ['White', '#ffffff', 'Large text on pictures']]],
    ['The accent', [['Copper', '#c98d72', 'A dot, for attention']]]
  ];
  /* The swatches read the brand tokens from brand.css */
  var TOKENS = {'#f7f9fb': '--th-colour-pearl', '#edf1f5': '--th-colour-pearl-2', '#dfe7ef': '--th-colour-frost', '#c3d1df': '--th-colour-fog', '#a9bccf': '--th-colour-haze', '#8ea3b9': '--th-colour-mist',
    '#4f6880': '--th-colour-steel', '#1c2c3e': '--th-colour-slate', '#101b28': '--th-colour-navy', '#1a2028': '--th-colour-ink', '#5b6774': '--th-colour-ink-2', '#a2abb5': '--th-colour-ink-3', '#c98d72': '--th-colour-copper'};
  function placeColours() {
    var cols = document.querySelector('[data-swatches]');
    if (cols) cols.innerHTML = GROUPS.map(function (g) {
      return '<div><h3>' + g[0] + '</h3><ul>' + g[1].map(function (c) {
        var bg = c[0].indexOf('ground') > 0 ? 'var(--th-ground-app)' : (TOKENS[c[1]] ? 'var(' + TOKENS[c[1]] + ')' : c[1]);
        return '<li><button type="button" class="k-sw" data-copy="' + c[1] + '" aria-label="' + c[0] + ', ' + c[1] + '. Copy"><i style="background:' + bg + '"></i><span>' + c[0] + '<small>' + c[1] + ' · ' + c[2] + '</small></span></button></li>';
      }).join('') + '</ul></div>';
    }).join('');
  }

  /* Rings and ticks for the small pieces */
  function ring(value, size, stroke, label) {
    var r = (size - stroke) / 2, c = 2 * Math.PI * r, h = size / 2;
    return '<span class="th-ring" style="width:' + size + 'px;height:' + size + 'px"><svg width="' + size + '" height="' + size + '" viewBox="0 0 ' + size + ' ' + size + '" aria-hidden="true">' +
      '<circle cx="' + h + '" cy="' + h + '" r="' + r + '" class="th-track" stroke-width="' + stroke + '"/>' +
      '<circle cx="' + h + '" cy="' + h + '" r="' + r + '" class="th-value" stroke-width="' + stroke + '" stroke-dasharray="' + c.toFixed(2) + '" stroke-dashoffset="' + (c * (1 - value)).toFixed(2) + '" transform="rotate(-90 ' + h + ' ' + h + ')"/></svg>' +
      (label ? '<b>' + label + '</b>' : '') + '</span>';
  }
  function placePieces() {
    document.querySelectorAll('[data-rings]').forEach(function (el) {
      el.setAttribute('role', 'img'); el.setAttribute('aria-label', 'Rings');
      el.innerHTML = ring(1, 36, 2.5, '7') + ring(.62, 36, 2.5, '8') + ring(.3, 36, 2.5, '9') + ring(.74, 64, 3, '');
    });
    document.querySelectorAll('.k-ticks').forEach(function (el) {
      el.innerHTML = [18, 26, 40, 52, 44, 30, 36, 58, 46, 28, 20, 12, 12, 12, 12, 12, 12].map(function (h, i) {
        return '<i style="height:' + h + 'px"' + (i > 10 ? ' class="dim"' : '') + '></i>';
      }).join('');
    });
  }

  /* ---------- Toast and copying ---------- */
  var toastEl, toastTimer;
  function toast(text) {
    toastEl = toastEl || document.querySelector('.k-toast');
    toastEl.innerHTML = icon('check', 17, 2) + '<span>' + text + '</span>';
    toastEl.classList.add('on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove('on'); }, 1800);
  }
  function copy(text) {
    var done = function () { toast('Copied ' + text); };
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(done, function () { fallback(text); done(); });
    else { fallback(text); done(); }
  }
  function fallback(text) {
    var t = document.createElement('textarea');
    t.value = text; t.setAttribute('readonly', ''); t.style.position = 'fixed'; t.style.opacity = '0';
    document.body.appendChild(t); t.select();
    try { document.execCommand('copy'); } catch (e) { /* nothing more to do */ }
    t.remove();
  }

  /* ---------- Ground, kept in the address ---------- */
  function setGround(g, keep) {
    document.documentElement.dataset.ground = g;
    document.querySelectorAll('.k-ground button').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.ground === g)); });
    if (keep) {
      var u = new URL(location.href);
      if (g === 'mist') u.searchParams.delete('ground'); else u.searchParams.set('ground', g);
      history.replaceState(null, '', u.pathname + u.search + u.hash);
    }
  }

  function pressGroup(group, onPick) {
    group.addEventListener('click', function (e) {
      var b = e.target.closest('button');
      if (!b || !group.contains(b)) return;
      group.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
      if (onPick) onPick(b);
    });
  }

  /* The open decisions, counted from ../decisions/decisions.js */
  function placeDecisions() {
    var list = window.TwoHundredDecisions;
    if (!list) return;
    var n = list.filter(function (d) { return d && d.status !== 'decided'; }).length;
    document.querySelectorAll('[data-decisions-open]').forEach(function (el) { el.textContent = n ? String(n) : (el.closest('.k-nav') ? '' : 'No'); });
    document.querySelectorAll('[data-decisions-word]').forEach(function (el) { el.textContent = n === 1 ? 'decision' : 'decisions'; });
  }

  function init() {
    placeColours();
    placeDecisions();
    placePieces();
    setGround(document.documentElement.dataset.ground || 'mist', false);
    document.querySelectorAll('.k-ground button').forEach(function (b) { b.addEventListener('click', function () { setGround(b.dataset.ground, true); }); });

    document.addEventListener('click', function (e) {
      var c = e.target.closest('[data-copy]');
      if (c) copy(c.dataset.copy);
      var ch = e.target.closest('[data-check],[data-switch]');
      if (ch) ch.setAttribute('aria-checked', String(ch.getAttribute('aria-checked') !== 'true'));
    });
    document.querySelectorAll('[data-seg],[data-bar]').forEach(function (g) { pressGroup(g); });

    /* The materials: change the light picture behind the glass */
    var mat = document.querySelector('[data-mat]'), matSwitch = document.querySelector('[data-mat-switch]');
    if (mat && matSwitch) {
      var img = mat.querySelector('img'), source = mat.querySelector('source');
      pressGroup(matSwitch, function (b) {
        img.src = b.dataset.src; img.removeAttribute('srcset');
        if (source) source.srcset = b.dataset.webp;
      });
    }

    /* The big arc follows the slider */
    var range = document.getElementById('k-life'), main = document.querySelector('[data-id="main"]');
    if (range && main && window.TwoHundred) {
      var outs = document.querySelectorAll('[data-out="life"]'), text = document.querySelector('[data-out="life-text"]');
      range.addEventListener('input', function () {
        var v = +range.value;
        window.TwoHundred.arc(main, {kind: 'life', life: v, tone: 'ink', draw: false});
        outs.forEach(function (o) { o.innerHTML = v + '<small>years</small>'; });
        text.textContent = v;
        range.setAttribute('aria-valuetext', 'Projected lifespan ' + v + ' years');
      });
    }

    /* Rise into view */
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var items = document.querySelectorAll('.rv');
    if ('IntersectionObserver' in window && !reduce) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
      }, {rootMargin: '0px 0px -6% 0px', threshold: 0.04});
      items.forEach(function (el) { io.observe(el); });
    } else items.forEach(function (el) { el.classList.add('in'); });

    /* The pill: every section belongs to one of its seven links (data-nav) */
    var nav = document.querySelector('.k-nav'), byKey = {}, current = null;
    nav.querySelectorAll('a[href^="#"]').forEach(function (a) { byKey[a.getAttribute('href').slice(1)] = a; });
    if (!('IntersectionObserver' in window)) return;
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var a = byKey[en.target.dataset.nav] || null;
        if (current) current.removeAttribute('aria-current');
        current = a;
        if (!a) return;
        a.setAttribute('aria-current', 'true');
        if (nav.scrollWidth > nav.clientWidth) nav.scrollTo({left: a.offsetLeft - nav.clientWidth / 2 + a.offsetWidth / 2, behavior: reduce ? 'auto' : 'smooth'});
      });
    }, {rootMargin: '-45% 0px -50% 0px'});
    document.querySelectorAll('.k-section').forEach(function (s) { spy.observe(s); });

    /* On a phone the pill sits at the bottom: it steps away at the opening and while a specimen passes under it */
    var phone = window.matchMedia('(max-width: 1279px)'), under = new Set(), atOpening = true, strip;
    function update() { nav.classList.toggle('away', phone.matches && (atOpening || under.size > 0)); }
    /* Scrolling down, the pill steps away so it never sits on a caption; scrolling up, it comes back */
    var lastY = window.scrollY;
    window.addEventListener('scroll', function () {
      var y = window.scrollY;
      if (Math.abs(y - lastY) < 6) return;
      nav.classList.toggle('down', phone.matches && y > lastY);
      lastY = y;
    }, {passive: true});
    new IntersectionObserver(function (e) { atOpening = e[0].isIntersecting; update(); }, {threshold: 0.35}).observe(document.getElementById('kit'));
    function watchStrip() {
      if (strip) strip.disconnect();
      under.clear();
      strip = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) { if (en.isIntersecting) under.add(en.target); else under.delete(en.target); });
        update();
      }, {rootMargin: '-' + Math.max(0, window.innerHeight - 96) + 'px 0px 0px 0px'});
      document.querySelectorAll('[data-under-pill]').forEach(function (el) { strip.observe(el); });
    }
    watchStrip();
    var t; window.addEventListener('resize', function () { clearTimeout(t); t = setTimeout(watchStrip, 200); });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
