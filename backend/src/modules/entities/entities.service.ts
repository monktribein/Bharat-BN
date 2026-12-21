import {
  BadRequestException,
  ConflictException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { v4 as uuidv4 } from 'uuid';
import { DatabaseService } from '../../database/database.service';
import { JwtPayload } from '../auth/auth.types';
import { UrlRegistryService } from '../url-registry/url-registry.service';
import {
  CreateEntityDto,
  CreateRelationshipDto,
  QueryEntitiesDto,
  UpdateEntityDto,
} from './dto/entities.dto';
import {
  EntityProfileData,
  EntityRelationship,
  EntityType,
  UniversalEntity,
} from './entities.types';

@Injectable()
export class EntitiesService {
  private readonly memoryEntities = new Map<string, UniversalEntity>();
  private readonly memoryRelationships: EntityRelationship[] = [];

  constructor(
    private readonly db: DatabaseService,
    private readonly urlRegistry: UrlRegistryService,
  ) {}

  private normalizeSlug(raw: string): string {
    return raw
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');
  }

  private buildCanonicalPath(type: EntityType, slug: string): string {
    switch (type) {
      case 'person':
        return `/people/${slug}`;
      case 'business':
        return `/biz/${slug}`;
      default:
        return `/${type}/${slug}`;
    }
  }

  private registerCanonicalUrl(entity: UniversalEntity): void {
    this.urlRegistry.registerUrl({
      id: `ent-url-${entity.id}`,
      path: entity.seo.canonicalUrl,
      owner: 'next',
      migrationState: 'completed',
      statusCode: 200,
      entityType: entity.type,
      entityId: entity.id,
    });
  }

  async findAll(query: QueryEntitiesDto): Promise<UniversalEntity[]> {
    const supabase = this.db.getSupabase();
    if (supabase) {
      let req = supabase
        .from('entities')
        .select('*, entity_profiles(*), seo_metadata(*)')
        .order('created_at', { ascending: false });

      if (query.type) req = req.eq('type', query.type);
      if (query.status) req = req.eq('status', query.status);
      if (query.citySlug) req = req.eq('city_slug', query.citySlug);
      if (query.categorySlug) req = req.eq('category_slug', query.categorySlug);
      if (query.q) req = req.ilike('name', `%${query.q.trim()}%`);

      const { data, error } = await req;
      if (error) throw new BadRequestException(error.message);
      return (data || []).map((row: any) => this.mapRowToEntity(row));
    }

    let list = Array.from(this.memoryEntities.values());
    if (query.type) list = list.filter((e) => e.type === query.type);
    if (query.status) list = list.filter((e) => e.status === query.status);
    if (query.citySlug) list = list.filter((e) => e.citySlug === query.citySlug);
    if (query.categorySlug) {
      list = list.filter((e) => e.categorySlug === query.categorySlug);
    }
    if (query.q) {
      const q = query.q.toLowerCase().trim();
      list = list.filter(
        (e) =>
          e.name.toLowerCase().includes(q) ||
          e.slug.toLowerCase().includes(q) ||
          (e.profile.aboutText || '').toLowerCase().includes(q),
      );
    }
    return list;
  }

  async findBySlugOrId(slugOrId: string): Promise<UniversalEntity> {
    const key = slugOrId.trim().toLowerCase();
    const supabase = this.db.getSupabase();

    if (supabase) {
      const { data } = await supabase
        .from('entities')
        .select('*, entity_profiles(*), seo_metadata(*)')
        .or(`slug.eq.${key},id.eq.${slugOrId.trim()}`)
        .maybeSingle();

      if (!data) {
        throw new NotFoundException(`Entity '${slugOrId}' not found`);
      }
      return this.mapRowToEntity(data);
    }

    const found =
      this.memoryEntities.get(slugOrId.trim()) ||
      Array.from(this.memoryEntities.values()).find((e) => e.slug === key);

    if (!found) {
      throw new NotFoundException(`Entity '${slugOrId}' not found`);
    }
    return found;
  }

  async create(dto: CreateEntityDto, actor: JwtPayload): Promise<UniversalEntity> {
    const slug = this.normalizeSlug(dto.slug || dto.name);
    if (!slug) {
      throw new BadRequestException('Valid name or slug is required');
    }

    const id = `BBN-${dto.type.slice(0, 3).toUpperCase()}-${uuidv4().slice(0, 8).toUpperCase()}`;
    const canonicalUrl = this.buildCanonicalPath(dto.type, slug);
    const now = new Date().toISOString();

    const profile: EntityProfileData = {
      headline: dto.profile?.headline || '',
      badge: dto.profile?.badge || '',
      aboutText: dto.profile?.aboutText || '',
      avatarUrl:
        dto.profile?.avatarUrl ||
        (dto.type === 'person' ? '/people/default-avatar.svg' : ''),
      coverUrl:
        dto.profile?.coverUrl ||
        (dto.type === 'person' ? '/people/default-cover.svg' : ''),
      email: dto.profile?.email || actor.email || '',
      phone: dto.profile?.phone || '',
      whatsapp: dto.profile?.whatsapp || '',
      website: dto.profile?.website || '',
      addressLine: dto.profile?.addressLine || '',
      pincode: dto.profile?.pincode || '',
      location: dto.profile?.location || '',
      socialLinks: dto.profile?.socialLinks || {},
      services: dto.profile?.services || [],
      sections: dto.profile?.sections || {},
    };

    const entity: UniversalEntity = {
      id,
      type: dto.type,
      name: dto.name.trim(),
      slug,
      status: (dto as any).status || 'pending_review',
      ownerUserId: actor.sub,
      isVerified: false,
      isClaimed: true,
      citySlug: dto.citySlug,
      categorySlug: dto.categorySlug,
      viewsCount: 0,
      profile,
      seo: {
        canonicalUrl,
        metaTitle: dto.metaTitle || `${dto.name.trim()} | BharatBN™`,
        metaDescription: dto.metaDescription || '',
        keywords: dto.keywords || [],
        isIndexed: false,
      },
      createdAt: now,
      updatedAt: now,
    };

    const supabase = this.db.getSupabase();
    if (supabase) {
      const { data: existingSlug } = await supabase
        .from('entities')
        .select('id')
        .eq('slug', slug)
        .maybeSingle();
      if (existingSlug) {
        throw new ConflictException(`Slug '${slug}' is already in use`);
      }

      const { error: entErr } = await supabase.from('entities').insert({
        id: entity.id,
        type: entity.type,
        name: entity.name,
        slug: entity.slug,
        status: entity.status,
        owner_user_id: actor.sub,
        is_verified: false,
        is_claimed: true,
        city_slug: entity.citySlug || null,
        category_slug: entity.categorySlug || null,
      });
      if (entErr) throw new BadRequestException(entErr.message);

      await supabase.from('entity_profiles').insert({
        entity_id: entity.id,
        headline: profile.headline,
        badge: profile.badge,
        about_text: profile.aboutText,
        avatar_url: profile.avatarUrl,
        cover_url: profile.coverUrl,
        email: profile.email,
        phone: profile.phone,
        whatsapp: profile.whatsapp,
        website: profile.website,
        address_line: profile.addressLine,
        pincode: profile.pincode,
        location: profile.location,
        social_links: profile.socialLinks,
        services: profile.services,
        sections: profile.sections,
      });

      await supabase.from('seo_metadata').insert({
        entity_id: entity.id,
        canonical_url: entity.seo.canonicalUrl,
        meta_title: entity.seo.metaTitle,
        meta_description: entity.seo.metaDescription,
        keywords: entity.seo.keywords,
        is_indexed: false,
      });

      this.registerCanonicalUrl(entity);
      return entity;
    }

    const dup = Array.from(this.memoryEntities.values()).find((e) => e.slug === slug);
    if (dup) {
      throw new ConflictException(`Slug '${slug}' is already in use`);
    }

    this.memoryEntities.set(entity.id, entity);
    this.registerCanonicalUrl(entity);
    return entity;
  }

  async update(
    id: string,
    dto: UpdateEntityDto,
    actor: JwtPayload,
  ): Promise<UniversalEntity> {
    const existing = await this.findBySlugOrId(id);
    const isAdmin = actor.role === 'admin' || actor.role === 'super_admin';

    if (existing.ownerUserId && existing.ownerUserId !== actor.sub && !isAdmin) {
      throw new ForbiddenException('Only the entity owner or an admin can edit this entity');
    }

    if (dto.status && dto.status !== existing.status && !isAdmin) {
      if (dto.status === 'approved' || dto.status === 'suspended') {
        throw new ForbiddenException('Only admins can approve or suspend entities');
      }
    }

    if (dto.isVerified !== undefined && dto.isVerified !== existing.isVerified && !isAdmin) {
      throw new ForbiddenException('Only admins can verify entities');
    }

    const updated: UniversalEntity = {
      ...existing,
      name: dto.name ? dto.name.trim() : existing.name,
      status: dto.status || existing.status,
      isVerified: dto.isVerified !== undefined ? dto.isVerified : existing.isVerified,
      citySlug: dto.citySlug !== undefined ? dto.citySlug : existing.citySlug,
      categorySlug:
        dto.categorySlug !== undefined ? dto.categorySlug : existing.categorySlug,
      profile: dto.profile
        ? { ...existing.profile, ...(dto.profile as Partial<EntityProfileData>) }
        : existing.profile,
      seo: {
        ...existing.seo,
        metaTitle: dto.metaTitle ?? existing.seo.metaTitle,
        metaDescription: dto.metaDescription ?? existing.seo.metaDescription,
        keywords: dto.keywords ?? existing.seo.keywords,
        isIndexed:
          (dto.status || existing.status) === 'approved' &&
          this.computeQualityScore({
            ...existing,
            status: dto.status || existing.status,
            citySlug: dto.citySlug !== undefined ? dto.citySlug : existing.citySlug,
            profile: dto.profile
              ? { ...existing.profile, ...(dto.profile as Partial<EntityProfileData>) }
              : existing.profile,
          }) >= 70,
      },
      updatedAt: new Date().toISOString(),
    };

    const supabase = this.db.getSupabase();
    if (supabase) {
      const { error } = await supabase
        .from('entities')
        .update({
          name: updated.name,
          status: updated.status,
          is_verified: updated.isVerified,
          city_slug: updated.citySlug || null,
          category_slug: updated.categorySlug || null,
          updated_at: updated.updatedAt,
        })
        .eq('id', existing.id);
      if (error) throw new BadRequestException(error.message);

      if (dto.profile) {
        await supabase
          .from('entity_profiles')
          .update({
            headline: updated.profile.headline,
            badge: updated.profile.badge,
            about_text: updated.profile.aboutText,
            avatar_url: updated.profile.avatarUrl,
            cover_url: updated.profile.coverUrl,
            email: updated.profile.email,
            phone: updated.profile.phone,
            whatsapp: updated.profile.whatsapp,
            website: updated.profile.website,
            address_line: updated.profile.addressLine,
            pincode: updated.profile.pincode,
            location: updated.profile.location,
            social_links: updated.profile.socialLinks,
            services: updated.profile.services,
            sections: updated.profile.sections,
            updated_at: updated.updatedAt,
          })
          .eq('entity_id', existing.id);
      }

      return updated;
    }

    this.memoryEntities.set(existing.id, updated);
    return updated;
  }

  async incrementViews(id: string): Promise<{ entityId: string; viewsCount: number }> {
    const existing = await this.findBySlugOrId(id);
    const nextViews = existing.viewsCount + 1;

    const supabase = this.db.getSupabase();
    if (supabase) {
      await supabase
        .from('entities')
        .update({ views_count: nextViews })
        .eq('id', existing.id);
      return { entityId: existing.id, viewsCount: nextViews };
    }

    existing.viewsCount = nextViews;
    this.memoryEntities.set(existing.id, existing);
    return { entityId: existing.id, viewsCount: nextViews };
  }

  async addRelationship(
    fromEntityId: string,
    dto: CreateRelationshipDto,
    actor: JwtPayload,
  ): Promise<EntityRelationship> {
    const fromEntity = await this.findBySlugOrId(fromEntityId);
    const toEntity = await this.findBySlugOrId(dto.toEntityId);
    const isAdmin = actor.role === 'admin' || actor.role === 'super_admin';

    if (
      dto.relationshipType !== 'follows' &&
      fromEntity.ownerUserId &&
      fromEntity.ownerUserId !== actor.sub &&
      !isAdmin
    ) {
      throw new ForbiddenException('Not authorized to create this relationship');
    }

    const rel: EntityRelationship = {
      id: uuidv4(),
      fromEntityId: fromEntity.id,
      toEntityId: toEntity.id,
      relationshipType: dto.relationshipType,
      metadata: dto.metadata || {},
      createdAt: new Date().toISOString(),
    };

    const supabase = this.db.getSupabase();
    if (supabase) {
      const { data, error } = await supabase
        .from('entity_relationships')
        .insert({
          from_entity_id: rel.fromEntityId,
          to_entity_id: rel.toEntityId,
          relationship_type: rel.relationshipType,
          metadata: rel.metadata,
        })
        .select('*')
        .single();
      if (error) throw new BadRequestException(error.message);
      return {
        id: data.id,
        fromEntityId: data.from_entity_id,
        toEntityId: data.to_entity_id,
        relationshipType: data.relationship_type,
        metadata: data.metadata,
        createdAt: data.created_at,
      };
    }

    const exists = this.memoryRelationships.find(
      (r) =>
        r.fromEntityId === rel.fromEntityId &&
        r.toEntityId === rel.toEntityId &&
        r.relationshipType === rel.relationshipType,
    );
    if (exists) return exists;

    this.memoryRelationships.push(rel);
    return rel;
  }

  async getRelationships(entityId: string): Promise<EntityRelationship[]> {
    const entity = await this.findBySlugOrId(entityId);
    const supabase = this.db.getSupabase();

    if (supabase) {
      const { data, error } = await supabase
        .from('entity_relationships')
        .select('*')
        .or(`from_entity_id.eq.${entity.id},to_entity_id.eq.${entity.id}`);
      if (error) throw new BadRequestException(error.message);
      return (data || []).map((r: any) => ({
        id: r.id,
        fromEntityId: r.from_entity_id,
        toEntityId: r.to_entity_id,
        relationshipType: r.relationship_type,
        metadata: r.metadata,
        createdAt: r.created_at,
      }));
    }

    return this.memoryRelationships.filter(
      (r) => r.fromEntityId === entity.id || r.toEntityId === entity.id,
    );
  }

  private mapRowToEntity(row: any): UniversalEntity {
    const prof = Array.isArray(row.entity_profiles)
      ? row.entity_profiles[0]
      : row.entity_profiles;
    const seo = Array.isArray(row.seo_metadata)
      ? row.seo_metadata[0]
      : row.seo_metadata;

    return {
      id: row.id,
      type: row.type,
      name: row.name,
      slug: row.slug,
      status: row.status,
      ownerUserId: row.owner_user_id || undefined,
      isVerified: Boolean(row.is_verified),
      isClaimed: Boolean(row.is_claimed),
      citySlug: row.city_slug || undefined,
      categorySlug: row.category_slug || undefined,
      viewsCount: Number(row.views_count || 0),
      profile: {
        headline: prof?.headline || '',
        badge: prof?.badge || '',
        aboutText: prof?.about_text || '',
        avatarUrl: prof?.avatar_url || '',
        coverUrl: prof?.cover_url || '',
        email: prof?.email || '',
        phone: prof?.phone || '',
        whatsapp: prof?.whatsapp || '',
        website: prof?.website || '',
        addressLine: prof?.address_line || '',
        pincode: prof?.pincode || '',
        location: prof?.location || '',
        socialLinks: prof?.social_links || {},
        services: prof?.services || [],
        sections: prof?.sections || {},
      },
      seo: {
        canonicalUrl:
          seo?.canonical_url || this.buildCanonicalPath(row.type, row.slug),
        metaTitle: seo?.meta_title || row.name,
        metaDescription: seo?.meta_description || '',
        keywords: seo?.keywords || [],
        isIndexed: Boolean(seo?.is_indexed),
      },
      createdAt: row.created_at,
      updatedAt: row.updated_at,
    };
  }

  private computeQualityScore(entity: UniversalEntity): number {
    let score = 0;
    if (entity.status === 'approved') score += 25;
    if ((entity.profile?.aboutText || '').trim().length >= 100) score += 25;
    if (
      (entity.profile?.headline || '').trim().length > 0 ||
      Object.keys(entity.profile?.sections || {}).length > 0
    ) {
      score += 20;
    }
    if (
      ((entity.profile?.location || '').trim().length > 0 || Boolean(entity.citySlug)) &&
      ((entity.profile?.phone || '').trim().length > 0 || (entity.profile?.website || '').trim().length > 0)
    ) {
      score += 15;
    }
    const avatar = entity.profile?.avatarUrl || '';
    if (avatar && !avatar.includes('default-avatar')) score += 15;
    return score;
  }

  async getAuditLogs(limit = 50) {
    const supabase = this.db.getSupabase();
    if (!supabase) return [];
    const { data, error } = await supabase
      .from('audit_logs')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(Math.min(200, Math.max(1, limit)));
    if (error || !data) return [];
    return data;
  }

  private async recordAuditLog(
    actorUserId: string,
    entityId: string,
    action: string,
    diff: Record<string, unknown>,
  ): Promise<void> {
    const supabase = this.db.getSupabase();
    if (!supabase) return;
    try {
      await supabase.from('audit_logs').insert({
        actor_user_id: actorUserId,
        entity_id: entityId,
        action,
        diff,
      });
    } catch {}
  }

  async remove(id: string): Promise<{ deleted: boolean; id: string }> {
    const supabase = this.db.getSupabase();
    if (supabase) {
      await supabase.from('entities').delete().eq('id', id);
    }
    this.memoryEntities.delete(id);
    await this.recordAuditLog('admin', id, 'entity_deleted', { id });
    return { deleted: true, id };
  }

  async uploadMedia(payload: {
    base64: string;
    fileName: string;
    bucket?: 'media' | 'kyc-docs';
  }): Promise<{ url: string; path: string; bucket: string }> {
    const bucket = payload.bucket === 'kyc-docs' ? 'kyc-docs' : 'media';
    const supabase = this.db.getSupabase();
    if (!supabase) {
      return { url: payload.base64, path: payload.fileName, bucket };
    }

    const match = payload.base64.match(/^data:([^;]+);base64,(.+)$/);
    const contentType = match ? match[1] : 'application/octet-stream';
    const rawBase64 = match ? match[2] : payload.base64;
    const buffer = Buffer.from(rawBase64, 'base64');
    const safeName = `${Date.now()}-${payload.fileName.replace(/[^a-zA-Z0-9._-]/g, '_')}`;

    const { error } = await supabase.storage
      .from(bucket)
      .upload(safeName, buffer, { contentType, upsert: true });

    if (error) {
      return { url: payload.base64, path: safeName, bucket };
    }

    if (bucket === 'kyc-docs') {
      const { data: signed } = await supabase.storage
        .from(bucket)
        .createSignedUrl(safeName, 60 * 60 * 24 * 7);
      return { url: signed?.signedUrl || safeName, path: safeName, bucket };
    }

    const { data: pub } = supabase.storage.from(bucket).getPublicUrl(safeName);
    return { url: pub.publicUrl, path: safeName, bucket };
  }

  async closeRelationship(relId: string, endDate?: string) {
    const supabase = this.db.getSupabase();
    if (!supabase) return { id: relId, is_current: false };
    const { data, error } = await supabase
      .from('entity_relationships')
      .update({
        end_date: endDate || new Date().toISOString().slice(0, 10),
        is_current: false,
      })
      .eq('id', relId)
      .select()
      .single();
    if (error) return { error: error.message };
    return data;
  }
}
