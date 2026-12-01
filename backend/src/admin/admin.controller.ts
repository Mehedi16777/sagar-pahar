import { Body, Controller, Delete, Get, Param, Patch, Post, Put, Query } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { BookingStatus } from '@prisma/client';
import { IsIn } from 'class-validator';
import { BookingsService } from '../bookings/bookings.service';
import { readSettings } from '../content/content.controller';
import { AuthUser, CurrentUser, Roles } from '../common/decorators';
import { PrismaService } from '../prisma/prisma.service';
import { AdminService } from './admin.service';

class StatusDto {
  @IsIn(Object.values(BookingStatus))
  status!: BookingStatus;
}

@ApiTags('admin')
@ApiBearerAuth()
@Roles('ADMIN')
@Controller('admin')
export class AdminController {
  constructor(
    private readonly admin: AdminService,
    private readonly bookings: BookingsService,
    private readonly prisma: PrismaService,
  ) {}

  @Get('stats')
  stats() {
    return this.admin.stats();
  }

  @Get('options')
  options() {
    return this.admin.options();
  }

  @Get('bookings')
  listBookings(@Query() query: Record<string, string>) {
    return this.admin.bookings(query);
  }

  @Patch('bookings/:id/status')
  setStatus(@Param('id') id: string, @Body() dto: StatusDto, @CurrentUser() user: AuthUser) {
    return this.bookings.setStatus(id, dto.status, user.id);
  }

  @Get('settings')
  settings() {
    return readSettings(this.prisma);
  }

  @Put('settings/:key')
  saveSetting(@Param('key') key: string, @Body() body: { value: unknown }) {
    return this.admin.saveSetting(key, body.value);
  }

  // ---- generic resources (see resources.ts) ----

  @Get('r/:resource')
  list(@Param('resource') resource: string, @Query() query: Record<string, string>) {
    return this.admin.list(resource, query);
  }

  @Get('r/:resource/:id')
  get(@Param('resource') resource: string, @Param('id') id: string) {
    return this.admin.get(resource, id);
  }

  @Post('r/:resource')
  create(@Param('resource') resource: string, @Body() body: Record<string, unknown>) {
    return this.admin.create(resource, body);
  }

  @Patch('r/:resource/:id')
  update(@Param('resource') resource: string, @Param('id') id: string, @Body() body: Record<string, unknown>) {
    return this.admin.update(resource, id, body);
  }

  @Delete('r/:resource/:id')
  remove(@Param('resource') resource: string, @Param('id') id: string) {
    return this.admin.remove(resource, id);
  }
}
