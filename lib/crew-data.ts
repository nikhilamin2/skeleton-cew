export type PerformanceCategory =
  | 'All'
  | 'Tron Dance'
  | 'LED Dance'
  | 'Robotic Dance'
  | 'Group Dance'
  | 'Special Events';

export type NeonAccent = 'blue' | 'green' | 'red' | 'gold' | 'purple';

export interface PerformanceItem {
  id: string;
  category: Exclude<PerformanceCategory, 'All'>;
  title: string;
  tagline: string;
  description: string;
  duration: string;
  castSize: string;
  accent: NeonAccent;
  imageKey: 'tron' | 'led' | 'robotic' | 'group' | 'arena' | 'crew';
  /**
   * Replace `null` with a real YouTube/Vimeo embed URL or MP4 URL when ready.
   * Example: 'https://www.youtube.com/embed/YOUR_VIDEO_ID'
   */
  videoUrl: string | null;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  aspect: 'wide' | 'tall' | 'standard';
  imageKey: 'tron' | 'led' | 'robotic' | 'group' | 'arena' | 'crew';
  caption: string;
}

export interface WhyChooseItem {
  id: string;
  index: string;
  title: string;
  description: string;
  accent: NeonAccent;
  iconName: 'trophy' | 'sparkles' | 'users' | 'cpu' | 'stage' | 'zap';
}

export interface SocialChannel {
  id: 'whatsapp' | 'instagram' | 'youtube' | 'facebook';
  label: string;
  handlePlaceholder: string;
  /**
   * Replace `null` with your official social/WhatsApp URL when ready.
   */
  url: string | null;
}

export const BRAND_CONFIG = {
  name: 'Skeleton Dance Crew',
  shortName: 'SKELETON',
  tagline: 'Beyond Your Imagination',
  supportingHeadline: "We Don't Just Dance. We Create Experiences.",
  achievementTop: "INDIA'S GOT TALENT",
  achievementBottom: 'SEMI-FINALISTS',
  contactPlaceholders: {
    bookingEmail: 'booking@skeletondancecrew.example',
    phone: '+91 00000 00000 (Management Placeholder)',
    baseLocation: 'Mumbai & Pan-India / International Touring',
  },
} as const;

export const PERFORMANCE_CATEGORIES: PerformanceCategory[] = [
  'All',
  'Tron Dance',
  'LED Dance',
  'Robotic Dance',
  'Group Dance',
  'Special Events',
];

export const PERFORMANCES: PerformanceItem[] = [
  {
    id: 'tron-dance',
    category: 'Tron Dance',
    title: 'Tron Skeleton Illusion',
    tagline: 'Signature Glow Production',
    description:
      'Synchronized blacklight skeletal suits pulsing in neon blue, electric green, and crimson—engineered to turn pitch-black stages into living optical geometry.',
    duration: '6–10 Mins',
    castSize: '6–12 Performers',
    accent: 'blue',
    imageKey: 'tron',
    videoUrl: null,
  },
  {
    id: 'led-dance',
    category: 'LED Dance',
    title: 'Programmable LED Matrix',
    tagline: 'DMX-Synced Light Choreography',
    description:
      'Custom wearable pixel-mapped LED armor choreographed frame-by-frame to cinematic basslines, laser cues, and brand reveal moments.',
    duration: '5–8 Mins',
    castSize: '5–10 Performers',
    accent: 'gold',
    imageKey: 'led',
    videoUrl: null,
  },
  {
    id: 'robotic-dance',
    category: 'Robotic Dance',
    title: 'Cybernetic Isolation',
    tagline: 'Precision Illusion & Tutting',
    description:
      'Razor-sharp mechanical freezes, micro-isolations, and surreal slow-motion robotics designed to blur the line between human movement and machine.',
    duration: '4–7 Mins',
    castSize: '2–6 Performers',
    accent: 'red',
    imageKey: 'robotic',
    videoUrl: null,
  },
  {
    id: 'group-dance',
    category: 'Group Dance',
    title: 'Vanguard Formation',
    tagline: 'High-Impact Arena Crew Act',
    description:
      'Explosive unison formations fusing urban street choreography, acrobatics, and theatrical storytelling built for stadium and broadcast cameras.',
    duration: '6–12 Mins',
    castSize: '8–16 Performers',
    accent: 'green',
    imageKey: 'group',
    videoUrl: null,
  },
  {
    id: 'special-events',
    category: 'Special Events',
    title: 'Bespoke Brand & Gala Showcase',
    tagline: 'Custom Concept Productions',
    description:
      'Tailor-made opening acts, product unveilings, and luxury gala centerpieces integrating custom music edits, logo light reveals, and stage direction.',
    duration: 'Custom Runtime',
    castSize: '4–16 Performers',
    accent: 'purple',
    imageKey: 'arena',
    videoUrl: null,
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Tri-Color Skeleton Act',
    category: 'Tron Dance',
    aspect: 'wide',
    imageKey: 'tron',
    caption: 'Signature neon blue, electric green, and red skeleton light suits in full synchronized formation.',
  },
  {
    id: 'gal-2',
    title: 'National Broadcast Stage',
    category: 'Arena Production',
    aspect: 'standard',
    imageKey: 'arena',
    caption: 'High-scale television finale staging with overhead gold beams and panoramic audience framing.',
  },
  {
    id: 'gal-3',
    title: 'Kinetic LED Armor',
    category: 'LED Dance',
    aspect: 'tall',
    imageKey: 'led',
    caption: 'Programmable geometric light suits capturing dynamic motion across a reflective black floor.',
  },
  {
    id: 'gal-4',
    title: 'Zero-Gravity Robotics',
    category: 'Robotic Dance',
    aspect: 'standard',
    imageKey: 'robotic',
    caption: 'Precision mechanical symmetry lit by opposing electric blue and crimson stage spots.',
  },
  {
    id: 'gal-5',
    title: 'The Crew Lineup',
    category: 'Ensemble',
    aspect: 'standard',
    imageKey: 'crew',
    caption: 'Skeleton Dance Crew standing in championship formation under warm gold and sapphire light.',
  },
  {
    id: 'gal-6',
    title: 'Arena Unison Wave',
    category: 'Group Dance',
    aspect: 'wide',
    imageKey: 'group',
    caption: 'Full-crew synchronization built for corporate keynotes, festivals, and headline concerts.',
  },
];

export const WHY_CHOOSE_PILLARS: WhyChooseItem[] = [
  {
    id: 'igt',
    index: '01',
    title: "India's Got Talent Semi-Finalists",
    description:
      'Proven under national television pressure with original concepts applauded by celebrity judges and millions of viewers.',
    accent: 'gold',
    iconName: 'trophy',
  },
  {
    id: 'concepts',
    index: '02',
    title: 'Unique Performance Concepts',
    description:
      'Every production is built from a distinct visual story—combining illusion, lighting choreography, and theatrical pacing.',
    accent: 'blue',
    iconName: 'sparkles',
  },
  {
    id: 'crew',
    index: '03',
    title: 'Professional Dance Crew',
    description:
      'Disciplined rehearsal standards, reliable stage management, and seamless backstage execution for high-stakes live events.',
    accent: 'green',
    iconName: 'users',
  },
  {
    id: 'led',
    index: '04',
    title: 'Futuristic LED Experiences',
    description:
      'Custom-engineered EL wire and programmable LED costumes calibrated for zero-darkness optical impact on stage.',
    accent: 'red',
    iconName: 'cpu',
  },
  {
    id: 'events',
    index: '05',
    title: 'Event Entertainment',
    description:
      'Built to command corporate launches, luxury weddings, music festivals, award ceremonies, and international galas.',
    accent: 'purple',
    iconName: 'stage',
  },
  {
    id: 'choreography',
    index: '06',
    title: 'Creative Choreography',
    description:
      'Original movement vocabulary blending robotics, tutting, contemporary power, and synchronized illusion mechanics.',
    accent: 'blue',
    iconName: 'zap',
  },
];

export const SOCIAL_CHANNELS: SocialChannel[] = [
  {
    id: 'whatsapp',
    label: 'WhatsApp',
    handlePlaceholder: 'Direct Booking Desk (Link Placeholder)',
    url: null,
  },
  {
    id: 'instagram',
    label: 'Instagram',
    handlePlaceholder: '@skeletondancecrew (Link Placeholder)',
    url: null,
  },
  {
    id: 'youtube',
    label: 'YouTube',
    handlePlaceholder: 'Official Showreels (Link Placeholder)',
    url: null,
  },
  {
    id: 'facebook',
    label: 'Facebook',
    handlePlaceholder: 'Official Page (Link Placeholder)',
    url: null,
  },
];
