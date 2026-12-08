/* 2HUNDRED top menus: builds each frame (the menu over the same short page), and makes it work.
   Each frame is a small window: .tm-view holds the menu, .tm-scroll holds the page and scrolls.
   The view carries the state the CSS reads:
     data-scrolled  the page has moved
     data-dir       up or down, the last direction of scroll
     data-deep      the page is past the first screen
     data-open      the menu is open
   In the landing page the same state goes on <html>, and .tm-scroll is the window itself. */
(function () {
  'use strict';
  var page = document.getElementById('tm-page');
  var count = 0;

  function visible(el) { return el && el.offsetParent !== null; }

  function setOpen(view, open, focusBack) {
    view.toggleAttribute('data-open', open);
    view.querySelectorAll('[data-tm-toggle]').forEach(function (b) { b.setAttribute('aria-expanded', String(open)); });
    var panel = view.querySelector('[data-tm-panel]');
    if (!panel) return;
    if (open) {
      setTimeout(function () {
        var first = panel.querySelector('nav a') || panel.querySelector('a, button:not([tabindex="-1"])');
        if (first) first.focus({preventScroll: true});
      }, 60);
    } else if (focusBack) {
      var toggle = Array.prototype.find.call(view.querySelectorAll('[data-tm-toggle]'), visible);
      if (toggle) toggle.focus({preventScroll: true});
    }
  }

  function build(frame) {
    var tpl = document.getElementById('tm-' + frame.dataset.tm);
    var view = document.createElement('div');
    view.className = 'tm-view th-on-light';
    var scroll = document.createElement('div');
    scroll.className = 'tm-scroll';
    scroll.tabIndex = 0;
    scroll.setAttribute('aria-label', 'The page under the menu. Scroll here.');
    view.appendChild(tpl.content.cloneNode(true));
    // Parts that belong to the page (they scroll away with it) move into the scroller first.
    view.querySelectorAll('[data-tm-in-page]').forEach(function (el) { scroll.appendChild(el); });
    scroll.appendChild(page.content.cloneNode(true));
    view.insertBefore(scroll, view.firstChild);
    frame.appendChild(view);

    // Every open-close pair gets its own id
    var panel = view.querySelector('[data-tm-panel]');
    if (panel) {
      panel.id = 'tm-menu-' + (++count);
      view.querySelectorAll('[data-tm-toggle]').forEach(function (b) { b.setAttribute('aria-controls', panel.id); });
    }
    view.querySelectorAll('[data-tm-toggle]').forEach(function (b) {
      b.addEventListener('click', function () { setOpen(view, !view.hasAttribute('data-open'), false); });
    });
    view.querySelectorAll('[data-tm-close]').forEach(function (b) {
      b.addEventListener('click', function () { setOpen(view, false, true); });
    });
    if (panel) panel.addEventListener('click', function (e) {
      var a = e.target.closest('a');
      if (a) { e.preventDefault(); setOpen(view, false, true); }
    });
    // Links point nowhere yet: keep the frame where it is
    view.addEventListener('click', function (e) {
      var a = e.target.closest('a[href="#"]');
      if (a) e.preventDefault();
    });

    // The 0 to 200 scale (version 6): 21 ticks, one every ten years
    var scale = view.querySelector('[data-tm-scale]'), ticks = [];
    if (scale) for (var i = 0; i <= 20; i++) {
      var t = document.createElement('i');
      if (i % 5 === 0) t.className = 'tm-long';
      scale.appendChild(t); ticks.push(t);
    }

    var last = 0;
    function onScroll() {
      var y = scroll.scrollTop, max = scroll.scrollHeight - scroll.clientHeight;
      view.toggleAttribute('data-scrolled', y > 8);
      view.toggleAttribute('data-deep', y > 160);
      if (Math.abs(y - last) > 6) { view.dataset.dir = y > last ? 'down' : 'up'; last = y; }
      if (y < 8) view.dataset.dir = 'up';
      var p = max > 0 ? Math.min(1, y / max) : 0;
      view.style.setProperty('--tm-p', p.toFixed(3));
      var lit = Math.round(p * 20);
      ticks.forEach(function (t, n) { t.classList.toggle('tm-lit', n <= lit); });
    }
    scroll.addEventListener('scroll', onScroll, {passive: true});
    onScroll();

    if (window.TwoHundred && TwoHundred.drawIcons) TwoHundred.drawIcons(view);
  }

  document.querySelectorAll('[data-tm]').forEach(build);

  // Escape closes any open menu and gives the focus back to its button
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    document.querySelectorAll('.tm-view[data-open]').forEach(function (v) { setOpen(v, false, true); });
  });
})();
