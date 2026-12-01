import { Body, Controller, Get, HttpCode, Post } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { Throttle } from '@nestjs/throttler';
import { IsIn, IsOptional, IsString, Length } from 'class-validator';
import { AgentService, Lang } from '../agent/agent.service';
import { AuthUser, CurrentUser, Public } from '../common/decorators';
import { PrismaService } from '../prisma/prisma.service';
import { PlanDto } from './dto/plan.dto';
import { originName, PlannerService } from './planner.service';

class AskDto {
  @IsString()
  @Length(3, 1000)
  message!: string;

  @IsOptional()
  @IsIn(['en', 'bn'])
  lang: Lang = 'en';
}

@ApiTags('planner')
@Controller()
export class PlannerController {
  constructor(
    private readonly planner: PlannerService,
    private readonly agent: AgentService,
    private readonly prisma: PrismaService,
  ) {}

  @Public()
  @Throttle({ default: { limit: 30, ttl: 60_000 } })
  @HttpCode(200)
  @Post('planner/plan')
  async plan(@Body() dto: PlanDto, @CurrentUser() user?: AuthUser) {
    const plan = await this.planner.plan(dto, user?.id);
    const summary = await this.agent.narrate(plan, 'en');
    return { ...plan, summary, mode: this.agent.mode };
  }

  @Public()
  @Throttle({ default: { limit: 15, ttl: 60_000 } })
  @HttpCode(200)
  @Post('agent/ask')
  ask(@Body() dto: AskDto, @CurrentUser() user?: AuthUser) {
    return this.agent.ask(dto.message, dto.lang, user?.id);
  }

  /** Cities with at least one listed intercity route, Dhaka first. */
  @Public()
  @Get('planner/origins')
  async origins() {
    const rows = await this.prisma.listing.findMany({
      where: { active: true, type: 'TRANSPORT', tags: { has: 'intercity' } },
      select: { tags: true },
    });
    const slugs = [...new Set(rows.flatMap((r) => r.tags.filter((t) => t.startsWith('from:')).map((t) => t.slice(5))))];
    slugs.sort((a, b) => (a === 'dhaka' ? -1 : b === 'dhaka' ? 1 : a.localeCompare(b)));
    return slugs.map((slug) => ({ slug, name: originName(slug) }));
  }

  @Public()
  @Get('agent/status')
  status() {
    return { mode: this.agent.mode };
  }

  @Get('trips/me')
  myTrips(@CurrentUser() user: AuthUser) {
    return this.prisma.trip.findMany({
      where: { userId: user.id },
      orderBy: { createdAt: 'desc' },
      take: 20,
    });
  }
}
