/*
  ──────────────────────────────────────────────────────────────
  PREKLADY (SK / EN)
  Všetky texty rozhrania sú tu. Texty jednotlivých projektov sú
  v ich súboroch (src/content/projects/*) prípadne v admin paneli.
  ──────────────────────────────────────────────────────────────
*/
export const languages = {
  sk: 'Slovensky',
  en: 'English',
} as const;

export type Lang = keyof typeof languages;
export const defaultLang: Lang = 'sk';

export const ui = {
  sk: {
    'nav.reels': 'Reels',
    'nav.work': 'Práce',
    'nav.services': 'Služby',
    'nav.pricing': 'Cenník',
    'nav.about': 'O mne',
    'nav.contact': 'Kontakt',
    'nav.showreel': 'Showreel',

    'hero.tagline': 'Tvorím videá, na ktoré sa dobre pozerá.',
    'hero.intro':
      'Strihám a natáčam videá pre značky, hudobníkov a eventy. Z konceptu spravím film, ktorý zaujme — reklamy, hudobné videá, reels aj dokument. Pôsobím v Bratislave a po celom Slovensku.',
    'hero.cta.work': 'Pozri práce',
    'hero.cta.showreel': 'Prehrať showreel',
    'hero.scroll': 'Scrolluj',

    'work.eyebrow': 'Vybrané práce',
    'work.title': 'Projekty',
    'work.subtitle':
      'Výber z najnovších projektov naprieč žánrami. Klikni pre prehratie.',
    'work.all': 'Všetko',
    'work.play': 'Prehrať video',

    'about.eyebrow': 'O mne',
    'about.title': 'Za kamerou aj v strižni',
    'about.p1':
      'Už viac ako desať rokov pomáham značkám a tvorcom rozprávať príbehy. Mám rád čistý strih, premyslenú kompozíciu a farby, ktoré nesú emóciu.',
    'about.p2':
      'Pracujem od konceptu cez nakrúcanie až po finálny grading. Verím, že dobrý film vznikne tam, kde sa stretne technická presnosť s citom pre rytmus.',
    'about.skills.title': 'Čo robím',
    'about.clients.title': 'Spolupracoval som s',

    'contact.eyebrow': 'Spojme sa',
    'contact.title': 'Máš projekt? Poďme do toho.',
    'contact.subtitle':
      'Ozvi sa s nápadom, termínom alebo otázkou. Ozvem sa späť do 24 hodín.',
    'contact.email': 'Napíš e-mail',
    'contact.based': 'Pôsobím v',
    'contact.form.name': 'Meno',
    'contact.form.email': 'E-mail',
    'contact.form.message': 'Správa',
    'contact.form.send': 'Odoslať správu',
    'contact.form.sending': 'Odosielam…',
    'contact.form.success': 'Ďakujem! Ozvem sa čo najskôr.',
    'contact.form.error': 'Niečo sa pokazilo. Skús to znova alebo napíš priamo e-mail.',
    'contact.form.projectType': 'Typ projektu',
    'contact.form.budget': 'Orientačný rozpočet',
    'contact.form.choose': 'Vyber…',
    'contact.trust': 'Odpoviem do 24 hodín · Nezáväzná konzultácia',

    'reels.eyebrow': 'Reels & krátke formáty',
    'reels.title': 'Krátke video, ktoré zarezonovalo',
    'reels.subtitle':
      'Vertikálny obsah pre Instagram, TikTok a YouTube Shorts — strih, tempo a hook, ktorý udrží divákov až do konca.',
    'reels.reachLabel': 'zhliadnutí na reels, ktoré som strihal',
    'reels.count': 'reels v ukážke',
    'reels.scroll': 'Potiahni do strany →',
    'reels.viewOn': 'Pozri na',

    'services.eyebrow': 'Služby',
    'services.title': 'Čo pre teba spravím',
    'services.subtitle':
      'Od prvého konceptu po hotové video pripravené na publikovanie.',

    'process.eyebrow': 'Ako pracujem',
    'process.title': 'Od nápadu k hotovému filmu',

    'testimonials.eyebrow': 'Referencie',
    'testimonials.title': 'Čo hovoria klienti',

    'pricing.eyebrow': 'Cenník',
    'pricing.title': 'Balíčky a ceny',
    'pricing.subtitle':
      'Orientačné ceny pre rýchlu predstavu. Každý projekt je iný — finálnu cenu doladíme podľa rozsahu.',
    'pricing.from': 'od',
    'pricing.cta': 'Mám záujem',
    'pricing.popular': 'Najobľúbenejšie',
    'pricing.note': 'Ceny sú orientačné, bez DPH. Pošli mi detaily a pripravím konkrétnu ponuku.',

    'faq.eyebrow': 'Časté otázky',
    'faq.title': 'Otázky, ktoré dostávam',

    'equipment.eyebrow': 'Vybavenie',
    'equipment.title': 'Technika, s ktorou pracujem',
    'equipment.subtitle':
      'Profesionálne vybavenie pre obraz, zvuk aj postprodukciu — podľa potreby projektu.',

    'detail.back': 'Späť na práce',
    'detail.client': 'Klient',
    'detail.role': 'Rola',
    'detail.watch': 'Prehrať video',
    'detail.challenge': 'Zadanie',
    'detail.approach': 'Prístup',
    'detail.result': 'Výsledok',
    'detail.next': 'Ďalší projekt',
    'detail.allWork': 'Všetky práce',

    'footer.rights': 'Všetky práva vyhradené.',
    'footer.built': 'Postavené s dôrazom na detail.',
    'footer.privacy': 'Ochrana osobných údajov',
    'whatsapp.cta': 'Máš projekt? Napíš mi 👋',
    'instagram.cta': 'Napíš mi na Instagrame! ✉️',

    'consent.text':
      'Tento web vkladá video z Vimea, ktoré môže nastaviť cookies tretích strán. Prijatím povolíš video na pozadí.',
    'consent.accept': 'Prijať',
    'consent.decline': 'Odmietnuť',
    'consent.more': 'Viac v Ochrane osobných údajov',
    'contact.privacyNote':
      'Odoslaním formulára súhlasíš so spracovaním zadaných údajov.',

    'lang.switch': 'EN',
  },
  en: {
    'nav.reels': 'Reels',
    'nav.work': 'Work',
    'nav.services': 'Services',
    'nav.pricing': 'Pricing',
    'nav.about': 'About',
    'nav.contact': 'Contact',
    'nav.showreel': 'Showreel',

    'hero.tagline': 'I make videos people love to watch.',
    'hero.intro':
      'I edit and shoot videos for brands, musicians and events. I turn a concept into a film that grabs attention — commercials, music videos, reels and documentary. Based in Bratislava, working across Slovakia.',
    'hero.cta.work': 'View work',
    'hero.cta.showreel': 'Play showreel',
    'hero.scroll': 'Scroll',

    'work.eyebrow': 'Selected work',
    'work.title': 'Projects',
    'work.subtitle':
      'A selection of recent projects across genres. Click to play.',
    'work.all': 'All',
    'work.play': 'Play video',

    'about.eyebrow': 'About',
    'about.title': 'Behind the camera and in the edit',
    'about.p1':
      'For over ten years I have helped brands and creators tell their stories. I love a clean cut, deliberate composition and colour that carries emotion.',
    'about.p2':
      'I work from concept through production to the final grade. I believe great film happens where technical precision meets a feel for rhythm.',
    'about.skills.title': 'What I do',
    'about.clients.title': 'Trusted by',

    'contact.eyebrow': "Let's connect",
    'contact.title': 'Got a project? Let’s make it.',
    'contact.subtitle':
      'Reach out with an idea, a deadline or a question. I reply within 24 hours.',
    'contact.email': 'Send an email',
    'contact.based': 'Based in',
    'contact.form.name': 'Name',
    'contact.form.email': 'Email',
    'contact.form.message': 'Message',
    'contact.form.send': 'Send message',
    'contact.form.sending': 'Sending…',
    'contact.form.success': 'Thank you! I will get back to you soon.',
    'contact.form.error': 'Something went wrong. Try again or email me directly.',
    'contact.form.projectType': 'Project type',
    'contact.form.budget': 'Approx. budget',
    'contact.form.choose': 'Choose…',
    'contact.trust': 'I reply within 24 hours · No-obligation consultation',

    'reels.eyebrow': 'Reels & short-form',
    'reels.title': 'Short video that landed',
    'reels.subtitle':
      'Vertical content for Instagram, TikTok and YouTube Shorts — editing, pacing and a hook that holds viewers to the end.',
    'reels.reachLabel': 'views on reels I edited',
    'reels.count': 'reels in the showcase',
    'reels.scroll': 'Swipe sideways →',
    'reels.viewOn': 'View on',

    'services.eyebrow': 'Services',
    'services.title': 'What I can do for you',
    'services.subtitle': 'From the first concept to a finished video ready to publish.',

    'process.eyebrow': 'How I work',
    'process.title': 'From idea to finished film',

    'testimonials.eyebrow': 'Testimonials',
    'testimonials.title': 'What clients say',

    'pricing.eyebrow': 'Pricing',
    'pricing.title': 'Packages & pricing',
    'pricing.subtitle':
      'Indicative prices for a quick idea. Every project is different — we’ll fine-tune the final quote to scope.',
    'pricing.from': 'from',
    'pricing.cta': 'Get started',
    'pricing.popular': 'Most popular',
    'pricing.note': 'Prices are indicative, excl. VAT. Send me the details and I’ll prepare a tailored quote.',

    'faq.eyebrow': 'FAQ',
    'faq.title': 'Questions I get',

    'equipment.eyebrow': 'Equipment',
    'equipment.title': 'The gear I work with',
    'equipment.subtitle':
      'Professional equipment for image, sound and post — matched to each project.',

    'detail.back': 'Back to work',
    'detail.client': 'Client',
    'detail.role': 'Role',
    'detail.watch': 'Play video',
    'detail.challenge': 'The brief',
    'detail.approach': 'Approach',
    'detail.result': 'Result',
    'detail.next': 'Next project',
    'detail.allWork': 'All work',

    'footer.rights': 'All rights reserved.',
    'footer.built': 'Crafted with attention to detail.',
    'footer.privacy': 'Privacy Policy',
    'whatsapp.cta': 'Got a project? Message me 👋',
    'instagram.cta': 'Message me on Instagram! ✉️',

    'consent.text':
      'This site embeds video from Vimeo, which may set third-party cookies. Accepting enables the background video.',
    'consent.accept': 'Accept',
    'consent.decline': 'Decline',
    'consent.more': 'More in the Privacy Policy',
    'contact.privacyNote':
      'By submitting the form you agree to the processing of your data per the Privacy Policy.',

    'lang.switch': 'SK',
  },
} as const;

/** Vráti prekladaciu funkciu pre daný jazyk. */
export function useTranslations(lang: Lang) {
  return function t(key: keyof (typeof ui)['sk']): string {
    return ui[lang][key] ?? ui[defaultLang][key];
  };
}

/** Cesta na druhý jazyk pre prepínač (zo SK na EN a späť). */
export function alternateLangPath(lang: Lang): string {
  return lang === 'sk' ? '/en' : '/';
}
