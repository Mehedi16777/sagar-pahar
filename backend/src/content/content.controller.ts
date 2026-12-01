import { Body, Controller, Get, Post } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { Throttle } from '@nestjs/throttler';
import {
  IsEmail,
  IsInt,
  IsOptional,
  IsString,
  Length,
  Max,
  Min,
} from 'class-validator';
import { AuthUser, CurrentUser, Public } from '../common/decorators';
import { PrismaService } from '../prisma/prisma.service';

class ContactDto {
  @IsString() @Length(2, 80) name!: string;
  @IsEmail() email!: string;
  @IsOptional() @IsString() @Length(0, 20) phone?: string;
  @IsOptional() @IsString() @Length(0, 120) subject?: string;
  @IsString() @Length(10, 2000) message!: string;
}

class SubscribeDto {
  @IsEmail() email!: string;
}

class ReviewDto {
  @IsInt() @Min(1) @Max(5) rating!: number;
  @IsString() @Length(10, 1000) comment!: string;
  @IsOptional() @IsString() authorCity?: string;
  @IsOptional() @IsString() destinationId?: string;
  @IsOptional() @IsString() packageId?: string;
  @IsOptional() @IsString() listingId?: string;
}

export async function readSettings(prisma: PrismaService): Promise<Record<string, unknown>> {
  const rows = await prisma.siteSetting.findMany();
  return Object.fromEntries(rows.map((r) => [r.key, r.value]));
}

@ApiTags('content')
@Controller()
export class ContentController {
  constructor(private readonly prisma: PrismaService) {}

  @Public()
  @Get('settings')
  settings() {
    return readSettings(this.prisma);
  }

  @Public()
  @Throttle({ default: { limit: 5, ttl: 60_000 } })
  @Post('contact')
  async contact(@Body() dto: ContactDto) {
    await this.prisma.contactMessage.create({ data: dto });
    return { ok: true, message: 'Thanks! Our team will get back to you within 24 hours.' };
  }

  @Public()
  @Throttle({ default: { limit: 5, ttl: 60_000 } })
  @Post('subscribe')
  async subscribe(@Body() dto: SubscribeDto) {
    await this.prisma.subscriber.upsert({
      where: { email: dto.email.toLowerCase() },
      update: {},
      create: { email: dto.email.toLowerCase() },
    });
    return { ok: true, message: 'Subscribed — travel deals are on their way.' };
  }

  /** Signed-in travellers can leave a review; it goes live after admin approval. */
  @Post('reviews')
  async review(@CurrentUser() user: AuthUser, @Body() dto: ReviewDto) {
    await this.prisma.review.create({
      data: { ...dto, userId: user.id, authorName: user.name, approved: false },
    });
    return { ok: true, message: 'Thank you! Your review will appear after moderation.' };
  }
}
