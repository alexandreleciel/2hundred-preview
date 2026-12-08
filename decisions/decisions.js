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
   area       'App', 'Brand kit' or 'Business'
   status     'open' or 'decided'
   options    the choices: {id, label, note, picture, preview}
                picture  optional: a screenshot, a path from the decisions folder (../kit/img/...)
                preview  optional: {route: '#/health', state: {...}} opens the app in the phone with
                         these settings; or a plain address, as '../kit/index.html#app'
   link       optional: {label, href}, one link under the options, as 'See them in the kit'
   decided    the id of the chosen option (only when status is 'decided')
   decidedBy  who decided        decidedOn  when
   owner      who decides (Alex if left out)
   asked      when the question was asked */

window.TwoHundredDecisions = [

  /* ---------- Open ---------- */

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
