export type BudgetId =
  | 'under-10k'
  | '10k-25k'
  | '25k-50k'
  | '50k-75k'
  | '75k-100k';

export type WatchStyle =
  | 'Classic'
  | 'Minimal'
  | 'Sport'
  | 'Fashion'
  | 'Contemporary';

export type OccasionId =
  | 'Everyday wear'
  | 'Office and business'
  | 'Special occasions'
  | 'Sports and outdoor'
  | 'Gifting';

export type ContactMethod = 'WhatsApp' | 'Phone Call' | 'Video Call';

export type AvailabilityStatus = 'Available at Ethos' | 'Currently unavailable';

export interface Watch {
  id: string;
  brand: string;
  model: string;
  reference: string;
  price: number;
  style: WatchStyle;
  occasion: OccasionId[];
  movement: string;
  calibre: string;
  caseMaterial: string;
  caseDiameter: string;
  crystal: string;
  dialColour: string;
  strapType: string;
  waterResistance: string;
  warranty: string;
  shortWarranty: string;
  availability: AvailabilityStatus;
  image: string;
  description: string;
  highlights: string[];
}

export interface BudgetOption {
  id: BudgetId;
  label: string;
  desc: string;
  min: number;
  max: number;
}

export interface StyleOption {
  id: WatchStyle;
  label: string;
  sub: string;
  image: string;
}

export interface OccasionOption {
  id: OccasionId;
  label: string;
  desc: string;
}

export interface UserPreferences {
  budget: BudgetId;
  styles: WatchStyle[];
  occasions: OccasionId[];
}

export interface ScoredWatch extends Watch {
  score: number;
  isExact: boolean;
  budgetMatch: boolean;
  styleMatch: boolean;
  occasionMatch: boolean;
}

export interface AssistanceRequest {
  id: string;
  name: string;
  mobile: string;
  contact: ContactMethod;
  store: string;
  watchIds: string[];
  preferences: UserPreferences;
  status: 'Submitted';
  createdAt: string;
}

export const HERO_IMAGE = '/src/assets/images/hero_watch_1798048191819.jpg';

const IMG_CLASSIC = '/src/assets/images/watch_classic_dress_1798048192820.jpg';
const IMG_CONTEMPORARY = '/src/assets/images/watch_contemporary_steel_1798048197585.jpg';
const IMG_SPORT = '/src/assets/images/watch_sport_field_1798048198933.jpg';
const IMG_MINIMAL = '/src/assets/images/watch_minimal_slim_1798048194163.jpg';
const IMG_FASHION = '/src/assets/images/watch_fashion_rosegold_1798048195220.jpg';

export const BUDGET_OPTIONS: BudgetOption[] = [
  {
    id: 'under-10k',
    label: 'Under ₹10,000',
    desc: 'Reliable everyday quartz and digital icons',
    min: 0,
    max: 10000,
  },
  {
    id: '10k-25k',
    label: '₹10,000 – ₹25,000',
    desc: 'Refined fashion and Eco-Drive essentials',
    min: 10000,
    max: 25000,
  },
  {
    id: '25k-50k',
    label: '₹25,000 – ₹50,000',
    desc: 'Japanese automatics and Swiss quartz',
    min: 25000,
    max: 50000,
  },
  {
    id: '50k-75k',
    label: '₹50,000 – ₹75,000',
    desc: 'Swiss mechanical and sapphire editions',
    min: 50000,
    max: 75000,
  },
  {
    id: '75k-100k',
    label: '₹75,000 – ₹1,00,000',
    desc: 'Collector-grade Swiss and heritage pieces',
    min: 75000,
    max: 100000,
  },
];

export const STYLE_OPTIONS: StyleOption[] = [
  {
    id: 'Classic',
    label: 'Classic',
    sub: 'Leather and sunburst dials',
    image: IMG_CLASSIC,
  },
  {
    id: 'Minimal',
    label: 'Minimal',
    sub: 'Clean dials and slim cases',
    image: IMG_MINIMAL,
  },
  {
    id: 'Sport',
    label: 'Sport',
    sub: 'Chronographs and divers',
    image: IMG_SPORT,
  },
  {
    id: 'Fashion',
    label: 'Fashion',
    sub: 'Warm metals and statement',
    image: IMG_FASHION,
  },
  {
    id: 'Contemporary',
    label: 'Contemporary',
    sub: 'Integrated steel and bold dials',
    image: IMG_CONTEMPORARY,
  },
];

export const OCCASION_OPTIONS: OccasionOption[] = [
  {
    id: 'Everyday wear',
    label: 'Everyday wear',
    desc: 'Versatile comfort for daily routines',
  },
  {
    id: 'Office and business',
    label: 'Office and business',
    desc: 'Polished dials that slip cleanly under a cuff',
  },
  {
    id: 'Special occasions',
    label: 'Special occasions',
    desc: 'Festive evenings, weddings, and milestones',
  },
  {
    id: 'Sports and outdoor',
    label: 'Sports and outdoor',
    desc: '100m+ water resistance and durable cases',
  },
  {
    id: 'Gifting',
    label: 'Gifting',
    desc: 'Enduring icons with broad appeal',
  },
];

export const STORE_OPTIONS: string[] = [
  'Online Ethos Specialist (Fastest)',
  'Ethos Boutique — Mumbai (Palladium)',
  'Ethos Boutique — Delhi (Select Citywalk)',
  'Ethos Boutique — Bengaluru (UB City)',
  'Ethos Boutique — Hyderabad (Inorbit)',
];

export const CONTACT_METHODS: ContactMethod[] = [
  'WhatsApp',
  'Phone Call',
  'Video Call',
];

export const WATCH_CATALOGUE: Watch[] = [
  {
    id: 'seiko-presage-srpb43',
    brand: 'Seiko',
    model: 'Presage Cocktail Time',
    reference: 'SRPB43J1',
    price: 42000,
    style: 'Classic',
    occasion: ['Office and business', 'Special occasions', 'Gifting'],
    movement: 'Automatic',
    calibre: 'Seiko Calibre 4R35 (41-hr reserve)',
    caseMaterial: 'Stainless Steel',
    caseDiameter: '40.5 mm',
    crystal: 'Box-Shaped Hardlex',
    dialColour: 'Ice Blue Sunburst',
    strapType: 'Dark Espresso Calfskin Leather',
    waterResistance: '50m',
    warranty: '2-Year Official Seiko India Warranty via Ethos',
    shortWarranty: '2-Year Seiko India',
    availability: 'Available at Ethos',
    image: IMG_CLASSIC,
    description:
      'Inspired by Japanese cocktail culture, the Presage Cocktail Time pairs a seven-layer ice-blue sunburst dial with an exhibition caseback and a dependable 41-hour power reserve.',
    highlights: [
      'Hand-finished seven-layer glossy sunburst dial',
      'See-through screw caseback revealing the gilt rotor',
      'Manual winding capability with stop-seconds hacking',
    ],
  },
  {
    id: 'tissot-prx-p80',
    brand: 'Tissot',
    model: 'PRX Powermatic 80',
    reference: 'T137.407.11.041.00',
    price: 64500,
    style: 'Contemporary',
    occasion: ['Office and business', 'Everyday wear', 'Special occasions'],
    movement: 'Swiss Automatic',
    calibre: 'Powermatic 80.111 (80-hr reserve)',
    caseMaterial: '316L Stainless Steel',
    caseDiameter: '40 mm',
    crystal: 'Scratch-Resistant Sapphire',
    dialColour: 'Deep Navy Tapisserie',
    strapType: 'Integrated Brushed Steel Bracelet',
    waterResistance: '100m',
    warranty: '2-Year International Tissot Warranty via Ethos',
    shortWarranty: '2-Year International',
    availability: 'Available at Ethos',
    image: IMG_CONTEMPORARY,
    description:
      'A modern reinterpretation of a 1978 icon featuring a sculpted tonneau case, scratch-resistant sapphire crystal, and the Nivachron-equipped Powermatic 80 automatic movement.',
    highlights: [
      'Anti-magnetic Nivachron balance spring',
      'Quick-release interchangeable steel bracelet',
      'Raised waffle tapisserie dial catching shifting light',
    ],
  },
  {
    id: 'citizen-ecodrive-bm8180',
    brand: 'Citizen',
    model: 'Eco-Drive Field Garrison',
    reference: 'BM8180-03E',
    price: 22900,
    style: 'Sport',
    occasion: ['Everyday wear', 'Sports and outdoor'],
    movement: 'Eco-Drive Solar',
    calibre: 'Citizen Calibre E101',
    caseMaterial: 'Super Titanium',
    caseDiameter: '37 mm',
    crystal: 'Mineral Crystal',
    dialColour: 'Matte Charcoal',
    strapType: 'Saddle Leather',
    waterResistance: '100m',
    warranty: '3-Year Citizen India Warranty via Ethos',
    shortWarranty: '3-Year Citizen India',
    availability: 'Available at Ethos',
    image: IMG_SPORT,
    description:
      'Powered effortlessly by any natural or artificial light source, this featherweight Super Titanium field timepiece eliminates battery changes for years of daily reliability.',
    highlights: [
      'Six-month power reserve on a full light charge',
      'Luminous Arabic numerals for low-light legibility',
      'Day-date window framed neatly at three o’clock',
    ],
  },
  {
    id: 'casio-edifice-efr',
    brand: 'Casio',
    model: 'Edifice Sapphire Chrono',
    reference: 'EFR-S567D-1AV',
    price: 14995,
    style: 'Sport',
    occasion: ['Everyday wear', 'Sports and outdoor', 'Office and business'],
    movement: 'Quartz Chronograph',
    calibre: 'Casio Module 5578',
    caseMaterial: 'Stainless Steel',
    caseDiameter: '45.6 mm',
    crystal: 'Flat Sapphire Crystal',
    dialColour: 'Obsidian Black',
    strapType: 'Steel Bracelet',
    waterResistance: '100m',
    warranty: '2-Year Casio India Warranty via Ethos',
    shortWarranty: '2-Year Casio India',
    availability: 'Available at Ethos',
    image: IMG_SPORT,
    description:
      'Engineered for precision timing with an exceptionally slim 9.5 mm bezel profile, pairing crisp chronograph subdials with a flat sapphire crystal built for everyday resilience.',
    highlights: [
      'Slim 9.5 mm case height suited for cuffs or casual wear',
      '1-second stopwatch measuring up to 29 minutes 59 seconds',
      'Solid stainless steel bracelet with one-touch 3-fold clasp',
    ],
  },
  {
    id: 'titan-edge-ceramic',
    brand: 'Titan',
    model: 'Edge Ceramic Ultra-Slim',
    reference: '1696QC01',
    price: 28995,
    style: 'Minimal',
    occasion: ['Office and business', 'Special occasions', 'Gifting'],
    movement: 'Ultra-Slim Quartz',
    calibre: 'Titan In-House Calibre T9081',
    caseMaterial: 'Black Ceramic',
    caseDiameter: '40 mm',
    crystal: 'Sapphire Crystal',
    dialColour: 'Matte Black',
    strapType: 'Ceramic Bracelet',
    waterResistance: '30m',
    warranty: '2-Year Titan Official Warranty via Ethos',
    shortWarranty: '2-Year Titan Official',
    availability: 'Available at Ethos',
    image: IMG_MINIMAL,
    description:
      'Celebrated for architectural minimalism, the Edge Ceramic unites a wafer-thin 4.4 mm profile with high-hardness matte black ceramic and warm bronze-toned baton hands.',
    highlights: [
      'Among the slimmest ceramic quartz timepieces produced',
      'Scratch-resistant satin ceramic case and integrated links',
      'Butterfly deployant clasp sitting flush on the wrist',
    ],
  },
  {
    id: 'fossil-heritage-auto',
    brand: 'Fossil',
    model: 'Heritage Automatic',
    reference: 'ME3224',
    price: 19995,
    style: 'Classic',
    occasion: ['Everyday wear', 'Gifting'],
    movement: 'Automatic',
    calibre: 'Japanese Mechanical Automatic',
    caseMaterial: 'Brushed Steel',
    caseDiameter: '43 mm',
    crystal: 'Domed Mineral Crystal',
    dialColour: 'Warm Ivory',
    strapType: 'Cognac Leather',
    waterResistance: '50m',
    warranty: '2-Year Fossil India Warranty via Ethos',
    shortWarranty: '2-Year Fossil India',
    availability: 'Available at Ethos',
    image: IMG_CLASSIC,
    description:
      'A mid-century inspired mechanical watch combining clean brushed geometry, warm ivory dial depth, and vegetable-tanned leather that develops a rich patina over time.',
    highlights: [
      'Self-winding mechanical movement with open exhibition back',
      'Double-domed crystal softening glare at any angle',
      'Quick-release spring bars for effortless strap swaps',
    ],
  },
  {
    id: 'tissot-gentleman-q',
    brand: 'Tissot',
    model: 'Gentleman Quartz',
    reference: 'T127.410.16.031.01',
    price: 37500,
    style: 'Classic',
    occasion: ['Office and business', 'Special occasions', 'Gifting'],
    movement: 'Swiss Quartz',
    calibre: 'ETA F06.115 with EOL',
    caseMaterial: '316L Stainless Steel',
    caseDiameter: '40 mm',
    crystal: 'Domed Sapphire Crystal',
    dialColour: 'Silver Sunburst',
    strapType: 'Brown Alligator-Grain Leather',
    waterResistance: '100m',
    warranty: '2-Year International Tissot Warranty via Ethos',
    shortWarranty: '2-Year International',
    availability: 'Available at Ethos',
    image: IMG_CLASSIC,
    description:
      'Balanced, understated, and unmistakably Swiss, the Tissot Gentleman transitions seamlessly from boardroom tailoring to relaxed weekends with 100-metre water resistance.',
    highlights: [
      'Crosshair silver sunburst dial with applied indices',
      'End-of-life battery indicator on the sweeping seconds hand',
      'Super-LumiNova hands framed inside a polished bezel',
    ],
  },
  {
    id: 'timex-marlin-bauhaus',
    brand: 'Timex',
    model: 'Marlin Milanese',
    reference: 'TW2U19600',
    price: 9495,
    style: 'Minimal',
    occasion: ['Everyday wear', 'Office and business', 'Gifting'],
    movement: 'Quartz',
    calibre: 'Precision Analog Quartz',
    caseMaterial: 'Polished Steel',
    caseDiameter: '38 mm',
    crystal: 'Domed Acrylic',
    dialColour: 'Crisp White',
    strapType: 'Steel Mesh',
    waterResistance: '30m',
    warranty: '1-Year Timex India Warranty via Ethos',
    shortWarranty: '1-Year Timex India',
    availability: 'Available at Ethos',
    image: IMG_MINIMAL,
    description:
      'Drawing directly from 1960s mid-century proportions, the Marlin Milanese pairs refined minimalist markers with a supple woven mesh bracelet at an accessible entry point.',
    highlights: [
      'Classic 38 mm unisex case proportion',
      'Adjustable woven stainless steel Milanese bracelet',
      'Clean no-date symmetry honoring vintage dress pieces',
    ],
  },
  {
    id: 'seiko-prospex-diver',
    brand: 'Seiko',
    model: 'Prospex Solar Diver',
    reference: 'SNE573P1',
    price: 54000,
    style: 'Sport',
    occasion: ['Sports and outdoor', 'Everyday wear'],
    movement: 'Solar Quartz',
    calibre: 'Seiko Calibre V147 (10-mo reserve)',
    caseMaterial: 'Stainless Steel',
    caseDiameter: '38.5 mm',
    crystal: 'Sapphire Crystal',
    dialColour: 'Deep Black',
    strapType: 'Brushed Steel Bracelet',
    waterResistance: '200m',
    warranty: '2-Year Official Seiko India Warranty via Ethos',
    shortWarranty: '2-Year Seiko India',
    availability: 'Available at Ethos',
    image: IMG_SPORT,
    description:
      'ISO-certified to 200 metres in a remarkably wearable 38.5 mm diver silhouette, combining solar independence, LumiBrite illumination, and a sapphire crystal.',
    highlights: [
      'Unidirectional rotating diver bezel with crisp detents',
      'Screw-down crown and caseback rated for 200m depth',
      'Up to 10 months of runtime when fully charged',
    ],
  },
  {
    id: 'michael-kors-lexington',
    brand: 'Michael Kors',
    model: 'Lexington Rose Gold',
    reference: 'MK8286',
    price: 21500,
    style: 'Fashion',
    occasion: ['Special occasions', 'Gifting', 'Office and business'],
    movement: 'Quartz',
    calibre: 'Japanese 3-Hand Date Quartz',
    caseMaterial: 'Rose Gold-Tone Steel',
    caseDiameter: '42 mm',
    crystal: 'Mineral Crystal',
    dialColour: 'Champagne',
    strapType: 'Rose Gold-Tone Bracelet',
    waterResistance: '50m',
    warranty: '2-Year Official Brand Warranty via Ethos',
    shortWarranty: '2-Year Brand Official',
    availability: 'Available at Ethos',
    image: IMG_FASHION,
    description:
      'Warm rose gold-tone finishing meets a sculpted fluted bezel and luminous champagne dial—a confident centerpiece for festive evenings and celebratory gifting.',
    highlights: [
      'Beveled fluted bezel reflecting warm evening lighting',
      'Alternating brushed and polished multi-link bracelet',
      'Magnified date aperture for effortless legibility',
    ],
  },
  {
    id: 'tissot-prx-green',
    brand: 'Tissot',
    model: 'PRX Green Automatic',
    reference: 'T137.407.11.091.00',
    price: 82500,
    style: 'Contemporary',
    occasion: ['Special occasions', 'Office and business', 'Everyday wear'],
    movement: 'Swiss Automatic',
    calibre: 'Powermatic 80.111 (80-hr reserve)',
    caseMaterial: '316L Stainless Steel',
    caseDiameter: '40 mm',
    crystal: 'Sapphire Crystal (AR Coating)',
    dialColour: 'Emerald Sunray',
    strapType: 'Integrated Steel Bracelet',
    waterResistance: '100m',
    warranty: '2-Year International Tissot Warranty via Ethos',
    shortWarranty: '2-Year International',
    availability: 'Available at Ethos',
    image: IMG_CONTEMPORARY,
    description:
      'A collector favorite in the under-₹1,00,000 bracket, pairing Tissot’s iconic integrated steel architecture with an emerald-toned dial and 80 hours of Swiss autonomy.',
    highlights: [
      '80-hour weekend-proof Swiss mechanical power reserve',
      'Anti-reflective sapphire crystal over raised tapisserie grid',
      'Slim 10.9 mm case profile hugging the wrist effortlessly',
    ],
  },
  {
    id: 'citizen-tsuyosa-blue',
    brand: 'Citizen',
    model: 'Tsuyosa Automatic',
    reference: 'NJ0150-81L',
    price: 36900,
    style: 'Contemporary',
    occasion: ['Everyday wear', 'Office and business', 'Gifting'],
    movement: 'Automatic',
    calibre: 'Citizen Calibre 8210 (40-hr reserve)',
    caseMaterial: 'Stainless Steel',
    caseDiameter: '40 mm',
    crystal: 'Sapphire Crystal',
    dialColour: 'Navy Blue',
    strapType: 'Integrated Steel Bracelet',
    waterResistance: '50m',
    warranty: '3-Year Citizen India Warranty via Ethos',
    shortWarranty: '3-Year Citizen India',
    availability: 'Currently unavailable',
    image: HERO_IMAGE,
    description:
      'Renowned for its vibrant navy sunray dial and rounded integrated links, the Tsuyosa Automatic brings refined daily mechanical charm to an approachable price tier.',
    highlights: [
      'Recessed crown positioned seamlessly at four o’clock',
      'Flat sapphire crystal with magnified date cyclops',
      'High demand — currently awaiting boutique restock',
    ],
  },
];

export const DEFAULT_PREFERENCES: UserPreferences = {
  budget: '25k-50k',
  styles: ['Classic', 'Contemporary'],
  occasions: ['Office and business', 'Everyday wear'],
};

export function formatINR(amount: number): string {
  return '₹' + amount.toLocaleString('en-IN');
}

export function getBudgetOption(id: BudgetId): BudgetOption {
  return BUDGET_OPTIONS.find((b) => b.id === id) ?? BUDGET_OPTIONS[2];
}

export function scoreWatches(
  catalogue: Watch[],
  prefs: UserPreferences,
  includeUnavailable = false
): ScoredWatch[] {
  const budgetOpt = getBudgetOption(prefs.budget);

  return catalogue
    .filter((w) => includeUnavailable || w.availability === 'Available at Ethos')
    .map((w) => {
      const budgetMatch = w.price >= budgetOpt.min && w.price <= budgetOpt.max;
      const styleMatch = prefs.styles.includes(w.style);
      const occasionMatch = w.occasion.some((oc) => prefs.occasions.includes(oc));

      let score = 0;
      if (budgetMatch) score += 40;
      if (styleMatch) score += 35;
      if (occasionMatch) score += 25;

      return {
        ...w,
        score,
        isExact: budgetMatch && styleMatch && occasionMatch,
        budgetMatch,
        styleMatch,
        occasionMatch,
      };
    })
    .sort((a, b) => b.score - a.score || a.price - b.price);
}

export function generateRequestReference(): string {
  const digits = Math.floor(100000 + Math.random() * 900000);
  return `HS-ETH-${digits}`;
}
