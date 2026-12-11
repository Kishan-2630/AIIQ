import type { CyberModule } from '../types'

export const module2: CyberModule = {
  slug: 'passwords-and-account-security',
  number: 2,
  level: 1,
  title: 'Passwords and account security',
  summary: 'Build passwords that are strong and memorable, and understand why reusing one is the most common way accounts get taken over.',
  minutes: 20,
  topic: 'Passwords',
  objectives: [
    'Create a strong, memorable passphrase using three random words',
    'Explain why reusing a password is dangerous (credential stuffing)',
    'Describe how a password manager or browser can store passwords safely',
    'Know what to do when a service you use is breached',
  ],
  sections: [
    {
      heading: 'Why passwords still matter',
      blocks: [
        { type: 'p', text: 'Your password is often the only thing standing between a stranger and your messages, money and identity. Most account takeovers do not involve clever hacking. Criminals simply guess weak passwords, or use passwords that have already leaked from another website.' },
        { type: 'p', text: 'Your email account deserves special care. If someone controls your email, they can press "forgot password" on almost every other account you own and the reset link arrives in their hands.' },
      ],
    },
    {
      heading: 'Length beats complexity',
      blocks: [
        { type: 'p', text: 'For years people were told to make passwords like "P@ssw0rd!". These are hard for humans to remember but easy for computers to guess, because attackers know every common substitution (a → @, o → 0, adding "!" at the end).' },
        { type: 'p', text: 'What makes a password hard to crack is mostly length and unpredictability. The NCSC recommends combining three random words, for example "kettle orbit pickle". It is long, easy to picture and therefore easy to remember, and very slow to guess.' },
        { type: 'list', items: [
          'Choose words that are random, not a phrase or song lyric ("tobeornottobe" is in attackers\' lists).',
          'Avoid personal details: names, pets, birthdays, football teams and your course are often visible on social media.',
          'You can add numbers or symbols if a site insists, but the length is doing most of the work.',
        ] },
        { type: 'tip', text: 'Try it in the Password Strength Lab below: compare how long "P@ssw0rd!" and three random words would take to crack. Never type a password you actually use.' },
      ],
    },
    {
      heading: 'Password reuse and credential stuffing',
      blocks: [
        { type: 'p', text: 'Websites get breached all the time, and the stolen email-and-password lists are shared and sold. Attackers then run automated tools that try each leaked pair on hundreds of other sites: email, banking, shopping, social media. This is called credential stuffing.' },
        { type: 'p', text: 'It works because so many people reuse passwords. A strong password reused on ten sites is only as safe as the weakest of those ten sites.' },
        { type: 'example', title: 'Aisha, third year', text: 'Aisha used one "strong" password everywhere. A small recipe website she had joined years ago was breached. Within a week someone used the same password to log into her shopping account and order goods to a new address using her saved card. The recipe site was the weak link, not Aisha\'s password itself.' },
      ],
    },
    {
      heading: 'You are not meant to remember them all',
      blocks: [
        { type: 'p', text: 'Nobody can remember a unique, strong password for 50 accounts. The answer is to let software do it.' },
        { type: 'list', items: [
          'Browsers such as Chrome, Edge, Safari and Firefox can generate and save a strong password for each site and fill it in for you. The NCSC recommends this.',
          'A dedicated password manager app does the same across all your devices and can warn you about reused or leaked passwords.',
          'Protect whatever stores your passwords with a strong passphrase and 2-step verification. It becomes your "master key".',
        ] },
        { type: 'p', text: 'A sensible approach: remember three-random-word passwords for your email and your password manager or device, and let software generate everything else.' },
      ],
    },
    {
      heading: 'When a service is breached',
      blocks: [
        { type: 'p', text: 'Sooner or later a service you use will be breached. You can check whether your email address has appeared in known breaches using a reputable breach-alert service such as Have I Been Pwned, and many password managers warn you automatically.' },
        { type: 'list', items: [
          'Change the password for the breached account straight away.',
          'Change it anywhere else you used the same or a similar password.',
          'Turn on 2-step verification if you have not already.',
          'Watch for phishing that mentions the breach. Criminals use the news as a hook.',
        ] },
        { type: 'tip', text: 'A password ending in a new number each time ("Summer2024", "Summer2025") is not a new password. Attackers try those patterns first.' },
      ],
    },
  ],
  takeaways: [
    'Length and unpredictability make a password strong. Three random words are long and memorable.',
    'Never reuse passwords, especially your email password. Credential stuffing turns one breach into many.',
    'Let your browser or a password manager create and store unique passwords.',
    'Protect your email and password manager with a strong passphrase and 2-step verification.',
    'After a breach, change the password everywhere you used it.',
  ],
  flashcards: [
    { front: 'What does the NCSC recommend for creating a strong password?', back: 'Combine three random words, e.g. "kettle orbit pickle".' },
    { front: 'What is credential stuffing?', back: 'Automatically trying leaked email/password pairs from one breach on many other websites.' },
    { front: 'Why is "P@ssw0rd!" weak?', back: 'It is a common word with predictable substitutions that cracking tools try first.' },
    { front: 'Which account most needs a unique, strong password?', back: 'Your email, because it can reset all your other passwords.' },
    { front: 'Is it safe to save passwords in your browser?', back: 'Yes, the NCSC recommends it. Protect the device and account with a strong password and 2SV.' },
    { front: 'First step after a site you use is breached?', back: 'Change that password, then change it anywhere else you reused it.' },
    { front: 'Why avoid pet names and birthdays?', back: 'They are often visible on social media and easy for attackers to guess.' },
  ],
  activity: {
    kind: 'password-lab',
    title: 'Password Strength Lab',
    intro: 'Type made-up passwords and see roughly how long an attacker would need to crack them. Everything happens in your browser; nothing you type is stored or sent. Never type a password you really use.',
  },
  badge: { name: 'Lock Smith', description: 'Completed Module 2: Passwords and account security' },
  sources: [
    'NCSC – Three random words (ncsc.gov.uk)',
    'NCSC – Cyber Aware: use a strong and separate password for your email',
    'NCSC – Password managers: using browsers and apps to safely store your passwords',
  ],
}
