import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { APP_GUARD, APP_INTERCEPTOR } from '@nestjs/core';
import { JwtModule } from '@nestjs/jwt';
import { ThrottlerGuard, ThrottlerModule } from '@nestjs/throttler';
import { AdminController } from './admin/admin.controller';
import { AdminService } from './admin/admin.service';
import { AgentService } from './agent/agent.service';
import { AppController } from './app.controller';
import { AuthController } from './auth/auth.controller';
import { AuthService } from './auth/auth.service';
import { BookingsController } from './bookings/bookings.controller';
import { BookingsService } from './bookings/bookings.service';
import { AuthGuard } from './common/guards/auth.guard';
import { SerializeInterceptor } from './common/interceptors/serialize.interceptor';
import { ContentController } from './content/content.controller';
import { DestinationsController } from './destinations/destinations.controller';
import { HomeController } from './home/home.controller';
import { ListingsController } from './listings/listings.controller';
import { PackagesController } from './packages/packages.controller';
import { PlannerController } from './planner/planner.controller';
import { PlannerService } from './planner/planner.service';
import { PrismaModule } from './prisma/prisma.module';
import { RulesModule } from './rules/rules.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    ThrottlerModule.forRoot([{ ttl: 60_000, limit: 300 }]),
    JwtModule.register({
      global: true,
      secret: process.env.JWT_SECRET || 'dev-only-secret-change-me',
      signOptions: { expiresIn: process.env.JWT_EXPIRES_IN || '7d' },
    }),
    PrismaModule,
    RulesModule,
  ],
  controllers: [
    AppController,
    AuthController,
    HomeController,
    DestinationsController,
    ListingsController,
    PackagesController,
    ContentController,
    PlannerController,
    BookingsController,
    AdminController,
  ],
  providers: [
    AuthService,
    PlannerService,
    AgentService,
    BookingsService,
    AdminService,
    { provide: APP_GUARD, useClass: ThrottlerGuard },
    { provide: APP_GUARD, useClass: AuthGuard },
    { provide: APP_INTERCEPTOR, useClass: SerializeInterceptor },
  ],
})
export class AppModule {}
