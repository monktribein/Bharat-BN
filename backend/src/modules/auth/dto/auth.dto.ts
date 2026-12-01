import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsEmail, IsIn, IsOptional, IsString, MinLength } from 'class-validator';
import { UserRole } from '../auth.types';

export class RegisterDto {
  @ApiProperty({ example: 'Rahul Sharma' })
  @IsString()
  @MinLength(2)
  fullName: string;

  @ApiPropertyOptional({ example: 'rahul@example.com' })
  @IsOptional()
  @IsEmail()
  email?: string;

  @ApiPropertyOptional({ example: '+919876543210' })
  @IsOptional()
  @IsString()
  phone?: string;

  @ApiProperty({ example: 'StrongPass@123' })
  @IsString()
  @MinLength(6)
  password: string;

  @ApiPropertyOptional({ enum: ['user', 'owner', 'partner'], default: 'owner' })
  @IsOptional()
  @IsIn(['user', 'owner', 'partner'])
  role?: Extract<UserRole, 'user' | 'owner' | 'partner'>;
}

export class LoginDto {
  @ApiProperty({ example: 'rahul@example.com' })
  @IsString()
  identifier: string;

  @ApiProperty({ example: 'StrongPass@123' })
  @IsString()
  @MinLength(6)
  password: string;
}

export class SendOtpDto {
  @ApiProperty({ example: 'rahul@example.com' })
  @IsString()
  @MinLength(3)
  identifier: string;
}

export class VerifyOtpDto {
  @ApiProperty({ example: 'rahul@example.com' })
  @IsString()
  @MinLength(3)
  identifier: string;

  @ApiProperty({ example: '123456' })
  @IsString()
  @MinLength(6)
  otp: string;
}
