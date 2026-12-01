import { Type } from 'class-transformer';
import {
  ArrayMaxSize,
  IsArray,
  IsBoolean,
  IsDateString,
  IsIn,
  IsInt,
  IsNumber,
  IsOptional,
  IsString,
  Max,
  Min,
} from 'class-validator';

export const STYLES = ['budget', 'standard', 'premium'] as const;
export type TravelStyle = (typeof STYLES)[number];

export class PlanDto {
  @IsString()
  destination!: string; // destination slug

  /** City the traveller starts from, e.g. dhaka, chattogram */
  @IsOptional()
  @IsString()
  origin: string = 'dhaka';

  @IsDateString()
  startDate!: string;

  @IsDateString()
  endDate!: string;

  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(30)
  travellers: number = 2;

  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  @Min(0)
  budget?: number;

  @IsOptional()
  @IsIn(STYLES)
  style: TravelStyle = 'standard';

  @IsOptional()
  @IsArray()
  @ArrayMaxSize(8)
  @IsString({ each: true })
  interests?: string[];

  @IsOptional()
  @IsBoolean()
  save?: boolean;
}
