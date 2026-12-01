import { Controller, Get, NotFoundException, Param, Query } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { Prisma } from '@prisma/client';
import { Public } from '../common/decorators';
import { pageOf, paging } from '../common/utils';
import { PrismaService } from '../prisma/prisma.service';

@ApiTags('packages')
@Public()
@Controller('packages')
export class PackagesController {
  constructor(private readonly prisma: PrismaService) {}

  @Get()
  async list(
    @Query('destination') destination?: string,
    @Query('q') q?: string,
    @Query('days') days?: string,
    @Query('max') max?: string,
    @Query('sort') sort?: string,
    @Query('page') page?: string,
    @Query('pageSize') pageSize?: string,
  ) {
    const where: Prisma.TourPackageWhereInput = {
      active: true,
      ...(destination ? { destination: { slug: destination } } : {}),
      ...(q ? { OR: [{ title: { contains: q, mode: 'insensitive' } }, { summary: { contains: q, mode: 'insensitive' } }] } : {}),
      ...(days ? { durationDays: { lte: Number(days) } } : {}),
      ...(max ? { price: { lte: Number(max) } } : {}),
    };
    const orderBy: Prisma.TourPackageOrderByWithRelationInput[] =
      sort === 'price_asc'
        ? [{ price: 'asc' }]
        : sort === 'price_desc'
          ? [{ price: 'desc' }]
          : sort === 'duration'
            ? [{ durationDays: 'asc' }]
            : [{ featured: 'desc' }, { price: 'asc' }];

    const p = paging(page, pageSize);
    const [items, total] = await Promise.all([
      this.prisma.tourPackage.findMany({
        where,
        orderBy,
        skip: p.skip,
        take: p.take,
        include: { destination: { select: { name: true, slug: true } } },
      }),
      this.prisma.tourPackage.count({ where }),
    ]);
    return pageOf(items, total, p.page, p.pageSize);
  }

  @Get(':slug')
  async detail(@Param('slug') slug: string) {
    const pkg = await this.prisma.tourPackage.findFirst({
      where: { slug, active: true },
      include: {
        destination: {
          select: {
            id: true, name: true, slug: true, heroImage: true, bestSeason: true,
            rules: { where: { active: true }, select: { title: true, description: true, source: true, lastVerified: true } },
          },
        },
        reviews: { where: { approved: true }, orderBy: { createdAt: 'desc' }, take: 10 },
      },
    });
    if (!pkg) throw new NotFoundException('Package not found');

    const related = await this.prisma.tourPackage.findMany({
      where: { active: true, id: { not: pkg.id }, destinationId: pkg.destinationId },
      take: 3,
      include: { destination: { select: { name: true, slug: true } } },
    });
    return { ...pkg, related };
  }
}
