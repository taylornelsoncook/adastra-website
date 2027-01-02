// Everything about the business lives here. Change a value, push, and the whole site updates.
// Anything marked TODO is a placeholder waiting on real information from the owner.

export const site = {
  name: 'Ad Astra Human Performance',
  shortName: 'Ad Astra',
  url: 'https://www.adastrahp.org',
  tagline: 'Train like the season depends on it.',
  description:
    'Coached 80-minute speed, strength and performance classes for youth, high school, lacrosse and college-commit athletes at Factum in Englewood, CO. 8 or 12 sessions a month.',

  // City-level only for now. The owner will add a street address once Ad Astra has its own facility.
  location: {
    venue: 'Factum',
    city: 'Englewood',
    region: 'CO',
    street: '',
    postalCode: '',
    country: 'US',
    serviceArea: 'Englewood, Centennial and the south Denver metro',
    mapsUrl: '',
  },
  email: 'taylor@adastrahp.org',
  phone: '', // TODO optional
  instagram: 'https://www.instagram.com/adastra.hp/',

  // Where each purchase path goes. ALL BOOKING LINKS ARE OFF (owner's call, 2026-11-03): new links are coming.
  // While a link is empty, its button emails the coach instead (see contactHref below).
  // Paste each new link here and in the buyUrl fields further down, then push.
  links: {
    mindbody: '', // was https://clients.mindbodyonline.com/
    diamondBook: '', // was https://app.diamondprotocol.org/book
    leadForm: '', // "Ask a coach" form. Was https://app.diamondprotocol.org/start
  },
};

// Google Forms. Paste each form's share link (the "Send" > link icon, e.g. https://forms.gle/abc123) and push.
// While a link is empty, the button emails the coach instead.
export const forms = {
  contact: '', // general "Ask a coach" contact form. Shown on the Contact page.
  adultWaitlist: 'https://forms.gle/2Kfd14onUkuYVbUj7', // adult fitness interest form; waitlist for the adult group program
};

// Adults: one-on-one personal training now; an adult group program is planned.
export const adults = {
  programStart: 'August 1', // planned start of the adult group program
  personalTrainingUrl: '', // optional booking link (e.g. Mindbody) for personal training
};

// On-site contact form (Contact page). Submissions are emailed to taylor@adastrahp.org by Web3Forms (free).
// Paste the access key Web3Forms emails you. The key is meant to be public. While it is empty, the page shows the email address instead.
export const contactForm = {
  accessKey: 'bd58f418-2563-4eda-897c-5aa3e5bde524',
  subject: 'New website inquiry: Ad Astra',
};

// Where a "Contact us" button goes: the on-site form when it is set up, otherwise an email to the coach.
export const contactHref = (subject = 'Training inquiry') =>
  (contactForm.accessKey ? '/start/#contact-form' : '') || forms.contact || site.links.leadForm || `mailto:${site.email}?subject=${encodeURIComponent(subject)}`;
// Shown under buttons while booking links are off.
export const bookingNote = `Online booking opens soon. Email ${site.email} and we'll get you set up.`;

export type Package = {
  id: string;
  name: string;
  where: 'facility' | 'anywhere';
  price: string; // shown as-is, e.g. "$300"
  per: string; // what the price buys, e.g. "8 sessions / month"
  rate?: string; // e.g. "$28 per hour"
  buyUrl?: string; // checkout link; without one the button asks a coach instead
  buyNote?: string; // small line under the button, e.g. which option to pick at checkout
  blurb: string;
  features: string[];
  featured?: boolean;
  badge?: string;
  short?: string; // shorter name for the buy button
  group?: 'main' | 'youth-lacrosse'; // which set of cards it appears in (default main)
};

// Real packages (from the November 1 schedule post). Sold through Mindbody.
export const packages: Package[] = [
  {
    id: 'eight',
    name: '8 Sessions',
    where: 'facility',
    price: '$300',
    per: '8 sessions / month',
    rate: '$28 per hour',
    buyUrl: 'https://go.mindbodyonline.com/book/app/pricing/bus_11kPhPxZcbbQxqebJj/cntr_11kPhPxZcbbQxLGA97?mbo_src=links-shortcuts', // Mindbody, new link 2026-11-03
    blurb: 'Two coached sessions a week at Factum.',
    features: [
      '8 coached 80-minute sessions each month',
      'Any class on the schedule for your group',
      'Speed, strength and power programming',
      'Month to month',
    ],
  },
  {
    id: 'twelve',
    name: '12 Sessions',
    where: 'facility',
    price: '$400',
    per: '12 sessions / month',
    rate: '$25 per hour',
    buyUrl: 'https://go.mindbodyonline.com/book/app/pricing/bus_11kPhPxZcbbQxqebJj/cntr_11kPhPxZcbbQxLGAA8?mbo_src=links-shortcuts', // Mindbody, own link 2026-11-03
    blurb: 'Three coached sessions a week at Factum. The fastest way to improve.',
    features: [
      '12 coached 80-minute sessions each month',
      'Any class on the schedule for your group',
      'Speed, strength and power programming',
      'Month to month',
    ],
    featured: true,
    badge: 'Best value',
  },
  // Youth lacrosse (ages 8-12). Shown on Packages and the lacrosse page.
  {
    id: 'youth-lax-1x',
    name: 'Youth Lacrosse 1x a week',
    short: '1x a week',
    where: 'facility',
    group: 'youth-lacrosse',
    price: '$160',
    per: '1 session a week · ages 8–12',
    buyUrl: 'https://go.mindbodyonline.com/book/app/pricing/bus_11kPhPxZcbbQxqebJj/cntr_11kPhPxZcbbQxLGADB?mbo_src=links-shortcuts', // Mindbody
    blurb: 'One coached youth lacrosse session a week at Factum.',
    features: ['One coached 80-minute session each week', 'Youth Lacrosse class on the schedule', 'Speed, agility and athletic foundations', 'Month to month'],
  },
  {
    id: 'youth-lax-2x',
    name: 'Youth Lacrosse 2x a week',
    short: '2x a week',
    where: 'facility',
    group: 'youth-lacrosse',
    price: '$300',
    per: '2 sessions a week · ages 8–12',
    buyUrl: 'https://go.mindbodyonline.com/book/app/pricing/bus_11kPhPxZcbbQxqebJj/cntr_11kPhPxZcbbQxLGAEC?mbo_src=links-shortcuts', // Mindbody
    blurb: 'Two coached youth lacrosse sessions a week at Factum.',
    features: ['Two coached 80-minute sessions each week', 'Youth Lacrosse classes on the schedule', 'Speed, agility and athletic foundations', 'Month to month'],
    featured: true,
  },
];

// Team training: discounted pricing for groups of 15 or more athletes.
export const teamTraining = {
  minAthletes: 15,
  price: '$180 per athlete / month for 8 sessions', // 40% off the $300 individual rate
  buyUrl: '', // optional Mindbody link for team packages; otherwise buttons open the lead form
};

// Kings team contract (Kings 2031 and 2032 families). Shown on the Teams page.
export const kingsContract = {
  buyUrl: 'https://go.mindbodyonline.com/book/app/pricing/bus_11kPhPxZcbbQxqebJj/cntr_11kPhPxZcbbQxLGA86?mbo_src=links-shortcuts', // Mindbody, 2026-11-08
};

// College athlete training. Its own Mindbody checkout.
export const college = {
  buyUrl: 'https://go.mindbodyonline.com/book/app/pricing/bus_11kPhPxZcbbQxqebJj/po_11kPhPxZcbbQxLmu4o?mbo_src=links-shortcuts', // Mindbody, 2026-11-03
  price: '$300',
  per: '$300 for winter break',
};

// Class schedule at Factum. Every class is 80 minutes.
// WINTER schedule is live (Jan 4 to Mar 2, 2027, from the owner's winter flyer;
// owner renamed the Mon/Wed 4:00 "Elite" class to High School on 2027-01-02).
// The November schedule is kept below as `regularSchedule`.
export const schedule = {
  facility: 'Factum',
  eyebrow: 'Jan 4 to Mar 2',
  heading: 'Winter class schedule',
  note: 'Starts Monday, Jan 4.',
  minutes: 80,
  classes: [
    { days: 'M/T/W/TH', name: 'High School', time: '4:00 PM' },
    { days: 'M/W', name: 'Youth', time: '4:40 PM' },
    { days: 'M/W', name: 'Rush', time: '5:20 PM' },
    { days: 'M/W', name: 'Rush', time: '6:00 PM' },
    { days: 'M/W', name: 'Middle School', time: '6:40 PM' },
    { days: 'T/TH', name: 'Kings 2032', time: '5:20 PM' },
    { days: 'T/TH', name: 'Kings 2031', time: '6:40 PM' },
  ],
};

// Regular schedule from November 1 (not shown while the holiday schedule is live).
export const regularSchedule = {
  startsOn: 'November 1',
  classes: [
    { days: 'M/T/W', name: 'College Commits', time: '7:00 AM' },
    { days: 'M/W/F', name: 'College Commits', time: '4:00 PM' },
    { days: 'M/W', name: 'High School Performance', time: '5:20 PM' },
    { days: 'T/W', name: 'Youth Lacrosse', time: '6:40 PM' },
    { days: 'T/TH', name: 'High School Lacrosse', time: '4:00 PM' },
    { days: 'T/TH', name: 'Kings 2032', time: '5:20 PM' },
    { days: 'M/TH', name: 'Kings 2031', time: '6:40 PM' },
    { days: 'F', name: 'HS Lacrosse', time: '5:20 PM' },
  ],
};

export const faqs: { q: string; a: string }[] = [
  {
    q: 'Who is Ad Astra for?',
    a: 'Athletes who want to get faster, stronger and more durable for their sport: youth and high school athletes, lacrosse players and college commits.',
  },
  {
    q: 'What is included in a monthly package?',
    a: 'Packages are sessions per month at Factum: 8 sessions for $300 or 12 sessions for $400. Every session is a coached 80-minute class, not 60, so you get more training for your money.',
  },
  {
    q: 'Where and when do classes run?',
    a: 'Classes run at Factum on a set schedule by group: college, high school, youth and high school lacrosse, and Kings 2031 and 2032. Holiday and seasonal changes are posted on the Schedule page, which always shows the current days and times.',
  },
  {
    q: 'Can I train outside the facility?',
    a: 'Yes. Ask a coach about training away from Factum and we will set you up with coach-built programming in the app.',
  },
  {
    q: 'How does training work during the season?',
    a: 'Your program follows your game schedule. Training load comes down around games and builds back up between them, so you stay fresh when it counts.',
  },
  {
    q: 'Can I cancel?',
    a: 'Packages are month to month. To cancel, give us 14 days\u2019 notice before your next billing date. Exceptions are at the owner\u2019s discretion.',
  },
  {
    q: 'How do I get started?',
    a: 'Pick a package, then book into your group on the schedule. Online booking opens soon; until then, email taylor@adastrahp.org and we will get you set up.',
  },
];

// Legacy Discount: founders price lock for the first 100 members (owner-approved copy from the owners site, 2026-11-08).
// Paste the $100 deposit checkout link into depositUrl. While it is empty, the Reserve button emails the coach.
export const legacy = {
  spots: 100,
  deposit: '$100',
  depositUrl: '',
  packages: [
    { name: 'Polaris', price: '$600', per: 'a month', tag: 'Unlimited · Our flagship · Opens with our facility', featured: true,
      blurb: 'The North Star, the one fixed point every navigator steers by, and the star in our logo. Polaris is everything Ad Astra stands for in one package: unlimited training, meaning every session we offer, up to 6 a week (3 skills and 3 performance), plus our full standard of coaching, and the path we’ve built for athletes who want to go as far as they can. There is nothing else like it in the country.' },
    { name: 'Rigel', price: '$160', per: 'a month', tag: '1x a week (4 sessions/mo) · In-season',
      blurb: 'The blue supergiant at the foot of Orion the hunter, and the brightest star in that constellation. Its name means “the foot.” Rigel keeps you on your feet during your season: one session a week to stay strong, sharp and healthy while you compete.' },
    { name: 'Sirius', price: '$300', per: 'a month', tag: '2x a week (8 sessions/mo) · Performance or skills',
      blurb: 'The brightest star in the night sky. Sirius is where you start to shine: focused, consistent work that makes you the brightest athlete on the field. Two sessions a week of performance or skills training.' },
    { name: 'Antares', price: '$400', per: 'a month', tag: '3x a week (12 sessions/mo) · Performance or skills',
      blurb: 'The fiery red star whose name means “rival of Mars,” the god of war. Antares is for the athlete with a warrior’s identity who wants more, and is willing to fight for it. Three sessions a week of performance or skills training.' },
    { name: 'Nova', price: '$180', per: 'per athlete', tag: 'Teams',
      blurb: 'A nova is a star that suddenly becomes dramatically brighter. Nova is our team package: a whole roster training together and lighting up at once.' },
  ],
  partnerPTs: ['Edward Benitez', 'Megan Wardyn'],
};

// Email list for schedule updates (Kit). Signups land in Kit under this form.
// formId is public; it comes from the "Ad Astra schedule updates signup" page in Kit.
// signupUrl is Kit's hosted signup page, handy to share by text or Instagram.
export const newsletter = {
  formId: '10318083',
  websiteTagId: '27226032', // Kit tag "Website": marks people who signed up on this site
  signupUrl: 'https://as-astra-human-performance.kit.com/3e4a90e788',
  qrTagId: '27296509', // Kit tag "QR Flyer": marks people who signed up from a printed QR code
};

// QR flyer signup pages: /join/<slug>/. Each page tags signups with its group in Kit
// (plus "QR Flyer"). These URLs are printed on flyers, so never rename a slug.
export const joinGroups = [
  { slug: 'youth', name: 'Youth', tagId: '27296506',
    blurb: 'Schedule changes, cancellations and news for Ad Astra youth athletes and their families.' },
  { slug: 'middle-school', name: 'Middle School', tagId: '27296507',
    blurb: 'Schedule changes, cancellations and news for Ad Astra middle school athletes and their families.' },
  { slug: 'high-school', name: 'High School', tagId: '27296508',
    blurb: 'Schedule changes, cancellations and news for Ad Astra high school athletes and their families.' },
];
