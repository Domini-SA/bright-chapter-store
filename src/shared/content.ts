/*
 * Todo o texto do site (en-US). Valores marcados FICTÍCIO substituem os itens propostos do Figma (01, 09).
 * As entradas de exemplo do calendário ("Morning walk", "Lisbon, 6 days") são exemplo, não prescrição (06).
 */

export const BRAND = 'Bright Chapter';
export const DOMAIN = 'brightchapterstore.com';
export const PRODUCT = 'The First Free Year';
export const PRODUCT_SLUG = 'first-free-year';
/** FICTÍCIO: US$34, pagamento único (01, 09). Manter em sincronia com PRICES em server/checkout.mjs. */
export const PRICE_VALUE = 34;
export const PRICE = `US$${PRICE_VALUE}`;
export const PRICE_CENTS = `US$${PRICE_VALUE.toFixed(2)}`;
/** FICTÍCIO: reembolso de 14 dias (01, 09). */
export const REFUND_DAYS = 14;
/** FICTÍCIO: e-mail de suporte (06, rodapé). */
export const CONTACT = `help@${DOMAIN}`;
/** FICTÍCIO: e-mail das telas de demonstração (o mesmo do 06). */
export const DEMO_EMAIL = 'maria@example.com';
/** FICTÍCIO: contagens de páginas (09: "fechar o conteúdo final, incluindo as contagens de 96 e 92 páginas"). */
export const GUIDE_PAGES = 96;
export const PLANNER_PAGES = 92;

export const ctaLabel = `Get both — ${PRICE}`;
export const DISCLAIMER =
  'A planning tool for life and routine. It is not financial, investment, legal or medical advice.';
/** FOTO PROVISÓRIA (09): planner aberto ao lado do guia, gerada por IA. Trocar pela foto real antes de publicar. */
export const PHOTO = {
  src: '/img/planner-provisional.jpg',
  srcSmall: '/img/planner-provisional-720.jpg',
  alt: 'The First Free Year planner open at a month spread, next to the guide with its apricot cover.',
};

/** Fotos de ambiente (Openverse, CC0/domínio público; créditos em src/assets/photos/CREDITS.md). Nenhuma mostra o produto. */
export const photos = {
  walk: 'A person walking alone down a forest path on an autumn morning.',
  coffee: 'A hand holding a cup of coffee on a wooden table by the window.',
  notebook: 'An open grid notebook on a wooden desk, with reading glasses, a pencil and a pen.',
  tablet: 'A hand writing on a tablet with a stylus.',
  glasses: 'Reading glasses resting on an open book, next to a cup of tea.',
};

export const MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
] as const;
export const MONTHS_SHORT = MONTHS.map((m) => m.slice(0, 3));

export const nav = {
  skip: 'Skip to content',
  brand: BRAND,
  links: [
    { href: '/#inside', label: 'What’s inside', sub: 'Guide and planner' },
    { href: '/#sample', label: 'Free sample', sub: 'April, as a PDF' },
    { href: '/#buy', label: 'Buy', sub: `${PRICE}, one payment` },
  ],
  menu: 'Menu',
  close: 'Close',
  menuNote: `PDFs. Nothing ships. ${REFUND_DAYS}-day refund.`,
};

/** Régua de anos (07, Year ruler): continua a malha do herói e do rodapé. */
export const yearRuler = {
  marks: ['Year 1', 'Year 3', 'Year 5', 'Year 10'],
  short: ['Year 1', '3', '5', '10'],
  label: 'Year 1 of 10',
};

/*
 * Entradas de exemplo do herói (06): mês, linha da semana (0–4), dia inicial (0–6) e quantos dias; `wide` estica o
 * bloco até o fim do mês vizinho, como o "Food bank" e o "Thursdays" do 06.
 */
export type HeroEntry = { month: number; row: number; day: number; days: number; text: string; tall?: boolean };
export const heroEntries: HeroEntry[] = [
  { month: 8, row: 1, day: 0.6, days: 6.4, text: 'Lisbon, 6 days', tall: true },
  { month: 9, row: 0, day: 1, days: 5, text: 'Morning walk' },
  { month: 9, row: 2, day: 1, days: 5, text: 'Morning walk' },
  { month: 9, row: 3, day: 1, days: 5, text: 'Morning walk' },
  { month: 10, row: 1, day: 1, days: 6, text: 'Thursdays with the grandkids', tall: true },
  { month: 10, row: 3, day: 1, days: 6, text: 'Thursdays with the grandkids', tall: true },
  { month: 11, row: 2, day: 0, days: 5, text: 'Food bank, Tuesdays' },
];

export const hero = {
  title: ['Draw your first', 'free year.'],
  /** Quebra do 06 mobile: o título é o mesmo, só muda a linha. */
  titleMobile: ['Draw your', 'first free', 'year.'],
  intro: [
    PRODUCT,
    `: a ${GUIDE_PAGES}-page guide and a ${PLANNER_PAGES}-page printable planner for the twelve months after you stop working.`,
  ],
  introShort: [PRODUCT, `: a ${GUIDE_PAGES}-page guide and a ${PLANNER_PAGES}-page planner.`],
  note: `PDFs. Nothing ships. ${REFUND_DAYS}-day refund.`,
  sampleEntries: 'Sample entries',
  photoMonths: 'May – August',
  wallLabel: 'A year wall: twelve months, with sample entries from September to December',
  entriesText:
    'Sample entries: Lisbon for six days in September, a morning walk three weeks of October, Thursdays with the grandkids in November, the food bank on Tuesdays in December.',
};

export type YearBar = { from: number; span: number; text: string; not?: boolean };
export const theYear = {
  eyebrow: 'The year',
  title: 'For the year after the last workday.',
  body: 'You have the money side in hand, or you are working on it with someone qualified. This planner is for the other part: what a Tuesday looks like.',
  bars: [
    { from: 0, span: 4, text: 'For you if you stop work this year, or did recently.' },
    { from: 2, span: 6, text: 'For you if you want a shape for the week, not a timetable.' },
    { from: 5, span: 7, text: 'For you if you like writing on paper, or on a tablet with a pen.' },
    {
      from: 1,
      span: 6,
      text: 'Not for you if you need advice on pensions, investing or taxes. We don’t give it.',
      not: true,
    },
    { from: 7, span: 4, text: 'Not for you if you want an app that sends reminders.', not: true },
  ] satisfies YearBar[],
  legend: 'Apricot: for you. Dashed: not for you. Like the planner, the year starts blank.',
};

export const inside = {
  eyebrow: 'What’s inside',
  title: 'Two PDFs for one year.',
  body: 'The Guide helps you decide. The Planner turns the decisions into days. Both are PDFs you keep.',
  guideTitle: `The Guide · ${GUIDE_PAGES} pages in six parts`,
  parts: [
    { pages: [1, 18], name: 'Money', note: 'What changes when the salary stops, and what to ask a licensed adviser.' },
    { pages: [19, 34], name: 'Health', note: 'Keeping the appointments and habits you choose.' },
    { pages: [35, 48], name: 'Home', note: 'Stay, move, or change the rooms you live in.' },
    { pages: [49, 64], name: 'Time', note: 'From an empty Monday to a week with shape.' },
    { pages: [65, 78], name: 'People', note: 'Old colleagues, new circles, family time.' },
    { pages: [79, 96], name: 'Purpose', note: 'Work you might still want, paid or not.' },
  ] as { pages: [number, number]; name: string; note: string }[],
  pagesLabel: (a: number, b: number) => `pp. ${a}–${b}`,
  partsNote:
    'Money and Health help you plan your days. They are not financial, investment or medical advice, and they don’t promise an outcome.',
  plannerTitle: `The Planner · ${PLANNER_PAGES} printable pages, A4 and US Letter`,
  pieces: [
    { id: 'wall', name: 'Year wall', count: '1 page' },
    { id: 'months', name: 'Month spreads', count: '12 spreads · 24 pages' },
    { id: 'budget', name: 'Monthly budget', count: '12 pages, blank columns' },
    { id: 'firsts', name: '52 first times', count: '2 pages' },
    { id: 'map', name: 'Neighborhood map', count: '1 page' },
    { id: 'weeks', name: 'Week sheets', count: '52 pages' },
  ] as const,
  budgetHead: 'Planned',
  monthHead: 'April',
  weeksNote: 'The page you will use most. See it at full size below.',
};

export type WeekEntry = { day: number; part: number; text: string };
export const week = {
  eyebrow: 'The week',
  title: 'One page a week.',
  body: 'Morning, afternoon, evening. Write in what you want and leave the rest open. An empty evening is allowed.',
  note: 'Sample entries are examples, not a plan we prescribe. Shown close to print size.',
  sheetTitle: 'Week 14',
  sheetDates: 'April 5–11',
  days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
  parts: ['Morning', 'Afternoon', 'Evening'],
  entries: [
    { day: 0, part: 0, text: 'River walk' },
    { day: 3, part: 0, text: 'River walk' },
    { day: 4, part: 0, text: 'Spanish' },
    { day: 5, part: 0, text: 'Market' },
    { day: 1, part: 1, text: 'Food bank' },
    { day: 3, part: 1, text: 'Grandkids' },
    { day: 2, part: 2, text: 'Call Ana' },
    { day: 6, part: 2, text: 'Plan week' },
  ] satisfies WeekEntry[],
  sheetLabel: 'Sample week sheet, week 14, April 5 to 11',
  mobileNote: 'Three of seven days shown. The full sheet is A4 landscape.',
};

/** Abril de exemplo (06, Free sample): começa na quinta, 30 dias, com quatro entradas em branco. */
export const sample = {
  eyebrow: 'Free sample',
  month: 'April',
  weekdays: ['M', 'T', 'W', 'T', 'F', 'S', 'S'],
  firstWeekday: 3,
  days: 30,
  entries: { 6: 'Walk', 15: 'Lisbon', 16: 'Lisbon', 22: 'Grandkids' } as Record<number, string>,
  title: 'Try April first.',
  body: 'The April spread and its four week pages, as a PDF. No email, no account. Print it, fill a week, then decide.',
  cta: 'Download April (PDF)',
  meta: '6 pages · A4 and US Letter · 1.2 MB',
  /** FICTÍCIO: amostra-modelo gerada por scripts/make-sample.py até existir o PDF real. */
  file: '/samples/the-first-free-year-april.pdf',
  calendarLabel: 'April sample calendar',
  calendarText: 'Sample entries: a walk on April 6, Lisbon on April 15 and 16, the grandkids on April 22.',
};

export const buy = {
  eyebrow: 'Buy',
  title: 'Get both. One payment.',
  tagLabel: 'One payment',
  tagNote: 'Guide + planner. PDFs, yours to keep.',
  body: `The Guide (${GUIDE_PAGES} pages) and the Planner (${PLANNER_PAGES} pages), in A4 and US Letter. Print at home, bind at a copy shop, or fill it on a tablet. Nothing ships.`,
  note: 'Card payment through 2thx, in US dollars. Files open right after paying.',
  refundTitle: `${REFUND_DAYS}-day refund`,
  refundBody: `Changed your mind? Write to ${CONTACT} within ${REFUND_DAYS} days of purchase and we refund you in full. No form.`,
  ruler: ['Day 1', 'Day 7', 'Day 14'],
  rulerLabel: `${REFUND_DAYS} days to ask for a refund`,
};

export const faq = {
  eyebrow: 'Questions',
  title: 'Before you buy.',
  note: `Still unsure? ${CONTACT}. A person answers within two working days.`,
  items: [
    {
      q: 'Is this financial advice?',
      a: 'No. It is a planner for life and routine. It does not tell you how to invest, when to claim benefits or what to do with savings. For those, talk to a licensed professional.',
    },
    {
      q: 'What do I get, exactly?',
      a: `Two PDFs: the Guide (${GUIDE_PAGES} pages in six parts) and the Planner (${PLANNER_PAGES} pages: a year wall, 12 month spreads, 52 week sheets, 12 monthly budgets, 52 first times and a neighborhood map), each in A4 and US Letter.`,
    },
    {
      q: 'Do you ship a printed planner?',
      a: 'No. Nothing ships. Print it at home, take the file to a copy shop to have it bound, or fill it in on a tablet with a pen app.',
    },
    {
      q: 'Can I use it on a tablet?',
      a: 'Yes. The PDFs open in any annotation app that takes a stylus. Pages are sized to print, so they read well on a large tablet.',
    },
    {
      q: 'I retired two years ago. Is it too late?',
      a: 'No. The planner has no dates printed, so your first free year can start any month. Many pages work just as well in year two or three.',
    },
    {
      q: 'What if it’s not for me?',
      a: `Write to ${CONTACT} within ${REFUND_DAYS} days of purchase and we refund you in full. No form, no questions.`,
    },
  ],
};

export const footer = {
  tagline: `${PRODUCT}: a guide and a planner for the twelve months after work.`,
  links: [
    [
      { href: '/#inside', label: 'What’s inside' },
      { href: '/#sample', label: 'Free sample' },
      { href: '/#buy', label: 'Buy' },
      { href: '/access', label: 'Open my files' },
    ],
    [
      { href: '/refunds', label: 'Refunds' },
      { href: '/privacy', label: 'Privacy' },
      { href: '/terms', label: 'Terms' },
    ],
  ],
  legal: `${PRODUCT} is a planning tool for life and routine. It is not financial, investment, tax, legal or medical advice, and it does not promise any outcome. © 2026 ${BRAND}. Payments by 2thx.`,
};

export const stickyBar = { title: PRODUCT, meta: `${PRICE} · PDFs`, cta: 'Get both' };

export const checkout = {
  secure: 'Secure checkout by 2thx',
  back: `Back to ${BRAND}`,
  order: 'Order',
  product: PRODUCT,
  productMeta: `Guide (${GUIDE_PAGES} pp.) + Planner (${PLANNER_PAGES} pp.), PDF`,
  total: 'Total',
  note: `One payment in US dollars. A4 and US Letter files. ${REFUND_DAYS}-day refund.`,
  title: 'Pay with card',
  body: 'Next you type your card on the secure 2thx page. Your files open right after, and the link also goes to the email you enter there.',
  pay: `Pay ${PRICE_CENTS}`,
  retry: 'Try again',
  processing: 'One moment…',
  processingNote: 'Processing your payment. Please keep this tab open.',
  declined: {
    title: 'Your card was declined. No charge was made.',
    body: 'Try another card or call your bank.',
  },
  network: {
    title: 'We lost the connection before the payment finished.',
    body: 'Check your connection and try again. If you were charged, your files are already in your library.',
  },
  checkLibrary: 'Check my library first',
  footnote: `2thx processes the payment. ${BRAND} never sees your card number.`,
  summaryToggle: `Order: ${PRODUCT} · ${PRICE_CENTS}`,
};

export const thanks = {
  month: 'November',
  today: 'Today',
  todayEntries: ['Morning walk', 'Thursdays with the grandkids'],
  thisMonth: 'this month',
  title: ['Your first free year', 'starts here.'],
  body: 'Payment received. We also sent a link to the email you paid with, so you can come back to your files any time.',
  download: 'Download',
  guide: `The Guide · PDF, ${GUIDE_PAGES} pages`,
  planner: `The Planner · PDF, ${PLANNER_PAGES} pages`,
  printNote: 'Each file comes in A4 and US Letter. The planner prints best at 100% scale, double-sided.',
  library: 'Open my library',
  help: `Questions or a refund within ${REFUND_DAYS} days: ${CONTACT}`,
  none: {
    month: 'Today',
    title: ['No order', 'on this page.'],
    body: 'This page confirms a purchase, and we couldn’t find one in this link. If you paid, your files are in your library; it opens with the email you used at checkout.',
    library: 'Open my files',
    home: `Back to ${BRAND}`,
  },
};

export type LibraryFile = { id: string; name: string; primary: boolean };

export const access = {
  signIn: {
    eyebrow: 'Your files',
    title: ['Open your files.'],
    body: 'Enter the email you used to pay. We send a sign-in link that works for 24 hours. No password.',
    label: 'Email used at checkout',
    placeholder: 'you@example.com',
    hint: 'The same one on your receipt.',
    error: 'That email looks incomplete. Check it and try again.',
    submit: 'Send my link',
    sending: 'One moment…',
    help: `Link expired? Send a new one here. Can’t find the email? Check spam, or write to ${CONTACT}.`,
    sent: 'Sent',
    sentTo: (email: string) => `Link sent to ${email.replace(/^(.).*(@.*)$/, '$1—$2')}`,
  },
  sent: {
    body: (email: string) => `If ${email} bought ${PRODUCT}, a sign-in link is on its way. It works for 24 hours.`,
    demo: 'Open the demo library',
    other: 'Use another email',
  },
  expired: {
    eyebrow: 'Link expired',
    title: ['This link has', 'run out.'],
    body: 'Sign-in links work for 24 hours. Ask for a new one; it takes a few seconds.',
    cta: 'Send a new link',
  },
  library: {
    title: 'Your library',
    signOut: 'Sign out',
    guide: 'The Guide',
    guideMeta: `${GUIDE_PAGES} pages · six parts`,
    planner: 'The Planner',
    plannerMeta: `${PLANNER_PAGES} pages · A4 and US Letter`,
    download: 'Download',
    files: [
      { id: 'guide-a4', name: 'The Guide · A4', primary: true },
      { id: 'guide-letter', name: 'The Guide · US Letter', primary: false },
      { id: 'planner-a4', name: 'The Planner · A4', primary: true },
      { id: 'planner-letter', name: 'The Planner · US Letter', primary: false },
    ] satisfies LibraryFile[],
    note: 'Links never expire while you have the email. Re-download as often as you need.',
    starting: 'Downloading…',
    done: 'Downloaded',
    retry: 'Try again',
    failNote: `That download didn’t finish. Try again, or write to ${CONTACT} and we’ll send the file.`,
    preparingTitle: 'Preparing your files',
    preparingBody:
      'We are adding your email to the PDFs so they are yours. It usually takes under a minute. You can leave this page; we will email you when they are ready.',
    progress: (p: number) => `About ${p}%`,
    refund: `Refund within ${REFUND_DAYS} days: ${CONTACT}`,
  },
};

export const notFound = {
  months: ['February', 'March'],
  fakeDay: 'February 30',
  code: '404',
  title: 'This page isn’t on the calendar.',
  body: 'Like February 30. The link may be old, or it may have a typo.',
  home: 'Back to the home page',
  files: 'Open my files',
  nearest: (route: string) => ['Did you mean', route, '?'] as const,
  routes: {
    '/': 'Home',
    '/access': 'Your files',
    '/checkout': 'Checkout',
    '/refunds': 'Refunds',
    '/privacy': 'Privacy',
    '/terms': 'Terms',
  } as Record<string, string>,
};

type LegalDoc = { eyebrow: string; title: string; updated: string; sections: { h: string; p: string }[] };

/** FICTÍCIO: textos legais com tom final, a revisar com o jurídico antes de publicar (09). */
const UPDATED = 'Last updated November 9, 2026';

export const legal: Record<string, LegalDoc> = {
  '/refunds': {
    eyebrow: 'Refunds',
    title: `${REFUND_DAYS}-day refund`,
    updated: UPDATED,
    sections: [
      {
        h: 'How it works',
        p: `Write to ${CONTACT} within ${REFUND_DAYS} days of purchase, from the email you paid with. Include your order number; it starts with BC-. No form and no reason needed.`,
      },
      {
        h: 'What happens next',
        p: `We refund the full ${PRICE} to the same card through 2thx. Banks usually show it within 5 to 10 business days.`,
      },
    ],
  },
  '/privacy': {
    eyebrow: 'Privacy',
    title: 'Privacy policy',
    updated: UPDATED,
    sections: [
      {
        h: 'What we collect',
        p: 'Your email and your order, to deliver the files and send the receipt. Card details stay with our payment processor, 2thx.',
      },
      {
        h: 'Cookies and analytics',
        p: 'We count visits, sample downloads and purchases without advertising cookies or third-party trackers. The only thing stored in your browser is the sign-in to your files.',
      },
      { h: 'Your choices', p: `Ask for a copy of your data, or for it to be deleted, at ${CONTACT}.` },
    ],
  },
  '/terms': {
    eyebrow: 'Terms',
    title: 'Terms of sale and use',
    updated: UPDATED,
    sections: [
      {
        h: 'What you are buying',
        p: `${PRODUCT}: two PDFs, the Guide (${GUIDE_PAGES} pages) and the Planner (${PLANNER_PAGES} pages), in A4 and US Letter, for a one-time ${PRICE}. Nothing is shipped.`,
      },
      {
        h: 'A planning tool, not advice',
        p: 'The guide and planner help you plan your days. They are not financial, investment, tax, legal or medical advice, and they do not promise any outcome.',
      },
      {
        h: 'Personal use',
        p: 'Print as many copies as you need for yourself and your household. Please don’t resell or share the files publicly.',
      },
      { h: 'Payment', p: 'Payments are processed by 2thx in US dollars, by card only. We never see your card number.' },
    ],
  },
};
