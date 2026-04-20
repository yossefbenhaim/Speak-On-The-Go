// =============================================================
// i18n + copy data for Speak on the Way
// All UI strings live here so components never hardcode text.
// =============================================================

export type Lang = 'he' | 'en';
export type Tone = 'fun' | 'serious' | 'bold';
export type Variant = 'diner' | 'passport' | 'latenight';

// ----------------------------------------------
// TONE-AWARE headline + lede + section2 title
// ----------------------------------------------
export interface ToneCopy {
  h1_he: [string, string, string]; // [prefix, emphasis, suffix]
  h1_en: [string, string, string];
  lede_he: string;
  lede_en: string;
  section2_he: string;
  section2_en: string;
}

export const TONES: Record<Tone, ToneCopy> = {
  fun: {
    h1_he: ['שיחה בשפה זרה שמגיעה', 'עם הקפה', ', לא עם שיעורי בית.'],
    h1_en: ['A real conversation', 'served with coffee', ', no homework attached.'],
    lede_he:
      'אנחנו שולחים מנחה כריזמטי לשולחן שלך. 10–15 דקות של שיחה קלילה, משחקים וצחוקים — בלי "שיעור", בלי לחץ, בתוך הארוחה שכבר הזמנת.',
    lede_en:
      'We send a charismatic host to your table. 10–15 minutes of easy conversation, small games and plenty of laughs — no lesson, no pressure, right in the middle of the meal you already ordered.',
    section2_he: 'תשע דקות. תשעה שלבים. אפס לחץ.',
    section2_en: 'Nine steps. No pressure. One honest moment at the table.',
  },
  serious: {
    h1_he: ['חוויית שיחה בשפה זרה', 'בתוך הארוחה', ', בלי פורמט של שיעור.'],
    h1_en: ['An A real conversation experience', 'served at your table', ', without the classroom format.'],
    lede_he:
      'מנחים מנוסים דוברי שפת אם מנהלים סשן שיחה של 10–15 דקות לשולחן. חוויה מובנית, אופציונלית, מותאמת לרמת הסועדים.',
    lede_en:
      "Experienced native-speaking hosts run a 10–15 minute conversation session at your table. A structured, optional experience calibrated to each guest's level.",
    section2_he: 'תשעה שלבים מוגדרים. תהליך חוזר ומדיד.',
    section2_en: 'Nine defined steps. A repeatable, measurable process.',
  },
  bold: {
    h1_he: ['מספיק עם שיעורי אנגלית.', 'תזמינו שולחן', ', לא קורס.'],
    h1_en: ['Enough with English lessons.', 'Book a table', ', not a course.'],
    lede_he:
      'אתה יושב. אתה אוכל. מגיעה אמילי מקנדה. 10 דקות אחר כך אתה מדבר אנגלית ולא שמת לב. זה הכל.',
    lede_en:
      "You sit. You eat. Emily from Canada shows up. Ten minutes later you're speaking English without noticing. That's the trick.",
    section2_he: 'תשעה שלבים. אפס חרטא. בואו נלך.',
    section2_en: "Nine steps. No fluff. Let's go.",
  },
};

// ----------------------------------------------
// HERO CTA copy (tone-aware)
// ----------------------------------------------
export const HERO_CTA: Record<Lang, Record<Tone, string>> = {
  he: {
    fun: 'בואו ננסה את זה בבית קפה שלי',
    serious: 'הזמינו שיחה לעסק שלי',
    bold: 'תביאו את זה לבית הקפה שלי, מהר',
  },
  en: {
    fun: "Let's try this at my cafe",
    serious: 'Book a session at our venue',
    bold: 'Bring this to my cafe. Now.',
  },
};

// ----------------------------------------------
// ROTATOR words in the hero h1 em
// ----------------------------------------------
export const ROTATOR_HE = ['עם הקפה', 'בחוף הים', 'בפארק', 'על הגג', 'בכל מקום'];
export const ROTATOR_EN = ['with coffee', 'at the beach', 'in the park', 'on a rooftop', 'anywhere'];

// ----------------------------------------------
// NAV
// ----------------------------------------------
export const NAV: Record<Lang, {
  how: string; hosts: string; restaurants: string; faq: string;
  pricing: string; bookPay: string; langToggle: string;
  pricingBookNow: string;
}> = {
  he: {
    how: 'איך זה עובד',
    hosts: 'המנחים',
    restaurants: 'למסעדה',
    faq: 'FAQ',
    pricing: 'תשלום',
    bookPay: 'הזמנה ותשלום',
    langToggle: 'EN',
    pricingBookNow: 'הזמינו עכשיו',
  },
  en: {
    how: 'How it works',
    hosts: 'Hosts',
    restaurants: 'For restaurants',
    faq: 'FAQ',
    pricing: 'Pricing',
    bookPay: 'Book & Pay',
    langToggle: 'עב',
    pricingBookNow: 'Book now',
  },
};

// ----------------------------------------------
// HERO static copy
// ----------------------------------------------
export const HERO: Record<Lang, {
  kicker: string;
  langsLabel: string;
  seeHow: string;
  metaSession: string;
  metaSessionNum: string;
  metaAddon: string;
  metaAddonNum: string;
  metaHosts: string;
  metaHostsNum: string;
}> = {
  he: {
    kicker: 'שפות חיות בזמן ארוחה · Tel Aviv',
    langsLabel: 'שפות זמינות:',
    seeHow: 'איך זה עובד',
    metaSession: 'שיחה בסיסית',
    metaSessionNum: '10–15',
    metaAddon: 'תוספת לשולחן',
    metaAddonNum: '₪50–60',
    metaHosts: 'מנחים מכל העולם',
    metaHostsNum: '12+',
  },
  en: {
    kicker: 'Living languages tableside · Tel Aviv',
    langsLabel: 'Available in:',
    seeHow: 'See how it works',
    metaSession: 'Base session',
    metaSessionNum: '10–15',
    metaAddon: 'Per-table add-on',
    metaAddonNum: '₪50–60',
    metaHosts: 'Hosts from 12+ countries',
    metaHostsNum: '12+',
  },
};

export const LANG_CHIPS = [
  '🇬🇧 English',
  '🇪🇸 Español',
  '🇫🇷 Français',
  '🇷🇺 Русский',
  '🇲🇦 الدارجة',
  '🇮🇹 Italiano',
  '🇵🇹 Português',
  '🇩🇪 Deutsch',
];

// ----------------------------------------------
// SCENE (receipt + bubble + coffee)
// ----------------------------------------------
export const SCENE: Record<Lang, {
  coffee: string;
  bubble: string;
  bubbleTag: string;
}> = {
  he: {
    coffee: 'הקפה\nשל 8:47',
    bubble: '"היי, אני אמילי מקנדה — בודקת מי פה שורד שיחה איתי."',
    bubbleTag: 'Emily · 00:12',
  },
  en: {
    coffee: '8:47 AM\ncoffee',
    bubble: "\"Hi, I'm Emily from Canada — let's see who survives a chat with me.\"",
    bubbleTag: 'Emily · 00:12',
  },
};

// ----------------------------------------------
// MARQUEE
// ----------------------------------------------
export const MARQUEE: Record<Lang, string[]> = {
  he: [
    'שיחה · לא שיעור',
    'כיף · לא לחץ',
    'רגע · לא קורס',
    'אמילי מקנדה',
    'חוויה · לא חשבונית',
    'עם הקפה, לא אחריו',
  ],
  en: [
    'Conversation, not class',
    'Fun, not pressure',
    'A moment, not a course',
    'Emily from Canada',
    'Experience, not homework',
    'With the coffee, not after',
  ],
};

// ----------------------------------------------
// 9 STAGES
// ----------------------------------------------
export interface Stage {
  kicker_he: string;
  kicker_en: string;
  h_he: string;
  h_en: string;
  p_he: string;
  p_en: string;
}

export const STAGES: Stage[] = [
  {
    kicker_he: 'הגעה', kicker_en: 'Arrival',
    h_he: 'לקוח נכנס, יושב, מזמין.', h_en: 'Guest sits down, orders.',
    p_he: 'סטאפ רגיל של כל בית קפה — תפריט, מים, קפה. אין שום אזכור ל־Speak on the Way עדיין.',
    p_en: "Standard cafe opening — menu, water, coffee. Speak on the Way hasn't entered the conversation yet.",
  },
  {
    kicker_he: 'הצגה עדינה', kicker_en: 'A soft mention',
    h_he: 'המלצרית מזכירה את האופציה.', h_en: 'The server mentions the option.',
    p_he: '"אגב, יש לנו גם חוויה קצרה של שיחה בשפה זרה לשולחן, אם בא לכם אני אקרא למישהו." לא מחיר, לא לחץ, רק אופציה.',
    p_en: '"By the way — we also do a short A real conversation experience for the table, want me to send someone over?" No price tag, no pressure, just an option.',
  },
  {
    kicker_he: 'סקרנות', kicker_en: 'Curiosity',
    h_he: '"רגע, מה זה בדיוק?"', h_en: '"Wait — what is it?"',
    p_he: 'המלצרית מסבירה ב־3 משפטים: 10–15 דקות, שיחה קלילה, משחקים וצחוקים. משהו שמוסיף לארוחה.',
    p_en: 'The server explains in three sentences: 10–15 minutes, easy conversation, small games, more fun than a lesson.',
  },
  {
    kicker_he: 'כניסת המנחה', kicker_en: 'Host enters',
    h_he: 'אמילי מגיעה לשולחן.', h_en: 'Emily walks up to the table.',
    p_he: '"היי, אני אמילי מקנדה — אני בודקת מי פה שורד שיחה איתי." שבירת קרח מיידית, בלי פורמליות.',
    p_en: "\"Hi, I'm Emily from Canada — let's see who survives a chat with me.\" Instant icebreaker, zero formality.",
  },
  {
    kicker_he: 'החוויה', kicker_en: 'The session',
    h_he: '10–15 דקות של שיחה שחיה.', h_en: '10–15 minutes of real conversation.',
    p_he: 'שאלות קטנות, משחקי מילים, קצת הומור. בלי טסט, בלי דירוג, בלי "גם אתה, תגיד משפט".',
    p_en: 'Small questions, word games, a little humor. No test, no grading, no "now you say a sentence."',
  },
  {
    kicker_he: 'הרחבה', kicker_en: 'Extend',
    h_he: '"בא לכם להמשיך ל־30 דקות?"', h_en: '"Wanna go 30 more?"',
    p_he: 'אם החיבור זרם — המנחה מציעה לעבור לחוויה מלאה. אופציונלי לחלוטין. רוב הזמן זה קורה טבעי.',
    p_en: 'If the chemistry is there, the host offers a full 30-minute session. Fully optional. It usually happens naturally.',
  },
  {
    kicker_he: 'תשלום', kicker_en: 'Payment',
    h_he: 'נכנס לחשבון. בלי מביך.', h_en: 'On the check. No awkwardness.',
    p_he: 'תוספת של ₪50–60 לשולחן נכנסת לחשבון הרגיל של הארוחה. המסעדה לא מחזיקה מזומן מיותר, הלקוח לא מרגיש "נמכרים עליו".',
    p_en: 'A ₪50–60 add-on goes on the regular meal check. No cash-handling, no "being sold to" moment.',
  },
  {
    kicker_he: 'סיום', kicker_en: 'Close',
    h_he: '"הייתם טובים. רמת ניו יורק, אושר."', h_en: '"You were great. Officially New York–level."',
    p_he: 'סוף קליל, מחמאה, חיוך. לקוח יוצא מהארוחה עם זיכרון, לא עם שיעור שצריך להשלים.',
    p_en: 'A playful wrap-up, a compliment, a smile. The guest leaves with a memory, not with homework.',
  },
  {
    kicker_he: 'חזרה', kicker_en: 'Return',
    h_he: 'בפעם הבאה — עם חברים.', h_en: 'Next time, with friends.',
    p_he: 'לקוחות חוזרים. מביאים אנשים. מבקשים את אמילי — או דווקא מישהו אחר, כדי לנסות סגנון אחר.',
    p_en: 'Guests come back. They bring friends. They ask for Emily — or specifically for someone new to try a different style.',
  },
];

// ----------------------------------------------
// HOW section header
// ----------------------------------------------
export const HOW_HEADER: Record<Lang, { num: string; sub: string }> = {
  he: {
    num: '01 / HOW',
    sub: 'מהרגע שהלקוח נכנס לבית הקפה ועד שהוא יוצא עם חיוך — ככה החוויה בנויה.',
  },
  en: {
    num: '01 / HOW',
    sub: "From the moment the guest sits down to the moment they leave smiling — here's how the whole thing runs.",
  },
};

// ----------------------------------------------
// TWO COLUMNS - restaurant vs customer
// ----------------------------------------------
export const TWOCOL_HEADER: Record<Lang, { title: string; sub: string }> = {
  he: {
    title: 'שני סיפורים. אותו שולחן.',
    sub: 'המסעדה מרוויחה יותר מהשולחן; הלקוח יוצא עם חוויה. אותו רגע, שני רווחים.',
  },
  en: {
    title: 'Two sides of the same table.',
    sub: 'The restaurant earns more per table; the customer walks out with a story. One moment, two wins.',
  },
};

export const RESTAURANT_COL: Record<Lang, {
  tag: string; h: string; sub: string; bullets: string[];
}> = {
  he: {
    tag: 'למסעדה',
    h: 'תוסף חוויה. מרווח נוסף. אפס תפעול.',
    sub: 'אנחנו מביאים את המנחים, המערכת והחוויה. אתם מקבלים תוספת של ₪50–60 לשולחן, בלי לשנות שום דבר בתפעול שלכם.',
    bullets: [
      'מנחה מגיע לשעות העומס שלך — לא לשעות המתות.',
      'חלוקת הכנסות הוגנת. אין תשלום חודשי.',
      'כולל הדרכת מלצרים (15 דקות). זה הכל.',
      'סילוק עצמי אם לא עובד. לא מחייבים אותך.',
      'מעלה חזרת לקוחות — במיוחד קהל 25–40.',
    ],
  },
  en: {
    tag: 'For restaurants',
    h: 'An experience add-on. Extra margin. Zero operational load.',
    sub: 'We bring the hosts, the system and the experience. You get a ₪50–60 uplift per table with zero changes to your floor workflow.',
    bullets: [
      'Hosts arrive during your peak hours, not dead hours.',
      'Fair revenue share. No monthly fee.',
      "Includes a 15-min staff onboarding. That's it.",
      "We walk away if it doesn't work. No lock-in.",
      'Drives return rates, especially with the 25–40 crowd.',
    ],
  },
};

export const CUSTOMER_COL: Record<Lang, {
  tag: string; h: string; sub: string; bullets: string[];
}> = {
  he: {
    tag: 'ללקוח',
    h: 'רגע חוויה. באמצע הקפה. בלי שיעור.',
    sub: 'אנחנו לא מלמדים. אנחנו בודקים מי שורד איתנו אנגלית — עם הרבה צחוקים ואפס שיפוטיות.',
    bullets: [
      '10–15 דקות. אפשר לעצור מתי שרוצים.',
      'מנחים דוברי שפת אם — קנדה, אירלנד, אוסטרליה, ניו זילנד.',
      'שיחה, לא תרגיל. ילדים, זוגות, חבורות — כולם בפנים.',
      'בלי חשיפה. אם לא בא לך — פשוט אוכלים.',
      'ללא הרשמה, בלי חשבון. תגיע, תאכל, תצחק.',
    ],
  },
  en: {
    tag: 'For customers',
    h: 'A moment of real fun. Mid-coffee. Without the lesson vibe.',
    sub: "We don't teach. We see who can survive English with us — plenty of laughs, zero judgement.",
    bullets: [
      '10–15 minutes. You can stop any time.',
      'Native-speaking hosts from Canada, Ireland, Australia, New Zealand.',
      'Conversation, not drills. Kids, couples, groups — all welcome.',
      'No exposure. Not in the mood? You just eat.',
      'No signup, no account. Show up, eat, laugh.',
    ],
  },
};

// ----------------------------------------------
// HOSTS
// ----------------------------------------------
export interface HostLang { flag: string; name: string; level: string; }
export interface HostMove { he: string; en: string; dmg: string; }
export interface Host {
  name_he: string;
  name_en: string;
  country: string;
  flag: string;
  initial: string;
  rank: string;
  hp: string;
  style_he: string;
  style_en: string;
  langs: HostLang[];
  moves: HostMove[];
}

export const HOSTS: Host[] = [
  {
    name_he: 'אמילי', name_en: 'Emily', country: 'CA', flag: 'CANADA', initial: 'E',
    rank: 'Captain', hp: 'HP 120',
    style_he: 'קולית · יבשה · צוחקת עלייך בעדינות',
    style_en: 'Dry · deadpan · laughs at you nicely',
    langs: [
      { flag: '🇬🇧', name: 'English', level: 'Native' },
      { flag: '🇫🇷', name: 'Français', level: 'B2' },
    ],
    moves: [
      { he: 'שבירת קרח', en: 'Icebreaker', dmg: '×4' },
      { he: 'סרקזם קנדי', en: 'Canadian Snark', dmg: '×3' },
    ],
  },
  {
    name_he: 'ליאם', name_en: 'Liam', country: 'IE', flag: 'IRELAND', initial: 'L',
    rank: 'Bard', hp: 'HP 95',
    style_he: 'מספר סיפורים · חם · אנרגטי',
    style_en: 'Storyteller · warm · high energy',
    langs: [
      { flag: '🇬🇧', name: 'English', level: 'Native' },
      { flag: '🇮🇪', name: 'Gaeilge', level: 'C1' },
      { flag: '🇪🇸', name: 'Español', level: 'B1' },
    ],
    moves: [
      { he: 'סיפור מגלגל', en: 'Rolling Tale', dmg: '×5' },
      { he: 'בדיחת פאב', en: 'Pub Joke', dmg: '×2' },
    ],
  },
  {
    name_he: 'מאיה', name_en: 'Maya', country: 'AU', flag: 'AUSTRALIA', initial: 'M',
    rank: 'Scout', hp: 'HP 110',
    style_he: 'שובבה · מהירה · מלכת המילים',
    style_en: 'Playful · fast · wordplay queen',
    langs: [
      { flag: '🇬🇧', name: 'English', level: 'Native' },
      { flag: '🇪🇸', name: 'Español', level: 'C1' },
      { flag: '🇮🇹', name: 'Italiano', level: 'B2' },
    ],
    moves: [
      { he: 'שאלת שטות', en: 'Silly Q', dmg: '×3' },
      { he: 'קלאסיקה אוסי', en: 'Aussie Classic', dmg: '×4' },
    ],
  },
  {
    name_he: 'תיו', name_en: 'Theo', country: 'NZ', flag: 'NEW ZEALAND', initial: 'T',
    rank: 'Chef', hp: 'HP 100',
    style_he: 'רגוע · חכם · גנב חיוכים',
    style_en: 'Calm · clever · steals smiles',
    langs: [
      { flag: '🇬🇧', name: 'English', level: 'Native' },
      { flag: '🇲🇦', name: 'الدارجة', level: 'C1' },
      { flag: '🇷🇺', name: 'Русский', level: 'B2' },
    ],
    moves: [
      { he: 'שאלה מפתיעה', en: 'Curveball', dmg: '×4' },
      { he: 'שתיקה נעימה', en: 'Quiet Beat', dmg: '×2' },
    ],
  },
];

export const HOSTS_HEADER: Record<Lang, { num: string; title: string; sub: string }> = {
  he: {
    num: '03 / HOSTS',
    title: 'המנחים. אספו את כולם.',
    sub: 'כל מנחה — דמות. סגנון שונה, מדינה שונה, זווית שונה. הלקוחות מבקשים אותם לפי שם.',
  },
  en: {
    num: '03 / HOSTS',
    title: "The hosts. Gotta meet 'em all.",
    sub: 'Every host is a character. Different style, different country, different energy. Regulars ask for them by name.',
  },
};

// ----------------------------------------------
// PARTNERS
// ----------------------------------------------
export const PARTNERS: Array<{ name: string; tag_he: string; tag_en: string; highlight?: boolean }> = [
  { name: 'Greg', tag_he: 'אבן גבירול', tag_en: 'Ibn Gvirol' },
  { name: 'Biga', tag_he: 'רוטשילד', tag_en: 'Rothschild' },
  { name: 'Landwer', tag_he: 'בזל', tag_en: 'Basel' },
  { name: 'Cafe\nNoir', tag_he: 'שינקין', tag_en: 'Sheinkin' },
  { name: 'Benedict', tag_he: 'דיזנגוף', tag_en: 'Dizengoff' },
];

export const PARTNERS_NEXT: Record<Lang, string> = {
  he: '+ הבא בתור?',
  en: '+ You next?',
};

export const PARTNERS_HEADER: Record<Lang, { num: string; title: string; sub: string }> = {
  he: {
    num: '04 / PARTNERS',
    title: 'מקומות שכבר מארחים אותנו.',
    sub: 'חמש מסעדות בתל אביב הן הבית של הפיילוט. אנחנו מתחילים קטן, כדי להישאר טובים.',
  },
  en: {
    num: '04 / PARTNERS',
    title: 'Cafes already hosting us.',
    sub: "Five Tel Aviv venues are home base for the pilot. We're starting small to stay sharp.",
  },
};

// ----------------------------------------------
// VIDEO
// ----------------------------------------------
export const VIDEO_HEADER: Record<Lang, { num: string; title: string; sub: string; badge: string; caption: string; ts: string }> = {
  he: {
    num: '05 / SEE IT',
    title: 'דקה וחצי מתוך שולחן אמיתי.',
    sub: 'זה לא promo מעובד. זה שולחן שלקח את ההצעה ולא הפסיק לצחוק.',
    badge: '● REC · Cafe Biga · Tel Aviv',
    caption: 'אמילי · שולחן 7 · יום שני בבוקר',
    ts: '01:27',
  },
  en: {
    num: '05 / SEE IT',
    title: '90 seconds from a real table.',
    sub: "Not a polished promo. Just a table that said yes and couldn't stop laughing.",
    badge: '● REC · Cafe Biga · Tel Aviv',
    caption: 'Emily · Table 7 · Monday morning',
    ts: '01:27',
  },
};

// ----------------------------------------------
// TESTIMONIALS
// ----------------------------------------------
export interface Testimonial {
  quote_he: string;
  quote_en: string;
  initial: string;
  name_he: string;
  name_en: string;
  meta_he: string;
  meta_en: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    quote_he: '"חשבתי שזה יהיה מביך. זה הכי לא היה מביך. אמילי פשוט צחקה איתנו. חזרנו שוב ביום שישי."',
    quote_en: '"I thought it\'d be awkward. It was the least awkward thing. Emily just laughed with us. We came back on Friday."',
    initial: 'ד',
    name_he: 'דנה ק׳', name_en: 'Dana K.',
    meta_he: 'Greg · ינואר 26', meta_en: 'Greg · Jan 26',
  },
  {
    quote_he: '"הילד שלי, שבחיים לא פותח פה בשפה זרה, דיבר איתה 12 דקות. לא יודע מה היא עשתה לו."',
    quote_en: '"My kid, who never opens his mouth in English, spoke with her for 12 minutes. No idea what she did to him."',
    initial: 'י',
    name_he: 'יוסי מ׳', name_en: 'Yossi M.',
    meta_he: 'Biga · פברואר 26', meta_en: 'Biga · Feb 26',
  },
  {
    quote_he: '"אני מנהל את Biga. מוסיף ~₪400 ליום בכלום תפעול. החוויה מדהימה. הצוות שלי גם מרוצה."',
    quote_en: '"I run Biga. It adds about ₪400 a day with zero operational cost. Guests love it, my team\'s into it."',
    initial: 'ש',
    name_he: 'שחר — Biga', name_en: 'Shahar — Biga',
    meta_he: 'מנהל בית קפה', meta_en: 'Cafe manager',
  },
];

export const TESTIS_HEADER: Record<Lang, { num: string; title: string }> = {
  he: { num: '06 / WORD ON THE STREET', title: 'ממי שכבר ישב בצד השני של השולחן.' },
  en: { num: '06 / WORD ON THE STREET', title: 'From people who already sat on the other side of the table.' },
};

// ----------------------------------------------
// FAQ
// ----------------------------------------------
export interface FaqEntry { q_he: string; q_en: string; a_he: string; a_en: string; }

export const FAQ: FaqEntry[] = [
  {
    q_he: 'זה שיעור אנגלית?', q_en: 'Is this an English lesson?',
    a_he: 'ממש לא. זה שיחה קלילה של 10–15 דקות — עם משחקים וצחוקים, בלי דקדוק, בלי טסטים ובלי "תגיד משפט".',
    a_en: 'Definitely not. It\'s a 10–15 minute conversation with games and laughs — no grammar, no tests, no "now you say a sentence."',
  },
  {
    q_he: 'מה אם אני לא יודע אנגלית בכלל?', q_en: 'What if my English is really bad?',
    a_he: 'מצוין. זה בדיוק הטעם. המנחים יודעים לעבוד בכל רמה — אפילו כשהתשובה היא hand gestures ושלוש מילים.',
    a_en: "Even better. That's the point. Our hosts work at any level — even when the answer is three words and hand gestures.",
  },
  {
    q_he: 'כמה זה עולה?', q_en: 'How much is it?',
    a_he: '₪50–60 תוספת לשולחן לסשן של 10–15 דק׳. אם תרצו להמשיך לסשן ארוך (30 דק׳) — המחיר הוא בהתאם. הכל נכנס לחשבון הרגיל.',
    a_en: '₪50–60 add-on per table for a 10–15 minute session. An extended 30-minute session costs more, proportionally. Everything goes on the regular check.',
  },
  {
    q_he: 'אני מנהל מסעדה. מה זה דורש ממני?', q_en: 'I manage a cafe. What does it require from me?',
    a_he: 'הדרכה של 15 דקות לצוות, שעות פעילות קבועות שנסכים עליהן ביחד, ומקום לשבת למנחה בזמן ההפסקות. זהו.',
    a_en: "A 15-minute staff training, agreed-upon operating hours, and a seat for the host during breaks. That's it.",
  },
  {
    q_he: 'יש אפשרות לבטל באמצע?', q_en: 'Can I opt out mid-session?',
    a_he: 'כן, בכל רגע. פשוט אומרים — והמנחה מאחלת בוקר טוב וממשיכה הלאה. שום מבוכה.',
    a_en: 'Yes, any time. You say the word, the host wishes you a good morning and moves on. Zero awkwardness.',
  },
  {
    q_he: 'זה עובד לילדים / זוגות / קבוצות?', q_en: 'Does it work for kids, couples, or groups?',
    a_he: 'כן לשלושתם. כל מנחה מתאים את הסגנון לשולחן. חבורות של חמישה זה אפילו כיפי יותר.',
    a_en: 'Yes to all three. Each host adapts to the table. Groups of five are honestly even more fun.',
  },
];

export const FAQ_HEADER: Record<Lang, { num: string; title: string }> = {
  he: { num: '07 / FAQ', title: 'שאלות שנשאלות.' },
  en: { num: '07 / FAQ', title: 'Things people ask.' },
};

// ----------------------------------------------
// CONTACT form copy
// ----------------------------------------------
export const CONTACT: Record<Lang, {
  label: string;
  h: string;
  p: string;
  hotline: string;
  venueLabel: string;
  venuePh: string;
  personLabel: string;
  personPh: string;
  phoneLabel: string;
  phonePh: string;
  peakLabel: string;
  submit: string;
  alert: string;
}> = {
  he: {
    label: 'להצטרפות כמסעדה',
    h: 'רוצה שלקוחות שלך יספרו על הארוחה אצלך למחרת?',
    p: 'השאר פרטים. נחזור תוך יום עבודה עם פיילוט בחינם של שני ימים.',
    hotline: 'hello@speakontheway.co · +972-50-000-0000',
    venueLabel: 'שם המסעדה',
    venuePh: 'Cafe Biga, Rothschild',
    personLabel: 'איש קשר',
    personPh: 'Shahar',
    phoneLabel: 'טלפון או אימייל',
    phonePh: '050-xxx-xxxx',
    peakLabel: 'מה שעת הזהב שלכם?',
    submit: 'שלחו לי הצעה',
    alert: 'שנתנו מאיתנו!',
  },
  en: {
    label: 'Join as a venue',
    h: 'Want your guests talking about the breakfast they had with you — tomorrow?',
    p: "Drop your details. We'll reply within a business day with a free two-day pilot offer.",
    hotline: 'hello@speakontheway.co · +972-50-000-0000',
    venueLabel: 'Venue name',
    venuePh: 'Cafe Biga, Rothschild',
    personLabel: 'Contact person',
    personPh: 'Shahar',
    phoneLabel: 'Phone or email',
    phonePh: '050-xxx-xxxx',
    peakLabel: "What's your peak hour?",
    submit: 'Send me a pilot',
    alert: 'Thanks — we got it!',
  },
};

export const CONTACT_TIMES = ['08:00–10:00', '10:00–12:00', '12:00–14:00', '16:00–18:00'];

// ----------------------------------------------
// FOOTER
// ----------------------------------------------
export const FOOTER: Record<Lang, { text: string; back: string; privacy: string; terms: string }> = {
  he: {
    text: 'Speak on the Way · תל אביב · 2026',
    back: 'חזרה לעמוד הראשי',
    privacy: 'פרטיות',
    terms: 'תנאי שימוש',
  },
  en: {
    text: 'Speak on the Way · Tel Aviv · 2026',
    back: 'Back to home',
    privacy: 'Privacy',
    terms: 'Terms',
  },
};

// =============================================================
// PRICING PAGE COPY
// =============================================================
export interface Plan {
  id: string;
  tag: string;
  name: string;
  desc: string;
  priceLabel: string;
  priceValue: number | null;
  unit: string;
  was: string;
  bullets: string[];
  featured?: boolean;
  ribbon?: string;
}

export type Billing = 'once' | 'sub' | 'venue';

export const PLANS: Record<Billing, Plan[]> = {
  once: [
    {
      id: 'taste',
      tag: 'הכי פופולרי להתחלה',
      name: 'Taste',
      desc: 'סשן קצר של 10–15 דקות לשולחן — המבוא המושלם',
      priceLabel: '₪55',
      priceValue: 55,
      unit: 'לשולחן',
      was: '',
      bullets: [
        '10–15 דקות שיחה בשפה הנבחרת לכל השולחן',
        'מנחה דובר שפת אם (אנגלית, ספרדית, צרפתית, רוסית ועוד)',
        'אפשר להמשיך ל־Full במחיר הפרש',
        'בלי הרשמה · קוד הזמנה במייל',
      ],
    },
    {
      id: 'full',
      tag: 'החוויה המלאה',
      name: 'Full',
      desc: '30 דקות של שיחה, משחקים וסיפורים — הכי מבוקש',
      priceLabel: '₪110',
      priceValue: 110,
      unit: 'לשולחן',
      was: '',
      bullets: [
        '30 דקות שיחה מלאה',
        'מנחה לפי בחירתך',
        'משחק קצר שמותאם לשולחן',
        'תיעוד דיגיטלי של השיחה (אם רוצים)',
        'תעודת "New York Level" מתנה',
      ],
      featured: true,
      ribbon: 'BEST',
    },
    {
      id: 'series',
      tag: 'חוזרים יותר מפעם אחת',
      name: 'Series',
      desc: '4 מפגשים ב־60 יום · בכל מקום — קפה, פארק, חוף',
      priceLabel: '₪380',
      priceValue: 380,
      unit: 'לשולחן · חוסך ₪60',
      was: '₪440',
      bullets: [
        '4 סשנים של Full לבחירה',
        'תקף 60 יום מהקנייה',
        'כל מנחה · בכל מקום',
        'ניתן להעביר או לחלק',
        'עדיפות בשיבוץ',
      ],
    },
    {
      id: 'private',
      tag: 'אירוע פרטי',
      name: 'Private',
      desc: 'סשן פרטי בכל מקום — יום הולדת, פיקניק, גיבוש',
      priceLabel: '₪680',
      priceValue: 680,
      unit: 'עד 8 אנשים · 60 דק׳',
      was: '',
      bullets: [
        '60 דקות · קבוצה קטנה',
        'מנחה בלעדי לאירוע',
        'התאמה למטרה (גיבוש / יום הולדת / חתונה)',
        'בבית קפה, פארק, בית או חוף',
        'קל לשלם בשיתוף',
      ],
    },
  ],
  sub: [
    {
      id: 'sub-solo',
      tag: 'שומרים על הקצב',
      name: 'Solo Monthly',
      desc: '2 סשני Full בחודש · אוטומטית',
      priceLabel: '₪165',
      priceValue: 165,
      unit: 'לחודש · ביטול בכל עת',
      was: '₪220',
      bullets: [
        '2 סשנים של Full כל חודש',
        'כל מנחה · בכל מקום',
        'אפשר להקפיא לחודש',
        'ביטול חינם בכל רגע',
      ],
    },
    {
      id: 'sub-pair',
      tag: 'לזוגות וחברים',
      name: 'Pair Monthly',
      desc: '4 סשני Full לשניים · כל חודש',
      priceLabel: '₪280',
      priceValue: 280,
      unit: 'לחודש · חסכון של ₪160',
      was: '₪440',
      bullets: [
        '4 סשנים לשני אנשים',
        'העדפה מובטחת באותו מקום',
        'אפשר לפצל עם מישהו',
        'ביטול חינם',
      ],
      featured: true,
      ribbon: 'SAVE',
    },
    {
      id: 'sub-crew',
      tag: 'לחברה / משרד',
      name: 'Crew',
      desc: '12 סשנים לקבוצה · אידיאלי לפוסט-סטנדאפ',
      priceLabel: '₪720',
      priceValue: 720,
      unit: 'לחודש · חשבונית חברה',
      was: '₪960',
      bullets: [
        '12 סשנים לשימוש הצוות',
        'דשבורד מעקב לחברה',
        'חשבונית מס עם ניכוי במקור',
        'התאמה אישית למטרות החברה',
      ],
    },
    {
      id: 'sub-flex',
      tag: 'כשרוצים, לא מתחייבים',
      name: 'Flex',
      desc: 'נרכש כחבילת נקודות · ללא חיוב חודשי',
      priceLabel: '₪95',
      priceValue: 95,
      unit: 'לנקודה · 1 נק׳ = Full',
      was: '',
      bullets: [
        'בלי חיוב חודשי אוטומטי',
        'קונים נקודות, משתמשים כשרוצים',
        'תוקף 6 חודשים',
        'נתן להעביר לחבר',
      ],
    },
  ],
  venue: [
    {
      id: 'venue-pilot',
      tag: 'פיילוט',
      name: 'Pilot · 2 Days',
      desc: '2 ימי בדיקה בלי התחייבות — ניסוי לפני החלטה',
      priceLabel: '₪0',
      priceValue: 0,
      unit: 'חינם · הגשת בקשה',
      was: '',
      bullets: [
        '2 ימי פעילות מלאים במקום שלכם',
        'הדרכת צוות (15 דק׳)',
        'מנחה אחד · 4 שעות ליום',
        'דוח ביצועים בסוף',
        'בלי התחייבות',
      ],
    },
    {
      id: 'venue-core',
      tag: 'המסלול הכי נבחר',
      name: 'Venue Core',
      desc: 'תכנית חודשית · מנחה קבוע · הכנסה נוספת',
      priceLabel: '₪1,850',
      priceValue: 1850,
      unit: 'לחודש · 80 סשנים כלולים',
      was: '',
      bullets: [
        'מנחה קבוע בשעות זהב',
        'עד 80 סשנים בחודש',
        'חלוקת הכנסות נוספת 60/40',
        'שיווק משותף בסושיאל',
        'דשבורד בזמן אמת',
      ],
      featured: true,
      ribbon: 'B2B',
    },
    {
      id: 'venue-plus',
      tag: 'למסעדות עם נפח גבוה',
      name: 'Venue Plus',
      desc: 'מספר מנחים · רישות לאירועים · עדיפות',
      priceLabel: '₪3,400',
      priceValue: 3400,
      unit: 'לחודש · בלתי מוגבל',
      was: '',
      bullets: [
        'מנחים מרובים במקביל',
        'סשנים ללא הגבלה',
        'חלוקת הכנסות 70/30',
        'אפשרות אירועי ערב',
        'מנהל תיקים ייעודי',
      ],
    },
    {
      id: 'venue-chain',
      tag: 'רשתות',
      name: 'Chain',
      desc: 'מסלול חברות · להתקשר',
      priceLabel: 'צרו קשר',
      priceValue: null,
      unit: 'מותאם לרשת',
      was: '',
      bullets: [
        'הטמעה בכל הסניפים',
        'הכשרת צוות מרכזית',
        'מערכת דוחות ברמת הרשת',
        'מיתוג משותף',
        'תמיכה VIP',
      ],
    },
  ],
};

// ----------------------------------------------
// PRICING PAGE STRINGS
// ----------------------------------------------
export const PRICING_PAGE = {
  kicker: 'מסלולים ותשלום · PayPal · מאובטח',
  title_pre: 'בחרו מסלול. שלמו פעם ',
  title_em: 'אחת',
  title_post: '. בואו לאכול.',
  sub: 'כל המסלולים כוללים מע"מ, חוויה בכל מקום, בשפה שבא לכם — מנחה דובר שפת אם (אנגלית, ספרדית, צרפתית, רוסית ועוד). בלי הרשמה, בלי חברות, בלי אותיות קטנות.',
  billing: {
    once: 'חד-פעמי',
    sub: 'מנוי חודשי',
    subBadge: '-15%',
    venue: 'למסעדה (B2B)',
  },
  compareStrip: {
    before: 'כל המסלולים כוללים ',
    parts: [
      { bold: true, text: 'מע"מ' },
      { bold: false, text: ', ' },
      { bold: true, text: 'ביטול חינם עד 24 שעות לפני' },
      { bold: false, text: ', ו' },
      { bold: true, text: 'החזר כספי מלא' },
      { bold: false, text: ' אם לא אהבתם.' },
    ],
    more: 'עוד שאלות?',
  },
  cta: {
    contactUs: 'שלחו לי הצעה',
    selected: 'נבחר ✓',
    choose: 'בחר מסלול',
  },
};

export const CHECKOUT_COPY = {
  headNum: '02 / CHECKOUT',
  headTitle: 'ההזמנה שלך. בלי סלים, בלי הרשמות.',
  headSub: 'ממלאים פרטים, בוחרים אופן תשלום, זהו. קוד ההזמנה מגיע במייל ובווטסאפ מיד אחרי האישור.',
  step: 'שלב 1 / 2 · פרטים',
  where: 'איפה ומתי?',
  fieldName: 'שם מלא',
  phName: 'דנה כהן',
  fieldPhone: 'טלפון',
  phPhone: '050-xxx-xxxx',
  hintPhone: 'נשלח עדכון בווטסאפ',
  fieldEmail: 'אימייל',
  phEmail: 'dana@example.com',
  fieldVenue: 'בית קפה / מסעדה / מקום',
  phVenue: "למשל — Greg אבן גבירול, או 'בבית שלי'",
  fieldDate: 'תאריך',
  fieldTime: 'שעה מועדפת',
  fieldQty: 'מספר אנשים בשולחן',
  fieldLang: 'שפה',
  fieldLangHint: '· בוחרים את שפת השיחה',
  fieldHost: 'העדפה למנחה',
  fieldHostHint: '· אופציונלי',
  fieldNotes: 'הערות לשולחן (אלרגיות, חגיגה, וכו\')',
  phNotes: 'יום הולדת 40 של אמא',
  // summary
  summaryTitle: 'סיכום הזמנה',
  sumQty: 'כמות',
  sumSubtotal: 'סה"כ לפני הנחה',
  sumDiscount: 'הנחת קופון',
  couponPh: 'קוד קופון',
  couponApply: 'החל',
  couponInvalid: 'קוד לא תקף.',
  sumTotal: 'לתשלום',
  payPaypal: 'PayPal',
  payCard: 'כרטיס אשראי',
  payPaypalTitle: 'תשלום מאובטח דרך PayPal',
  payPaypalDesc: 'הועברו ל־PayPal לסיום התשלום. אפשר לשלם דרך חשבון PayPal או ישירות בכרטיס אשראי — בלי להירשם.',
  payPaypalCta: '— המשך לתשלום',
  payCardTitle: 'כרטיס אשראי — מעובד דרך PayPal',
  cardNumLabel: 'מספר כרטיס',
  cardNumPh: '4242 4242 4242 4242',
  cardExpLabel: 'תוקף',
  cardExpPh: 'MM/YY',
  cardCvcLabel: 'CVC',
  cardCvcPh: '123',
  cardPay: 'שלם',
  trust1: 'תשלום מוצפן SSL · PayPal',
  trust2: 'חשבונית מס כחוק · פטור ממע"מ אם רלוונטי',
  trust3: 'ביטול והחזר מלא עד 24 שעות לפני',
  qtySingle: ' איש — מחיר קבוע לשולחן',
  qtyPlural: ' אנשים — מחיר קבוע לשולחן',
};

export const CHECKOUT_TIMES = ['08:30', '09:30', '10:30', '11:30', '12:30', '13:30', '17:00', '18:30'];

export const CHECKOUT_LANGS = [
  { code: 'en', flag: '🇬🇧', name: 'English', he: 'אנגלית' },
  { code: 'es', flag: '🇪🇸', name: 'Español', he: 'ספרדית' },
  { code: 'fr', flag: '🇫🇷', name: 'Français', he: 'צרפתית' },
  { code: 'ru', flag: '🇷🇺', name: 'Русский', he: 'רוסית' },
  { code: 'ma', flag: '🇲🇦', name: 'الدارجة', he: 'מרוקאית' },
  { code: 'it', flag: '🇮🇹', name: 'Italiano', he: 'איטלקית' },
  { code: 'pt', flag: '🇵🇹', name: 'Português', he: 'פורטוגזית' },
  { code: 'de', flag: '🇩🇪', name: 'Deutsch', he: 'גרמנית' },
];

export const CHECKOUT_HOSTS = [
  { value: '', name: 'תפתיעו אותי', sub: 'אין העדפה', avatar: '✦', any: true, tint: '' },
  { value: 'Emily · Canada', name: 'Emily', sub: 'Canada', avatar: 'EM', any: false, tint: '#C97A5A' },
  { value: 'Liam · Ireland', name: 'Liam', sub: 'Ireland', avatar: 'LI', any: false, tint: '#5F8A4E' },
  { value: 'Maya · Australia', name: 'Maya', sub: 'Australia', avatar: 'MA', any: false, tint: '#D4A24C' },
  { value: 'Theo · New Zealand', name: 'Theo', sub: 'New Zealand', avatar: 'TH', any: false, tint: '#3F5F7A' },
];

export const COUPONS: Record<string, { discount: number; msg: string }> = {
  FIRST10: { discount: 0.10, msg: 'הנחת חבר חדש — 10% ✓' },
  EMILY20: { discount: 0.20, msg: 'אמילי אישרה — 20% הנחה ✓' },
  BRUNCH: { discount: 0.15, msg: 'ברוכים הבאים לבראנץ׳ — 15% ✓' },
};

export const TRUST_CELLS = [
  { ico: '⟲', h: 'החזר מלא', p: 'לא אהבת? כסף בחזרה. בלי שאלות.' },
  { ico: '✕', h: 'בלי מנוי', p: 'רק תשלום חד-פעמי. בלי חיובים נסתרים.' },
  { ico: '‡', h: 'חשבונית מס', p: 'יוצאת אוטומטית למייל אחרי התשלום.' },
  { ico: '▲', h: 'תמיכה 24/7', p: 'ווטסאפ, מייל, טלפון. באמת.' },
];

export const PRICING_FAQ = [
  {
    q: 'איך בפועל עובד התשלום דרך PayPal?',
    a: 'לוחצים על "המשך לתשלום". נפתח חלון של PayPal שבו אפשר להיכנס עם חשבון קיים או לשלם בכרטיס אשראי כאורח — בלי הרשמה. אחרי אישור אתם חוזרים לכאן עם קוד הזמנה.',
  },
  {
    q: 'האם PayPal עובד בארץ? יש עמלות?',
    a: 'כן, PayPal עובד בישראל. העמלה כלולה במחיר — מה שאתם רואים זה מה שאתם משלמים. לא מופיעות עמלות נוספות בחשבונית.',
  },
  {
    q: 'אפשר לשלם בביט / כרטיס ישראלי?',
    a: 'כרטיס ישראלי כן — דרך PayPal Guest Checkout. ביט עדיין לא — אנחנו עובדים על זה. בינתיים ויזה / מאסטרכארד / אמקס עובדים ללא בעיה.',
  },
  {
    q: 'מה קורה אם המנחה לא מתאים?',
    a: 'אתם יכולים לעצור בכל רגע — והתשלום מוחזר מלא. זה אפילו לא ויכוח; אם לא התחברתם, כסף בחזרה תוך יום עבודה.',
  },
  {
    q: 'יש אפשרות לקנות גיפט קארד?',
    a: 'בקרוב. בינתיים, אפשר להזמין ולהעביר את קוד ההזמנה למתנה — הוא תקף שנה שלמה.',
  },
];

export const PRICING_FAQ_HEADER = { num: '03 / FAQ', title: 'שאלות על תשלום' };

export const SUCCESS_MODAL = {
  stamp: 'PAID ✓',
  h: 'שולם! תהנו מהקפה.',
  p: 'קוד ההזמנה נשלח אלייך למייל ולווטסאפ. הצוות בבית הקפה ידע לחכות לך.',
  close: 'סגור',
};

export const TWEAKS_PANEL = {
  title: 'Tweaks',
  style: 'Style',
  styleOptions: [
    { value: 'diner' as Variant, label: 'Diner' },
    { value: 'passport' as Variant, label: 'Passport' },
    { value: 'latenight' as Variant, label: 'Late Night' },
  ],
  tone: 'Copy tone',
  toneOptions: [
    { value: 'serious' as Tone, label: 'Serious' },
    { value: 'fun' as Tone, label: 'Fun' },
    { value: 'bold' as Tone, label: 'Bold' },
  ],
  lang: 'Language',
  langOptions: [
    { value: 'he' as Lang, label: 'עברית' },
    { value: 'en' as Lang, label: 'English' },
  ],
};
