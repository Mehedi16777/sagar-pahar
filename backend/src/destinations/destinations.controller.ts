import { Controller, Get, NotFoundException, Param } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { Public } from '../common/decorators';
import { toDay } from '../common/utils';
import { PrismaService } from '../prisma/prisma.service';
import { RulesService } from '../rules/rules.service';

@ApiTags('destinations')
@Public()
@Controller('destinations')
export class DestinationsController {
  constructor(
    private readonly prisma: PrismaService,
    private readonly rules: RulesService,
  ) {}

  @Get()
  async list() {
    const rows = await this.prisma.destination.findMany({
      where: { active: true },
      orderBy: [{ sortOrder: 'asc' }, { name: 'asc' }],
      include: {
        _count: { select: { listings: { where: { active: true } }, packages: { where: { active: true } } } },
        packages: { where: { active: true }, select: { price: true }, orderBy: { price: 'asc' }, take: 1 },
      },
    });
    return rows.map(({ packages, ...d }) => ({ ...d, fromPrice: packages[0]?.price ?? null }));
  }

  @Get(':slug')
  async detail(@Param('slug') slug: string) {
    const today = toDay(new Date());
    const d = await this.prisma.destination.findFirst({
      where: { slug, active: true },
      include: {
        areas: { orderBy: { name: 'asc' } },
        rules: { where: { active: true }, orderBy: { effectiveDate: 'desc' } },
        advisories: {
          where: { active: true, OR: [{ endDate: null }, { endDate: { gte: today } }] },
          orderBy: { startDate: 'asc' },
        },
        routes: { include: { segments: { orderBy: { order: 'asc' } } } },
        experiences: { where: { active: true }, orderBy: { price: 'asc' } },
        packages: { where: { active: true }, orderBy: [{ featured: 'desc' }, { price: 'asc' }] },
        listings: {
          where: { active: true },
          orderBy: [{ featured: 'desc' }, { rating: 'desc' }],
          include: { area: { select: { name: true } } },
        },
        rentals: { where: { active: true }, include: { terms: true } },
        reviews: { where: { approved: true }, orderBy: { createdAt: 'desc' }, take: 6 },
      },
    });
    if (!d) throw new NotFoundException('Destination not found');

    // "Can I visit today?" — a day-trip check from the same rule engine the planner uses
    const status = this.rules.evaluate(d.rules, d.advisories, today, today);
    return { ...d, currentStatus: status };
  }
}
