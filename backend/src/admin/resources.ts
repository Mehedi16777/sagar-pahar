import { AdvisoryType, ListingType, PriceUnit, Role } from '@prisma/client';

export type FieldType =
  | 'string'
  | 'text'
  | 'int'
  | 'float'
  | 'decimal'
  | 'bool'
  | 'date'
  | 'strings'
  | 'json'
  | { enum: readonly string[] };

export interface ResourceConfig {
  /** Prisma delegate name */
  model: string;
  fields: Record<string, FieldType>;
  /** fields that may not be empty on create */
  required?: string[];
  search?: string[];
  orderBy?: Record<string, 'asc' | 'desc'>[];
  include?: Record<string, unknown>;
  canCreate?: boolean;
  canDelete?: boolean;
  /** applied to every list query */
  where?: Record<string, unknown>;
}

const destinationRef = { destination: { select: { name: true, slug: true } } };

/**
 * Admin-editable resources. Adding a model to the admin panel is a config entry here,
 * not a new controller — the generic service validates and coerces every field.
 */
export const RESOURCES: Record<string, ResourceConfig> = {
  destinations: {
    model: 'destination',
    fields: {
      name: 'string', slug: 'string', nameBn: 'string', tagline: 'string', description: 'text',
      heroImage: 'string', district: 'string', bestSeason: 'string', howToReach: 'text',
      latitude: 'float', longitude: 'float', featured: 'bool', active: 'bool', sortOrder: 'int',
    },
    required: ['name', 'slug'],
    search: ['name', 'district'],
    orderBy: [{ sortOrder: 'asc' }],
    include: { _count: { select: { listings: true, packages: true } } },
  },
  listings: {
    model: 'listing',
    fields: {
      type: { enum: Object.values(ListingType) }, title: 'string', description: 'text',
      destinationId: 'string', areaId: 'string', providerId: 'string', basePrice: 'decimal',
      priceUnit: { enum: Object.values(PriceUnit) }, capacity: 'int', images: 'strings',
      amenities: 'strings', tags: 'strings', address: 'string', rating: 'float',
      featured: 'bool', active: 'bool',
    },
    required: ['type', 'title', 'destinationId', 'providerId', 'basePrice'],
    search: ['title', 'address'],
    orderBy: [{ createdAt: 'desc' }],
    include: destinationRef,
  },
  packages: {
    model: 'tourPackage',
    fields: {
      slug: 'string', title: 'string', summary: 'text', destinationId: 'string',
      durationDays: 'int', nights: 'int', price: 'decimal', oldPrice: 'decimal', image: 'string',
      highlights: 'strings', inclusions: 'strings', exclusions: 'strings', itinerary: 'json',
      minGroup: 'int', maxGroup: 'int', featured: 'bool', active: 'bool',
    },
    required: ['slug', 'title', 'destinationId', 'durationDays', 'nights', 'price'],
    search: ['title', 'slug'],
    orderBy: [{ createdAt: 'desc' }],
    include: destinationRef,
  },
  experiences: {
    model: 'experience',
    fields: {
      title: 'string', description: 'text', image: 'string', destinationId: 'string',
      durationHours: 'float', ruleTags: 'strings', interests: 'strings', operatorVerified: 'bool',
      price: 'decimal', capacity: 'int', active: 'bool',
    },
    required: ['title', 'destinationId', 'price'],
    search: ['title'],
    include: destinationRef,
  },
  rules: {
    model: 'accessRule',
    fields: {
      destinationId: 'string', title: 'string',
      kind: { enum: ['SEASON_WINDOW', 'OVERNIGHT_WINDOW', 'DAILY_CAP', 'ESCORT', 'PERMIT', 'GUIDE_REQUIRED', 'INFO'] },
      params: 'json', description: 'text', source: 'string', effectiveDate: 'date', lastVerified: 'date',
      active: 'bool',
    },
    required: ['destinationId', 'kind', 'description', 'source', 'effectiveDate'],
    search: ['title', 'description'],
    orderBy: [{ effectiveDate: 'desc' }],
    include: destinationRef,
  },
  advisories: {
    model: 'advisory',
    fields: {
      destinationId: 'string', type: { enum: Object.values(AdvisoryType) }, area: 'string',
      message: 'text', startDate: 'date', endDate: 'date', source: 'string', lastVerified: 'date',
      active: 'bool',
    },
    required: ['destinationId', 'type', 'message', 'startDate', 'source'],
    search: ['message', 'area'],
    orderBy: [{ startDate: 'desc' }],
    include: destinationRef,
  },
  reviews: {
    model: 'review',
    fields: {
      authorName: 'string', authorCity: 'string', rating: 'int', comment: 'text',
      destinationId: 'string', packageId: 'string', listingId: 'string', approved: 'bool',
    },
    required: ['authorName', 'rating', 'comment'],
    search: ['authorName', 'comment'],
    orderBy: [{ createdAt: 'desc' }],
    include: destinationRef,
  },
  users: {
    model: 'user',
    fields: { name: 'string', phone: 'string', role: { enum: Object.values(Role) }, active: 'bool' },
    search: ['name', 'email'],
    orderBy: [{ createdAt: 'desc' }],
    include: { _count: { select: { bookings: true } } },
    canCreate: false,
    canDelete: false,
  },
  messages: {
    model: 'contactMessage',
    fields: { status: { enum: ['NEW', 'READ', 'REPLIED'] } },
    search: ['name', 'email', 'message'],
    orderBy: [{ createdAt: 'desc' }],
    canCreate: false,
  },
  subscribers: {
    model: 'subscriber',
    fields: {},
    search: ['email'],
    orderBy: [{ createdAt: 'desc' }],
    canCreate: false,
  },
};
