import { Controller, Get } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { Public } from '../common/decorators';
import { readSettings } from '../content/content.controller';
import { PrismaService } from '../prisma/prisma.service';

/** One round-trip for everything the landing page renders. */
@ApiTags('home')
@Public()
@Controller('home')
export class HomeController {
  constructor(private readonly prisma: PrismaService) {}

  @Get()
  async home() {
    const [destinations, packages, stays, testimonials, settings, counts, travellers] = await Promise.all([
      this.prisma.destination.findMany({
        where: { active: true },
        orderBy: [{ sortOrder: 'asc' }, { name: 'asc' }],
        select: {
          id: true, name: true, nameBn: true, slug: true, tagline: true, heroImage: true,
          bestSeason: true, district: true, featured: true,
          _count: { select: { listings: { where: { active: true } }, packages: { where: { active: true } } } },
          packages: { where: { active: true }, select: { price: true }, orderBy: { price: 'asc' }, take: 1 },
        },
      }),
      this.prisma.tourPackage.findMany({
        where: { active: true, featured: true },
        orderBy: { price: 'asc' },
        take: 6,
        include: { destination: { select: { name: true, slug: true } } },
      }),
      this.prisma.listing.findMany({
        where: { active: true, featured: true, type: { in: ['HOTEL', 'COTTAGE', 'HOMESTAY'] } },
        orderBy: { rating: 'desc' },
        take: 6,
        include: { destination: { select: { name: true, slug: true } }, area: { select: { name: true } } },
      }),
      this.prisma.review.findMany({
        where: { approved: true },
        orderBy: [{ rating: 'desc' }, { createdAt: 'desc' }],
        take: 6,
        include: { destination: { select: { name: true } } },
      }),
      readSettings(this.prisma),
      Promise.all([
        this.prisma.destination.count({ where: { active: true } }),
        this.prisma.listing.count({ where: { active: true } }),
        this.prisma.tourPackage.count({ where: { active: true } }),
        this.prisma.booking.count({ where: { status: 'CONFIRMED' } }),
      ]),
      this.prisma.booking.aggregate({ where: { status: 'CONFIRMED' }, _sum: { travellers: true } }),
    ]);

    return {
      destinations: destinations.map(({ packages: p, ...d }) => ({ ...d, fromPrice: p[0]?.price ?? null })),
      featuredPackages: packages,
      featuredStays: stays,
      testimonials,
      settings,
      stats: {
        destinations: counts[0],
        listings: counts[1],
        packages: counts[2],
        bookings: counts[3],
        travellers: travellers._sum.travellers ?? 0,
      },
    };
  }
}
