export type MehendiCategory =
  | 'All'
  | 'Bridal'
  | 'Feet & Leg'
  | 'Indo-Arabic'
  | 'Portrait'
  | 'Engagement'
  | 'Festive';

export interface MehendiPhoto {
  id: number;
  src: string;
  title: string;
  category: Exclude<MehendiCategory, 'All'>;
  subtitle: string;
  stainNote: string;
  aspect?: 'tall' | 'standard';
}

export interface MehendiVideo {
  id: string;
  src: string;
  poster: string;
  title: string;
  subtitle: string;
  duration: string;
  tag: string;
}

export interface BeautyShowcaseItem {
  id: string;
  src: string;
  title: string;
  category: 'Makeup' | 'Hairstyle' | 'Saree Draping' | 'Workshop';
  description: string;
  highlights: string[];
}

export interface ProductVariant {
  label: string;
  price: number;
  compareAt?: number;
  note: string;
}

export interface ConeProduct {
  id: string;
  name: string;
  subtitle: string;
  badge?: string;
  image: string;
  description: string;
  weight: string;
  ingredients: string[];
  stainTime: string;
  rating: number;
  reviews: number;
  variants: ProductVariant[];
}

export interface ServicePackage {
  id: string;
  category: 'Mehandi' | 'Makeup' | 'Hairstyle' | 'Saree Draping' | 'Workshop';
  title: string;
  priceLabel: string;
  priceNumeric: number;
  duration: string;
  popular?: boolean;
  description: string;
  includes: string[];
}

export interface Testimonial {
  id: number;
  name: string;
  city: string;
  service: string;
  quote: string;
  rating: number;
}

/**
 * Drop your own real photos directly into:
 *   public/images/mehendi/1.png  ...  public/images/mehendi/30.png
 * They will update automatically across the gallery & lightbox!
 */
export const MEHENDI_PHOTOS: MehendiPhoto[] = [
  {
    id: 1,
    src: '/images/mehendi/1.png',
    title: 'Royal Full-Arm Bridal',
    category: 'Bridal',
    subtitle: 'Lotus, peacock & jharokha arches',
    stainNote: 'Triple-sifted Sojat organic paste',
    aspect: 'tall',
  },
  {
    id: 2,
    src: '/images/mehendi/2.png',
    title: 'Bridal Leg & Anklet Art',
    category: 'Feet & Leg',
    subtitle: 'Mandala blooms & payal border work',
    stainNote: 'Deep mahogany 48hr stain',
    aspect: 'standard',
  },
  {
    id: 3,
    src: '/images/mehendi/3.png',
    title: 'Portrait Couple Palms',
    category: 'Portrait',
    subtitle: 'Custom bride & groom silhouettes',
    stainNote: 'Ultra-fine 0.3mm cone tip detailing',
    aspect: 'tall',
  },
  {
    id: 4,
    src: '/images/mehendi/4.png',
    title: 'Flowing Indo-Arabic Backhand',
    category: 'Indo-Arabic',
    subtitle: 'Bold botanical vines & shaded petals',
    stainNote: 'Rich espresso-red bridal finish',
    aspect: 'standard',
  },
  {
    id: 5,
    src: '/images/mehendi/5.png',
    title: 'Minimalist Engagement Mandalas',
    category: 'Engagement',
    subtitle: 'Negative-space lotus & wrist cuffs',
    stainNote: 'Fresh eucalyptus oil aroma',
    aspect: 'standard',
  },
  {
    id: 6,
    src: '/images/mehendi/6.png',
    title: 'Sangeet Mughal Jaali Palm',
    category: 'Bridal',
    subtitle: 'Fine checkered grids & rose clusters',
    stainNote: 'Long-lasting 10–14 day stain',
    aspect: 'tall',
  },
  {
    id: 7,
    src: '/images/mehendi/7.png',
    title: 'Traditional Gajra Bridal Hands',
    category: 'Portrait',
    subtitle: 'Symmetrical heritage peacock motifs',
    stainNote: '100% chemical-free & skin safe',
    aspect: 'standard',
  },
  {
    id: 8,
    src: '/images/mehendi/8.png',
    title: 'Jewellery Haath-Phool Design',
    category: 'Festive',
    subtitle: 'Ornate chained backhand artistry',
    stainNote: 'Ideal for Karwa Chauth & Receptions',
    aspect: 'standard',
  },
  {
    id: 9,
    src: '/images/mehendi/9.png',
    title: 'Royal Alta-Bordered Feet',
    category: 'Feet & Leg',
    subtitle: 'Peacock symphony for bridal steps',
    stainNote: 'Custom tailored to anklet line',
    aspect: 'tall',
  },
  {
    id: 10,
    src: '/images/mehendi/10.png',
    title: 'Custom Storytelling Forearms',
    category: 'Engagement',
    subtitle: 'Baby shower & bespoke floral arcs',
    stainNote: 'Gentle pregnancy-safe organic mix',
    aspect: 'standard',
  },
  {
    id: 11,
    src: '/images/mehendi/11.png',
    title: 'Maharani Elbow-Length Bridal',
    category: 'Bridal',
    subtitle: 'Layered arches, kalash & lotus vines',
    stainNote: 'Deep dark bridal mahogany tone',
    aspect: 'tall',
  },
  {
    id: 12,
    src: '/images/mehendi/12.png',
    title: 'Kundan Payal Feet Symphony',
    category: 'Feet & Leg',
    subtitle: 'Delicate toe rings & mandala insteps',
    stainNote: 'Matched seamlessly to bridal anklets',
    aspect: 'standard',
  },
  {
    id: 13,
    src: '/images/mehendi/13.png',
    title: 'Baraat & Doli Bridal Palms',
    category: 'Portrait',
    subtitle: 'Miniature wedding procession narrative',
    stainNote: 'Precision 0.25mm bridal detailing',
    aspect: 'tall',
  },
  {
    id: 14,
    src: '/images/mehendi/14.png',
    title: 'Gulf Shaded Vine Trail',
    category: 'Indo-Arabic',
    subtitle: 'Bold sweeping rose & leaf contours',
    stainNote: 'Fast-drying aromatic eucalyptus oil',
    aspect: 'standard',
  },
  {
    id: 15,
    src: '/images/mehendi/15.png',
    title: 'Roka Delicate Cuff & Ring',
    category: 'Engagement',
    subtitle: 'Airy minimalist finger filigree',
    stainNote: 'Modern editorial negative space',
    aspect: 'standard',
  },
  {
    id: 16,
    src: '/images/mehendi/16.png',
    title: 'South Indian Temple Bridal',
    category: 'Bridal',
    subtitle: 'Gopuram, lamp & jasmine motifs',
    stainNote: 'Rich 14-day wedding stain guarantee',
    aspect: 'tall',
  },
  {
    id: 17,
    src: '/images/mehendi/17.png',
    title: 'Full Calf Ceremonial Legs',
    category: 'Feet & Leg',
    subtitle: 'Architectural borders & paisley tiers',
    stainNote: 'Symmetrical mirror-matched finish',
    aspect: 'tall',
  },
  {
    id: 18,
    src: '/images/mehendi/18.png',
    title: 'Initials & Wedding Date Palm',
    category: 'Portrait',
    subtitle: 'Hidden couple monogram in floral lace',
    stainNote: 'Personalized for every bride',
    aspect: 'standard',
  },
  {
    id: 19,
    src: '/images/mehendi/19.png',
    title: 'Double-Diagonal Arabic Back',
    category: 'Indo-Arabic',
    subtitle: 'Graceful wrist-to-index cascading vine',
    stainNote: 'Flattering on every hand shape',
    aspect: 'standard',
  },
  {
    id: 20,
    src: '/images/mehendi/20.png',
    title: 'Diwali Lotus & Diya Festive',
    category: 'Festive',
    subtitle: 'Glowing center mandala with lace petals',
    stainNote: 'Quick ceremonial application',
    aspect: 'standard',
  },
  {
    id: 21,
    src: '/images/mehendi/21.png',
    title: 'Heirloom Peacock Forearm',
    category: 'Bridal',
    subtitle: 'Twin regal peacocks & fine jaali mesh',
    stainNote: 'Signature Bright Henna composition',
    aspect: 'tall',
  },
  {
    id: 22,
    src: '/images/mehendi/22.png',
    title: 'Minimal Ankle Bracelet Henna',
    category: 'Feet & Leg',
    subtitle: 'Delicate floral band around ankle bone',
    stainNote: 'Subtle luxury for beach & destination',
    aspect: 'standard',
  },
  {
    id: 23,
    src: '/images/mehendi/23.png',
    title: 'Bride & Groom Portrait Duo',
    category: 'Portrait',
    subtitle: 'Hand-drawn likeness inside royal frame',
    stainNote: 'Custom sketch preview included',
    aspect: 'tall',
  },
  {
    id: 24,
    src: '/images/mehendi/24.png',
    title: 'Velvet Rose Indo-Arabic',
    category: 'Indo-Arabic',
    subtitle: '3D shaded blooms with fine beadwork',
    stainNote: 'High-contrast espresso stain',
    aspect: 'standard',
  },
  {
    id: 25,
    src: '/images/mehendi/25.png',
    title: 'Ring-Ceremony Sheer Mandala',
    category: 'Engagement',
    subtitle: 'Fine concentric sun-burst center',
    stainNote: 'Designed to frame solitaire rings',
    aspect: 'standard',
  },
  {
    id: 26,
    src: '/images/mehendi/26.png',
    title: 'Karwa Chauth Moon & Sieve',
    category: 'Festive',
    subtitle: 'Traditional moonlit portrait storytelling',
    stainNote: 'Pure skin-safe organic cones',
    aspect: 'tall',
  },
  {
    id: 27,
    src: '/images/mehendi/27.png',
    title: 'Brocade Lace Full Backhand',
    category: 'Bridal',
    subtitle: 'Couture Banarasi weave inspiration',
    stainNote: 'Dense royal bridal coverage',
    aspect: 'tall',
  },
  {
    id: 28,
    src: '/images/mehendi/28.png',
    title: 'Eid Crescent & Vine Charm',
    category: 'Festive',
    subtitle: 'Delicate crescent moon with airy vines',
    stainNote: 'Silky smooth clog-free organic flow',
    aspect: 'standard',
  },
  {
    id: 29,
    src: '/images/mehendi/29.png',
    title: 'Bridesmaid Chic Half-Mandala',
    category: 'Engagement',
    subtitle: 'Twin mirrored wrist accents for groups',
    stainNote: 'Group wedding bookings welcome',
    aspect: 'standard',
  },
  {
    id: 30,
    src: '/images/mehendi/30.png',
    title: 'Baby Shower Seemantham Special',
    category: 'Festive',
    subtitle: 'Blessing motifs & cradling blooms',
    stainNote: '100% pregnancy-safe organic blend',
    aspect: 'tall',
  },
];

/**
 * Drop your own real Instagram Reel videos (9:16 vertical MP4) directly into:
 *   public/videos/1.mp4
 *   public/videos/2.mp4
 *   public/videos/3.mp4
 *   public/videos/4.mp4
 * Reels auto-play muted on the page like Instagram; click any reel to watch full-screen WITH SOUND!
 * Until those .mp4 files are dropped in, the site plays smooth vertical Ken Burns previews automatically.
 */
export const MEHENDI_VIDEOS: MehendiVideo[] = [
  {
    id: 'reel-1',
    src: '/videos/1.mp4',
    poster: '/images/mehendi/1.png',
    title: 'Bridal Full-Arm Reel',
    subtitle: 'Watch fine-line detailing & rich dark stain unfold',
    duration: '0:42',
    tag: 'Reel 01 • Bridal',
  },
  {
    id: 'reel-2',
    src: '/videos/2.mp4',
    poster: '/images/mehendi/2.png',
    title: 'Feet & Anklet Art Reel',
    subtitle: 'Silky smooth cone glide & ceremonial footwork',
    duration: '0:36',
    tag: 'Reel 02 • Feet Art',
  },
  {
    id: 'reel-3',
    src: '/videos/3.mp4',
    poster: '/images/mehendi/3.png',
    title: 'Portrait Detailing Reel',
    subtitle: 'Precision bride & groom storytelling live',
    duration: '0:48',
    tag: 'Reel 03 • Portrait',
  },
  {
    id: 'reel-4',
    src: '/videos/4.mp4',
    poster: '/images/cones/collection.png',
    title: 'Organic Cone Pour Reel',
    subtitle: 'Fresh hand-rolled cones & deep mahogany stain reveal',
    duration: '0:30',
    tag: 'Reel 04 • Organic',
  },
];

export const BEAUTY_SHOWCASE: BeautyShowcaseItem[] = [
  {
    id: 'makeup',
    src: '/images/makeup/bridal-makeup.png',
    title: 'HD & Airbrush Bridal Makeup',
    category: 'Makeup',
    description:
      'Luminous, sweat-resistant glass-skin finishes curated specifically for South Indian undertones, silk sarees, and all-day wedding photography.',
    highlights: ['HD & Airbrush Options', 'Luxury International Kit', 'Custom Eye Artistry'],
  },
  {
    id: 'hairstyle',
    src: '/images/makeup/hairstyle.png',
    title: 'Couture Bridal Hairstyles',
    category: 'Hairstyle',
    description:
      'From timeless South Indian floral jadai braids adorned with fresh jasmine gajra to sculptural modern reception buns that stay flawless all night.',
    highlights: ['Fresh Jasmine Floral Work', 'Jadai & Poola Styling', 'Extensions & Volume'],
  },
  {
    id: 'saree',
    src: '/images/makeup/saree-draping.png',
    title: 'Precision Saree Draping',
    category: 'Saree Draping',
    description:
      'Razor-sharp box pleats, tailored pallu pinning, and effortless movement for Kanjeevaram, Banarasi, organza, and double-dupatta bridal ensembles.',
    highlights: ['Pre-Pleating & Ironing', 'Kanjeevaram Specialists', 'Quick Change Support'],
  },
  {
    id: 'workshop',
    src: '/images/makeup/workshop.png',
    title: 'Certified Master Workshops',
    category: 'Workshop',
    description:
      'Hands-on professional training in organic cone rolling, fine bridal detailing, stain science, and bridal makeup artistry for aspiring artists.',
    highlights: ['Official Completion Certificate', 'Organic Recipe Mastery', 'Live Model Practice'],
  },
];

export const CONE_PRODUCTS: ConeProduct[] = [
  {
    id: 'signature-organic-cones',
    name: 'Signature Organic Henna Cones',
    subtitle: 'Hand-rolled fresh daily • Ultra-fine 0.3mm tip',
    badge: 'Bestseller',
    image: '/images/cones/collection.png',
    description:
      'Triple-sifted Sojat Rajasthan henna infused with pure steam-distilled eucalyptus & clove essential oils. Silky smooth glide, zero chemicals, zero PPD, and a deep mahogany stain.',
    weight: '22g – 25g per cone',
    ingredients: ['Sojat Triple-Sifted Henna', 'Pure Eucalyptus Oil', 'Clove Bud Essence', 'Organic Cane Sugar'],
    stainTime: 'Darkens in 24–48 hrs',
    rating: 4.9,
    reviews: 318,
    variants: [
      { label: 'Single Cone', price: 85, note: 'Trial / touch-up' },
      { label: 'Pack of 5', price: 390, compareAt: 425, note: 'Save ₹35' },
      { label: 'Pack of 10', price: 749, compareAt: 850, note: 'Most Popular' },
    ],
  },
  {
    id: 'royal-bridal-kit',
    name: 'Royal Bridal Cone Gift Box',
    subtitle: 'Complete wedding ceremony luxury kit',
    badge: 'Bridal Edition',
    image: '/images/cones/bridal-kit.png',
    description:
      'Our heirloom matte-black & gold gift box crafted for brides and gifting. Includes fresh bridal cones, eucalyptus-clove sealant oil, stain-locking balm, and an aftercare guide card.',
    weight: '10 Cones + 2 Care Essentials',
    ingredients: ['10 Bridal Grade Cones', '15ml Sealant Oil', 'Golden Aftercare Balm', 'Silk Care Card'],
    stainTime: 'Deep espresso 14-day stain',
    rating: 5.0,
    reviews: 142,
    variants: [
      { label: 'Classic Bridal Kit', price: 1199, compareAt: 1399, note: '10 cones + oil + balm' },
      { label: 'Grand Trousseau Box', price: 1899, compareAt: 2299, note: '16 cones + full aftercare' },
    ],
  },
  {
    id: 'aftercare-elixir-set',
    name: 'Stain-Lock Oil & Aftercare Balm',
    subtitle: 'Botanical eucalyptus-clove enhancer duo',
    badge: 'Artist Secret',
    image: '/images/cones/aftercare.png',
    description:
      'Formulated in our Kolar studio to lock moisture, protect your henna overnight, and intensify stain depth naturally without any harsh dyes or synthetic fragrances.',
    weight: '15ml Oil + 20g Balm',
    ingredients: ['Cold-Pressed Sesame Oil', 'Pure Clove Essential Oil', 'Beeswax & Shea Butter', 'Vitamin E'],
    stainTime: 'Boosts stain darkness 2×',
    rating: 4.9,
    reviews: 184,
    variants: [
      { label: 'Aftercare Balm (20g)', price: 249, note: 'Protective gloss seal' },
      { label: 'Essential Oil Dropper (15ml)', price: 299, note: 'Deepens color overnight' },
      { label: 'Complete Care Duo', price: 499, compareAt: 548, note: 'Save ₹49' },
    ],
  },
  {
    id: 'fresh-sojat-powder',
    name: 'Pure Sojat Henna Powder & DIY Pack',
    subtitle: 'Fresh-crop micro-sifted body art quality',
    badge: '100% Pure',
    image: '/images/cones/ingredients.png',
    description:
      'High-lawsone triple cloth-sifted Rajasthan henna powder curated for professional artists, workshop students, and anyone mixing fresh organic paste at home.',
    weight: '100g / 250g / 500g',
    ingredients: ['100% Single-Origin Sojat Leaf', 'High Lawsone Content', 'Zero Sand or Fillers', 'Lab Tested Purity'],
    stainTime: 'Rich maroon yield',
    rating: 4.8,
    reviews: 96,
    variants: [
      { label: '100g Artist Pouch', price: 220, note: 'Makes ~10 cones' },
      { label: '250g Studio Pack', price: 499, compareAt: 550, note: 'Makes ~25 cones' },
      { label: '500g Workshop Tin', price: 899, compareAt: 1050, note: 'Makes ~50 cones' },
    ],
  },
];

export const SERVICE_PACKAGES: ServicePackage[] = [
  {
    id: 'bridal-mehandi-royal',
    category: 'Mehandi',
    title: 'Royal Signature Bridal Mehandi',
    priceLabel: '₹6,500 – ₹12,000',
    priceNumeric: 6500,
    duration: '5–7 Hours',
    popular: true,
    description: 'Intricate full-arm (elbow) and knee/calf bridal storytelling with custom portraits, lotus jaali & peacock detailing.',
    includes: [
      '100% fresh homemade organic cones',
      'Custom bride/groom motif & date',
      'Complimentary aftercare sealant oil',
      'Available across Kolar & Bangalore',
    ],
  },
  {
    id: 'bridal-mehandi-classic',
    category: 'Mehandi',
    title: 'Classic Bridal Hands & Feet',
    priceLabel: '₹4,500',
    priceNumeric: 4500,
    duration: '3–4 Hours',
    description: 'Balanced traditional & Indo-Arabic coverage up to mid-forearm and ankles for timeless bridal elegance.',
    includes: [
      'Both hands front & back',
      'Matching ankle-length bridal feet',
      'Organic high-stain henna paste',
      'Aftercare instructions & wrap',
    ],
  },
  {
    id: 'non-bridal-mehandi',
    category: 'Mehandi',
    title: 'Sangeet / Guest / Festive Mehandi',
    priceLabel: 'From ₹400 / hand',
    priceNumeric: 400,
    duration: '20–45 Mins',
    description: 'Curated Arabic, jewellery, minimalist mandala, or festive designs for family, bridesmaids, Karwa Chauth & baby showers.',
    includes: [
      'Arabic, Indo-Arabic or Minimalist',
      'Group discounts for 8+ guests',
      'Quick-drying aromatic organic cones',
      'Home venue service available',
    ],
  },
  {
    id: 'bridal-hd-makeup',
    category: 'Makeup',
    title: 'Signature HD Bridal Makeup',
    priceLabel: '₹12,000',
    priceNumeric: 12000,
    duration: '3 Hours',
    popular: true,
    description: 'Camera-ready luminous HD bridal look complete with couture hairstyle, fresh floral setting, and luxury saree draping.',
    includes: [
      'Skin prep & HD waterproof base',
      'Custom bridal hairstyle + gajra setting',
      'Precision Kanjeevaram saree draping',
      'Lashes, lens & jewelry pinning',
    ],
  },
  {
    id: 'airbrush-makeup',
    category: 'Makeup',
    title: 'Luxury Airbrush Bridal Suite',
    priceLabel: '₹18,000',
    priceNumeric: 18000,
    duration: '3.5 Hours',
    description: 'Ultra-lightweight silicon airbrush perfection engineered for 16-hour celebrations, HD cinema lenses, and outdoor weddings.',
    includes: [
      'Full airbrush base & body shimmer',
      'Designer floral bun / jadai braiding',
      'Pre-pleated silk saree draping',
      'Complimentary mini touch-up kit',
    ],
  },
  {
    id: 'party-makeup',
    category: 'Makeup',
    title: 'Engagement / Reception / Party Glam',
    priceLabel: '₹4,500',
    priceNumeric: 4500,
    duration: '1.5 Hours',
    description: 'Soft glam, glowing editorial, or traditional silk elegance tailored to bridesmaids, mothers, and evening receptions.',
    includes: [
      'Long-wear radiant skin finish',
      'Hairstyling (curls / sleek bun)',
      'Saree or dupatta draping included',
      'Premium smudge-proof products',
    ],
  },
  {
    id: 'hairstyle-bridal',
    category: 'Hairstyle',
    title: 'Couture Hairstyle & Floral Jadai',
    priceLabel: '₹2,500',
    priceNumeric: 2500,
    duration: '1–1.5 Hours',
    description: 'Sculptural low buns, South Indian poola jadai braids, Hollywood waves, or customized temple jewelry hair setting.',
    includes: [
      'Heat protection & texture prep',
      'Fresh flower / gajra pinning',
      'Extensions placement (on request)',
      'All-night hold guarantee',
    ],
  },
  {
    id: 'saree-draping',
    category: 'Saree Draping',
    title: 'Box-Pleat Saree Draping & Ironing',
    priceLabel: '₹800',
    priceNumeric: 800,
    duration: '30–45 Mins',
    description: 'Architectural pre-pleating and razor-sharp silhouette draping for bridal silks, organza, tissue, and Kanjeevaram sarees.',
    includes: [
      'Advance box-pleat folding',
      'Secure invisible pinning',
      'Flattering pallu & waist fall',
      'Available at venue or drop-off',
    ],
  },
  {
    id: 'workshop-master',
    category: 'Workshop',
    title: 'Certified Organic Henna & Bridal Workshop',
    priceLabel: '₹4,999',
    priceNumeric: 4999,
    duration: '3 Days Intensive',
    popular: true,
    description: 'Master cone rolling, organic paste chemistry, fine bridal motifs, stain science, client pricing & Instagram portfolio growth.',
    includes: [
      'Signed Bright Henna Certificate',
      'Starter kit with organic powder & oils',
      'Live bridal hands practice guidance',
      'Lifetime WhatsApp mentor support',
    ],
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    name: 'Aishwarya Reddy',
    city: 'Kolar',
    service: 'Royal Bridal Mehandi & Makeup',
    quote:
      'Every single bride asks who did my stain! The organic cones smelled divine and turned deep dark maroon by morning. My HD makeup and jasmine bun stayed flawless through the entire wedding.',
    rating: 5,
  },
  {
    id: 2,
    name: 'Sneha Kulkarni',
    city: 'Indiranagar, Bangalore',
    service: 'Bridal Cone Gift Box',
    quote:
      'Ordered 2 boxes of Bright Henna handmade cones to Bangalore — packed like luxury perfume! Smooth silky flow with zero clogging and the darkest natural stain I have ever seen.',
    rating: 5,
  },
  {
    id: 3,
    name: 'Divya Gowda',
    city: 'Bangalore',
    service: 'Certified Mehandi Workshop',
    quote:
      'Joining her workshop transformed my career. She teaches the exact organic paste recipe, tip tension, and fine bridal composition with so much patience and warmth.',
    rating: 5,
  },
  {
    id: 4,
    name: 'Priya Venkatesh',
    city: 'Malur, Kolar',
    service: 'Saree Draping & Reception Look',
    quote:
      'My Kanjeevaram pleats looked tailored onto my body! Punctual, calm, super professional, and genuinely makes you feel like royalty on your biggest day.',
    rating: 5,
  },
];
