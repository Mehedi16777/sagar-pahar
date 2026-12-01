import { Type } from 'class-transformer';
import {
  Equals,
  IsBoolean,
  IsDateString,
  IsIn,
  IsInt,
  IsOptional,
  IsString,
  Length,
  Matches,
  Max,
  Min,
  ValidateIf,
} from 'class-validator';
import { STYLES, TravelStyle } from '../../planner/dto/plan.dto';

export const BOOKING_TYPES = ['PACKAGE', 'LISTING', 'PLAN'] as const;
export type BookingType = (typeof BOOKING_TYPES)[number];

export class QuoteDto {
  @IsIn(BOOKING_TYPES)
  type!: BookingType;

  @ValidateIf((o) => o.type === 'PACKAGE')
  @IsString()
  packageId?: string;

  @ValidateIf((o) => o.type === 'LISTING')
  @IsString()
  listingId?: string;

  @ValidateIf((o) => o.type === 'PLAN')
  @IsString()
  destination?: string;

  @IsDateString()
  startDate!: string;

  /** Required for stays (check-out) and plans; packages derive it from their duration. */
  @IsOptional()
  @IsDateString()
  endDate?: string;

  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(30)
  travellers: number = 1;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(20)
  units?: number;

  @IsOptional()
  @IsIn(STYLES)
  style?: TravelStyle;

  @IsOptional()
  @IsString()
  origin?: string;
}

export class CreateBookingDto extends QuoteDto {
  @IsString()
  @Length(8, 80)
  idempotencyKey!: string;

  @IsString()
  @Length(2, 80)
  contactName!: string;

  @Matches(/^(\+?88)?01[3-9]\d{8}$/, { message: 'Enter a valid Bangladeshi mobile number' })
  contactPhone!: string;

  @IsOptional()
  @IsString()
  @Length(0, 500)
  note?: string;

  /** Explicit traveller approval — the platform never books without it. */
  @IsBoolean()
  @Equals(true, { message: 'Please review and approve the booking before confirming' })
  approved!: boolean;
}

export class PayDto {
  @IsIn(['bkash', 'nagad', 'card'])
  method!: 'bkash' | 'nagad' | 'card';
}
