export type ServiceCategory =
  | 'Seeds Licence Files'
  | 'Pesticide Licence Files'
  | 'Union Council Files'
  | 'Printing Services'
  | 'Composing Services';

export interface ServiceItem {
  id: string;
  name: string;
  category: ServiceCategory;
  shortDescription: string;
  detailedDescription: string;
  requiredDocuments: string[];
  feeNote: string;
  imageUrl: string;
  featured: boolean;
}

export type BannerVariant =
  | 'seeds'
  | 'pesticide'
  | 'union-council'
  | 'printing'
  | 'dua'
  | 'thank-you'
  | 'services'
  | 'composing-center';

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  caption: string;
  imageUrl: string;
  bannerVariant?: BannerVariant;
  urduTitle?: string;
  createdAt: string;
}

export interface TestimonialItem {
  id: string;
  clientName: string;
  role: string;
  location: string;
  quote: string;
  serviceUsed: string;
}

export interface BannerContent {
  id: string;
  key: 'hero' | 'services_notice' | 'about_highlight';
  title: string;
  subtitle: string;
  ctaLabel: string;
  imageUrl: string;
}

export interface ContactInfo {
  businessName: string;
  tagline: string;
  address: string;
  whatsappDisplay: string;
  whatsappNumber: string;
  mobileDisplay: string;
  mobileHref: string;
  email: string;
  facebookUrl: string;
  officeHours: string;
}

export interface CustomerInquiry {
  id: string;
  name: string;
  phone: string;
  email: string;
  service: string;
  message: string;
  status: 'new' | 'reviewed' | 'resolved';
  createdAt: string;
}

export interface SiteData {
  services: ServiceItem[];
  gallery: GalleryItem[];
  testimonials: TestimonialItem[];
  banners: BannerContent[];
  contact: ContactInfo;
}
