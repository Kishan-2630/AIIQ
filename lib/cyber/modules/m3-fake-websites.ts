import type { CyberModule } from '../types'

export const module3: CyberModule = {
  slug: 'fake-websites-and-links',
  number: 3,
  level: 1,
  title: 'Fake websites and dangerous links',
  summary: 'Read a web address like a professional, spot lookalike domains, and learn why the padlock does not mean a site is safe.',
  minutes: 20,
  topic: 'Links & websites',
  objectives: [
    'Read a URL and identify the real domain it belongs to',
    'Recognise lookalike-domain tricks such as misspellings and fake subdomains',
    'Explain why a padlock does not mean a website is trustworthy',
    'Spot at least three signs of a fake online shop',
  ],
  sections: [
    {
      heading: 'Anatomy of a web address',
      blocks: [
        { type: 'p', text: 'Every link you click is a web address (URL). Most of it can be decoration. Only one part tells you who really owns the site: the domain.' },
        { type: 'p', text: 'Take https://login.quickpaybank.co.uk/account/settings' },
        { type: 'list', items: [
          '"https://" is the scheme: how your browser talks to the site.',
          '"login." is a subdomain. The owner of the domain can create any subdomain they like.',
          '"quickpaybank.co.uk" is the registered domain. This is who you are actually dealing with.',
          '"/account/settings" is the path: a page on that site. Anyone can write anything here.',
        ] },
        { type: 'tip', text: 'Find the first single "/" after the "https://". The real domain is the part just before it, read from right to left: ".co.uk", then the name before it.' },
      ],
    },
    {
      heading: 'Lookalike tricks',
      blocks: [
        { type: 'p', text: 'Criminals register addresses that look right at a glance, especially on a small phone screen.' },
        { type: 'list', items: [
          'Misspellings and extra words: quickpay-bank.co, quickpaybank-secure.com, qiuckpaybank.co.uk.',
          'Swapped characters: "rn" for "m" (rnybank), "0" for "o", "1" or "I" for "l".',
          'The real name used as a subdomain: quickpaybank.co.uk.verify-account.net is owned by verify-account.net, not QuickPay.',
          'The real name in the path: secure-login.net/quickpaybank/ is still secure-login.net.',
          'Different endings: quickpaybank.co instead of quickpaybank.co.uk.',
          'Shortened links (bit.ly and similar) and QR codes hide the destination completely until you open them.',
        ] },
        { type: 'example', title: 'Leo, first year', text: 'Leo was sent a link to "claim" festival tickets: tickets-hub.co.uk.festival-resale.shop. On his phone he only saw "tickets-hub.co.uk…" and paid £140. The site was festival-resale.shop, set up two weeks earlier. The tickets never arrived.' },
      ],
    },
    {
      heading: 'The padlock does not mean "safe"',
      blocks: [
        { type: 'p', text: 'The padlock icon (and "https") means the connection between you and the website is encrypted, so nobody on the Wi-Fi can read what you send. It says nothing about who runs the site or whether they are honest.' },
        { type: 'p', text: 'Encryption certificates are free and automatic, so most phishing sites have a padlock too. A padlock on a fake site just means you are sending your password securely to a criminal.' },
      ],
    },
    {
      heading: 'Fake shops and ticket sites',
      blocks: [
        { type: 'p', text: 'Fake shops copy real ones, advertise heavily on social media, and disappear quickly. Common warning signs:' },
        { type: 'list', items: [
          'Prices that are far too good: designer trainers at 80% off, sold-out tickets at face value.',
          'Payment only by bank transfer, cryptocurrency or gift cards, all of which are very hard to get back.',
          'No real contact details, address or returns policy; or text copied from other sites.',
          'A very new domain, or a name that does not match the brand.',
          'Pressure: countdown timers, "only 2 left", "offer ends tonight".',
          'Reviews that are all perfect and recent, or bad reviews elsewhere when you search the shop name plus "scam".',
        ] },
        { type: 'tip', text: 'Paying by credit card gives you extra legal protection in the UK for purchases between £100 and £30,000. Bank transfers to strangers give you almost none.' },
      ],
    },
    {
      heading: 'Checking before you click',
      blocks: [
        { type: 'list', items: [
          'On a computer, hover over a link to preview where it really goes. On a phone, press and hold the link.',
          'For anything involving logins or money, do not use the link at all. Type the address yourself, use a bookmark, or open the official app.',
          'Search for a shop or ticket seller\'s name with "reviews" or "scam" before paying.',
          'Before scanning a QR code on a poster, parking meter or flyer, check it has not been stuck over the original, and check the address it opens.',
        ] },
        { type: 'p', text: 'Reporting helps take scams down. In the UK you can forward suspicious emails to report@phishing.gov.uk and suspicious texts to 7726. Scam websites can be reported to the NCSC through its website.' },
      ],
    },
  ],
  takeaways: [
    'The real domain is the part just before the first single "/". Everything else can be made up.',
    'Watch for misspellings, swapped characters, extra words and the real name hidden in a subdomain.',
    'A padlock means encrypted, not honest. Fake sites have padlocks too.',
    'Too-good prices, bank-transfer-only payment and pressure are signs of a fake shop.',
    'For logins and payments, go to the site yourself instead of following a link.',
  ],
  flashcards: [
    { front: 'Which part of a URL shows who owns the site?', back: 'The registered domain: the part just before the first single "/", e.g. quickpaybank.co.uk.' },
    { front: 'Who owns quickpaybank.co.uk.verify-account.net?', back: 'verify-account.net. "quickpaybank.co.uk" is just a subdomain they created.' },
    { front: 'What does the padlock icon mean?', back: 'The connection is encrypted. It does not mean the site is genuine or safe.' },
    { front: 'How do you preview a link on a phone?', back: 'Press and hold the link to see the full address before opening it.' },
    { front: 'Three signs of a fake shop', back: 'Prices too good to be true, bank-transfer-only payment, and no real contact details (also: pressure and new domains).' },
    { front: 'Where do you forward a suspicious text in the UK?', back: '7726 (spells "SPAM" on a keypad).' },
    { front: 'Where do you forward a suspicious email in the UK?', back: 'report@phishing.gov.uk' },
    { front: 'Why can QR codes be risky?', back: 'They hide the destination, and fake codes can be stuck over real ones on posters or parking meters.' },
  ],
  activity: {
    kind: 'url-inspector',
    title: 'URL Inspector',
    intro: 'Each round names a fictional organisation and shows four addresses. Pick the one that genuinely belongs to it. Remember: find the first single "/" and read the domain from right to left.',
    rounds: [
      {
        brand: 'QuickPay Bank (real site: quickpaybank.co.uk)',
        prompt: 'Which link really goes to QuickPay Bank?',
        options: [
          'https://quickpaybank.co.uk.secure-verify.net/login',
          'https://quickpay-bank.co/login',
          'https://online.quickpaybank.co.uk/login',
          'https://secure-login.net/quickpaybank.co.uk',
        ],
        correctIndex: 2,
        explanation: '"online." is a subdomain of quickpaybank.co.uk, so it belongs to the bank. The others belong to secure-verify.net, quickpay-bank.co and secure-login.net.',
      },
      {
        brand: 'Northgate University (real site: northgate.ac.uk)',
        prompt: 'Which is the genuine student portal?',
        options: [
          'https://northgate-ac-uk.com/portal',
          'https://portal.northgate.ac.uk/',
          'https://northgate.ac.uk-portal.info/',
          'https://nortgate.ac.uk/portal',
        ],
        correctIndex: 1,
        explanation: 'portal.northgate.ac.uk is a subdomain of northgate.ac.uk. "nortgate" is misspelt. The other two belong to northgate-ac-uk.com and uk-portal.info (read northgate.ac.uk-portal.info from the right: ".info", then "uk-portal").',
      },
      {
        brand: 'StreamBox (real site: streambox.com)',
        prompt: 'Your "subscription has failed". Which link is real?',
        options: [
          'https://streambox.com.billing-update.co/',
          'https://www.streambox.com/account/billing',
          'https://streambox-billing.com/account',
          'https://www.strearnbox.com/account/billing',
        ],
        correctIndex: 1,
        explanation: 'www.streambox.com is the real domain. "strearnbox" swaps "m" for "rn", and the other two are owned by billing-update.co and streambox-billing.com.',
      },
      {
        brand: 'ParcelGo delivery (real site: parcelgo.co.uk)',
        prompt: 'A text says a parcel is waiting for a £1.45 fee. Which address is genuine?',
        options: [
          'https://parcelgo.co.uk/track',
          'https://parcelgo-redelivery.co.uk/fee',
          'https://parcelgo.co.uk.redeliver.top/pay',
          'https://bit.ly/parcelgo-fee',
        ],
        correctIndex: 0,
        explanation: 'Only parcelgo.co.uk is the real domain. Small "redelivery fees" are a very common text scam, and short links hide their destination entirely.',
      },
      {
        brand: 'Campus Lettings (real site: campuslettings.co.uk)',
        prompt: 'Which link should you trust to pay a holding deposit?',
        options: [
          'https://campuslettings.co.uk.deposits-secure.com/',
          'https://campus-lettings.co.uk/deposit',
          'None of these: pay only after viewing, through the agent\'s verified office details',
          'https://campuslettings.co.uk.pay/deposit',
        ],
        correctIndex: 2,
        explanation: 'None of the links is the real domain, and rental deposit scams are common. Never pay before viewing a property, and check the agent through details you find yourself.',
      },
    ],
  },
  badge: { name: 'Link Checker', description: 'Completed Module 3: Fake websites and dangerous links' },
  sources: [
    'NCSC – Phishing: spot and report scam emails, texts, websites and calls',
    'NCSC – Shopping online securely',
  ],
}
