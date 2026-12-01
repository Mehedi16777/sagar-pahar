import { Controller, Get, NotFoundException, Param, Query } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { ListingType, Prisma } from '@prisma/client';
import { Public } from '../common/decorators';
import { addDays, pageOf, paging, toDay } from '../common/utils';
import { PrismaService } from '../prisma/prisma.service';

const STAY_TYPES: ListingType[] = ['HOTEL', 'COTTAGE', 'HOMESTAY'];

@ApiTags('listings')
@Public()
@Controller('listings')
export class ListingsController {
  constructor(private readonly prisma: PrismaService) {}

  @Get()
  async search(
    @Query('destination') destination?: string,
    @Query('type') type?: string,
    @Query('q') q?: string,
    @Query('min') min?: string,
    @Query('max') max?: string,
    @Query('guests') guests?: string,
    @Query('sort') sort?: string,
    @Query('page') page?: string,
    @Query('pageSize') pageSize?: string,
  ) {
    // `?type=` arrives as an empty string from the stay-type filter, and `??` lets it
    // through — that used to build `{ in: [] }` and quietly match no listings at all.
    const types = (type || 'STAYS')
      .split(',')
      .flatMap((t) => (t === 'STAYS' ? STAY_TYPES : [t as ListingType]))
      .filter((t) => Object.values(ListingType).includes(t));

    const where: Prisma.ListingWhereInput = {
      active: true,
      type: { in: types },
      ...(destination ? { destination: { slug: destination } } : {}),
      ...(q ? { OR: [{ title: { contains: q, mode: 'insensitive' } }, { description: { contains: q, mode: 'insensitive' } }] } : {}),
      ...(min || max
        ? { basePrice: { ...(min ? { gte: Number(min) } : {}), ...(max ? { lte: Number(max) } : {}) } }
        : {}),
    };
    // a group can split across rooms, so capacity only filters single-unit listings out when
    // the request is small enough to fit one unit
    if (guests && Number(guests) <= 4) where.capacity = { gte: Number(guests) };

    const orderBy: Prisma.ListingOrderByWithRelationInput[] =
      sort === 'price_asc'
        ? [{ basePrice: 'asc' }]
        : sort === 'price_desc'
          ? [{ basePrice: 'desc' }]
          : [{ featured: 'desc' }, { rating: 'desc' }];

    const p = paging(page, pageSize);
    const [items, total] = await Promise.all([
      this.prisma.listing.findMany({
        where,
        orderBy,
        skip: p.skip,
        take: p.take,
        include: {
          destination: { select: { name: true, slug: true } },
          area: { select: { name: true } },
        },
      }),
      this.prisma.listing.count({ where }),
    ]);
    return pageOf(items, total, p.page, p.pageSize);
  }

  @Get(':id')
  async detail(@Param('id') id: string) {
    const today = toDay(new Date());
    const listing = await this.prisma.listing.findFirst({
      where: { id, active: true },
      include: {
        destination: { select: { id: true, name: true, slug: true, heroImage: true } },
        area: { select: { name: true } },
        provider: { select: { businessName: true, verified: true } },
        reviews: { where: { approved: true }, orderBy: { createdAt: 'desc' }, take: 10 },
        availability: {
          where: { date: { gte: today, lt: addDays(today, 30) } },
          orderBy: { date: 'asc' },
        },
      },
    });
    if (!listing) throw new NotFoundException('Listing not found');

    const similar = await this.prisma.listing.findMany({
      where: { active: true, destinationId: listing.destinationId, type: listing.type, id: { not: id } },
      orderBy: { rating: 'desc' },
      take: 3,
      include: { destination: { select: { name: true, slug: true } }, area: { select: { name: true } } },
    });
    return { ...listing, similar };
  }
}
