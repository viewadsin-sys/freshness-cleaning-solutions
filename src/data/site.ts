import {
  BadgeCheck,
  Bath,
  BedDouble,
  Building2,
  CalendarClock,
  ClipboardList,
  CookingPot,
  FileText,
  Hammer,
  HeartHandshake,
  Home,
  KeyRound,
  SearchCheck,
  Sparkles,
  type LucideIcon,
} from 'lucide-react';

export const PHONE_DISPLAY = '07340 976 475';
export const PHONE_TEL = '+447340976475';
export const EMAIL = 'services@freshnesscleaningsolutions.co.uk';

export const ADDRESS = {
  line1: 'Pickering House',
  line2: 'Windmill Road',
  city: 'London',
  postcode: 'W5 4DW',
};

export const ADDRESS_FULL = `${ADDRESS.line1}, ${ADDRESS.line2}, ${ADDRESS.city}, ${ADDRESS.postcode}`;

export const MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ADDRESS_FULL)}`;

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Why Choose Us', href: '#why-us' },
  { label: 'Our Locations', href: '#locations' },
  { label: 'Contact', href: '#contact' },
];

export type Service = {
  id: string;
  title: string;
  description: string;
  image: string;
  alt: string;
  icon: LucideIcon;
};

export const services: Service[] = [
  {
    id: 'domestic-cleaning',
    title: 'Domestic Cleaning',
    description:
      'Regular home cleaning across London, from kitchens and bathrooms to living spaces, so your home stays clean, fresh and welcoming.',
    image: '/images/service-domestic.webp',
    alt: 'Bright, freshly cleaned London living room with sofa and natural light',
    icon: Home,
  },
  {
    id: 'commercial-cleaning',
    title: 'Commercial Cleaning',
    description:
      'Professional office and commercial cleaning for London workplaces, with flexible schedules arranged around your business.',
    image: '/images/service-commercial.webp',
    alt: 'Professional cleaner wiping a desk in a modern London office',
    icon: Building2,
  },
  {
    id: 'deep-cleaning',
    title: 'Deep Cleaning',
    description:
      'A detailed top-to-bottom clean for homes and business spaces, focusing on the areas that routine cleaning can miss.',
    image: '/images/service-deep.webp',
    alt: 'Spotless modern bathroom after a professional deep clean',
    icon: Bath,
  },
  {
    id: 'end-of-tenancy-cleaning',
    title: 'End of Tenancy Cleaning',
    description:
      'Thorough end of tenancy cleaning for London rentals, designed to help you leave the property in excellent condition.',
    image: '/images/service-end-of-tenancy.webp',
    alt: 'Clean, empty rental flat with house keys resting on the windowsill',
    icon: KeyRound,
  },
  {
    id: 'after-builders-cleaning',
    title: 'After Builders Cleaning',
    description:
      'Post-construction and renovation cleaning that removes dust and leftover mess so your new space is ready to enjoy.',
    image: '/images/service-after-builders.webp',
    alt: 'Cleaner wiping a windowsill in a newly renovated, dust-free room',
    icon: Hammer,
  },
  {
    id: 'oven-cleaning',
    title: 'Oven Cleaning',
    description:
      'Detailed oven cleaning that removes grease and burnt-on residue, leaving your oven clean and hygienic for cooking.',
    image: '/images/service-oven.webp',
    alt: 'Clean oven interior after professional oven cleaning in a bright kitchen',
    icon: CookingPot,
  },
  {
    id: 'airbnb-cleaning',
    title: 'Airbnb Cleaning',
    description:
      'Guest-ready cleaning for short-term rentals across London, with cleaning support between stays and photos sent after each clean.',
    image: '/images/service-airbnb.webp',
    alt: 'Guest-ready Airbnb bedroom with crisp white linen and folded towels',
    icon: BedDouble,
  },
];

export type Feature = {
  title: string;
  description: string;
  icon: LucideIcon;
};

export const features: Feature[] = [
  {
    title: 'Attention to Detail',
    description:
      'We focus on the details that make a space feel truly clean, from skirting boards and switches to the corners of every room.',
    icon: SearchCheck,
  },
  {
    title: 'Professional Cleaning Approach',
    description:
      'Our cleaners follow a clear, consistent process and treat your home or business with care and respect.',
    icon: Sparkles,
  },
  {
    title: 'Flexible Service Options',
    description:
      'Choose the service you need and arrange a time that works for you, whether it is a one-off clean or regular visits.',
    icon: CalendarClock,
  },
  {
    title: 'Residential & Commercial Expertise',
    description:
      'We clean homes, offices and short-term rental properties across London, adapting our approach to each space.',
    icon: Building2,
  },
  {
    title: 'Customer-Focused Service',
    description:
      'Tell us what matters most to you. We listen, answer your questions and shape the clean around your needs.',
    icon: HeartHandshake,
  },
  {
    title: 'Quality-Oriented Results',
    description:
      'We check our work as we go and aim to leave every space looking fresh, tidy and ready to enjoy.',
    icon: BadgeCheck,
  },
];

export const steps = [
  {
    number: '01',
    title: 'Tell Us Your Requirements',
    description: 'Share your cleaning needs and property details.',
    icon: ClipboardList,
  },
  {
    number: '02',
    title: 'Receive Your Quote',
    description: 'Get a quotation based on the requested service.',
    icon: FileText,
  },
  {
    number: '03',
    title: 'Enjoy a Fresher Space',
    description: 'Arrange your cleaning and enjoy a cleaner environment.',
    icon: Sparkles,
  },
];

export type Review = {
  name: string;
  quote: string;
  source: string;
  rating: number;
};

/**
 * Genuine five-star Google reviews shown on the existing Freshness Cleaning
 * Solutions website. Text is kept as published. Do not add or edit reviews.
 */
export const reviews: Review[] = [
  {
    name: 'Jemma Healy',
    quote: 'Lovely service and adaptable to my needs! Thank you Khushpreet!',
    source: 'Google review',
    rating: 5,
  },
  {
    name: 'Emma Tolhurst',
    quote:
      'An excellent team - the end of tenancy clean was one of the best I’ve experienced and their attention to detail was 5star! Thank you',
    source: 'Google review',
    rating: 5,
  },
  {
    name: 'Tina Tonkin',
    quote:
      'They were able to book on very short notice, and communication was helpful and efficient. My cleaner, Sandy, was wonderful and did a fantastic job. She was able to remove buildup on my showers that I have struggled with for a long time. I will be booking again with freshness cleaning!',
    source: 'Google review',
    rating: 5,
  },
  {
    name: 'Graeme Tucker',
    quote: 'The work was done thoroughly and professionally in an awkward situation. Happy to use again.',
    source: 'Google review',
    rating: 5,
  },
  {
    name: 'Laure Abanni',
    quote: 'They did an excellent job for my end of tenancy clean. Great attention to detail.',
    source: 'Google review',
    rating: 5,
  },
  {
    name: 'Charlotte Clasper',
    quote:
      'Did such an amazing job. The cleaners managed to clean and transform areas we thought were not going to be possible. The cleaners were super friendly and very eager to help. Thank you so much.',
    source: 'Google review',
    rating: 5,
  },
];

export const coverageAreas = [
  {
    title: 'Domestic Cleaning',
    description: 'Regular and one-off home cleaning for houses and flats across London.',
    icon: Home,
  },
  {
    title: 'Commercial Cleaning',
    description: 'Clean, tidy workplaces for offices and commercial spaces across London.',
    icon: Building2,
  },
  {
    title: 'Deep Cleaning',
    description: 'Detailed deep cleans for homes and businesses across London.',
    icon: Sparkles,
  },
  {
    title: 'End of Tenancy Cleaning',
    description: 'Thorough move-out cleaning for rented properties across London.',
    icon: KeyRound,
  },
  {
    title: 'After Builders Cleaning',
    description: 'Dust and residue removal after building work across London.',
    icon: Hammer,
  },
  {
    title: 'Airbnb Cleaning',
    description: 'Guest-ready cleaning and between-stay support for short-term rentals across London.',
    icon: BedDouble,
  },
];

export const serviceOptions = [
  'Domestic Cleaning',
  'Commercial Cleaning',
  'Deep Cleaning',
  'End of Tenancy Cleaning',
  'After Builders Cleaning',
  'Oven Cleaning',
  'Airbnb Cleaning',
  'Other / Not sure',
];

export const propertyTypes = [
  'House',
  'Flat / Apartment',
  'Office / Commercial Space',
  'Short-term rental (Airbnb)',
  'Other',
];
