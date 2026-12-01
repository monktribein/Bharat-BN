export type EntityType =
  | 'business'
  | 'person'
  | 'association'
  | 'institution'
  | 'government';

export type EntityStatus =
  | 'draft'
  | 'pending_review'
  | 'approved'
  | 'suspended';

export type RelationshipType =
  | 'founder_of'
  | 'works_at'
  | 'member_of'
  | 'partner_of'
  | 'branch_of'
  | 'endorsed_by'
  | 'follows';

export interface EntityProfileData {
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
}

export interface EntitySeoMetadata {
  canonicalUrl: string;
  metaTitle?: string;
  metaDescription?: string;
  keywords?: string[];
  isIndexed: boolean;
}

export interface UniversalEntity {
  id: string;
  type: EntityType;
  name: string;
  slug: string;
  status: EntityStatus;
  ownerUserId?: string;
  isVerified: boolean;
  isClaimed: boolean;
  citySlug?: string;
  categorySlug?: string;
  viewsCount: number;
  profile: EntityProfileData;
  seo: EntitySeoMetadata;
  createdAt: string;
  updatedAt: string;
}

export interface EntityRelationship {
  id: string;
  fromEntityId: string;
  toEntityId: string;
  relationshipType: RelationshipType;
  metadata?: Record<string, unknown>;
  createdAt: string;
}
