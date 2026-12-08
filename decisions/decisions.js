/* ==========================================================================
   2HUNDRED decisions: the one list behind the Decisions page.
   The Decisions page, the phone page (iphone.html) and the kit all count from this file.

   TO ADD a decision: copy one block between { and }, give it a new id, set status: 'open'.
   TO CLOSE a decision: set status: 'decided', decided: the id of the chosen option,
     decidedBy: who decided, decidedOn: the date, as '9 December 2026'.
   Keep the commas between blocks. Write simple English, no dashes between ideas.
   "Choose" on the page only marks a pick on your own computer; this file is what counts.
   ========================================================================== */

/* What each decision holds:
   id         a short name with dashes, used in the link: decisions/index.html#health-menu
   title      the question
   why        one or two plain sentences
   details    optional: a short list of lines to show under the why
   area       'App', 'Website', 'Brand kit' or 'Business'
   status     'open' or 'decided'
   options    the choices: {id, label, note, picture, preview}
                picture  optional: a screenshot, a path from the decisions folder (../kit/img/...)
                preview  optional: {route: '#/health', state: {...}} opens the app in the phone with
                         these settings; or a plain address, as '../kit/index.html#app'
   pictures   optional: 'wide' or 'square' when the pictures are not phone screens
   link       optional: {label, href}, one link under the options, as 'See them in the kit'
   decided    the id of the chosen option (only when status is 'decided')
   decidedBy  who decided        decidedOn  when
   owner      who decides (Alex if left out)
   asked      when the question was asked */

window.TwoHundredDecisions = [

  /* ---------- Open ---------- */

  {
    id: 'brand-shape',
    title: 'Which shape does the brand own?',
    why: 'Today the brand has the wordmark and no shape of its own. The shape we choose goes into the app, the website and the app icon, so it is best chosen first.',
    area: 'Brand kit',
    status: 'open',
    owner: 'Alex',
    asked: '8 December 2026',
    pictures: 'square',
    options: [
      {id: 'gauge', label: 'Gauge', note: 'The 0 to 200 arc made into a mark, with the dot at 200.', picture: 'img/brand-shape-v1.jpg',
        preview: '../options/brand-shape/index.html#v1'},
      {id: 'dial', label: 'Dial', note: 'A full ring of 200 fine ticks, one for each year.', picture: 'img/brand-shape-v2.jpg',
        preview: '../options/brand-shape/index.html#v2'},
      {id: 'twin', label: 'Two zeros', note: 'The two zeros of 200, linked: prevent, and stay at your peak.', picture: 'img/brand-shape-v3.jpg',
        preview: '../options/brand-shape/index.html#v3'},
      {id: 'petal', label: 'Petal', note: 'One petal from the Health menu, drawn clean.', picture: 'img/brand-shape-v4.jpg',
        preview: '../options/brand-shape/index.html#v4'},
      {id: 'horizon', label: 'Horizon', note: 'A half circle rising out of the mist, on one thin line.', picture: 'img/brand-shape-v5.jpg',
        preview: '../options/brand-shape/index.html#v5'},
      {id: 'drop', label: 'Glass drop', note: 'A drop of clear glass, like the app\'s cards.', picture: 'img/brand-shape-v6.jpg',
        preview: '../options/brand-shape/index.html#v6'},
    ],
    link: {label: 'See all six side by side', href: '../options/brand-shape/index.html'},
  },

  {
    id: 'top-menu',
    title: 'Which top menu for the website?',
    why: 'The menu is on every page of the website. Each version works: scroll inside the frame and open it on the phone.',
    area: 'Website',
    status: 'open',
    owner: 'Alex',
    asked: '8 December 2026',
    pictures: 'wide',
    options: [
      {id: 'pill', label: 'Glass pill', note: 'One floating pill in the centre holds everything.', picture: 'img/top-menu-v1.jpg',
        preview: '../options/top-menu/index.html#v1'},
      {id: 'bar', label: 'Quiet bar', note: 'A flat bar: wordmark left, links right.', picture: 'img/top-menu-v2.jpg',
        preview: '../options/top-menu/index.html#v2'},
      {id: 'centred', label: 'Centred', note: 'The wordmark in the middle, the links on both sides.', picture: 'img/top-menu-v3.jpg',
        preview: '../options/top-menu/index.html#v3'},
      {id: 'one', label: 'One button', note: 'Only the wordmark and a Menu button. The menu opens over the whole screen.', picture: 'img/top-menu-v4.jpg',
        preview: '../options/top-menu/index.html#v4'},
      {id: 'tabs', label: 'Tab bar', note: 'The menu sits at the bottom, like the tab bar in the app.', picture: 'img/top-menu-v5.jpg',
        preview: '../options/top-menu/index.html#v5'},
      {id: 'two', label: 'Two pills', note: 'Links in one pill, buttons in another, a 0 to 200 scale between them.', picture: 'img/top-menu-v6.jpg',
        preview: '../options/top-menu/index.html#v6'},
    ],
    link: {label: 'See all six side by side', href: '../options/top-menu/index.html'},
  },

  {
    id: 'first-screen',
    title: 'Which first screen for the website?',
    why: 'This is what a visitor sees in the first three seconds.',
    area: 'Website',
    status: 'open',
    owner: 'Alex',
    asked: '8 December 2026',
    pictures: 'wide',
    options: [
      {id: 'arc', label: 'Arc', note: 'The 0 to 200 arc draws itself over the meadow.', picture: 'img/first-screen-v1.jpg',
        preview: '../options/first-screen/index.html#v1'},
      {id: 'numeral', label: 'Numeral', note: 'A huge thin 200 on pearl, with mist moving inside it.', picture: 'img/first-screen-v2.jpg',
        preview: '../options/first-screen/index.html#v2'},
      {id: 'age', label: 'Your age', note: 'The visitor gives their age and the arc places it.', picture: 'img/first-screen-v3.jpg',
        preview: '../options/first-screen/index.html#v3'},
      {id: 'mist', label: 'Mist', note: 'The app\'s own mist, a figure far away, four words.', picture: 'img/first-screen-v4.jpg',
        preview: '../options/first-screen/index.html#v4'},
      {id: 'halves', label: 'Two halves', note: 'One half for each of the two things.', picture: 'img/first-screen-v5.jpg',
        preview: '../options/first-screen/index.html#v5'},
      {id: 'app', label: 'The app', note: 'The words on one side, the app in a phone on the other.', picture: 'img/first-screen-v6.jpg',
        preview: '../options/first-screen/index.html#v6'},
    ],
    link: {label: 'See all six side by side', href: '../options/first-screen/index.html'},
  },

  {
    id: 'app-icon',
    title: 'Which app icon?',
    why: 'We have a wordmark and no symbol, so the icon on the phone\'s home screen is open.',
    area: 'Brand kit',
    status: 'open',
    owner: 'Alex',
    asked: '8 December 2026',
    pictures: 'square',
    options: [
      {id: 'numeral', label: 'Numeral', note: 'The number 200 in thin type, white on the mist.', picture: '../options/app-icon/icon-1.svg',
        preview: '../options/app-icon/index.html#v1'},
      {id: 'scale', label: 'Scale', note: 'The ticked arc from 0 to 200.', picture: '../options/app-icon/icon-2.svg',
        preview: '../options/app-icon/index.html#v2'},
      {id: 'glass', label: 'Glass', note: 'A clear glass lens on the mist.', picture: '../options/app-icon/icon-3.svg',
        preview: '../options/app-icon/index.html#v3'},
      {id: 'pearl', label: 'Pearl', note: 'A pearl tile with one ink arc.', picture: '../options/app-icon/icon-4.svg',
        preview: '../options/app-icon/index.html#v4'},
      {id: 'night', label: 'Night', note: 'The only dark one: 2H in white on navy.', picture: '../options/app-icon/icon-5.svg',
        preview: '../options/app-icon/index.html#v5'},
      {id: 'horizon', label: 'Horizon', note: 'A pale horizon in the mist.', picture: '../options/app-icon/icon-6.svg',
        preview: '../options/app-icon/index.html#v6'},
    ],
    link: {label: 'See them on a home screen', href: '../options/app-icon/index.html'},
  },

  {
    id: 'invitation-page',
    title: 'What does an invited friend see?',
    why: 'When a member gives an invitation, the friend opens a link. For most future members this is the first contact with 2HUNDRED.',
    area: 'Website',
    status: 'open',
    owner: 'Alex',
    asked: '8 December 2026',
    options: [
      {id: 'sealed', label: 'Sealed', note: 'A glass envelope opens and the letter rises.', picture: 'img/invitation-v1.jpg',
        preview: '../options/invitation/index.html#v1'},
      {id: 'ticket', label: 'Ticket', note: 'A pearl ticket with both names, torn along a line of ticks.', picture: 'img/invitation-v2.jpg',
        preview: '../options/invitation/index.html#v2'},
      {id: 'letter', label: 'Letter', note: 'Words only, on pearl, signed with the member\'s name.', picture: 'img/invitation-v3.jpg',
        preview: '../options/invitation/index.html#v3'},
      {id: 'mist', label: 'Mist', note: 'One full picture, one line, one button.', picture: 'img/invitation-v4.jpg',
        preview: '../options/invitation/index.html#v4'},
      {id: 'message', label: 'Message', note: 'The link as it shows in a message, then the page it opens.', picture: 'img/invitation-v5.jpg',
        preview: '../options/invitation/index.html#v5'},
      {id: 'steps', label: 'Next steps', note: 'The three steps that follow the invitation.', picture: 'img/invitation-v6.jpg',
        preview: '../options/invitation/index.html#v6'},
    ],
    link: {label: 'See all six side by side', href: '../options/invitation/index.html'},
  },

  {
    id: 'plans-look',
    title: 'How do we show the two plans?',
    why: 'The 2HUNDRED plan by invitation and Self-serve, shown as Soon. The same choice is used on the website and in the sign-up.',
    area: 'Website',
    status: 'open',
    owner: 'Alex',
    asked: '8 December 2026',
    pictures: 'wide',
    options: [
      {id: 'pair', label: 'Pair', note: 'Two glass cards side by side. 2HUNDRED is the larger one.', picture: 'img/plans-v1.jpg',
        preview: '../options/plans/index.html#v1'},
      {id: 'one', label: 'One card', note: 'One large card for 2HUNDRED. Self-serve is a quiet line under it.', picture: 'img/plans-v2.jpg',
        preview: '../options/plans/index.html#v2'},
      {id: 'switch', label: 'Switch', note: 'One card with a switch between the two plans.', picture: 'img/plans-v3.jpg',
        preview: '../options/plans/index.html#v3'},
      {id: 'ticket', label: 'Ticket', note: '2HUNDRED as an invitation ticket. Self-serve is a small tab.', picture: 'img/plans-v4.jpg',
        preview: '../options/plans/index.html#v4'},
      {id: 'table', label: 'Pearl table', note: 'Type only: large thin prices and thin checks.', picture: 'img/plans-v5.jpg',
        preview: '../options/plans/index.html#v5'},
      {id: 'bands', label: 'Bands', note: 'Each plan is a full band with its own picture.', picture: 'img/plans-v6.jpg',
        preview: '../options/plans/index.html#v6'},
    ],
    link: {label: 'See all six side by side', href: '../options/plans/index.html'},
  },

  {
    id: 'bottom-bar',
    title: 'Which bottom bar for the app?',
    why: 'The bar is on every screen of the app. All six go to the same places.',
    area: 'App',
    status: 'open',
    owner: 'Alex',
    asked: '8 December 2026',
    pictures: 'square',
    options: [
      {id: 'now', label: 'Glass pill', note: 'Today\'s version.', picture: 'img/bottom-bar-now.jpg',
        preview: {route: '#/', state: {navLook: 'now'}}},
      {id: 'arc', label: 'Ticked arc', note: 'Icons only. The brand\'s arc sits over the current tab.', picture: 'img/bottom-bar-arc.jpg',
        preview: {route: '#/', state: {navLook: 'arc'}}},
      {id: 'words', label: 'Thin words', note: 'Names only, no icons.', picture: 'img/bottom-bar-words.jpg',
        preview: {route: '#/', state: {navLook: 'words'}}},
      {id: 'centre', label: 'Team centre', note: 'The team button raised in the middle.', picture: 'img/bottom-bar-centre.jpg',
        preview: {route: '#/', state: {navLook: 'centre'}}},
      {id: 'pearl', label: 'Pearl bar', note: 'A flat pearl bar on the bottom edge.', picture: 'img/bottom-bar-pearl.jpg',
        preview: {route: '#/', state: {navLook: 'pearl'}}},
      {id: 'shrink', label: 'Shrink on scroll', note: 'Folds to the current tab when you scroll down.', picture: 'img/bottom-bar-shrink.jpg',
        preview: {route: '#/', state: {navLook: 'shrink'}}},
    ],
  },

  {
    id: 'top-three',
    title: 'How do we show the top three of the leaderboard?',
    why: 'The rest of the list stays as it is. Tap a member in each version to see the details open.',
    area: 'App',
    status: 'open',
    owner: 'Alex',
    asked: '8 December 2026',
    options: [
      {id: 'now', label: 'Podium', note: 'Today\'s version.', picture: 'img/top-three-now.jpg',
        preview: {route: '#/club', state: {topThree: 'now'}}},
      {id: 'rows', label: 'Rows', note: 'No podium: the first three rows, with larger numbers.', picture: 'img/top-three-rows.jpg',
        preview: {route: '#/club', state: {topThree: 'rows'}}},
      {id: 'lead', label: 'Lead card', note: 'First place on one wide card, second and third under it.', picture: 'img/top-three-lead.jpg',
        preview: {route: '#/club', state: {topThree: 'lead'}}},
      {id: 'gauge', label: 'On the arc', note: 'The three placed on the brand\'s ticked arc.', picture: 'img/top-three-gauge.jpg',
        preview: {route: '#/club', state: {topThree: 'gauge'}}},
      {id: 'pearls', label: 'Pearls', note: 'Three equal pearl cards in a row.', picture: 'img/top-three-pearls.jpg',
        preview: {route: '#/club', state: {topThree: 'pearls'}}},
      {id: 'quiet', label: 'Quiet', note: 'Three small pictures and three numbers on one line.', picture: 'img/top-three-quiet.jpg',
        preview: {route: '#/club', state: {topThree: 'quiet'}}},
    ],
  },

  {
    id: 'today-gauge',
    title: 'Which gauge on Today?',
    why: 'The first thing a member sees each day. In every version the number is measured to be in the centre.',
    area: 'App',
    status: 'open',
    owner: 'Alex',
    asked: '8 December 2026',
    options: [
      {id: 'now', label: 'Open arc', note: 'Today\'s version.', picture: 'img/today-gauge-now.jpg',
        preview: {route: '#/', state: {gaugeLook: 'now'}}},
      {id: 'ring', label: 'Full ring', note: 'A closed ring with the number in its exact centre.', picture: 'img/today-gauge-ring.jpg',
        preview: {route: '#/', state: {gaugeLook: 'ring'}}},
      {id: 'scale', label: 'Straight scale', note: 'A flat ruler from 36 to 200, the number above its mark.', picture: 'img/today-gauge-scale.jpg',
        preview: {route: '#/', state: {gaugeLook: 'scale'}}},
      {id: 'thin', label: 'Number alone', note: 'The number very large, one line of ticks under it.', picture: 'img/today-gauge-thin.jpg',
        preview: {route: '#/', state: {gaugeLook: 'thin'}}},
      {id: 'horizon', label: 'Horizon', note: 'A pale half circle rising over a line of mist.', picture: 'img/today-gauge-horizon.jpg',
        preview: {route: '#/', state: {gaugeLook: 'horizon'}}},
      {id: 'wide', label: 'Wide arc', note: 'Part of a very large circle passing behind the number.', picture: 'img/today-gauge-wide.jpg',
        preview: {route: '#/', state: {gaugeLook: 'wide'}}},
    ],
  },

  {
    id: 'health-menu',
    title: 'Which Health menu do we keep?',
    why: 'Health has six ways to choose a part of the body. We keep one. Try each in the phone, then choose.',
    area: 'App',
    status: 'open',
    owner: 'Alex',
    asked: '7 December 2026',
    options: [
      {id: 'petals', label: 'Petals', note: 'Today\'s version.', picture: '../kit/img/screen-menu-petals-393.webp',
        preview: {route: '#/health', state: {healthMenu: 'petals', healthView: 'body'}}},
      {id: 'twin', label: 'Body twin', note: 'Alex\'s idea: a glass body with five points.', picture: '../kit/img/screen-menu-twin-393.webp',
        preview: {route: '#/health', state: {healthMenu: 'twin', healthView: 'body'}}},
      {id: 'arc', label: 'Arc', note: 'The brand\'s gauge. The last reviewer\'s first choice.', picture: '../kit/img/screen-health-393.webp',
        preview: {route: '#/health', state: {healthMenu: 'arc', healthView: 'body'}}},
      {id: 'orbs', label: 'Orbs', note: 'Five round glass buttons.', picture: '../kit/img/screen-menu-orbs-393.webp',
        preview: {route: '#/health', state: {healthMenu: 'orbs', healthView: 'body'}}},
      {id: 'cards', label: 'Cards', note: 'One card for each part.', picture: '../kit/img/screen-menu-cards-393.webp',
        preview: {route: '#/health', state: {healthMenu: 'cards', healthView: 'body'}}},
      {id: 'list', label: 'List', note: 'Five rows, one number each.', picture: '../kit/img/screen-menu-list-393.webp',
        preview: {route: '#/health', state: {healthMenu: 'list', healthView: 'body'}}},
    ],
  },

  {
    id: 'plan-price',
    title: 'What is the price of the 2HUNDRED plan?',
    why: 'The sign-up and the kit show €225 a month, taken from the launch plan. Alex gave €99 for Self-serve but no price for this plan in his review.',
    area: 'Business',
    status: 'open',
    owner: 'Alex',
    asked: '8 December 2026',
    options: [
      {id: '225', label: '€225 a month', note: 'As shown today.'},
      {id: 'other', label: 'Another price', note: 'Alex gives the number.'},
    ],
  },

  {
    id: 'protective-lines',
    title: 'Do we remove the protective lines that were already in the app?',
    why: 'These lines were in the app before the rule on cautious lines. They are still there.',
    details: [
      'Formula: “It is not a prescription.”',
      'Home blood test: “Nothing is booked until you save a time.”',
      'Check-ins: “not a clinical review” and “Unlogged weeks are unknown.”',
      'Treatments: “A reported treatment is separate from your care team\'s plan.”',
      'Treatments: “It does not recommend a dose…”',
      'Treatments: “…not an automatic interaction check…”',
    ],
    area: 'App',
    status: 'open',
    owner: 'Alex',
    asked: '8 December 2026',
    options: [
      {id: 'remove-all', label: 'Remove all'},
      {id: 'keep-all', label: 'Keep all'},
      {id: 'line-by-line', label: 'Choose line by line'},
    ],
  },

  {
    id: 'checkin-voice',
    title: 'How do the check-in and treatment pages speak?',
    why: 'Some lines read like a form.',
    details: [
      '“0 weekly check-ins recorded for weeks beginning in this month”',
      '“0 active entries reported by you”',
      '“0 of 1 day counted”, on Today on a Monday',
    ],
    area: 'App',
    status: 'open',
    owner: 'Alex',
    asked: '8 December 2026',
    options: [
      {id: 'alex', label: 'Alex rewrites them'},
      {id: 'three', label: 'Claude proposes three versions'},
      {id: 'later', label: 'Leave for now'},
    ],
  },

  {
    id: 'blood-tests',
    title: 'One blood test or six?',
    why: 'The charts show six monthly results from May to October. Records lists one test on 14 October, and the protocol starts on 6 October.',
    area: 'App',
    status: 'open',
    owner: 'Alex',
    asked: '8 December 2026',
    options: [
      {id: 'six', label: 'Six monthly tests since May'},
      {id: 'one', label: 'One test on 14 October'},
    ],
  },

  {
    id: 'formula-doses',
    title: 'Do we show a form and a dose in the formula?',
    why: 'Today both read “To confirm with your doctor”.',
    area: 'App',
    status: 'open',
    owner: 'Alex',
    asked: '8 December 2026',
    options: [
      {id: 'show', label: 'Show real forms and doses'},
      {id: 'confirm', label: 'Keep “To confirm”'},
    ],
  },

  {
    id: 'preview-tools',
    title: 'Does “Preview tools” stay in Profile?',
    why: 'It resets the demo.',
    area: 'App',
    status: 'open',
    owner: 'Alex',
    asked: '8 December 2026',
    options: [
      {id: 'keep-demo', label: 'Keep for the demo, not for developers'},
      {id: 'remove', label: 'Remove'},
    ],
  },

  {
    id: 'new-invitation',
    title: 'A new invitation when a guest joins?',
    why: 'The invitation page says so when both invitations are used. The rule is Claude\'s suggestion.',
    area: 'App',
    status: 'open',
    owner: 'Alex',
    asked: '8 December 2026',
    options: [
      {id: 'yes', label: 'Yes'},
      {id: 'two-only', label: 'No, two invitations only'},
      {id: 'other', label: 'Another rule'},
    ],
  },

  {
    id: 'kit-copy',
    title: 'Two lines of copy in the kit',
    why: '“Your day, your health, your club.” and “200 places, by invitation.” were written by the builder.',
    area: 'Brand kit',
    link: {label: 'See them in the kit', href: '../kit/index.html#site-app'},
    status: 'open',
    owner: 'Alex',
    asked: '8 December 2026',
    options: [
      {id: 'keep', label: 'Keep both'},
      {id: 'rewrite', label: 'Alex rewrites'},
    ],
  },

  /* ---------- Already made ---------- */

  {
    id: 'leaderboard',
    title: 'What does the leaderboard show?',
    why: 'How members appear on the Club leaderboard.',
    area: 'App',
    status: 'decided',
    decided: 'one-list',
    decidedBy: 'Alex',
    decidedOn: '7 December 2026',
    asked: '7 December 2026',
    options: [
      {id: 'one-list', label: 'One list, no ages, photo or initials, a badge for the team'},
    ],
  },

  {
    id: 'shop-place',
    title: 'Where does the shop live?',
    why: 'The shop needed a place in the app.',
    area: 'App',
    status: 'decided',
    decided: 'club',
    decidedBy: 'Alex',
    decidedOn: '7 December 2026',
    asked: '7 December 2026',
    options: [
      {id: 'club', label: 'Shop stays in Club'},
    ],
  },

  {
    id: 'avatars',
    title: 'Do members have avatars?',
    why: 'A drawn face or a photo on the leaderboard.',
    area: 'App',
    status: 'decided',
    decided: 'none',
    decidedBy: 'Alex',
    decidedOn: '7 December 2026',
    asked: '7 December 2026',
    options: [
      {id: 'none', label: 'No avatars'},
    ],
  },

  {
    id: 'self-serve',
    title: 'What is the Self-serve plan?',
    why: 'The second plan in the sign-up.',
    area: 'Business',
    status: 'decided',
    decided: '99-soon',
    decidedBy: 'Alex',
    decidedOn: '7 December 2026',
    asked: '7 December 2026',
    options: [
      {id: '99-soon', label: 'Self-serve plan at €99 a month, shown as Soon'},
    ],
  },

];
