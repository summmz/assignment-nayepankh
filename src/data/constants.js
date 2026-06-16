export const LIGHT = {
  text:       '#1a1a1a',
  textMuted:  '#555',
  textFaint:  '#888',
  border:     '#e0e0e0',
  surface:    '#f9faf8',
  white:      '#ffffff',
  greenLight: '#E8F5EE',
  shadow:     '0 4px 20px rgba(0,0,0,0.07)',
  shadowLg:   '0 12px 48px rgba(0,0,0,0.13)',
};

export const DARK = {
  text:       '#f0f0f0',
  textMuted:  '#aaa',
  textFaint:  '#666',
  border:     '#2a2a2a',
  surface:    '#161616',
  white:      '#000000',
  greenLight: 'rgba(29,111,66,0.18)',
  shadow:     '0 4px 20px rgba(0,0,0,0.4)',
  shadowLg:   '0 12px 48px rgba(0,0,0,0.55)',
};

export const NAV_LINKS = [
  { label: 'Causes',    href: '#causes' },
  { label: 'Impact',    href: '#impact' },
  { label: 'Stories',   href: '#testimonials' },
  { label: 'AI Chat',   href: '#ai-chat' },
  { label: 'Volunteer', href: '#volunteer' },
];

export const INITIATIVES = [
  { icon: '📚', title: 'Free Education Program',    sub: 'Kanpur & Ghaziabad',       badge: 'Active' },
  { icon: '🍱', title: 'Food Distribution Drive',   sub: 'Weekly community drives',   badge: 'Active' },
  { icon: '🩹', title: 'Sanitary Pad Distribution', sub: 'For women & girls',         badge: 'Active' },
  { icon: '👕', title: 'Clothes Donation Campaign', sub: 'Collecting donations now',  badge: 'Enrolling' },
];

export const CAUSES = [
  {
    icon: '📖',
    title: 'Free Education',
    desc: 'Free tuition, study materials, and mentorship for underprivileged children across Kanpur and Ghaziabad.',
    pct: 78,
    details: {
      longDesc: 'Our education program bridges the gap for 5,000+ children who cannot afford regular schooling. We provide daily tutoring, digital literacy classes, and free study materials.',
      highlights: [
        '1,500+ student mentors active monthly',
        '10+ community learning centers established',
        'Digital literacy & soft skills training',
        'Provided 20,000+ free notebooks and kits'
      ],
      metric: '12,000+ Students Mentored',
      color: '#1D6F42'
    }
  },
  {
    icon: '🍱',
    title: 'Free Food Drives',
    desc: 'Regular food distribution drives to ensure no one in the community goes to bed hungry.',
    pct: 63,
    details: {
      longDesc: 'Nutrition is the foundation of health. Every Sunday, our teams prepare and distribute fresh, nutritious meals to slum communities and migrant laborers.',
      highlights: [
        '5,000+ meals distributed every weekend',
        'Focused on child nutrition and supplements',
        'Zero-waste kitchen practices',
        'Emergency food relief during cold waves'
      ],
      metric: '1.5 Lakh+ Meals Served',
      color: '#F5A623'
    }
  },
  {
    icon: '🩹',
    title: 'Sanitary Pad Distribution',
    desc: 'Distributing free sanitary supplies to women and girls — promoting dignity and health.',
    pct: 91,
    details: {
      longDesc: 'Breaking the silence around menstrual hygiene. We distribute high-quality sanitary products and conduct awareness workshops in rural areas.',
      highlights: [
        'Monthly distribution to 3,000+ women',
        'Awareness sessions on hygiene & health',
        'Working to end period poverty and stigma',
        'Collaboration with local health workers'
      ],
      metric: '50,000+ Kits Distributed',
      color: '#E53E3E'
    }
  },
  {
    icon: '👕',
    title: 'Clothes Donation',
    desc: 'Collecting and distributing clothing to families in need, especially during winters.',
    pct: 54,
    details: {
      longDesc: 'A piece of clothing is more than just fabric; it is warmth and dignity. We collect, clean, and sort thousands of items for seasonal distribution.',
      highlights: [
        'Massive winter clothing drives annually',
        'Focus on infant and elderly warmth',
        'Quality-checked and dignified distribution',
        'School uniform donation for students'
      ],
      metric: '80,000+ Clothes Donated',
      color: '#4A90E2'
    }
  },
];

export const STEPS = [
  { n: '1', heading: 'Register',      body: 'Fill out our quick volunteer form with your skills and availability. Takes 2 minutes.' },
  { n: '2', heading: 'Get Matched',   body: 'Our team connects you with the initiative that best fits your strengths and schedule.' },
  { n: '3', heading: 'Onboard',       body: 'Attend a short orientation session and meet your cohort of fellow volunteers.' },
  { n: '4', heading: 'Create Impact', body: 'Start contributing — online or on-ground — and see real change happen in real time.' },
];

export const IMPACT = [
  { num: '2 Lakh+',  label: 'People helped' },
  { num: 'UP Govt.', label: 'Registered NGO' },
  { num: '80G & 12A',label: 'Tax exemption certified' },
  { num: 'Kanpur',   label: 'Primary city of operations' },
  { num: '100%',     label: 'Student-led organization' },
  { num: 'Free',     label: 'Food · Education · Clothes' },
];

export const TESTIMONIALS = [
  {
    stars: 5,
    text:   'Volunteering with NayePankh was the most meaningful experience of my college life. The work we do on the ground is real — you can see the impact immediately.',
    name:   'Priya Mehta',
    role:   'Volunteer · Education Program · Kanpur',
    avatar: '👩',
  },
  {
    stars: 5,
    text:   'I joined as an intern and left with skills, confidence, and a certificate that got me noticed during campus placements. NayePankh builds people, not just charity.',
    name:   'Arjun Srivastava',
    role:   'Former Intern · Technology Team · Ghaziabad',
    avatar: '👨',
  },
  {
    stars: 5,
    text:   'The food drives run by NayePankh have made a genuine difference in our neighborhood. These young students come every week, no matter what. We are grateful.',
    name:   'Ramesh Ji',
    role:   'Community Member · Kanpur',
    avatar: '👴',
  },
];

export const DONATE_AMOUNTS = ['100', '250', '500', '1000', '2000', '5000'];

export const VOLUNTEER_INTERESTS = [
  'Education & Tutoring',
  'Food Distribution',
  'Women Empowerment',
  'Clothes Donation Drive',
  'Fundraising',
  'Content & Social Media',
  'Technology & Development',
  'Event Management',
  'Other',
];

export const AVAILABILITY_OPTIONS = [
  'Weekends only',
  'Weekdays only',
  'Both weekdays & weekends',
  'Flexible',
];

export const VOLUNTEER_BENEFITS = [
  'Flexible commitment — as little as 2 hours/week',
  'Remote or on-ground, your choice',
  'Official experience certificate after 3 months',
  'Real-world portfolio work for your resume',
  'Network with students & professionals nationwide',
  'Letters of recommendation for exceptional volunteers',
  "Access to NayePankh's workshops & learning resources",
];

export const SOCIALS = [
  { icon: '📷', href: 'https://instagram.com/nayepankhfoundation',  label: 'Instagram' },
  { icon: '💼', href: 'https://linkedin.com/company/nayepankhfoundation', label: 'LinkedIn' },
  { icon: '▶️', href: 'https://youtube.com/@nayepankhfoundation',   label: 'YouTube' },
  { icon: '🐦', href: 'https://twitter.com/nayepankhfoundation',    label: 'Twitter' },
  { icon: '👍', href: 'https://facebook.com/nayepankhfoundation',   label: 'Facebook' },
];

export const FOOTER_COLS = [
  {
    heading: 'Programs',
    links: [
      { label: 'Free Education',        href: '#causes' },
      { label: 'Food Distribution',     href: '#causes' },
      { label: 'Sanitary Pad Drive',    href: '#causes' },
      { label: 'Clothes Donation',      href: '#causes' },
    ],
  },
  {
    heading: 'Get Involved',
    links: [
      { label: 'Volunteer',         href: '#volunteer' },
      { label: 'Donate',            href: '#donate' },
      { label: 'Official Site ↗',   href: 'https://nayepankh.com', external: true },
      { label: 'Ask AI',            href: '#ai-chat' },
    ],
  },
  {
    heading: 'Organisation',
    links: [
      { label: 'About NayePankh',   href: 'https://nayepankh.com',             external: true },
      { label: 'Contact Us',        href: 'mailto:contact@nayepankh.com' },
      { label: 'Call Us',           href: 'tel:+918318500748' },
      { label: 'nayepankh.com',     href: 'https://nayepankh.com',             external: true },
    ],
  },
];

export const AI_SYSTEM_PROMPT = `You are Pankh, the friendly and warm AI assistant for NayePankh Foundation — a UP Government registered NGO and one of India's biggest student-led organizations.

Key facts about NayePankh Foundation:
- "NayePankh" means "new wings" — the foundation gives opportunities to underprivileged people
- UP Government registered NGO, certified 80G and 12A under the Indian Income Tax Act — donations are fully tax exempt
- Has helped over 2 lakh (200,000+) underprivileged people
- Core programs: free food distribution drives, free education & tutoring, clothes donation campaigns, free sanitary pad distribution
- Operates in Kanpur and Ghaziabad primarily, with volunteers across India
- Founded by Prashant Shukla (Founder & President)
- Contact: contact@nayepankh.com | +91-8318500748 | nayepankh.com
- Offers internship programs — students get hands-on NGO experience and certificates
- Motto: "If we all do something, then together there is no problem that we cannot solve!"
- Social handles: @nayepankhfoundation on Instagram, Facebook, Twitter, LinkedIn, YouTube

Keep responses concise (2-4 sentences), warm, and helpful. If asked about volunteering or donating, encourage them to use the form or donate button on this page. Occasionally use Hindi phrases naturally (Namaste, ji, bilkul, dhanyawaad). Never make up facts not listed here.`;

export const QUICK_PROMPTS = [
  'How can I volunteer?',
  'What programs does NayePankh run?',
  'Is NayePankh donation tax exempt?',
  'Who founded NayePankh?',
];

export const AI_FEATURES = [
  { icon: '⚡', heading: 'Instant answers',          body: 'No waiting. Get answers about programs, registration, and eligibility in seconds — 24/7.' },
  { icon: '🧠', heading: 'Context-aware',            body: 'The AI remembers what you said and handles follow-up questions naturally.' },
  { icon: '🔒', heading: 'Safe & helpful',           body: 'Built with responsible AI practices. Your conversation is private and never stored.' },
  { icon: '🌏', heading: 'Hindi support coming soon', body: "Soon you'll be able to chat in Hindi, making it accessible to more communities." },
];
