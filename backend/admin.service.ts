import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { pageOf, paging } from '../common/utils';
import { PrismaService } from '../prisma/prisma.service';
import { FieldType, RESOURCES, ResourceConfig } from './resources';

type Delegate = {
  findMany(args: unknown): Promise<unknown[]>;
  count(args: unknown): Promise<number>;
  findUnique(args: unknown): Promise<unknown>;
  create(args: unknown): Promise<unknown>;
  update(args: unknown): Promise<unknown>;
  delete(args: unknown): Promise<unknown>;
};

function coerce(name: string, type: FieldType, value: unknown): unknown {
  const empty = value === '' || value === undefined || value === null;
  if (typeof type === 'object') {
    if (empty) return undefined;
    if (!type.enum.includes(String(value))) throw new BadRequestException(`${name}: must be one of ${type.enum.join(', ')}`);
    return String(value);
  }
  switch (type) {
    case 'string':
    case 'text':
      return empty ? null : String(value).trim();
    case 'int':
    case 'float':
    case 'decimal': {
      if (empty) return null;
      const n = Number(value);
      if (!Number.isFinite(n)) throw new BadRequestException(`${name}: must be a number`);
      return type === 'int' ? Math.round(n) : n;
    }
    case 'bool':
      return value === true || value === 'true' || value === 1 || value === '1';
    case 'date': {
      if (empty) return null;
      const d = new Date(String(value));
      if (Number.isNaN(d.getTime())) throw new BadRequestException(`${name}: invalid date`);
      return d;
    }
    case 'strings':
      if (empty) return [];
      if (Array.isArray(value)) return value.map((v) => String(v).trim()).filter(Boolean);
      return String(value).split(/[\n,]/).map((v) => v.trim()).filter(Boolean);
    case 'json':
      if (empty) return Prisma.JsonNull;
      if (typeof value === 'string') {
        try {
          return JSON.parse(value);
        } catch {
          throw new BadRequestException(`${name}: invalid JSON`);
        }
      }
      return value;
  }
}

@Injectable()
export class AdminService {
  constructor(private readonly prisma: PrismaService) {}

  private resource(name: string): { cfg: ResourceConfig; db: Delegate } {
    const cfg = RESOURCES[name];
    if (!cfg) throw new NotFoundException(`Unknown resource "${name}"`);
    return { cfg, db: (this.prisma as unknown as Record<string, Delegate>)[cfg.model] };
  }

  private sanitize(cfg: ResourceConfig, body: Record<string, unknown>, creating: boolean) {
    const data: Record<string, unknown> = {};
    for (const [key, type] of Object.entries(cfg.fields)) {
      if (!(key in body)) continue;
      const v = coerce(key, type, body[key]);
      if (v !== undefined) data[key] = v;
    }
    if (creating) {
      const missing = (cfg.required ?? []).filter((k) => data[k] === null || data[k] === undefined || data[k] === '');
      if (missing.length) throw new BadRequestException(`Required: ${missing.join(', ')}`);
    }
    return data;
  }

  async list(name: string, query: { page?: string; pageSize?: string; q?: string; destinationId?: string }) {
    const { cfg, db } = this.resource(name);
    const p = paging(query.page, query.pageSize, 100);
    const where: Record<string, unknown> = { ...(cfg.where ?? {}) };
    if (query.q && cfg.search?.length) {
      where.OR = cfg.search.map((f) => ({ [f]: { contains: query.q, mode: 'insensitive' } }));
    }
    if (query.destinationId && 'destinationId' in cfg.fields) where.destinationId = query.destinationId;
    const [items, total] = await Promise.all([
      db.findMany({ where, skip: p.skip, take: p.take, orderBy: cfg.orderBy, include: cfg.include }),
      db.count({ where }),
    ]);
    return pageOf(items, total, p.page, p.pageSize);
  }

  async get(name: string, id: string) {
    const { cfg, db } = this.resource(name);
    const row = await db.findUnique({ where: { id }, include: cfg.include });
    if (!row) throw new NotFoundException();
    return row;
  }

  async create(name: string, body: Record<string, unknown>) {
    const { cfg, db } = this.resource(name);
    if (cfg.canCreate === false) throw new BadRequestException('This resource cannot be created from the admin panel');
    return this.wrap(() => db.create({ data: this.sanitize(cfg, body, true) }));
  }

  async update(name: string, id: string, body: Record<string, unknown>) {
    const { cfg, db } = this.resource(name);
    return this.wrap(() => db.update({ where: { id }, data: this.sanitize(cfg, body, false) }));
  }

  async remove(name: string, id: string) {
    const { cfg, db } = this.resource(name);
    if (cfg.canDelete === false) throw new BadRequestException('Deactivate this record instead of deleting it');
    await this.wrap(() => db.delete({ where: { id } }));
    return { ok: true };
  }

  private async wrap<T>(fn: () => Promise<T>): Promise<T> {
    try {
      return await fn();
    } catch (e) {
      if (e instanceof Prisma.PrismaClientKnownRequestError) {
        if (e.code === 'P2002') throw new ConflictException(`Already exists: ${(e.meta?.target as string[])?.join(', ')}`);
        if (e.code === 'P2003') throw new ConflictException('Record is in use by other data — deactivate it instead');
        if (e.code === 'P2025') throw new NotFoundException('Record not found');
      }
      throw e;
    }
  }

  async options() {
    const [destinations, providers, areas, packages] = await Promise.all([
      this.prisma.destination.findMany({ select: { id: true, name: true }, orderBy: { sortOrder: 'asc' } }),
      this.prisma.providerProfile.findMany({ select: { id: true, businessName: true } }),
      this.prisma.area.findMany({ select: { id: true, name: true, destinationId: true }, orderBy: { name: 'asc' } }),
      this.prisma.tourPackage.findMany({ select: { id: true, title: true }, orderBy: { title: 'asc' } }),
    ]);
    return { destinations, providers, areas, packages };
  }

  async stats() {
    const since = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);
    const [byStatus, revenue, users, listings, packages, messages, recent, perDest, daily] = await Promise.all([
      this.prisma.booking.groupBy({ by: ['status'], _count: true }),
      this.prisma.booking.aggregate({ where: { status: 'CONFIRMED' }, _sum: { totalEstimate: true, travellers: true } }),
      this.prisma.user.count(),
      this.prisma.listing.count({ where: { active: true } }),
      this.prisma.tourPackage.count({ where: { active: true } }),
      this.prisma.contactMessage.count({ where: { status: 'NEW' } }),
      this.prisma.booking.findMany({
        orderBy: { createdAt: 'desc' },
        take: 8,
        include: { user: { select: { name: true, email: true } } },
      }),
      this.prisma.$queryRaw<{ name: string; bookings: bigint; revenue: Prisma.Decimal | null }[]>`
        SELECT b.items->'destination'->>'name' AS name, COUNT(*) AS bookings,
               SUM(CASE WHEN b.status = 'CONFIRMED' THEN b."totalEstimate" ELSE 0 END) AS revenue
        FROM "Booking" b GROUP BY 1 ORDER BY 2 DESC`,
      this.prisma.$queryRaw<{ day: Date; bookings: bigint }[]>`
        SELECT date_trunc('day', "createdAt") AS day, COUNT(*) AS bookings
        FROM "Booking" WHERE "createdAt" >= ${since} GROUP BY 1 ORDER BY 1`,
    ]);
    return {
      bookingsByStatus: Object.fromEntries(byStatus.map((s) => [s.status, s._count])),
      revenue: revenue._sum.totalEstimate ?? 0,
      travellers: revenue._sum.travellers ?? 0,
      users,
      listings,
      packages,
      newMessages: messages,
      recentBookings: recent,
      perDestination: perDest.map((r) => ({ name: r.name ?? '—', bookings: Number(r.bookings), revenue: Number(r.revenue ?? 0) })),
      daily: daily.map((r) => ({ day: r.day, bookings: Number(r.bookings) })),
    };
  }

  async bookings(query: { page?: string; pageSize?: string; status?: string; q?: string }) {
    const p = paging(query.page, query.pageSize, 100);
    const where: Prisma.BookingWhereInput = {
      ...(query.status ? { status: query.status as Prisma.EnumBookingStatusFilter['equals'] } : {}),
      ...(query.q
        ? {
            OR: [
              { code: { contains: query.q, mode: 'insensitive' } },
              { contactName: { contains: query.q, mode: 'insensitive' } },
              { contactPhone: { contains: query.q } },
              { user: { email: { contains: query.q, mode: 'insensitive' } } },
            ],
          }
        : {}),
    };
    const [items, total] = await Promise.all([
      this.prisma.booking.findMany({
        where,
        skip: p.skip,
        take: p.take,
        orderBy: { createdAt: 'desc' },
        include: { user: { select: { name: true, email: true } }, payment: true },
      }),
      this.prisma.booking.count({ where }),
    ]);
    return pageOf(items, total, p.page, p.pageSize);
  }

  async saveSetting(key: string, value: unknown) {
    if (!/^[a-z][a-z0-9_]{1,40}$/.test(key)) throw new BadRequestException('Invalid setting key');
    return this.prisma.siteSetting.upsert({
      where: { key },
      update: { value: value as Prisma.InputJsonValue },
      create: { key, value: value as Prisma.InputJsonValue },
    });
  }
}
