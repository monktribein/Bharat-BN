import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsArray,
  IsBoolean,
  IsIn,
  IsObject,
  IsOptional,
  IsString,
  MinLength,
} from 'class-validator';
import {
  EntityStatus,
  EntityType,
  RelationshipType,
} from '../entities.types';

const ENTITY_TYPES: EntityType[] = [
  'business',
  'person',
  'association',
  'institution',
  'government',
];

const ENTITY_STATUSES: EntityStatus[] = [
  'draft',
  'pending_review',
  'approved',
  'suspended',
];

const RELATIONSHIP_TYPES: RelationshipType[] = [
  'founder_of',
  'works_at',
  'member_of',
  'partner_of',
  'branch_of',
  'endorsed_by',
  'follows',
];

export class CreateEntityDto {
  @ApiProperty({ enum: ENTITY_TYPES, example: 'person' })
  @IsIn(ENTITY_TYPES)
  type: EntityType;

  @ApiProperty({ example: 'Rahul Sharma' })
  @IsString()
  @MinLength(2)
  name: string;

  @ApiPropertyOptional({ example: 'rahul-sharma' })
  @IsOptional()
  @IsString()
  slug?: string;

  @ApiPropertyOptional({ example: 'noida' })
  @IsOptional()
  @IsString()
  citySlug?: string;

  @ApiPropertyOptional({ example: 'technology' })
  @IsOptional()
  @IsString()
  categorySlug?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsObject()
  profile?: {
    headline?: string;
    badge?: string;
    aboutText?: string;
    avatarUrl?: string;
    coverUrl?: string;
    email?: string;
    phone?: string;
    whatsapp?: string;
    website?: string;
    addressLine?: string;
    pincode?: string;
    location?: string;
    socialLinks?: Record<string, string>;
    services?: string[];
    sections?: Record<string, unknown>;
  };

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  metaTitle?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  metaDescription?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsArray()
  keywords?: string[];
}

export class UpdateEntityDto {
  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  @MinLength(2)
  name?: string;

  @ApiPropertyOptional({ enum: ENTITY_STATUSES })
  @IsOptional()
  @IsIn(ENTITY_STATUSES)
  status?: EntityStatus;

  @ApiPropertyOptional()
  @IsOptional()
  @IsBoolean()
  isVerified?: boolean;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  citySlug?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  categorySlug?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsObject()
  profile?: Record<string, unknown>;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  metaTitle?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  metaDescription?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsArray()
  keywords?: string[];
}

export class QueryEntitiesDto {
  @ApiPropertyOptional({ enum: ENTITY_TYPES })
  @IsOptional()
  @IsIn(ENTITY_TYPES)
  type?: EntityType;

  @ApiPropertyOptional({ enum: ENTITY_STATUSES })
  @IsOptional()
  @IsIn(ENTITY_STATUSES)
  status?: EntityStatus;

  @ApiPropertyOptional()
  @IsOptional()
  @IsBoolean()
  isVerified?: boolean;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  citySlug?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  categorySlug?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  q?: string;
}

export class CreateRelationshipDto {
  @ApiProperty({ example: 'BBN-ENT-123456' })
  @IsString()
  toEntityId: string;

  @ApiProperty({ enum: RELATIONSHIP_TYPES, example: 'founder_of' })
  @IsIn(RELATIONSHIP_TYPES)
  relationshipType: RelationshipType;

  @ApiPropertyOptional()
  @IsOptional()
  @IsObject()
  metadata?: Record<string, unknown>;
}
