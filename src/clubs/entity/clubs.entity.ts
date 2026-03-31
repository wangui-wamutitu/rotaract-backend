import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity('clubs')
export class Club {
  @ApiProperty({ example: 'a1b2c3d4-e5f6-7890-abcd-ef1234567890' })
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ApiProperty({ example: 'Rotaract Club of Nairobi' })
  @Column({ unique: true })
  name: string;

  @ApiPropertyOptional({ example: 'A community service club based in Nairobi' })
  @Column({ nullable: true })
  description: string;

  @ApiPropertyOptional({ example: 'Nairobi, Kenya' })
  @Column({ nullable: true })
  location: string;

  @ApiProperty({ example: 7, description: 'Month the Rotary year starts (1–12)' })
  @Column({ name: 'rotary_year_start_month', default: 7 })
  rotaryYearStartMonth: number;

  @ApiPropertyOptional({ example: '2024-2025', description: 'Current Rotary year label' })
  @Column({ name: 'current_rotary_year', nullable: true })
  currentRotaryYear: string;

  @ApiProperty({ example: 5000, description: 'Annual dues amount in KES' })
  @Column({
    name: 'annual_dues_amount',
    type: 'decimal',
    precision: 10,
    scale: 2,
    default: 0,
  })
  annualDuesAmount: number;

  @ApiProperty({ example: 500, description: 'Per-meeting attendance fee in KES' })
  @Column({
    name: 'meeting_fee',
    type: 'decimal',
    precision: 10,
    scale: 2,
    default: 0,
  })
  meetingFee: number;

  @ApiPropertyOptional({ example: '123456', description: 'M-Pesa paybill number' })
  @Column({ name: 'paybill_number', nullable: true })
  paybillNumber: string;

  @ApiPropertyOptional({ example: '654321', description: 'M-Pesa till number' })
  @Column({ name: 'till_number', nullable: true })
  tillNumber: string;

  @ApiProperty({ example: true })
  @Column({ name: 'is_active', default: true })
  isActive: boolean;

  @ApiProperty({ example: '2024-07-01T00:00:00.000Z' })
  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @ApiProperty({ example: '2024-07-01T00:00:00.000Z' })
  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;
}
