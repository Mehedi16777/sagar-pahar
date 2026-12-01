// Shapes returned by the Sagar–Pahar API (money is always a plain number in BDT).

export type Role = "TOURIST" | "PROVIDER" | "ADMIN";
export type ListingType = "HOTEL" | "COTTAGE" | "HOMESTAY" | "GUIDE" | "TRANSPORT" | "EXPERIENCE";
export type BookingStatus = "DRAFT" | "PENDING" | "CONFIRMED" | "PARTIALLY_CONFIRMED" | "DECLINED" | "CANCELLED";
export type TravelStyle = "budget" | "standard" | "premium";

export interface User {
  id: string;
  email: string;
  name: string;
  role: Role;
  phone?: string | null;
  createdAt?: string;
}

export interface Page<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
  pages: number;
}

export interface DestinationSummary {
  id: string;
  name: string;
  nameBn: string;
  slug: string;
  tagline: string;
  heroImage: string;
  bestSeason: string;
  district: string;
  featured: boolean;
  fromPrice: number | null;
  _count: { listings: number; packages: number };
}

export interface RuleFinding {
  level: "BLOCK" | "WARN" | "INFO";
  title: string;
  message: string;
  source: string;
  lastVerified: string;
}

export interface RuleReport {
  status: "OK" | "WARN" | "BLOCKED";
  findings: RuleFinding[];
  escortSchedule: string[];
  guideRequired: boolean;
}

export interface Listing {
  id: string;
  type: ListingType;
  title: string;
  description: string | null;
  basePrice: number;
  priceUnit: "PER_NIGHT" | "PER_PERSON" | "PER_GROUP" | "PER_DAY";
  capacity: number;
  images: string[];
  amenities: string[];
  tags: string[];
  address: string | null;
  rating: number;
  reviewCount: number;
  featured: boolean;
  destination: { id?: string; name: string; slug: string; heroImage?: string };
  area: { name: string } | null;
}

export interface Review {
  id: string;
  authorName: string;
  authorCity: string | null;
  rating: number;
  comment: string;
  createdAt: string;
  destination?: { name: string } | null;
}

export interface TourPackage {
  id: string;
  slug: string;
  title: string;
  summary: string;
  durationDays: number;
  nights: number;
  price: number;
  oldPrice: number | null;
  image: string;
  highlights: string[];
  inclusions: string[];
  exclusions: string[];
  itinerary: { day: number; title: string; details: string }[];
  minGroup: number;
  maxGroup: number;
  featured: boolean;
  destination: { id?: string; name: string; slug: string; heroImage?: string; bestSeason?: string };
}

export interface Experience {
  id: string;
  title: string;
  description: string | null;
  price: number;
  durationHours: number;
  interests: string[];
  ruleTags: string[];
  operatorVerified: boolean;
}

export interface AccessRule {
  id: string;
  title: string;
  kind: string;
  description: string;
  source: string;
  lastVerified: string;
}

export interface Advisory {
  id: string;
  type: "CLOSURE" | "RESTRICTION" | "CAUTION";
  area: string | null;
  message: string;
  startDate: string;
  endDate: string | null;
  source: string;
  lastVerified: string;
}

export interface RouteTemplate {
  id: string;
  name: string;
  description: string | null;
  terrainType: string;
  durationHours: number;
  segments: { fromPoint: string; toPoint: string; distanceKm: number; restStop: boolean }[];
}

export interface DestinationDetail extends Omit<DestinationSummary, "fromPrice" | "_count"> {
  description: string;
  howToReach: string;
  latitude: number | null;
  longitude: number | null;
  areas: { id: string; name: string; description: string | null }[];
  rules: AccessRule[];
  advisories: Advisory[];
  routes: RouteTemplate[];
  experiences: Experience[];
  packages: TourPackage[];
  listings: Listing[];
  reviews: Review[];
  currentStatus: RuleReport;
}

export interface SiteSettings {
  site?: { name: string; tagline: string; description: string };
  contact?: { phone: string; email: string; address: string; hours: string };
  social?: Record<string, string>;
  home?: { heroKicker: string; heroTitle: string; heroSubtitle: string; announcement?: string };
  footer?: { about: string; disclaimer: string };
}

export interface HomeData {
  destinations: DestinationSummary[];
  featuredPackages: TourPackage[];
  featuredStays: Listing[];
  testimonials: Review[];
  settings: SiteSettings;
  stats: { destinations: number; listings: number; packages: number; bookings: number; travellers: number };
}

export interface Origin {
  slug: string;
  name: string;
}

export interface CostLine {
  category: string;
  title: string;
  detail: string;
  amount: number;
  verified: boolean;
  refId?: string;
}

export interface TripPlan {
  input: { destination: string; origin: string; startDate: string; endDate: string; travellers: number; budget?: number; style: TravelStyle };
  origin: { slug: string; name: string; direct: boolean };
  destination: { id: string; name: string; slug: string; heroImage: string; bestSeason: string };
  dates: { start: string; end: string; days: number; nights: number };
  rules: RuleReport;
  stay: { id: string; title: string; type: string; units: number; nightly: number; area?: string | null } | null;
  alternatives: { id: string; title: string; total: number; rating: number }[];
  lines: CostLine[];
  days: { day: number; date: string; title: string; items: { time: string; title: string; detail?: string }[] }[];
  totals: { verified: number; estimated: number; total: number; perPerson: number; budget: number | null; withinBudget: boolean | null };
  suggestions: string[];
  packages: { slug: string; title: string; durationDays: number; price: number }[];
  summary?: string;
  mode?: "llm" | "rules";
  tripId?: string;
}

export interface Quote {
  type: string;
  title: string;
  destination: { id: string; name: string; slug: string };
  startDate: string;
  endDate: string;
  travellers: number;
  items: { kind: string; title: string; detail: string; amount: number }[];
  total: number;
  rules: RuleReport;
}

export interface Booking {
  id: string;
  code: string;
  type: string;
  status: BookingStatus;
  items: { title: string; destination: { name: string; slug: string }; lines: { title: string; detail: string; amount: number }[] };
  totalEstimate: number;
  travelDate: string | null;
  endDate: string | null;
  travellers: number;
  contactName: string | null;
  contactPhone: string | null;
  note?: string | null;
  createdAt: string;
  payment: { method: string; reference: string | null; status: string; amount: number; createdAt: string } | null;
  user?: { name: string; email: string };
}
