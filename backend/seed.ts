/**
 * Seeds demo content.
 *   node dist/database/seed.js           seed only if the database has no destinations
 *   node dist/database/seed.js --reset   wipe content + bookings and reseed
 * Admin / demo passwords come from SEED_ADMIN_PASSWORD / SEED_DEMO_PASSWORD; when unset a
 * random one is generated and printed once.
 */
import { PrismaClient, Prisma } from '@prisma/client';
import * as bcrypt from 'bcryptjs';
import { randomBytes } from 'crypto';
import { addDays, randomCode, toDay } from '../common/utils';
import * as data from './seed-data';

const prisma = new PrismaClient();
const reset = process.argv.includes('--reset');

async function ensureUser(email: string, name: string, role: 'ADMIN' | 'TOURIST' | 'PROVIDER', envPassword?: string) {
  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) return { user: existing, password: null as string | null };
  const password = envPassword || randomBytes(9).toString('base64url');
  const user = await prisma.user.create({
    data: { email, name, role, passwordHash: await bcrypt.hash(password, 10) },
  });
  return { user, password: envPassword ? null : password };
}

async function wipe() {
  await prisma.$transaction([
    prisma.paymentSandboxRecord.deleteMany(),
    prisma.booking.deleteMany(),
    prisma.trip.deleteMany(),
    prisma.review.deleteMany(),
    prisma.availability.deleteMany(),
    prisma.listing.deleteMany(),
    prisma.rentalTerm.deleteMany(),
    prisma.rentalItem.deleteMany(),
    prisma.routeSegment.deleteMany(),
    prisma.routeTemplate.deleteMany(),
    prisma.experience.deleteMany(),
    prisma.tourPackage.deleteMany(),
    prisma.accessRule.deleteMany(),
    prisma.advisory.deleteMany(),
    prisma.area.deleteMany(),
    prisma.destination.deleteMany(),
    prisma.siteSetting.deleteMany(),
  ]);
}

async function main() {
  if (reset) {
    console.log('Resetting demo content…');
    await wipe();
  } else if ((await prisma.destination.count()) > 0) {
    console.log('Content already present — skipping (use --reset to reseed).');
    return;
  }

  const admin = await ensureUser('admin@sagarpahar.omei.app', 'Sagar Pahar Admin', 'ADMIN', process.env.SEED_ADMIN_PASSWORD);
  const demo = await ensureUser('demo@sagarpahar.omei.app', 'Demo Traveller', 'TOURIST', process.env.SEED_DEMO_PASSWORD);

  const providerIds: Record<string, string> = {};
  for (const p of data.providers) {
    const { user } = await ensureUser(p.email, p.name, 'PROVIDER', randomBytes(16).toString('hex'));
    const profile = await prisma.providerProfile.upsert({
      where: { userId: user.id },
      update: { businessName: p.business, verified: true },
      create: { userId: user.id, businessName: p.business, verified: true },
    });
    providerIds[p.key] = profile.id;
  }

  const destIds: Record<string, string> = {};
  const areaIds: Record<string, string> = {};
  for (const d of data.destinations) {
    const { areas, ...fields } = d;
    const dest = await prisma.destination.create({ data: { ...fields } });
    destIds[d.slug] = dest.id;
    for (const [name, description] of areas) {
      const area = await prisma.area.create({ data: { name, description, destinationId: dest.id } });
      areaIds[`${d.slug}:${name}`] = area.id;
    }
  }

  const verified = new Date(data.VERIFIED);
  for (const [slug, list] of Object.entries(data.rules)) {
    for (const r of list) {
      await prisma.accessRule.create({
        data: {
          destinationId: destIds[slug],
          title: r.title,
          kind: r.kind,
          params: (r.params ?? Prisma.JsonNull) as Prisma.InputJsonValue,
          description: r.description,
          source: r.source,
          effectiveDate: new Date(r.effectiveDate),
          lastVerified: verified,
        },
      });
    }
  }
  for (const [slug, list] of Object.entries(data.advisories)) {
    for (const a of list) {
      await prisma.advisory.create({
        data: {
          destinationId: destIds[slug],
          type: a.type,
          area: a.area,
          message: a.message,
          startDate: new Date(a.startDate),
          endDate: a.endDate ? new Date(a.endDate) : null,
          source: a.source,
          lastVerified: verified,
        },
      });
    }
  }

  const imageFor: Record<string, string> = Object.fromEntries(data.destinations.map((d) => [d.slug, d.heroImage]));
  const today = toDay(new Date());
  for (const l of data.listings) {
    const listing = await prisma.listing.create({
      data: {
        type: l.type,
        title: l.title,
        description: l.description,
        destinationId: destIds[l.dest],
        areaId: l.area ? areaIds[`${l.dest}:${l.area}`] : null,
        providerId: providerIds[l.provider],
        basePrice: l.price,
        priceUnit: l.unit ?? 'PER_NIGHT',
        capacity: l.capacity,
        images: [l.image ?? imageFor[l.dest]],
        amenities: l.amenities ?? [],
        tags: l.tags ?? [],
        address: l.address,
        rating: l.rating ?? 0,
        reviewCount: l.reviews ?? 0,
        featured: l.featured ?? false,
      },
    });
    // explicit inventory for the next 90 days: weekends (Thu/Fri) cost 20% more
    if (l.inventory) {
      await prisma.availability.createMany({
        data: Array.from({ length: 90 }, (_, i) => {
          const date = addDays(today, i);
          const weekend = [4, 5].includes(date.getUTCDay());
          return { listingId: listing.id, date, slots: l.inventory!, price: Math.round(l.price * (weekend ? 1.2 : 1)) };
        }),
      });
    }
  }

  for (const [slug, list] of Object.entries(data.experiences)) {
    for (const e of list) {
      await prisma.experience.create({
        data: {
          title: e.title,
          description: e.description,
          destinationId: destIds[slug],
          durationHours: e.hours,
          price: e.price,
          capacity: 20,
          interests: e.interests,
          ruleTags: e.months ? [`months:${e.months.join(',')}`] : [],
          operatorVerified: e.verified ?? false,
          image: imageFor[slug],
        },
      });
    }
  }

  for (const [slug, list] of Object.entries(data.routes)) {
    for (const r of list) {
      await prisma.routeTemplate.create({
        data: {
          name: r.name,
          description: r.description,
          destinationId: destIds[slug],
          terrainType: r.terrain,
          durationHours: r.hours,
          ruleTags: r.tags,
          segments: {
            create: r.segments.map(([fromPoint, toPoint, distanceKm, restStop], order) => ({
              fromPoint, toPoint, distanceKm, restStop: restStop ?? false, order,
            })),
          },
        },
      });
    }
  }

  const pkgIds: Record<string, string> = {};
  for (const p of data.packages) {
    const pkg = await prisma.tourPackage.create({
      data: {
        slug: p.slug,
        title: p.title,
        summary: p.summary,
        destinationId: destIds[p.dest],
        durationDays: p.days,
        nights: p.nights,
        price: p.price,
        oldPrice: p.oldPrice,
        image: imageFor[p.dest],
        highlights: p.highlights,
        inclusions: p.inclusions,
        exclusions: p.exclusions,
        itinerary: p.itinerary,
        minGroup: p.min ?? 1,
        maxGroup: p.max ?? 20,
        featured: p.featured ?? false,
      },
    });
    pkgIds[p.slug] = pkg.id;
  }

  for (const r of data.reviews) {
    await prisma.review.create({
      data: {
        authorName: r.name,
        authorCity: r.city,
        rating: r.rating,
        comment: r.comment,
        destinationId: destIds[r.dest],
        packageId: r.pkg ? pkgIds[r.pkg] : null,
        approved: true,
      },
    });
  }

  for (const [key, value] of Object.entries(data.settings)) {
    await prisma.siteSetting.upsert({
      where: { key },
      update: { value: value as Prisma.InputJsonValue },
      create: { key, value: value as Prisma.InputJsonValue },
    });
  }

  // a few sample bookings so the admin dashboard has history
  const samples = [
    { slug: 'coxs-bazar-beach-escape-3d2n', days: 10, travellers: 2, status: 'CONFIRMED' as const },
    { slug: 'sajek-valley-cloud-tour-3d2n', days: 20, travellers: 4, status: 'PENDING' as const },
    { slug: 'bandarban-hills-explorer-3d2n', days: 5, travellers: 3, status: 'CANCELLED' as const },
  ];
  for (const s of samples) {
    const p = data.packages.find((x) => x.slug === s.slug)!;
    const start = addDays(today, s.days);
    const total = p.price * s.travellers;
    const booking = await prisma.booking.create({
      data: {
        code: randomCode('SP'),
        type: 'PACKAGE',
        userId: demo.user.id,
        status: s.status,
        idempotencyKey: `seed-${s.slug}`,
        travelDate: start,
        endDate: addDays(start, p.days - 1),
        travellers: s.travellers,
        contactName: 'Demo Traveller',
        contactPhone: '01700000000',
        totalEstimate: total,
        items: {
          title: p.title,
          destination: { id: destIds[p.dest], name: data.destinations.find((d) => d.slug === p.dest)!.name, slug: p.dest },
          lines: [{ kind: 'package', refId: pkgIds[p.slug], title: p.title, detail: `${s.travellers} × ৳${p.price}`, amount: total }],
        },
      },
    });
    if (s.status === 'CONFIRMED') {
      await prisma.paymentSandboxRecord.create({
        data: { bookingId: booking.id, amount: total, method: 'bKash (sandbox)', reference: randomCode('SBX', 10) },
      });
    }
  }

  console.log('Seed complete.');
  console.log(`  destinations ${data.destinations.length}, listings ${data.listings.length}, packages ${data.packages.length}`);
  if (admin.password) console.log(`  admin: ${admin.user.email} / ${admin.password}`);
  if (demo.password) console.log(`  demo:  ${demo.user.email} / ${demo.password}`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
