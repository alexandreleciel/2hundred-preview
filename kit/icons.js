/* 2HUNDRED icons.js: the app's line icons (src/ui/icons.jsx), 24 grid, round ends. No dependencies.
   Use:
     TwoHundred.icon(element, 'heart', {size: 24, stroke: 1.5});   // fills the element with the icon
     TwoHundred.iconSvg('heart', 24, 1.5);                         // returns the SVG markup
   Or in HTML: <svg data-icon="heart" data-size="24"></svg> (or a <span data-icon>), filled on load.
   HTML added after the page loaded: call TwoHundred.drawIcons(container). An unknown name logs a warning.
   Needs brand.css for the .th-icon style (stroke: currentColor). */
(function () {
  'use strict';
  var ICONS = {
    home: '<path d="M4 10.5 12 4l8 6.5V19a1.5 1.5 0 0 1-1.5 1.5h-4V15h-5v5.5h-4A1.5 1.5 0 0 1 4 19z"/>',
    health: '<path d="M3 12.5h4l2-5 3.5 10 2.5-7 1.5 2H21"/>',
    plan: '<rect x="5" y="3.5" width="14" height="17" rx="3.5"/><path d="M9 8.5h6M9 12.5h6M9 16.5h3"/>',
    care: '<circle cx="12" cy="8" r="3.6"/><path d="M5 20c.6-3.6 3.4-5.6 7-5.6s6.4 2 7 5.6"/>',
    spark: '<path d="M12 3.5c.5 4.6 3.4 7.5 8 8-4.6.5-7.5 3.4-8 8-.5-4.6-3.4-7.5-8-8 4.6-.5 7.5-3.4 8-8z"/>',
    check: '<path d="m5.5 12.5 4.2 4.2L18.5 8"/>',
    user: '<circle cx="12" cy="8.5" r="3.5"/><path d="M5.5 19.5c.8-3.2 3.3-5 6.5-5s5.7 1.8 6.5 5"/>',
    arrow: '<path d="M7.5 16.5 16.5 7.5M9 7.5h7.5V15"/>',
    chevron: '<path d="m9.5 6 6 6-6 6"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    close: '<path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/>',
    moon: '<path d="M19.5 14.5A7.8 7.8 0 0 1 9.5 4.5a7.8 7.8 0 1 0 10 10z"/>',
    leaf: '<path d="M5 19c0-8 5-13 14-14 0 9-5 14-13 14zM5 19c2-4 5-7 9-9"/>',
    steps: '<path d="M8.5 4c2 0 3 2 3 5s-1 5-3 5-3-2-3-5 1-5 3-5zM6 17h5a2.5 2.5 0 0 1-5 0z"/><path d="M15.5 7.5c1.8 0 2.8 1.8 2.8 4.3s-1 4.2-2.8 4.2-2.7-1.7-2.7-4.2 1-4.3 2.7-4.3zM13.2 18.5h4.6a2.3 2.3 0 0 1-4.6 0z"/>',
    strength: '<path d="M3.5 9.5v5M6.5 7v10M17.5 7v10M20.5 9.5v5M6.5 12h11"/>',
    wind: '<path d="M3.5 9h10a2.7 2.7 0 1 0-2.7-2.7M3.5 13h14.5a2.7 2.7 0 1 1-2.7 2.7M3.5 17h7"/>',
    heart: '<path d="M12 20s-7.5-4.5-7.5-10A4.3 4.3 0 0 1 12 7.5 4.3 4.3 0 0 1 19.5 10c0 5.5-7.5 10-7.5 10z"/>',
    brain: '<path d="M12 5.5v13M12 5.5A3.2 3.2 0 0 0 6.2 7 3.3 3.3 0 0 0 4.5 12.5 3.3 3.3 0 0 0 7 17.8a3 3 0 0 0 5 .7M12 5.5A3.2 3.2 0 0 1 17.8 7a3.3 3.3 0 0 1 1.7 5.5 3.3 3.3 0 0 1-2.5 5.3 3 3 0 0 1-5 .7"/><path d="M8 11.5c1.2 0 2.2.6 2.2 2M16 11.5c-1.2 0-2.2.6-2.2 2"/>',
    lungs: '<path d="M12 4v8M12 12c-1 0-2 .5-2.5 1.5M12 12c1 0 2 .5 2.5 1.5M9.5 8.5c-3 1-5 5-5 9 0 1.5 1 2 2.5 1.5 2-.7 2.5-2 2.5-4.5zM14.5 8.5c3 1 5 5 5 9 0 1.5-1 2-2.5 1.5-2-.7-2.5-2-2.5-4.5z"/>',
    drop: '<path d="M12 3.5c3.5 4 6 7 6 10.3a6 6 0 0 1-12 0c0-3.3 2.5-6.3 6-10.3z"/>',
    sachet: '<rect x="6.5" y="3.5" width="11" height="17" rx="2.5"/><path d="M6.5 7.5h11M10 12h4M10 15h4"/>',
    calendar: '<rect x="4" y="5.5" width="16" height="15" rx="3.5"/><path d="M8 3.5v4M16 3.5v4M4 10.5h16"/>',
    lock: '<rect x="5.5" y="10.5" width="13" height="10" rx="3"/><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"/>',
    people: '<circle cx="9" cy="9" r="3"/><path d="M3.5 19c.5-3 2.6-4.5 5.5-4.5s5 1.5 5.5 4.5"/><circle cx="17" cy="8" r="2.3"/><path d="M16.5 13.5c2.3.2 3.7 1.6 4 4"/>',
    eye: '<path d="M3 12s3.5-6 9-6 9 6 9 6-3.5 6-9 6-9-6-9-6z"/><circle cx="12" cy="12" r="2.5"/>',
    ticket: '<path d="M4 8.5A1.5 1.5 0 0 1 5.5 7h13A1.5 1.5 0 0 1 20 8.5v1.7a1.9 1.9 0 0 0 0 3.6v1.7A1.5 1.5 0 0 1 18.5 17h-13A1.5 1.5 0 0 1 4 15.5v-1.7a1.9 1.9 0 0 0 0-3.6zM14 7v2M14 11v2M14 15v2"/>'
  };
  function icon(name, size, stroke) {
    if (!ICONS[name]) { if (window.console) console.warn('TwoHundred.iconSvg: unknown icon "' + name + '".'); return ''; }
    return '<svg class="th-icon" width="' + size + '" height="' + size + '" viewBox="0 0 24 24" aria-hidden="true" stroke-width="' + (stroke || 1.5) + '">' + ICONS[name] + '</svg>';
  }

  function fill(el, name, o) {
    o = o || {};
    var size = +(o.size || el.dataset.size) || 24, stroke = +(o.stroke || el.dataset.stroke) || 1.5;
    var key = name || el.dataset.icon;
    if (!ICONS[key]) { if (window.console) console.warn('TwoHundred.icon: unknown icon "' + key + '". Known: ' + Object.keys(ICONS).join(', ')); return null; }
    var html = icon(key, size, stroke);
    if (el.tagName.toLowerCase() === 'svg') { el.insertAdjacentHTML('afterend', html); var made = el.nextSibling; el.remove(); return made; }
    el.innerHTML = html; return el.firstChild;
  }
  function fillAll(root) { (root || document).querySelectorAll('[data-icon]').forEach(function (el) { fill(el); }); }
  window.TwoHundred = window.TwoHundred || {};
  window.TwoHundred.icon = fill;
  window.TwoHundred.iconSvg = icon;
  window.TwoHundred.icons = Object.keys(ICONS);
  window.TwoHundred.drawIcons = fillAll;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { fillAll(); }); else fillAll();
})();
