import { Controller, Post, Body, Optional } from '@nestjs/common';
import { DatabaseService } from '../../database/database.service';

export interface GenerateProfileDto {
  entityId?: string;
  name: string;
  entityType?: 'business' | 'person' | 'association' | 'institution' | 'government';
  category: string;
  city: string;
  services?: string[];
  highlights?: string;
}

@Controller('ai-profile')
export class AiProfileController {
  constructor(@Optional() private readonly db?: DatabaseService) {}

  @Post('generate')
  async generateProfileContent(@Body() body: GenerateProfileDto) {
    const name = body.name?.trim() || 'Your Business';
    const category = body.category?.trim() || 'Services';
    const city = body.city?.trim() || 'India';
    const services = body.services?.length ? body.services : [category];

    const pool = this.db?.getPool();
    let existingMatches: Array<{ id: string; name: string; slug: string }> = [];

    if (pool && name) {
      try {
        const dupRes = await pool.query(
          `SELECT id, name, slug FROM entities WHERE LOWER(name) = LOWER($1) LIMIT 5`,
          [name],
        );
        existingMatches = dupRes.rows;
      } catch {
        // Ignore if DB unavailable
      }
    }

    const description = `${name} is a verified ${category.toLowerCase()} provider located in ${city}. Offering ${services.join(', ')}, ${name} focuses on reliable service delivery and direct customer support.${body.highlights ? ` ${body.highlights}` : ''}`;

    const seoTitle = `${name} — ${category} in ${city} | BharatBN`;
    const seoDescription = `Connect with ${name} in ${city} for ${services.slice(0, 3).join(', ')}. View verified contact details, services, and enquiries on BharatBN.`;

    const faqs = [
      {
        question: `What services does ${name} offer in ${city}?`,
        answer: `${name} provides ${services.join(', ')} in ${city}.`,
      },
      {
        question: `How can I contact ${name}?`,
        answer: `You can reach ${name} directly through the verified phone, WhatsApp, or enquiry options on their BharatBN profile.`,
      },
    ];

    const socialCaption = `Discover ${name} in ${city} — trusted ${category} now verified on BharatBN! #BharatBN #${city.replace(/\s+/g, '')} #${category.replace(/\s+/g, '')}`;

    const generated = {
      description,
      seoTitle,
      seoDescription,
      faqs,
      suggestedCategories: [category, ...services.slice(0, 2)],
      socialCaption,
    };

    if (pool && body.entityId) {
      try {
        await pool.query(
          `INSERT INTO ai_generation_logs (entity_id, input_payload, generated_output, review_status)
           VALUES ($1, $2::jsonb, $3::jsonb, 'draft')`,
          [body.entityId, JSON.stringify(body), JSON.stringify(generated)],
        );
      } catch {
        // Ignore if entityId doesn't exist yet
      }
    }

    return {
      success: true,
      reviewStatus: 'draft',
      duplicateWarning: existingMatches.length > 0,
      existingMatches,
      generated,
    };
  }
}
