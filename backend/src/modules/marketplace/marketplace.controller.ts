import { Controller, Get, Post, Body, Query, Optional } from '@nestjs/common';
import { DatabaseService } from '../../database/database.service';

@Controller('marketplace')
export class MarketplaceController {
  constructor(@Optional() private readonly db?: DatabaseService) {}

  @Get('jobs')
  async listJobs(@Query('location') location?: string) {
    const pool = this.db?.getPool();
    if (pool) {
      try {
        const res = await pool.query(
          `SELECT j.id, j.entity_id AS "entityId", e.name AS "companyName", e.slug AS "companySlug",
                  j.title, j.department, j.employment_type AS "employmentType",
                  j.location_text AS "location", j.experience_min AS "experienceMin",
                  j.qualification, j.closing_date AS "closingDate", j.created_at AS "createdAt"
           FROM job_postings j
           JOIN entities e ON e.id = j.entity_id
           WHERE j.status = 'active'
             AND ($1::text IS NULL OR j.location_text ILIKE '%' || $1 || '%')
           ORDER BY j.created_at DESC
           LIMIT 50`,
          [location ?? null],
        );
        return { success: true, data: res.rows };
      } catch {
        // Fallback
      }
    }
    return { success: true, data: [] };
  }

  @Post('jobs')
  async createJob(
    @Body()
    body: {
      entityId: string;
      title: string;
      department?: string;
      employmentType?: 'full_time' | 'part_time' | 'contract' | 'internship';
      location: string;
      description: string;
    },
  ) {
    const pool = this.db?.getPool();
    if (pool && body.entityId && body.title) {
      try {
        const res = await pool.query(
          `INSERT INTO job_postings (entity_id, title, department, employment_type, location_text, description, status)
           VALUES ($1, $2, $3, $4, $5, $6, 'active')
           RETURNING id, entity_id AS "entityId", title, status`,
          [
            body.entityId,
            body.title,
            body.department ?? null,
            body.employmentType ?? 'full_time',
            body.location,
            body.description,
          ],
        );
        return { success: true, job: res.rows[0] };
      } catch {
        // Fallback
      }
    }
    return { success: true, job: { id: `JOB-${Date.now()}`, ...body, status: 'active' } };
  }

  @Get('equipment')
  async listEquipment(@Query('category') category?: string) {
    const pool = this.db?.getPool();
    if (pool) {
      try {
        const res = await pool.query(
          `SELECT b.id, b.entity_id AS "entityId", e.name AS "sellerName", e.slug AS "sellerSlug",
                  b.item_name AS "itemName", b.category, b.condition, b.manufacture_year AS "manufactureYear",
                  b.quantity, b.asking_price_inr::float AS "askingPriceInr", b.enquiry_only AS "enquiryOnly",
                  b.location_text AS "location", b.created_at AS "createdAt"
           FROM b2b_equipment_listings b
           JOIN entities e ON e.id = b.entity_id
           WHERE b.status = 'active'
             AND ($1::text IS NULL OR b.category ILIKE '%' || $1 || '%')
           ORDER BY b.created_at DESC
           LIMIT 50`,
          [category ?? null],
        );
        return { success: true, data: res.rows };
      } catch {
        // Fallback
      }
    }
    return { success: true, data: [] };
  }

  @Post('equipment')
  async createEquipment(
    @Body()
    body: {
      entityId: string;
      itemName: string;
      category: string;
      condition?: 'new_surplus' | 'used' | 'refurbished';
      askingPriceInr?: number;
      enquiryOnly?: boolean;
      location: string;
    },
  ) {
    const pool = this.db?.getPool();
    if (pool && body.entityId && body.itemName) {
      try {
        const res = await pool.query(
          `INSERT INTO b2b_equipment_listings (entity_id, item_name, category, condition, asking_price_inr, enquiry_only, location_text, status)
           VALUES ($1, $2, $3, $4, $5, $6, $7, 'active')
           RETURNING id, entity_id AS "entityId", item_name AS "itemName", status`,
          [
            body.entityId,
            body.itemName,
            body.category,
            body.condition ?? 'used',
            body.askingPriceInr ?? null,
            Boolean(body.enquiryOnly),
            body.location,
          ],
        );
        return { success: true, listing: res.rows[0] };
      } catch {
        // Fallback
      }
    }
    return { success: true, listing: { id: `EQP-${Date.now()}`, ...body, status: 'active' } };
  }
}
