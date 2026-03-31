import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Club } from 'src/clubs/entity/clubs.entity';
import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity('members')
export class Member {
  @ApiProperty({ example: 'a1b2c3d4-e5f6-7890-abcd-ef1234567890' })
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => Club, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'club_id' })
  club: Club;

  @ApiProperty({
    example: 'a1b2c3d4-e5f6-7890-abcd-ef1234567890',
    description: 'UUID of the club this member belongs to',
  })
  @Column({ name: 'club_id' })
  clubId: string;

  @ApiPropertyOptional({
    example: 'RAC-2024-001',
    description: 'Rotary International member ID',
  })
  @Column({ name: 'rotary_id_number', nullable: true })
  rotaryIdNumber: string;

  @ApiProperty({ example: 'Jane Doe' })
  @Column({ name: 'full_name' })
  fullName: string;

  @ApiProperty({ example: 'Female', enum: ['Male', 'Female', 'Other'] })
  @Column({ type: 'enum', enum: ['Male', 'Female', 'Other'] })
  gender: string;

  @ApiProperty({
    example: 'Technology',
    description: 'Professional classification',
  })
  @Column()
  classification: string;

  @ApiProperty({
    example: 'Software Engineer',
    description: 'Job title or role',
  })
  @Column()
  designation: string;

  @ApiProperty({ example: '+254712345678' })
  @Column({ name: 'phone_number' })
  phoneNumber: string;

  @ApiProperty({ example: 'jane.doe@example.com' })
  @Column()
  email: string;

  @ApiPropertyOptional({
    example: 'JANE DOE',
    description: 'Name as registered on M-Pesa',
  })
  @Column({ name: 'mpesa_registered_name', nullable: true })
  mpesaRegisteredName: string;

  @ApiPropertyOptional({
    example: '+254712345678',
    description: 'M-Pesa phone number',
  })
  @Column({ name: 'mpesa_phone', nullable: true })
  mpesaPhone: string;

  @ApiProperty({ example: 'Active', enum: ['Active', 'Inactive', 'Alumni'] })
  @Column({
    name: 'status',
    type: 'enum',
    enum: ['Active', 'Inactive', 'Alumni'],
    default: 'Active',
  })
  status: string;

  @ApiProperty({
    example: 'Pending',
    enum: ['Complete', 'Pending', 'Late', 'Exempt'],
  })
  @Column({
    name: 'due_status',
    type: 'enum',
    enum: ['Complete', 'Pending', 'Late', 'Exempt'],
    default: 'Pending',
  })
  duesStatus: string;

  @ApiProperty({
    example: 2500.0,
    description: 'Outstanding dues balance in KES',
  })
  @Column({
    name: 'dues_balance',
    type: 'decimal',
    precision: 10,
    scale: 2,
    default: 0,
  })
  duesBalance: number;

  @ApiProperty({
    example: '2024-07-01',
    description: 'Date the member joined the club',
  })
  @Column({ name: 'join_date', type: 'date' })
  joinDate: Date;

  @ApiProperty({ example: '1998-05-20' })
  @Column({ name: 'date_of_birth', type: 'date' })
  dateOfBirth: Date;

  @ApiPropertyOptional({
    example: 'ExponentPushToken[xxxx]',
    description: 'Expo push notification token',
  })
  @Column({ name: 'expo_push_token', nullable: true })
  expoPushToken: string;

  @ApiPropertyOptional({ example: 'https://example.com/photo.jpg' })
  @Column({ name: 'profile_photo_url', nullable: true })
  profilePhotoUrl: string;

  @ApiPropertyOptional({
    example: {
      emailNotifications: true,
      smsNotifications: false,
      pushNotifications: true,
    },
  })
  @Column({ name: 'notification_preferences', type: 'json', nullable: true })
  notificationPreferences: Record<string, any>;

  @Column({ name: 'password_hash' })
  passwordHash: string;

  @ApiProperty({ example: '2024-07-01T00:00:00.000Z' })
  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @ApiProperty({ example: '2024-07-01T00:00:00.000Z' })
  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;
}
