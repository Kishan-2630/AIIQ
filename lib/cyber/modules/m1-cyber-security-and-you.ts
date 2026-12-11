import type { CyberModule } from '../types'

export const module1: CyberModule = {
  slug: 'cyber-security-and-you',
  number: 1,
  level: 1,
  title: 'Cyber security and you',
  summary: 'Why students are targeted, what "secure" actually means, and the everyday threats you are most likely to meet.',
  minutes: 15,
  topic: 'Foundations',
  objectives: [
    'Explain why students and young adults are attractive targets for criminals',
    'Describe confidentiality, integrity and availability in plain words',
    'Name four common threat types you are likely to meet',
    'Apply the everyday habits that stop most attacks',
  ],
  sections: [
    {
      heading: 'Why would anyone target a student?',
      blocks: [
        { type: 'p', text: 'It is easy to think "I have nothing worth stealing". Criminals disagree. Most online crime is not personal: attackers send the same trick to thousands of people and profit from the few who fall for it. Students tick several boxes that make those tricks work.' },
        { type: 'list', items: [
          'New accounts everywhere: a student bank account, student finance, university email, accommodation portals and job sites, often all set up in the same few weeks.',
          'Money arrives in predictable lumps, such as loan instalments at the start of term, so a fake "payment problem" message feels believable.',
          'You search for jobs, internships and housing online, which is exactly where fake adverts live.',
          'You are active on social media, so a lot of personal detail is already public.',
          'Shared networks and devices in halls, libraries and cafés.',
          'Less experience of official letters, tax and banking, so it is harder to know what "normal" looks like.',
        ] },
        { type: 'example', title: 'Priya, first year', text: 'In her second week Priya got a text: "Your student finance payment could not be processed. Update your bank details within 24 hours to avoid delay." She had just applied and was waiting for her first payment, so it felt real. The link led to a copy of a login page. Timing, not technology, made the message convincing.' },
      ],
    },
    {
      heading: 'What "secure" actually means',
      blocks: [
        { type: 'p', text: 'Security professionals often describe the goal with three words, known as the CIA triad. You do not need the jargon, but the ideas help you see what an attack is trying to break.' },
        { type: 'list', items: [
          'Confidentiality: only the right people can see your information. A stolen password breaks confidentiality, because a stranger can now read your messages.',
          'Integrity: information has not been secretly changed. A scammer who alters the bank details on an invoice breaks integrity.',
          'Availability: you can get to your information when you need it. Ransomware that locks your laptop the night before a deadline breaks availability.',
        ] },
        { type: 'tip', text: 'Backups protect availability. If your coursework is saved in a cloud drive or on a second device, losing your laptop is an inconvenience, not a disaster.' },
      ],
    },
    {
      heading: 'The threats you are most likely to meet',
      blocks: [
        { type: 'p', text: 'You do not need to understand hacking to stay safe. The threats aimed at ordinary people are few, and they repeat.' },
        { type: 'list', items: [
          'Phishing: messages (email, text, social media or phone calls) that pretend to be someone you trust to get you to click, log in, pay or share a code.',
          'Scams: fake jobs, rental deposits, tickets, online shops and "easy money" offers designed to take your money or use your bank account.',
          'Account takeover: criminals log in as you, usually with a password stolen from another site you reused it on.',
          'Malware: harmful software, often hidden in cracked apps, fake updates or attachments, that steals data or locks your device.',
          'Oversharing and identity theft: details you post publicly are used to guess security answers or impersonate you.',
        ] },
      ],
    },
    {
      heading: 'Most attacks target people, not computers',
      blocks: [
        { type: 'p', text: 'It is usually far easier to trick a person than to break into a well-protected system. This is called social engineering. Almost every scam pulls one or more of the same levers on your emotions:' },
        { type: 'list', items: [
          'Urgency: "within 24 hours", "final warning", "your account will be closed".',
          'Authority: pretending to be your bank, the university, HMRC, the police or a manager.',
          'Fear: a fine, an arrest, a hacked account, a missed payment.',
          'Reward or curiosity: a refund, a prize, a well-paid job, "is this you in this video?".',
        ] },
        { type: 'tip', text: 'When a message makes you feel rushed, scared or excited, that feeling is your cue to slow down. Genuine organisations will not punish you for taking ten minutes to check.' },
        { type: 'example', title: 'Tom, second year', text: 'Tom used the same password for a gaming forum and his university email. The forum was breached, and weeks later someone logged into his email, reset his other passwords and messaged his friends asking for money. Nobody "hacked" Tom; they simply tried a password that had already leaked.' },
      ],
    },
    {
      heading: 'Habits that stop most attacks',
      blocks: [
        { type: 'p', text: 'The UK National Cyber Security Centre (NCSC) recommends a short list of actions that block the large majority of attacks on individuals. You will explore each one in later modules.' },
        { type: 'list', items: [
          'Use a strong, separate password for your email account, because email is the key that resets everything else.',
          'Create strong passwords using three random words.',
          'Save your passwords in your browser or a password manager so you do not need to remember them all.',
          'Turn on 2-step verification (2SV) for important accounts.',
          'Update your devices and apps when prompted.',
          'Back up your important data.',
        ] },
        { type: 'p', text: 'Alongside these, one habit beats almost every scam: if a message asks you to act, check it through a channel you already trust. Open the official app, type the website address yourself, or call a number from the organisation\'s real website, never the one in the message.' },
      ],
    },
  ],
  takeaways: [
    'Students are targeted because of timing, new accounts and public information, not because they are "important".',
    'Attacks try to break confidentiality, integrity or availability of your information.',
    'Phishing, scams, account takeover, malware and oversharing are the threats you will meet most.',
    'Urgency, authority, fear and reward are warning signs. Slow down and verify independently.',
    'A strong separate email password, 2SV, updates and backups block most attacks.',
  ],
  flashcards: [
    { front: 'What is phishing?', back: 'A message (email, text, call or DM) pretending to be someone trusted, designed to make you click, log in, pay or share information.' },
    { front: 'Confidentiality means…', back: 'Only the right people can see the information.' },
    { front: 'Integrity means…', back: 'Information has not been secretly changed, e.g. bank details on an invoice.' },
    { front: 'Availability means…', back: 'You can access your information when you need it. Ransomware attacks this.' },
    { front: 'What is social engineering?', back: 'Manipulating people, rather than computers, into giving access, money or information.' },
    { front: 'Four emotional levers scammers use', back: 'Urgency, authority, fear, and reward or curiosity.' },
    { front: 'Why is your email password the most important one?', back: 'Email can reset the passwords of almost every other account you own.' },
    { front: 'The safest way to check a suspicious message', back: 'Contact the organisation through a channel you already trust: its official app, or a website address you type yourself.' },
  ],
  activity: {
    kind: 'safe-or-unsafe',
    title: 'Safe or Unsafe? Warm-up',
    intro: 'Ten quick everyday decisions. For each one, decide whether it is safe or unsafe. There is no time limit; read the explanation after each answer.',
    items: [
      { situation: 'You get a text from "QuickPay Bank" saying your card is blocked, with a link to unblock it. You tap the link.', safe: false, explanation: 'Banks do not ask you to unblock cards through a text link. Open your banking app or call the number on the back of your card.' },
      { situation: 'Your laptop asks to install a system update tonight. You let it restart and install.', safe: true, explanation: 'Updates fix security holes that attackers actively use. Installing them promptly is one of the best protections you have.' },
      { situation: 'You use the same password for your university email and a music-streaming site, because it is easy to remember.', safe: false, explanation: 'If the music site is breached, criminals will try that password on your email. Every important account needs its own password.' },
      { situation: 'You turn on 2-step verification for your email account.', safe: true, explanation: '2SV means a stolen password alone is not enough to get into your account.' },
      { situation: 'A friend\'s account DMs you: "OMG is this you in this video??" with a link. You click to see.', safe: false, explanation: 'This is a classic message sent from hijacked accounts. Ask your friend through another channel before clicking anything.' },
      { situation: 'You save your coursework to a cloud drive as well as your laptop.', safe: true, explanation: 'A backup protects availability. If your laptop is lost or locked by ransomware, your work is safe.' },
      { situation: 'Someone in the library asks to borrow your unlocked laptop "for two minutes" to check an email.', safe: false, explanation: 'An unlocked device gives full access to your accounts. Offer to look something up for them instead, or lock your screen.' },
      { situation: 'An email from your "Head of Department" asks you to buy gift cards urgently and send the codes.', safe: false, explanation: 'Gift-card requests with urgency and authority are a well-known scam. Real staff will never ask this. Check with them directly.' },
      { situation: 'You let your browser save your passwords and use its suggested strong password for a new account.', safe: true, explanation: 'The NCSC recommends saving passwords in your browser. It makes long, unique passwords practical.' },
      { situation: 'A job advert offers £500 a week to "receive payments into your account and transfer them on". You apply.', safe: false, explanation: 'This is money-mule recruitment. Moving money for others is a crime, even if you did not know where it came from.' },
    ],
  },
  badge: { name: 'First Steps', description: 'Completed Module 1: Cyber security and you' },
  sources: [
    'NCSC – Cyber Aware: six actions to protect yourself online (ncsc.gov.uk)',
    'NCSC – Phishing: spot and report scam emails, texts, websites and calls',
  ],
}
