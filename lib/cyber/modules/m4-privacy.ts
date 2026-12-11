import type { CyberModule } from '../types'

export const module4: CyberModule = {
  slug: 'privacy-and-digital-footprint',
  number: 4,
  level: 1,
  title: 'Privacy and your digital footprint',
  summary: 'See your online life the way an attacker does, and tighten the settings that give away more than you think.',
  minutes: 18,
  topic: 'Privacy',
  objectives: [
    'Explain what a digital footprint is and how attackers use it',
    'Identify personal details that could be used against you',
    'Review and tighten social media privacy settings',
    'Decide which app permissions an app genuinely needs',
  ],
  sections: [
    {
      heading: 'Your digital footprint',
      blocks: [
        { type: 'p', text: 'Your digital footprint is everything about you that can be found online. Some of it you create on purpose (posts, photos, profiles, comments). Some is created about you (tags by friends, data collected by apps, old accounts you forgot about).' },
        { type: 'p', text: 'Individually, most details look harmless. Together they let a stranger answer security questions, write a convincing scam message that mentions your course and city, or work out when your room will be empty.' },
        { type: 'tip', text: 'Search your own full name, username and email address in a search engine. What a stranger can find in five minutes is your starting point.' },
      ],
    },
    {
      heading: 'What attackers look for',
      blocks: [
        { type: 'list', items: [
          'Answers to security questions: date of birth, first pet, first school, mother\'s maiden name, first car, home town.',
          'Material for convincing phishing: your university, course, part-time job, bank, recent purchases.',
          'Location and routine: where you live, your gym times, "away for two weeks!" posts.',
          'Documents in photos: boarding passes, new bank cards, student ID cards, letters with your address. Barcodes on boarding passes can reveal booking details.',
          'Who you know: friends and family names make impersonation easier ("Hi Mum, I\'ve got a new number…").',
        ] },
        { type: 'example', title: 'Sam, second year', text: 'Sam posted "Happy 20th birthday to me 🎉" and, a week earlier, a photo captioned "Missing my dog Biscuit back home in Leeds". An attacker used his date of birth, pet name and home town to pass the security questions on an old email account, then reset his social media passwords from there.' },
      ],
    },
    {
      heading: 'Tightening social media',
      blocks: [
        { type: 'p', text: 'Every major platform has privacy controls, but defaults are usually set to share more, not less. Spend ten minutes on each account you use:' },
        { type: 'list', items: [
          'Make your account private, or limit who can see posts, stories and your friends or followers list.',
          'Turn on review for tags, so others cannot attach your name to posts without approval.',
          'Remove your phone number, email, birthday and home town from your public profile.',
          'Limit old posts: most platforms let you change the audience of past posts in bulk.',
          'Check which other apps and games are connected to your social login, and remove ones you no longer use.',
        ] },
        { type: 'tip', text: 'Treat security questions like passwords. You do not have to give the true answer; give a memorable false one and save it in your password manager.' },
      ],
    },
    {
      heading: 'App permissions and location',
      blocks: [
        { type: 'p', text: 'Apps ask for access to your location, contacts, camera, microphone and photos. Some need it (a map needs location); many do not (a torch app does not need your contacts).' },
        { type: 'list', items: [
          'Ask "does this feature need this?" before allowing a permission.',
          'Prefer "Only while using the app" for location, and "Selected photos" instead of the whole library.',
          'Review permissions every few months in your phone settings, and delete apps you no longer use.',
          'Turn off live location sharing when you do not need it, and be careful with "check-ins" at your home or halls.',
          'Photos can contain location data (metadata). Many platforms remove it, but messaging and file-sharing services may not.',
        ] },
      ],
    },
    {
      heading: 'Think before you post',
      blocks: [
        { type: 'p', text: 'A quick test before posting: "Would I be comfortable with a stranger, a future employer and a scammer all seeing this?" Post holiday photos after you get back, crop out documents and addresses, and keep birthdays to friends-only.' },
        { type: 'p', text: 'You do not need to disappear from the internet. The goal is to make yourself a harder, less rewarding target than the next person.' },
      ],
    },
  ],
  takeaways: [
    'Small, harmless-looking details combine into a profile attackers can use.',
    'Birthdays, pet names, schools and home towns are common security-question answers. Keep them private.',
    'Never post photos of boarding passes, bank cards, ID or letters with your address.',
    'Make accounts private, review tags and restrict old posts.',
    'Grant app permissions only when a feature genuinely needs them.',
  ],
  flashcards: [
    { front: 'What is a digital footprint?', back: 'Everything about you that can be found online, both what you post and what others or apps record about you.' },
    { front: 'Why is a pet\'s name risky to post?', back: 'It is a common security-question answer.' },
    { front: 'Why not post a boarding pass photo?', back: 'The barcode and booking reference can reveal personal details and let someone manage your booking.' },
    { front: 'Safer way to answer security questions?', back: 'Use a memorable false answer and store it in your password manager.' },
    { front: 'Best location permission setting for most apps', back: '"Only while using the app", or none if the feature does not need it.' },
    { front: 'When should you post holiday photos?', back: 'After you return, so you do not advertise that your home is empty.' },
    { front: 'What is photo metadata?', back: 'Hidden information in a photo file, which can include where and when it was taken.' },
  ],
  activity: {
    kind: 'oversharing-hunt',
    title: 'Oversharing Hunt',
    intro: 'Below is the public profile of Jess, a fictional student. Tap every post that gives away something an attacker could use. Leave the harmless ones. Then check your answers.',
    profileName: 'Jess Carter',
    profileBio: 'BA Graphic Design @ Northgate Uni 🎨 | Coffee addict | London',
    posts: [
      { id: 'p1', text: 'Can\'t believe I\'m 21 today!! 🎂 Born 14 March and still feel 12 lol', meta: '14 Mar · Public', risky: true, why: 'Full date of birth is used to verify identity and answer security questions.' },
      { id: 'p2', text: 'Best sunset over the river tonight 🌅', meta: '2 Mar · Public', risky: false, why: 'A general scenic photo with no personal details is low risk.' },
      { id: 'p3', text: 'Finally got my new QuickPay card!! [photo of the card, front and back]', meta: '27 Feb · Public', risky: true, why: 'Card number, expiry and security code in a photo can be used for fraud immediately.' },
      { id: 'p4', text: 'Off to Spain for 2 weeks tomorrow!! House is all yours, burglars 😂 ✈️', meta: '20 Feb · Public', risky: true, why: 'Announces that the home will be empty, and when.' },
      { id: 'p5', text: 'Rewatching my all-time fave film for the 10th time 🍿', meta: '18 Feb · Public', risky: false, why: 'A favourite film is low risk on its own (unless you used it as a security answer).' },
      { id: 'p6', text: 'RIP Pickles, best first pet a girl could have 🐹💔', meta: '10 Feb · Public', risky: true, why: '"First pet\'s name" is one of the most common security questions.' },
      { id: 'p7', text: 'New flat keys 🔑 [photo of front door showing "Flat 3, 18 Elm Road" and the street sign]', meta: '1 Feb · Public', risky: true, why: 'Reveals her home address, which is useful for identity fraud and physical risk.' },
      { id: 'p8', text: 'Tried a new pasta recipe and it actually worked 🍝', meta: '28 Jan · Public', risky: false, why: 'Everyday content with no identifying details.' },
      { id: 'p9', text: 'Throwback to Year 11 at St Mary\'s High, class of 2020 🎓', meta: '20 Jan · Public', risky: true, why: 'School name and year help answer security questions and confirm her age.' },
      { id: 'p10', text: 'Anyone else stressed about the design brief due Friday? 😩', meta: '15 Jan · Friends', risky: false, why: 'Shared with friends only and contains nothing an attacker could use.' },
    ],
  },
  badge: { name: 'Privacy Guard', description: 'Completed Module 4: Privacy and your digital footprint' },
  sources: [
    'NCSC – Social media: how to use it safely (ncsc.gov.uk)',
    'NCSC – Securing your devices',
  ],
}
