import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsString, IsOptional, IsNumber, Min, Max } from 'class-validator';

export class CreateClubDto {
  @ApiProperty({ example: 'Rotaract Club of Nairobi' })
  @IsString()
  name: string;

  @ApiPropertyOptional({ example: 'A community service club based in Nairobi' })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiPropertyOptional({ example: 'Nairobi, Kenya' })
  @IsOptional()
  @IsString()
  location?: string;

  @ApiPropertyOptional({
    example: 7,
    description: 'Month the Rotary year starts (1–12). Defaults to 7 (July)',
    minimum: 1,
    maximum: 12,
  })
  @IsOptional()
  @IsNumber()
  @Min(1)
  @Max(12)
  rotaryYearStartMonth?: number;

  @ApiPropertyOptional({ example: 5000, description: 'Annual dues amount in KES', minimum: 0 })
  @IsOptional()
  @IsNumber()
  @Min(0)
  annualDuesAmount?: number;

  @ApiPropertyOptional({ example: 500, description: 'Per-meeting attendance fee in KES', minimum: 0 })
  @IsOptional()
  @IsNumber()
  @Min(0)
  meetingFee?: number;

  @ApiPropertyOptional({ example: '123456', description: 'M-Pesa paybill number' })
  @IsOptional()
  @IsString()
  paybillNumber?: string;

  @ApiPropertyOptional({ example: '654321', description: 'M-Pesa till number' })
  @IsOptional()
  @IsString()
  tillNumber?: string;
}
