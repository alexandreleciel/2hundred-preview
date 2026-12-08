/* 2HUNDRED decisions, page.js: draws the Decisions page from decisions.js.
   Nothing to edit here to add or close a decision: that is all in decisions.js. */
(function () {
  'use strict';

  var PICKS_KEY = '2h-decisions-picks';   // the picks made on this computer
  var APP_KEY = '2h-mist-unified';        // the app's own saved state, shared with the phone page
  var AREAS = ['App', 'Website', 'Brand kit', 'Business'];
  var MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  var SMALL = ['the', 'a', 'an', 'of', 'to', 'in', 'on', 'and', 'or', 'when', 'is', 'we', 'do', 'that', 'for'];
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var all = (window.TwoHundredDecisions || []).filter(function (d) { return d && d.id && d.title; });
  var open = all.filter(function (d) { return d.status !== 'decided'; });
  var made = all.filter(function (d) { return d.status === 'decided'; });
  var filter = 'All';

  /* ---------- Small helpers ---------- */
  function esc(text) {
    return String(text == null ? '' : text).replace(/[&<>"']/g, function (c) { return {'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]; });
  }
  function today() { var d = new Date(); return d.getDate() + ' ' + MONTHS[d.getMonth()] + ' ' + d.getFullYear(); }
  function shortDate(text) { return String(text || '').replace(/ \d{4}$/, ''); }
  function plural(n, one, many) { return n + ' ' + (n === 1 ? one : many); }
  function optionOf(d, id) { return (d.options || []).filter(function (o) { return o.id === id; })[0]; }
  function byId(id) { return all.filter(function (d) { return d.id === id; })[0]; }
  /* The question in two tones: the first words bold, the rest light */
  function twoTone(title) {
    var words = String(title).split(' '), k = Math.min(4, Math.ceil(words.length / 2));
    while (k > 1 && SMALL.indexOf(words[k - 1].toLowerCase()) >= 0) k--;
    if (k >= words.length) return '<b>' + esc(title) + '</b>';
    return '<b>' + esc(words.slice(0, k).join(' ')) + '</b> <span>' + esc(words.slice(k).join(' ')) + '</span>';
  }
  var ICON_CHECK = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" class="d-check"><path d="m5.5 12.5 4.2 4.2L18.5 8"/></svg>';

  /* ---------- Picks on this computer ---------- */
  function readPicks() {
    try { var p = JSON.parse(localStorage.getItem(PICKS_KEY) || '{}'); return p && typeof p === 'object' ? p : {}; } catch (e) { return {}; }
  }
  function writePicks(p) { try { localStorage.setItem(PICKS_KEY, JSON.stringify(p)); } catch (e) { /* storage can be unavailable */ } }
  function pickOf(d) {
    var p = readPicks()[d.id];
    return p && optionOf(d, p.option) ? p : null;
  }
  function openPicks() { return open.filter(pickOf); }

  /* ---------- Copying ---------- */
  function copy(text, done) {
    var fallback = function () {
      var t = document.createElement('textarea');
      t.value = text; t.setAttribute('readonly', ''); t.style.position = 'fixed'; t.style.opacity = '0';
      document.body.appendChild(t); t.select();
      try { document.execCommand('copy'); } catch (e) { /* nothing more to do */ }
      t.remove(); done();
    };
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(done, fallback);
    else fallback();
  }
  function say(text) { var live = document.querySelector('[data-live]'); live.textContent = ''; setTimeout(function () { live.textContent = text; }, 30); }
  function flash(button, text) {
    if (!button.dataset.label) button.dataset.label = button.textContent;
    button.textContent = text;
    clearTimeout(button._t);
    button._t = setTimeout(function () { button.textContent = button.dataset.label; }, 2000);
    say(text);
  }

  /* ---------- Drawing ---------- */
  function drawHero() {
    var hero = document.querySelector('[data-hero]'), n = open.length;
    var rest = made.length ? made.length + ' already made.' : '';
    if (n) hero.innerHTML = '<span class="d-n th-num">' + n + '</span><span class="d-line"><b>' + (n === 1 ? 'decision' : 'decisions') + ' to make.</b>' + (rest ? ' <span>' + rest + '</span>' : '') + '</span>';
    else hero.innerHTML = '<span class="d-line"><b>Nothing to decide today.</b>' + (rest ? ' <span>' + rest + '</span>' : '') + '</span>';
    document.querySelectorAll('[data-open-count]').forEach(function (el) { el.textContent = n ? n : ''; });
    document.title = n ? n + ' to decide · 2HUNDRED decisions' : '2HUNDRED decisions';

    var chips = ['All'].concat(AREAS).map(function (a) {
      var c = a === 'All' ? n : open.filter(function (d) { return d.area === a; }).length;
      return '<button type="button" data-filter="' + esc(a) + '" aria-pressed="' + (filter === a) + '">' + esc(a) + ' <span>' + c + '</span></button>';
    }).join('');
    document.querySelector('[data-filters]').innerHTML = chips;
  }

  function shotHtml(d, o, i, pick) {
    var on = pick && pick.option === o.id;
    var tryIt = o.preview ? '<a class="d-btn d-btn-line" href="' + esc(typeof o.preview === 'string' ? o.preview : '../iphone.html' + (o.preview.route || '#/')) + '" data-try="' + esc(d.id + ':' + o.id) + '">Try it<span class="d-sr">: ' + esc(o.label) + '</span></a>' : '';
    return '<li class="d-shot' + (on ? ' is-pick' : '') + '">' +
      (d.pictures ? '<div class="d-plain d-plain-' + esc(d.pictures) + '"><img src="' + esc(o.picture) + '" alt="' + esc(o.label) + '" loading="lazy" decoding="async"></div>' :
        '<div class="th-phone"><div class="th-phone-frame"><div class="th-phone-screen"><img src="' + esc(o.picture) + '" alt="' + esc(o.label) + '" width="393" height="852" loading="lazy" decoding="async"><span class="th-phone-island" aria-hidden="true"></span><span class="th-phone-home" aria-hidden="true"></span></div></div></div>') +
      '<p class="d-shot-name"><i>' + (i + 1) + '</i>' + esc(o.label) + (on ? ' <em class="d-tag">Your pick</em>' : '') + '</p>' +
      (o.note ? '<p class="d-shot-note">' + esc(o.note) + '</p>' : '') +
      '<div class="d-acts">' + tryIt + '<button type="button" class="d-btn" data-choose="' + esc(d.id + ':' + o.id) + '" aria-pressed="' + !!on + '">' + (on ? 'Chosen' : 'Choose') + '<span class="d-sr"> ' + esc(o.label) + '</span></button></div></li>';
  }

  function choiceHtml(d, o, pick) {
    var on = pick && pick.option === o.id;
    return '<button type="button" class="d-choice" data-choose="' + esc(d.id + ':' + o.id) + '" aria-pressed="' + !!on + '">' +
      '<b>' + ICON_CHECK + esc(o.label) + '</b>' + (o.note ? '<small>' + esc(o.note) + '</small>' : '') + '</button>';
  }

  function itemHtml(d) {
    var number = open.indexOf(d) + 1, pick = pickOf(d), options = d.options || [];
    var pictured = options.some(function (o) { return o.picture; });
    var body = pictured
      ? '<ul class="d-shots' + (d.pictures ? ' d-shots-' + esc(d.pictures) : '') + '" aria-label="Options">' + options.map(function (o, i) { return shotHtml(d, o, i, pick); }).join('') + '</ul>'
      : '<div class="d-choices" role="group" aria-label="Options">' + options.map(function (o) { return choiceHtml(d, o, pick); }).join('') + '</div>' +
        (options.some(function (o) { return o.preview; }) ? '<p class="d-also">' + options.filter(function (o) { return o.preview; }).map(function (o) {
          return '<a class="d-btn d-btn-line" href="' + esc(typeof o.preview === 'string' ? o.preview : '../iphone.html' + (o.preview.route || '#/')) + '" data-try="' + esc(d.id + ':' + o.id) + '">Try “' + esc(o.label) + '”</a>';
        }).join('') + '</p>' : '');
    if (d.link && d.link.href) body += '<p class="d-also"><a class="d-btn d-btn-line" href="' + esc(d.link.href) + '">' + esc(d.link.label || 'See it') + '</a></p>';
    var chosen = pick ? optionOf(d, pick.option) : null;
    return '<article class="d-item" id="' + esc(d.id) + '" aria-labelledby="q-' + esc(d.id) + '">' +
      '<div class="d-num" aria-hidden="true">' + (number < 10 ? '0' : '') + number + '</div>' +
      '<div class="d-body">' +
        '<p class="d-meta"><span class="d-area">' + esc(d.area || 'App') + '</span><span>' + esc(d.owner || 'Alex') + ' decides</span>' + (d.asked ? '<span>Asked ' + esc(shortDate(d.asked)) + '</span>' : '') +
        '<button type="button" class="d-link" data-link="' + esc(d.id) + '">Copy link</button></p>' +
        '<h2 class="d-q" id="q-' + esc(d.id) + '">' + twoTone(d.title) + '</h2>' +
        (d.why ? '<p class="d-why">' + esc(d.why) + '</p>' : '') +
        (d.details && d.details.length ? '<ul class="d-details">' + d.details.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>' : '') +
        body +
        (chosen ? '<p class="d-pick">Your pick: <b>' + esc(chosen.label) + '</b>, ' + esc(shortDate(pick.on)) + '. <button type="button" class="d-link" data-undo="' + esc(d.id) + '">Undo</button></p>' : '') +
      '</div></article>';
  }

  function drawOpen() {
    var box = document.querySelector('[data-open]');
    var shown = open.filter(function (d) { return filter === 'All' || d.area === filter; });
    if (shown.length) box.innerHTML = shown.map(itemHtml).join('');
    else box.innerHTML = '<p class="d-empty">' + (open.length ? '<b>Nothing to decide</b> <span>in ' + esc(filter) + '.</span>' : 'Nothing to decide today.') + '</p>';
  }

  function drawMade() {
    var shown = made.filter(function (d) { return filter === 'All' || d.area === filter; });
    document.querySelector('[data-made-section]').hidden = !shown.length;
    document.querySelector('[data-made]').innerHTML = shown.map(function (d) {
      var o = optionOf(d, d.decided);
      return '<li id="' + esc(d.id) + '"><span class="q">' + esc(d.title) + '</span><span class="a">' + esc(o ? o.label : d.decided) + '</span><span class="who">' + esc(d.decidedBy || d.owner || 'Alex') + ', ' + esc(d.decidedOn || '') + '</span></li>';
    }).join('');
  }

  function drawBar() {
    var picks = openPicks(), bar = document.querySelector('[data-bar]');
    bar.hidden = !picks.length;
    document.body.classList.toggle('has-bar', !!picks.length);
    document.querySelector('[data-bar-n]').textContent = plural(picks.length, 'pick', 'picks');
  }

  function draw() { drawHero(); drawOpen(); drawMade(); drawBar(); }

  /* Keep focus on the same control after a redraw */
  function redrawKeeping(selector) {
    draw();
    var el = selector && document.querySelector(selector);
    if (el) el.focus({preventScroll: true});
  }

  /* ---------- Actions ---------- */
  function choose(key) {
    var parts = key.split(':'), id = parts[0], opt = parts.slice(1).join(':'), d = byId(id);
    if (!d) return;
    var picks = readPicks(), o = optionOf(d, opt);
    if (picks[id] && picks[id].option === opt) { delete picks[id]; say('Pick removed: ' + d.title); }
    else { picks[id] = {option: opt, on: today()}; say('Your pick: ' + o.label); }
    writePicks(picks);
    redrawKeeping('[data-choose="' + CSS.escape(key) + '"]');
  }
  function undo(id) {
    var picks = readPicks(), d = byId(id);
    delete picks[id]; writePicks(picks);
    say('Pick removed' + (d ? ': ' + d.title : ''));
    redrawKeeping('#' + CSS.escape(id) + ' .d-link[data-link]');
  }
  function tryIt(key, event) {
    var parts = key.split(':'), d = byId(parts[0]), o = d && optionOf(d, parts.slice(1).join(':'));
    if (!o || !o.preview || typeof o.preview === 'string') return;   // a plain address: the link opens it
    event.preventDefault();
    var saved = {};
    try { saved = JSON.parse(localStorage.getItem(APP_KEY) || '{}') || {}; } catch (e) { saved = {}; }
    // Straight into the app: past the first visit, then the option's own settings.
    var next = Object.assign(saved, {firstVisitDone: true, ageRevealed: true, joined: true}, o.preview.state || {});
    try { localStorage.setItem(APP_KEY, JSON.stringify(next)); } catch (e) { /* the app opens with its defaults */ }
    location.href = new URL('../iphone.html' + (o.preview.route || '#/'), location.href).href;
  }
  function copyPicks(button) {
    var lines = openPicks().map(function (d) { return d.title + ' → ' + optionOf(d, pickOf(d).option).label; });
    copy('2HUNDRED decisions, my picks, ' + today() + '\n' + lines.join('\n'), function () { flash(button, 'Copied'); });
  }
  function copyLink(id, button) {
    var u = new URL(location.href); u.hash = id;
    copy(u.href, function () { flash(button, 'Link copied'); });
  }

  /* ---------- Deep links: #health-menu ---------- */
  function goToHash(smooth, quiet) {
    var id = decodeURIComponent(location.hash.slice(1));
    if (!id || id === 'top' || id === 'open' || id === 'made') return;
    var d = byId(id);
    if (!d) return;
    if (filter !== 'All' && d.area !== filter) { filter = 'All'; draw(); }
    var el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({behavior: smooth && !reduce ? 'smooth' : 'instant', block: 'start'});
    if (quiet) return;
    el.classList.remove('is-target'); void el.offsetWidth; el.classList.add('is-target');
    setTimeout(function () { el.classList.remove('is-target'); }, 2800);
  }

  /* ---------- Ground, as in the kit ---------- */
  function setGround(g, keep) {
    document.documentElement.dataset.ground = g;
    document.querySelectorAll('.d-ground button').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.ground === g)); });
    if (keep) {
      var u = new URL(location.href);
      if (g === 'mist') u.searchParams.delete('ground'); else u.searchParams.set('ground', g);
      history.replaceState(null, '', u.pathname + u.search + u.hash);
    }
  }

  function init() {
    setGround(document.documentElement.dataset.ground || 'mist', false);
    draw();
    document.addEventListener('click', function (e) {
      var t = e.target.closest('button,a');
      if (!t) return;
      if (t.dataset.ground) setGround(t.dataset.ground, true);
      else if (t.dataset.filter) { filter = t.dataset.filter; redrawKeeping('[data-filter="' + CSS.escape(filter) + '"]'); }
      else if (t.dataset.choose) choose(t.dataset.choose);
      else if (t.dataset.undo) undo(t.dataset.undo);
      else if (t.dataset.try) tryIt(t.dataset.try, e);
      else if (t.dataset.link) copyLink(t.dataset.link, t);
      else if (t.hasAttribute('data-copy-picks')) copyPicks(t);
    });
    // Picks made in another tab show here too.
    window.addEventListener('storage', function (e) { if (e.key === PICKS_KEY) draw(); });
    window.addEventListener('hashchange', function () { goToHash(true); });
    if (location.hash) {
      requestAnimationFrame(function () { goToHash(false); });
      // Once the font and pictures are in, land on it again: the page above may have grown.
      var settle = function () { if (window.scrollY > 0 || location.hash) goToHash(false, true); };
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(settle);
      window.addEventListener('load', settle, {once: true});
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
