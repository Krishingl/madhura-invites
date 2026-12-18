export type InvitationCategory =
  | 'All'
  | 'Marathi'
  | 'Wedding'
  | 'Engagement'
  | 'Haldi'
  | 'Mehendi'
  | 'Reception'
  | 'Birthday'
  | 'Baby Shower'
  | 'Housewarming';

export interface InvitationDesign {
  id: string;
  title: string;
  subtitleDevanagari?: string;
  category: Exclude<InvitationCategory, 'All' | 'Marathi'>;
  isMarathi?: boolean;
  gatePresetKey?: 'marathiRoyal' | 'udaipurPalace' | 'modernPastel' | 'grandReception';
  styleTag: 'Traditional' | 'Modern' | 'Animated' | 'Website';
  startingPrice: string;
  priceNumeric: number;
  recommendedPackage: string;
  imageKey:
    | 'royal-wedding'
    | 'modern-engagement'
    | 'haldi-marigold'
    | 'mehendi-emerald'
    | 'reception-night'
    | 'housewarming-kalash'
    | 'baby-shower'
    | 'birthday-gold';
  cardTheme: 'light' | 'dark';
  sampleCouple: string;
  sampleOccasion: string;
  sampleDate: string;
  sampleVenue: string;
  turnaround: string;
  languages: string[];
  formats: string[];
  description: string;
  highlights: string[];
}

export const INVITATION_CATEGORIES: InvitationCategory[] = [
  'All',
  'Marathi',
  'Wedding',
  'Engagement',
  'Haldi',
  'Mehendi',
  'Reception',
  'Birthday',
  'Baby Shower',
  'Housewarming',
];

export const INVITATION_DESIGNS: InvitationDesign[] = [
  {
    id: 'shahi-marathi-lagnapatrika',
    title: 'Shahi Marathi Lagna Patrika',
    subtitleDevanagari: '॥ श्री गणेशाय नमः ॥ • शुभमंगल',
    category: 'Wedding',
    isMarathi: true,
    gatePresetKey: 'marathiRoyal',
    styleTag: 'Website',
    startingPrice: '₹999',
    priceNumeric: 999,
    recommendedPackage: 'PREMIUM – ₹1,999',
    imageKey: 'royal-wedding',
    cardTheme: 'light',
    sampleCouple: 'आदित्य व सई',
    sampleOccasion: 'शाही मराठी लग्न सोहळा',
    sampleDate: '२८ डिसेंबर २०२६ • दु. १२:१५ वा.',
    sampleVenue: 'ढेपे वाडा, पुणे',
    turnaround: '3 Working Days',
    languages: ['Marathi (मराठी)', 'English', 'Hindi'],
    formats: ['Gate-Opening Web Invite', 'Background Music', 'WhatsApp Card'],
    description:
      'Authentic Marathi lagna patrika featuring royal palace gate opening, classical shehnai background music, Mangalashtak timings, and pure Devanagari calligraphy.',
    highlights: [
      'Interactive 3D palace doors with "द्वार उघडा" reveal & soft background music',
      'Respectful Marathi family phrasing (चि. / चि. सौ. कां. / आपले नम्र)',
      'Live countdown, Halad-Sangeet-Lagna schedule & Google Maps pin',
    ],
  },
  {
    id: 'udaipur-jharokha-wedding',
    title: 'Udaipur Rajwadi Jharokha',
    subtitleDevanagari: 'शुभ विवाह',
    category: 'Wedding',
    gatePresetKey: 'udaipurPalace',
    styleTag: 'Traditional',
    startingPrice: '₹499',
    priceNumeric: 499,
    recommendedPackage: 'Celebration Bundle – ₹999',
    imageKey: 'royal-wedding',
    cardTheme: 'light',
    sampleCouple: 'Aarav & Meera',
    sampleOccasion: 'Shubh Vivah Ceremony',
    sampleDate: '14 February 2026 • 11:32 AM',
    sampleVenue: 'Jagmandir Courtyard, Udaipur',
    turnaround: '3 Working Days',
    languages: ['English', 'Hindi', 'Marathi', 'Gujarati'],
    formats: ['High-Res PDF', 'WhatsApp Card (PNG)', 'Clickable Map Link'],
    description:
      'Inspired by royal Mewar sandstone arches, warm ivory cotton parchment, and delicate mogra & lotus garlands framed in champagne gold.',
    highlights: [
      'Custom Devanagari & English calligraphy header',
      'Embedded Google Maps venue pin for effortless guest navigation',
      'Matching Save-the-Date & ceremony timeline variants available',
    ],
  },
  {
    id: 'maratha-peshwai-wedding',
    title: 'Peshwai Mangalashtak Suite',
    subtitleDevanagari: 'सप्रेम नमस्कार',
    category: 'Wedding',
    isMarathi: true,
    gatePresetKey: 'grandReception',
    styleTag: 'Animated',
    startingPrice: '₹1,999',
    priceNumeric: 1999,
    recommendedPackage: 'Premium – ₹1,999',
    imageKey: 'reception-night',
    cardTheme: 'dark',
    sampleCouple: 'Siddharth & Tanvi',
    sampleOccasion: 'Lagna Sohala',
    sampleDate: '22 November 2026 • 12:15 PM',
    sampleVenue: 'Dhepe Wada, Pune',
    turnaround: '3–4 Working Days',
    languages: ['Marathi', 'Hindi', 'English'],
    formats: ['HD Animated MP4 Video', 'WhatsApp Vertical Story', 'Interactive RSVP'],
    description:
      'A regal deep-maroon velvet animated invitation featuring shehnai-inspired musical pacing, unfolding palace arches, and Marathi Shubh Vivah verses.',
    highlights: [
      'Cinematic 45-second animated motion invitation with classical flute/shehnai audio',
      'Includes Haldi, Sangeet & Muhurat multi-screen sequence',
      'Optimized for crystal-clear WhatsApp compression',
    ],
  },
  {
    id: 'paithani-sakharpuda-marathi',
    title: 'Paithani Sakharpuda Patrika',
    subtitleDevanagari: 'शुभ साखरपुडा निमंत्रण',
    category: 'Engagement',
    isMarathi: true,
    gatePresetKey: 'marathiRoyal',
    styleTag: 'Traditional',
    startingPrice: '₹499',
    priceNumeric: 499,
    recommendedPackage: 'CELEBRATION BUNDLE – ₹999',
    imageKey: 'mehendi-emerald',
    cardTheme: 'light',
    sampleCouple: 'प्रणव व ऋतुजा',
    sampleOccasion: 'साखरपुडा व स्नेहभोजन',
    sampleDate: '१८ जानेवारी २०२७ • सायं. ५:०० वा.',
    sampleVenue: 'सह्याद्री हेरिटेज, नाशिक',
    turnaround: '3 Working Days',
    languages: ['Marathi (मराठी)', 'English'],
    formats: ['WhatsApp Card (PNG)', 'Gate-Opening Web Option', 'Map Link'],
    description:
      'Inspired by Maharashtrian Paithani lotus motifs and emerald silk borders, crafted specifically for Sakharpuda and Haldi ceremonies.',
    highlights: [
      'Traditional Marathi Sakharpuda & Kelvan wording included',
      'Upgradeable to interactive gate opening with background music',
      'High-clarity mobile card for effortless WhatsApp sharing',
    ],
  },
  {
    id: 'blush-jasmine-engagement',
    title: 'Sagai Botanical Blush',
    subtitleDevanagari: 'शुभ साखरपुडा',
    category: 'Engagement',
    gatePresetKey: 'modernPastel',
    styleTag: 'Modern',
    startingPrice: '₹499',
    priceNumeric: 499,
    recommendedPackage: 'Starter – ₹499',
    imageKey: 'modern-engagement',
    cardTheme: 'light',
    sampleCouple: 'Rohan & Ananya',
    sampleOccasion: 'Ring Ceremony & High Tea',
    sampleDate: '08 March 2026 • 5:30 PM',
    sampleVenue: 'The Taj West End Lawns, Bengaluru',
    turnaround: '3 Working Days',
    languages: ['English', 'Hindi', 'Marathi'],
    formats: ['WhatsApp Portrait PNG', 'Interactive PDF', 'Instagram Story Size'],
    description:
      'Soft blush watercolor washes meet champagne gold olive and jasmine sprigs for contemporary couples who adore understated luxury.',
    highlights: [
      'Minimalist editorial serif typography with couple monogram',
      'Dress code & evening itinerary badges cleanly integrated',
      'Tailored for instant mobile viewing without zooming',
    ],
  },
  {
    id: 'marigold-haldi-urli',
    title: 'Genda Phool Haldi Morning',
    subtitleDevanagari: 'हळद समारंभ',
    category: 'Haldi',
    isMarathi: true,
    styleTag: 'Traditional',
    startingPrice: '₹499',
    priceNumeric: 499,
    recommendedPackage: 'Celebration Bundle – ₹999',
    imageKey: 'haldi-marigold',
    cardTheme: 'light',
    sampleCouple: 'Karan & Diya',
    sampleOccasion: 'Haldi & Phoolon Ki Holi',
    sampleDate: '12 February 2026 • 10:00 AM',
    sampleVenue: 'Poolside Pavilion, Jaipur',
    turnaround: '3 Working Days',
    languages: ['English', 'Hindi', 'Marathi', 'Punjabi'],
    formats: ['WhatsApp Image Card', 'PDF with Dress Code', 'Animated Story Option'],
    description:
      'Sun-drenched turmeric hues, brass urli petals, and hand-strung marigold garlands welcoming guests to a joyful morning celebration.',
    highlights: [
      'Bright celebratory aesthetic with yellow/ivory dress-code badge',
      'Pairs seamlessly with our Mehendi & Wedding bundle themes',
      'Crisp readability on every Android & iOS screen',
    ],
  },
  {
    id: 'emerald-paisley-mehendi',
    title: 'Mehfil-e-Mehendi Lotus',
    subtitleDevanagari: 'मेहंदी सोहळा',
    category: 'Mehendi',
    styleTag: 'Traditional',
    startingPrice: '₹499',
    priceNumeric: 499,
    recommendedPackage: 'Celebration Bundle – ₹999',
    imageKey: 'mehendi-emerald',
    cardTheme: 'light',
    sampleCouple: 'Kabir & Naina',
    sampleOccasion: 'Mehendi & Folk Music Afternoon',
    sampleDate: '13 February 2026 • 3:00 PM',
    sampleVenue: 'Chunda Bagh Courtyard, Udaipur',
    turnaround: '3 Working Days',
    languages: ['English', 'Hindi', 'Marathi', 'Urdu'],
    formats: ['WhatsApp Card', 'PDF Invite', 'Calendar Save Link'],
    description:
      'Delicate henna paisley filigree woven around blooming lotus buds and emerald palm leaves on warm textured ivory stationery.',
    highlights: [
      'Handcrafted paisley arch border with gold metallic accents',
      'Includes custom venue timings & folk performance highlights',
      'Available in single card or 3-event Celebration Bundle',
    ],
  },
  {
    id: 'chandeliers-grand-reception',
    title: 'Noor-e-Shahi Reception',
    subtitleDevanagari: 'स्वागत समारंभ',
    category: 'Reception',
    styleTag: 'Website',
    startingPrice: '₹999',
    priceNumeric: 999,
    recommendedPackage: 'Premium – ₹1,999',
    imageKey: 'reception-night',
    cardTheme: 'dark',
    sampleCouple: 'Vikramaditya & Rhea',
    sampleOccasion: 'Grand Wedding Reception',
    sampleDate: '16 February 2026 • 7:30 PM',
    sampleVenue: 'The Leela Palace Ballroom, New Delhi',
    turnaround: '3 Working Days',
    languages: ['English', 'Hindi', 'Marathi'],
    formats: ['Digital Card', 'Animated Invite', 'Digital Wedding Micro-Site'],
    description:
      'Candlelit crystal chandeliers draped across imperial maroon velvet, trimmed with crimson roses, white jasmine, and Mughal gold filigree.',
    highlights: [
      'Evening-appropriate luxury maroon & gold visual drama',
      'Includes couple monogram crest & formal dinner timing',
      'Upgradable to a full Digital Wedding Website with RSVP',
    ],
  },
  {
    id: 'griha-pravesh-kalash',
    title: 'Mangal Kalash Griha Pravesh',
    subtitleDevanagari: 'वास्तुशांत व गृहप्रवेश',
    category: 'Housewarming',
    isMarathi: true,
    styleTag: 'Traditional',
    startingPrice: '₹499',
    priceNumeric: 499,
    recommendedPackage: 'Starter – ₹499',
    imageKey: 'housewarming-kalash',
    cardTheme: 'light',
    sampleCouple: 'Deshmukh Family',
    sampleOccasion: 'Vastu Shanti & Griha Pravesh',
    sampleDate: '29 April 2026 • 9:15 AM',
    sampleVenue: '802, Amaltas Residences, Koregaon Park',
    turnaround: '3 Working Days',
    languages: ['Marathi', 'Hindi', 'English', 'Kannada'],
    formats: ['WhatsApp Card', 'Printable PDF', 'Google Maps Pin'],
    description:
      'A serene carved-teak doorway crowned with fresh mango leaves, marigold toran, and an auspicious brass kalash welcoming loved ones home.',
    highlights: [
      'Respectful family-friendly layout with Puja & Lunch timings',
      'Clear clickable Google Maps location for effortless arrival',
      'Available in pure Marathi, Hindi, or bilingual formats',
    ],
  },
  {
    id: 'godh-bharai-cradle',
    title: 'Kusum Cradle Dohale Jevan',
    subtitleDevanagari: 'डोहाळे जेवण व गोद भराई',
    category: 'Baby Shower',
    isMarathi: true,
    styleTag: 'Modern',
    startingPrice: '₹499',
    priceNumeric: 499,
    recommendedPackage: 'Starter – ₹499',
    imageKey: 'baby-shower',
    cardTheme: 'light',
    sampleCouple: 'Priya & Nikhil',
    sampleOccasion: 'Dohale Jevan & Blessings',
    sampleDate: '19 May 2026 • 11:00 AM',
    sampleVenue: 'Ivory Heritage Banquet, Mumbai',
    turnaround: '3 Working Days',
    languages: ['English', 'Marathi', 'Hindi', 'Gujarati'],
    formats: ['WhatsApp Card', 'PDF Invite', 'Animated Reveal Option'],
    description:
      'Soft blush lotus blooms, swaying jasmine garlands, and a tender woven cradle motif accented with subtle golden crescents and temple bells.',
    highlights: [
      'Warm, joyful aesthetic crafted for Godh Bharai & Dohale Jevan',
      'Space for family hosts, blessings note & venue directions',
      'Gentle animated petal shimmer option in Premium',
    ],
  },
  {
    id: 'milestone-floral-birthday',
    title: 'Svarna Garden Soirée',
    subtitleDevanagari: 'जन्मदिन निमंत्रण',
    category: 'Birthday',
    styleTag: 'Modern',
    startingPrice: '₹499',
    priceNumeric: 499,
    recommendedPackage: 'Starter – ₹499',
    imageKey: 'birthday-gold',
    cardTheme: 'light',
    sampleCouple: 'Aadhya’s 1st & 50th Milestone',
    sampleOccasion: 'Golden Celebration Dinner',
    sampleDate: '06 June 2026 • 7:00 PM',
    sampleVenue: 'Courtyard Conservatory, Hyderabad',
    turnaround: '3 Working Days',
    languages: ['English', 'Hindi', 'Marathi'],
    formats: ['WhatsApp Portrait PNG', 'Interactive PDF', 'Video Option'],
    description:
      'Blush garden roses, champagne gold botanical sprigs, and soft fairy-light warmth tailored for milestone birthdays and intimate dinners.',
    highlights: [
      'Customizable for 1st birthdays, 25th, 50th, or 60th celebrations',
      'Clean schedule, RSVP number, and gift/dress-code notes',
      'Delivered ready to forward across family WhatsApp groups',
    ],
  },
];

export interface PricingTier {
  id: string;
  name: string;
  price: string;
  subtitle: string;
  bestValue?: boolean;
  features: string[];
  ctaLabel: string;
}

export const PRICING_TIERS: PricingTier[] = [
  {
    id: 'starter',
    name: 'STARTER',
    price: '₹499',
    subtitle: 'Ideal for intimate single-event celebrations & quick sharing.',
    features: [
      'One personalized invitation',
      'Custom names and event details',
      'Digital sharing format',
      'Two minor revisions',
      'Delivery within 3 working days',
    ],
    ctaLabel: 'Order Now',
  },
  {
    id: 'celebration-bundle',
    name: 'CELEBRATION BUNDLE',
    price: '₹999',
    subtitle: 'Cohesive stationery suite across Haldi, Mehendi & Wedding.',
    bestValue: true,
    features: [
      'Three personalized invitations',
      'Matching wedding theme',
      'Multiple event invitations',
      'Digital sharing formats',
      'Two minor revisions per design',
      'Delivery within 3 working days',
    ],
    ctaLabel: 'Order Now',
  },
  {
    id: 'premium',
    name: 'PREMIUM',
    price: '₹1,999',
    subtitle: 'Cinematic animated invitation with music & venue mapping.',
    features: [
      'Animated wedding invitation',
      'Personalized couple introduction',
      'Multiple event details',
      'Background music',
      'Venue Google Maps integration',
      'Premium digital delivery',
    ],
    ctaLabel: 'Order Now',
  },
];

export interface ExperienceItem {
  key: 'A' | 'B' | 'C' | 'D';
  title: string;
  categoryFilter: InvitationCategory;
  imageKey: InvitationDesign['imageKey'];
  cardTheme: 'light' | 'dark';
  summary: string;
  details: string[];
}

export const SIGNATURE_EXPERIENCES: ExperienceItem[] = [
  {
    key: 'A',
    title: 'Traditional Wedding Invitations',
    categoryFilter: 'Wedding',
    imageKey: 'royal-wedding',
    cardTheme: 'light',
    summary:
      'Royal Indian designs adorned with mandala decorations, mogra & lotus floral borders, and auspicious traditional palettes.',
    details: ['Palace Jharokha Motifs', 'Marathi & Hindi Calligraphy', 'Mantra & Family Blessings'],
  },
  {
    key: 'B',
    title: 'Modern Wedding Invitations',
    categoryFilter: 'Engagement',
    imageKey: 'modern-engagement',
    cardTheme: 'light',
    summary:
      'Minimal editorial layouts, refined serif typography, delicate botanical sketches, and soft blush-ivory pastel warmth.',
    details: ['Editorial Serif Typography', 'Pastel Botanical Borders', 'Minimalist Monograms'],
  },
  {
    key: 'C',
    title: 'Animated Wedding Invitations',
    categoryFilter: 'Reception',
    imageKey: 'reception-night',
    cardTheme: 'dark',
    summary:
      'Video-style animated invitation previews with cinematic curtain transitions, floating petals, and soulful background music.',
    details: ['Motion Storyboarding', 'Curated Indian Instrumental Audio', 'WhatsApp HD Vertical Format'],
  },
  {
    key: 'D',
    title: 'Digital Wedding Websites',
    categoryFilter: 'All',
    imageKey: 'mehendi-emerald',
    cardTheme: 'light',
    summary:
      'Interactive wedding websites featuring multi-day event schedules, couple story galleries, Google Maps venue pins, countdowns, and RSVP.',
    details: ['Live Wedding Countdown', 'Multi-Event Itinerary & RSVP', 'Interactive Venue Maps'],
  },
];

export const FAQ_ITEMS = [
  {
    question: 'How can I order an invitation?',
    answer:
      'Simply explore our collection, pick your favourite style or package, and fill out the Contact & Order form below—or reach us directly on WhatsApp. Our design team will confirm your details and begin crafting your invitation.',
  },
  {
    question: 'How many days will it take?',
    answer:
      'Starter and Celebration Bundle invitations are delivered within 3 working days after we receive your complete event details and photos. Animated Premium invitations and custom wedding websites follow a clear timeline shared upon booking.',
  },
  {
    question: 'Can I customize my invitation?',
    answer:
      'Yes, every Madhura Invites design is personalized for your celebration—names, elders’ blessings, event timings, venues, color accents, dress codes, and couple monograms are tailored to you.',
  },
  {
    question: 'Can you create invitations in Marathi and Hindi?',
    answer:
      'Absolutely. We specialize in authentic Marathi (मराठी), Hindi (हिन्दी), and bilingual English-Devanagari wedding stationery with culturally respectful phrasing and auspicious headers.',
  },
  {
    question: 'Can I add photos and videos?',
    answer:
      'Yes! You can share high-resolution couple portraits, family photographs, or pre-wedding clips to integrate seamlessly into our Premium animated invitations and digital wedding websites.',
  },
  {
    question: 'How will I receive my invitation?',
    answer:
      'Your finalized invitation is delivered digitally via WhatsApp and email in crisp mobile-optimized formats—high-resolution PNG/PDF with clickable map links, HD MP4 video, or your dedicated wedding website URL.',
  },
  {
    question: 'Can I request changes?',
    answer:
      'Yes, Starter and Celebration Bundle packages include two minor revisions per design (such as text, date, or timing updates) before final sign-off so every detail is accurate.',
  },
  {
    question: 'What payment methods are available?',
    answer:
      'We accept UPI (Google Pay, PhonePe, Paytm), bank transfer (IMPS/NEFT), and standard domestic digital payment links once your design brief is confirmed.',
  },
];

export const DEMO_TESTIMONIALS = [
  {
    id: 'demo-1',
    couple: 'Aarav & Meera (Sample)',
    location: 'Udaipur Destination Wedding • Demonstration',
    packageUsed: 'Celebration Bundle',
    quote:
      'Having matching Haldi, Mehendi, and Wedding cards in both English and Marathi made sharing across three family WhatsApp groups effortless and deeply memorable.',
  },
  {
    id: 'demo-2',
    couple: 'Siddharth & Tanvi (Sample)',
    location: 'Pune Heritage Wedding • Demonstration',
    packageUsed: 'Premium Animated Invite',
    quote:
      'The palace arch reveal and gentle shehnai background music brought tears to our grandparents’ eyes before the celebrations even began.',
  },
  {
    id: 'demo-3',
    couple: 'Rohan & Ananya (Sample)',
    location: 'Bengaluru Botanical Engagement • Demonstration',
    packageUsed: 'Starter Suite',
    quote:
      'Clean, modern, and refined—every guest complimented the Google Maps pin and crisp mobile layout. Zero paper waste, 100% elegance.',
  },
];
