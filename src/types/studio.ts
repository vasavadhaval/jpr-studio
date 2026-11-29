export type CatalogCategory = 'Frames' | 'Packages' | 'Prints';

export interface CatalogItem {
  id: string;
  name: string;
  price: number;
  category: CatalogCategory;
  subtitle?: string;
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  description: string;
  deliverable: string;
}

export interface StudioPackage {
  id: string;
  name: string;
  subtitle: string;
  price: number;
  featured?: boolean;
  deliverables: string[];
}

export interface TestimonialItem {
  id: string;
  quote: string;
  clientName: string;
  eventAndLocation: string;
}

export type PortfolioArtworkKind = 'wedding' | 'candid' | 'cinema' | 'frames';

export interface PortfolioItem {
  id: string;
  title: string;
  category: string;
  client: string;
  location: string;
  date: string;
  caption: string;
  specs: string;
  artworkKind: PortfolioArtworkKind;
  imageUrl: string;
}

export interface StudioProfile {
  brandFirst: string;
  brandSecond: string;
  locationLabel: string;
  heroHeadlinePrefix: string;
  heroHeadlineAccent: string;
  heroDescription: string;
  heroImageUrl: string;
  heroImageCaption: string;
  address: string;
  hours: string;
  phonePrimary: string;
  phoneSecondary: string;
  whatsappNumber: string;
  footerTagline: string;
}

export interface SiteContent {
  profile: StudioProfile;
  services: ServiceItem[];
  portfolio: PortfolioItem[];
  packages: StudioPackage[];
  testimonials: TestimonialItem[];
  catalog: CatalogItem[];
}

export interface BillLineItem {
  id: string;
  name: string;
  qty: number;
  rate: number;
}

export type PaymentMethod = 'Cash' | 'UPI' | 'Card' | 'Bank Transfer' | 'Pending';

export interface SavedInvoice {
  id: string;
  invoiceNumber: string;
  date: string;
  customerName: string;
  customerPhone: string;
  paymentMethod: PaymentMethod;
  notes: string;
  items: BillLineItem[];
  discount: number;
  total: number;
  savedAt: string;
}
