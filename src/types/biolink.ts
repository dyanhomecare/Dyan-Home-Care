export type ThemeAccent = 'teal' | 'ocean' | 'forest';

export type ServiceCategory = 'semua' | 'bersih' | 'setrika' | 'paket';

export interface ServiceItem {
  id: string;
  name: string;
  category: Exclude<ServiceCategory, 'semua'>;
  description: string;
  price: number;
  unit: string;
  duration: string;
  minQty?: number;
  image?: string;
  active: boolean;
  featured?: boolean;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  caption: string;
  image: string;
}

export interface BioLinkConfig {
  brandName: string;
  tagline: string;
  description: string;
  locationLabel: string;
  operatingHours: string;
  avatarUrl: string;
  heroImageUrl: string;
  heroHeadline: string;
  heroSubheadline: string;
  promoEnabled: boolean;
  promoTitle: string;
  promoDetail: string;
  whatsappNumber: string;
  whatsappGreeting: string;
  bookingFormUrl: string;
  memberEnabled: boolean;
  memberTitle: string;
  memberDescription: string;
  memberTerms: string;
  instagramHandle: string;
  instagramUrl: string;
  facebookLabel: string;
  facebookUrl: string;
  mapsLabel: string;
  mapsUrl: string;
  email: string;
  accent: ThemeAccent;
  serviceAreas: string[];
  services: ServiceItem[];
  faqs: FaqItem[];
  gallery: GalleryItem[];
}

export interface BookingItemSelection {
  serviceId: string;
  quantity: number;
}
