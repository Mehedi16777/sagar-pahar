// Admin resource definitions. A new admin screen is a config entry here plus one in
// the backend's admin/resources.ts — no new page code.

export type FieldKind =
  | "text"
  | "textarea"
  | "number"
  | "money"
  | "switch"
  | "date"
  | "tags"
  | "json"
  | "select"
  | "destination"
  | "provider"
  | "area"
  | "package";

export interface FieldDef {
  name: string;
  label: string;
  kind: FieldKind;
  required?: boolean;
  options?: string[];
  help?: string;
  span?: 1 | 2;
}

export interface ColumnDef {
  key: string;
  title: string;
  kind?: "text" | "money" | "bool" | "date" | "tag" | "rating" | "count";
  /** dotted path, e.g. destination.name */
  path?: string;
  width?: number;
}

export interface ResourceDef {
  title: string;
  singular: string;
  columns: ColumnDef[];
  fields: FieldDef[];
  canCreate?: boolean;
  canDelete?: boolean;
  defaults?: Record<string, unknown>;
  filterByDestination?: boolean;
}

const destinationCol: ColumnDef = { key: "destination", title: "Destination", path: "destination.name" };
const activeCol: ColumnDef = { key: "active", title: "Active", kind: "bool", width: 80 };

export const RESOURCES: Record<string, ResourceDef> = {
  destinations: {
    title: "Destinations",
    singular: "destination",
    columns: [
      { key: "name", title: "Name" },
      { key: "district", title: "District" },
      { key: "bestSeason", title: "Best season" },
      { key: "listings", title: "Listings", kind: "count", path: "_count.listings", width: 90 },
      { key: "packages", title: "Packages", kind: "count", path: "_count.packages", width: 90 },
      { key: "sortOrder", title: "Order", width: 70 },
      activeCol,
    ],
    fields: [
      { name: "name", label: "Name", kind: "text", required: true },
      { name: "slug", label: "Slug (URL)", kind: "text", required: true, help: "lowercase-with-dashes" },
      { name: "nameBn", label: "Name (Bangla)", kind: "text" },
      { name: "tagline", label: "Tagline", kind: "text" },
      { name: "district", label: "District", kind: "text" },
      { name: "bestSeason", label: "Best season", kind: "text" },
      { name: "heroImage", label: "Hero image URL", kind: "text", span: 2 },
      { name: "description", label: "Description", kind: "textarea", span: 2 },
      { name: "howToReach", label: "How to reach", kind: "textarea", span: 2 },
      { name: "latitude", label: "Latitude", kind: "number" },
      { name: "longitude", label: "Longitude", kind: "number" },
      { name: "sortOrder", label: "Sort order", kind: "number" },
      { name: "featured", label: "Featured", kind: "switch" },
      { name: "active", label: "Active", kind: "switch" },
    ],
    defaults: { active: true, featured: true, sortOrder: 10 },
  },
  listings: {
    title: "Stays & services",
    singular: "listing",
    filterByDestination: true,
    columns: [
      { key: "title", title: "Title" },
      { key: "type", title: "Type", kind: "tag", width: 110 },
      destinationCol,
      { key: "basePrice", title: "Price", kind: "money", width: 110 },
      { key: "priceUnit", title: "Unit", width: 120 },
      { key: "rating", title: "Rating", kind: "rating", width: 80 },
      { key: "featured", title: "Featured", kind: "bool", width: 90 },
      activeCol,
    ],
    fields: [
      { name: "title", label: "Title", kind: "text", required: true, span: 2 },
      { name: "type", label: "Type", kind: "select", options: ["HOTEL", "COTTAGE", "HOMESTAY", "GUIDE", "TRANSPORT", "EXPERIENCE"], required: true },
      { name: "destinationId", label: "Destination", kind: "destination", required: true },
      { name: "areaId", label: "Area", kind: "area" },
      { name: "providerId", label: "Provider", kind: "provider", required: true },
      { name: "basePrice", label: "Base price (৳)", kind: "money", required: true },
      { name: "priceUnit", label: "Price unit", kind: "select", options: ["PER_NIGHT", "PER_PERSON", "PER_GROUP", "PER_DAY"] },
      { name: "capacity", label: "Capacity", kind: "number" },
      { name: "rating", label: "Rating (0–5)", kind: "number" },
      { name: "description", label: "Description", kind: "textarea", span: 2 },
      { name: "address", label: "Address", kind: "text", span: 2 },
      { name: "images", label: "Image URLs", kind: "tags", span: 2 },
      { name: "amenities", label: "Amenities", kind: "tags", span: 2 },
      { name: "tags", label: "Planner tags", kind: "tags", span: 2, help: "Transport: intercity + one-way, required, or local" },
      { name: "featured", label: "Featured", kind: "switch" },
      { name: "active", label: "Active", kind: "switch" },
    ],
    defaults: { type: "HOTEL", priceUnit: "PER_NIGHT", capacity: 2, active: true },
  },
  packages: {
    title: "Tour packages",
    singular: "package",
    filterByDestination: true,
    columns: [
      { key: "title", title: "Title" },
      destinationCol,
      { key: "durationDays", title: "Days", width: 70 },
      { key: "price", title: "Price/pp", kind: "money", width: 110 },
      { key: "featured", title: "Featured", kind: "bool", width: 90 },
      activeCol,
    ],
    fields: [
      { name: "title", label: "Title", kind: "text", required: true, span: 2 },
      { name: "slug", label: "Slug (URL)", kind: "text", required: true },
      { name: "destinationId", label: "Destination", kind: "destination", required: true },
      { name: "durationDays", label: "Days", kind: "number", required: true },
      { name: "nights", label: "Nights", kind: "number", required: true },
      { name: "price", label: "Price per person (৳)", kind: "money", required: true },
      { name: "oldPrice", label: "Old price (৳)", kind: "money" },
      { name: "minGroup", label: "Min group", kind: "number" },
      { name: "maxGroup", label: "Max group", kind: "number" },
      { name: "image", label: "Image URL", kind: "text", span: 2 },
      { name: "summary", label: "Summary", kind: "textarea", span: 2 },
      { name: "highlights", label: "Highlights", kind: "tags", span: 2 },
      { name: "inclusions", label: "Inclusions", kind: "tags", span: 2 },
      { name: "exclusions", label: "Exclusions", kind: "tags", span: 2 },
      { name: "itinerary", label: "Itinerary (JSON)", kind: "json", span: 2, help: '[{"day":1,"title":"…","details":"…"}]' },
      { name: "featured", label: "Featured", kind: "switch" },
      { name: "active", label: "Active", kind: "switch" },
    ],
    defaults: { durationDays: 3, nights: 2, minGroup: 1, maxGroup: 20, active: true, itinerary: [] },
  },
  experiences: {
    title: "Experiences",
    singular: "experience",
    filterByDestination: true,
    columns: [
      { key: "title", title: "Title" },
      destinationCol,
      { key: "price", title: "Price/pp", kind: "money", width: 110 },
      { key: "operatorVerified", title: "Verified", kind: "bool", width: 90 },
      activeCol,
    ],
    fields: [
      { name: "title", label: "Title", kind: "text", required: true, span: 2 },
      { name: "destinationId", label: "Destination", kind: "destination", required: true },
      { name: "price", label: "Price per person (৳)", kind: "money", required: true },
      { name: "durationHours", label: "Duration (hours)", kind: "number" },
      { name: "capacity", label: "Capacity", kind: "number" },
      { name: "description", label: "Description", kind: "textarea", span: 2 },
      { name: "interests", label: "Interests", kind: "tags", span: 2, help: "beach, adventure, nature, culture, food" },
      { name: "ruleTags", label: "Rule tags", kind: "tags", span: 2, help: "e.g. months:10,11,12,1,2,3" },
      { name: "operatorVerified", label: "Verified operator", kind: "switch" },
      { name: "active", label: "Active", kind: "switch" },
    ],
    defaults: { durationHours: 2, capacity: 20, active: true },
  },
  rules: {
    title: "Access rules",
    singular: "rule",
    filterByDestination: true,
    columns: [
      { key: "title", title: "Title" },
      destinationCol,
      { key: "kind", title: "Kind", kind: "tag", width: 150 },
      { key: "lastVerified", title: "Verified", kind: "date", width: 120 },
      activeCol,
    ],
    fields: [
      { name: "title", label: "Title", kind: "text", required: true },
      { name: "destinationId", label: "Destination", kind: "destination", required: true },
      { name: "kind", label: "Kind", kind: "select", required: true, options: ["SEASON_WINDOW", "OVERNIGHT_WINDOW", "DAILY_CAP", "ESCORT", "PERMIT", "GUIDE_REQUIRED", "INFO"] },
      { name: "params", label: "Parameters (JSON)", kind: "json", help: '{"months":[11,12,1]} · {"schedule":["10:30","15:00"]}' },
      { name: "description", label: "Description shown to travellers", kind: "textarea", required: true, span: 2 },
      { name: "source", label: "Source", kind: "text", required: true, span: 2 },
      { name: "effectiveDate", label: "Effective from", kind: "date", required: true },
      { name: "lastVerified", label: "Last verified", kind: "date" },
      { name: "active", label: "Active", kind: "switch" },
    ],
    defaults: { kind: "INFO", active: true },
  },
  advisories: {
    title: "Advisories",
    singular: "advisory",
    filterByDestination: true,
    columns: [
      { key: "message", title: "Message" },
      destinationCol,
      { key: "type", title: "Type", kind: "tag", width: 120 },
      { key: "startDate", title: "From", kind: "date", width: 120 },
      { key: "endDate", title: "Until", kind: "date", width: 120 },
      activeCol,
    ],
    fields: [
      { name: "destinationId", label: "Destination", kind: "destination", required: true },
      { name: "type", label: "Type", kind: "select", required: true, options: ["CLOSURE", "RESTRICTION", "CAUTION"], help: "CLOSURE blocks bookings on overlapping dates" },
      { name: "area", label: "Area", kind: "text" },
      { name: "source", label: "Source", kind: "text", required: true },
      { name: "message", label: "Message", kind: "textarea", required: true, span: 2 },
      { name: "startDate", label: "Start date", kind: "date", required: true },
      { name: "endDate", label: "End date (empty = open)", kind: "date" },
      { name: "lastVerified", label: "Last verified", kind: "date" },
      { name: "active", label: "Active", kind: "switch" },
    ],
    defaults: { type: "CAUTION", active: true },
  },
  reviews: {
    title: "Reviews",
    singular: "review",
    columns: [
      { key: "authorName", title: "Author", width: 140 },
      { key: "comment", title: "Comment" },
      { key: "rating", title: "Rating", kind: "rating", width: 80 },
      { key: "approved", title: "Approved", kind: "bool", width: 90 },
      { key: "createdAt", title: "Date", kind: "date", width: 120 },
    ],
    fields: [
      { name: "authorName", label: "Author", kind: "text", required: true },
      { name: "authorCity", label: "City", kind: "text" },
      { name: "rating", label: "Rating (1–5)", kind: "number", required: true },
      { name: "destinationId", label: "Destination", kind: "destination" },
      { name: "packageId", label: "Package", kind: "package" },
      { name: "comment", label: "Comment", kind: "textarea", required: true, span: 2 },
      { name: "approved", label: "Approved (visible on site)", kind: "switch" },
    ],
    defaults: { rating: 5, approved: true },
  },
  users: {
    title: "Users",
    singular: "user",
    canCreate: false,
    canDelete: false,
    columns: [
      { key: "name", title: "Name" },
      { key: "email", title: "Email" },
      { key: "role", title: "Role", kind: "tag", width: 110 },
      { key: "bookings", title: "Bookings", kind: "count", path: "_count.bookings", width: 90 },
      { key: "createdAt", title: "Joined", kind: "date", width: 120 },
      activeCol,
    ],
    fields: [
      { name: "name", label: "Name", kind: "text" },
      { name: "phone", label: "Phone", kind: "text" },
      { name: "role", label: "Role", kind: "select", options: ["TOURIST", "PROVIDER", "ADMIN"] },
      { name: "active", label: "Active (can sign in)", kind: "switch" },
    ],
  },
  messages: {
    title: "Contact messages",
    singular: "message",
    canCreate: false,
    columns: [
      { key: "name", title: "Name", width: 140 },
      { key: "email", title: "Email", width: 200 },
      { key: "message", title: "Message" },
      { key: "status", title: "Status", kind: "tag", width: 100 },
      { key: "createdAt", title: "Received", kind: "date", width: 120 },
    ],
    fields: [{ name: "status", label: "Status", kind: "select", options: ["NEW", "READ", "REPLIED"] }],
  },
  subscribers: {
    title: "Newsletter subscribers",
    singular: "subscriber",
    canCreate: false,
    columns: [
      { key: "email", title: "Email" },
      { key: "createdAt", title: "Subscribed", kind: "date", width: 160 },
    ],
    fields: [],
  },
};
