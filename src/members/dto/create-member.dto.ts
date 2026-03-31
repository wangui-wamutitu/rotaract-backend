import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsDate,
  IsEmail,
  IsEnum,
  IsOptional,
  IsString,
  IsUUID,
} from 'class-validator';

export class CreateMemberDto {
  @ApiProperty({ example: 'a1b2c3d4-e5f6-7890-abcd-ef1234567890', description: 'UUID of the club the member belongs to' })
  @IsUUID()
  clubId: string;

  @ApiPropertyOptional({ example: 'RAC-2024-001', description: 'Rotary International member ID' })
  @IsOptional()
  @IsString()
  rotaryIdNumber?: string;

  @ApiProperty({ example: 'Jane Doe' })
  @IsString()
  fullName: string;

  @ApiProperty({ example: 'Female', enum: ['Male', 'Female', 'Other'] })
  @IsEnum(['Male', 'Female', 'Other'])
  gender: 'Male' | 'Female' | 'Other';

  @ApiPropertyOptional({ example: 'Technology', description: 'Member\'s professional classification' })
  @IsOptional()
  @IsString()
  classification?: string;

  @ApiPropertyOptional({ example: 'Software Engineer', description: 'Member\'s job title or role' })
  @IsOptional()
  @IsString()
  designation?: string;

  @ApiProperty({ example: '+254712345678' })
  @IsString()
  phoneNumber: string;

  @ApiProperty({ example: 'jane.doe@example.com' })
  @IsEmail()
  email: string;

  @ApiPropertyOptional({ example: 'JANE DOE', description: 'Name as registered on M-Pesa' })
  @IsOptional()
  @IsString()
  mpesaRegisteredName?: string;

  @ApiPropertyOptional({ example: '+254712345678', description: 'M-Pesa phone number' })
  @IsOptional()
  @IsString()
  mpesaPhone?: string;

  @ApiPropertyOptional({ example: 'Active', enum: ['Active', 'Inactive', 'Alumni'] })
  @IsOptional()
  @IsEnum(['Active', 'Inactive', 'Alumni'])
  status?: 'Active' | 'Inactive' | 'Alumni';

  @ApiPropertyOptional({ example: 'Pending', enum: ['Complete', 'Pending', 'Late', 'Exempt'] })
  @IsOptional()
  @IsEnum(['Complete', 'Pending', 'Late', 'Exempt'])
  dueStatus?: 'Complete' | 'Pending' | 'Late' | 'Exempt';

  @ApiPropertyOptional({ example: '2024-07-01', description: 'Date the member joined the club' })
  @IsOptional()
  @IsDate()
  joinDate?: Date;

  @ApiPropertyOptional({ example: '1998-05-20' })
  @IsOptional()
  @IsDate()
  dateOfBirth?: Date;

  @ApiPropertyOptional({ example: 'https://example.com/photo.jpg' })
  @IsOptional()
  @IsString()
  profilePictureUrl?: string;

  @ApiPropertyOptional({
    example: { emailNotifications: true, smsNotifications: false, pushNotifications: true },
  })
  @IsOptional()
  notificationPreferences?: {
    emailNotifications: boolean;
    smsNotifications: boolean;
    pushNotifications: boolean;
  };
}
