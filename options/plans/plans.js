/* The two plans, six versions. Each version is written once in its wide frame and copied into
   its phone frame here, before icons.js draws the icons. Then one click handler runs the controls. */
document.querySelectorAll('.o-stage').forEach(stage => {
  const [wide, phone] = stage.querySelectorAll('.o-frame');
  if (phone && !phone.children.length) phone.innerHTML = wide.innerHTML;
});

document.addEventListener('click', event => {
  // "Tell me when it opens": turns to its done state once, as in the app.
  const notify = event.target.closest('[data-pl-notify]');
  if (notify) {
    if (notify.classList.contains('pl-done')) return;
    notify.classList.add('pl-done');
    notify.setAttribute('aria-disabled', 'true');
    const icon = notify.querySelector('svg');
    if (icon && window.TwoHundred) icon.outerHTML = TwoHundred.iconSvg('check', 17, 2);
    const noted = notify.closest('[data-pl-soon]')?.querySelector('.pl-noted');
    if (noted) noted.hidden = false;
    return;
  }

  // Self-serve lines that open and close (versions 2 and 4).
  const more = event.target.closest('[data-pl-more]');
  if (more) {
    const box = more.closest('[data-pl-soon]');
    const open = more.getAttribute('aria-expanded') !== 'true';
    more.setAttribute('aria-expanded', String(open));
    box.classList.toggle('pl-open', open);
    box.querySelector('.pl-more').hidden = !open;
    return;
  }

  // The switch (version 3): one card, two plans.
  const plan = event.target.closest('[data-pl-plan]');
  if (plan) {
    const version = plan.closest('.pl-v3'), which = plan.dataset.plPlan;
    version.querySelectorAll('[data-pl-plan]').forEach(button => button.setAttribute('aria-pressed', String(button === plan)));
    const card = version.querySelector('.pl-v3-card');
    card.dataset.plan = which;
    card.querySelectorAll('[data-panel]').forEach(panel => {
      const on = panel.dataset.panel === which;
      panel.classList.toggle('pl-on', on);
      panel.inert = !on;
      if (on) panel.removeAttribute('aria-hidden'); else panel.setAttribute('aria-hidden', 'true');
    });
  }
});
