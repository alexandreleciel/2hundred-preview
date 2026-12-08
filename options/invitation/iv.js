/* 2HUNDRED versions: the invitation a friend receives. Small behaviour for the six versions. */
(function () {
  'use strict';
  var calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Versions that arrive with calm motion start when they come into view, once. */
  function whenSeen(elements, then) {
    if (calm || !('IntersectionObserver' in window)) { elements.forEach(then); return; }
    var watcher = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { watcher.unobserve(e.target); then(e.target); } });
    }, {threshold: 0.35});
    elements.forEach(function (el) { watcher.observe(el); });
  }
  var all = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };

  whenSeen(all('[data-iv-in]'), function (el) { el.classList.add('iv-in'); });

  /* 1. Sealed: the envelope opens by itself a moment after it is seen; a tap closes or opens it again. */
  whenSeen(all('[data-iv-open]'), function (el) { setTimeout(function () { el.classList.add('open'); }, calm ? 0 : 500); });
  all('.iv1-env').forEach(function (button) {
    button.addEventListener('click', function () { button.closest('.iv1').classList.toggle('open'); });
  });

  /* 5. Message: on a phone the link opens the page over the message; Back returns. */
  all('.iv5').forEach(function (v) {
    var page = v.querySelector('.iv5-page'), link = v.querySelector('.iv5-link');
    link.addEventListener('click', function () {
      v.classList.add('open');
      if (getComputedStyle(page).position === 'absolute') setTimeout(function () { page.focus({preventScroll: true}); }, calm ? 0 : 400);
      else page.querySelector('.th-btn-primary').focus({preventScroll: true});
    });
    v.querySelector('.iv5-back').addEventListener('click', function () { v.classList.remove('open'); link.focus({preventScroll: true}); });
  });
})();
