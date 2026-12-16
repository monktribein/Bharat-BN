import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { JwtPayload } from '../auth/auth.types';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { Roles } from '../auth/decorators/roles.decorator';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import {
  CreateEntityDto,
  CreateRelationshipDto,
  QueryEntitiesDto,
  UpdateEntityDto,
} from './dto/entities.dto';
import { EntitiesService } from './entities.service';

@ApiTags('entities')
@Controller('entities')
export class EntitiesController {
  constructor(private readonly entitiesService: EntitiesService) {}

  @Get()
  @ApiOperation({ summary: 'Search and list universal entities across all types' })
  findAll(@Query() query: QueryEntitiesDto) {
    return this.entitiesService.findAll(query);
  }

  @Get(':slugOrId')
  @ApiOperation({ summary: 'Get a universal entity profile by slug or ID' })
  findOne(@Param('slugOrId') slugOrId: string) {
    return this.entitiesService.findBySlugOrId(slugOrId);
  }

  @Post()
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Create a new universal entity (business, person, association, etc.)' })
  create(@Body() dto: CreateEntityDto, @CurrentUser() user: JwtPayload) {
    return this.entitiesService.create(dto, user);
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Update entity profile, SEO metadata, or status' })
  update(
    @Param('id') id: string,
    @Body() dto: UpdateEntityDto,
    @CurrentUser() user: JwtPayload,
  ) {
    return this.entitiesService.update(id, dto, user);
  }

  @Post(':id/approve')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin', 'super_admin')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Admin-only: approve and verify an entity for live SEO indexing' })
  approve(@Param('id') id: string, @CurrentUser() user: JwtPayload) {
    return this.entitiesService.update(
      id,
      { status: 'approved', isVerified: true },
      user,
    );
  }

  @Post(':id/view')
  @ApiOperation({ summary: 'Increment real view counter for an entity' })
  incrementView(@Param('id') id: string) {
    return this.entitiesService.incrementViews(id);
  }

  @Get(':id/relationships')
  @ApiOperation({ summary: 'List entity relationships (founder_of, works_at, member_of, follows)' })
  getRelationships(@Param('id') id: string) {
    return this.entitiesService.getRelationships(id);
  }

  @Post(':id/relationships')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Connect two entities via a typed relationship' })
  addRelationship(
    @Param('id') id: string,
    @Body() dto: CreateRelationshipDto,
    @CurrentUser() user: JwtPayload,
  ) {
    return this.entitiesService.addRelationship(id, dto, user);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete an entity by id' })
  remove(@Param('id') id: string) {
    return this.entitiesService.remove(id);
  }

  @Post('upload-media')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Upload avatar, cover, or KYC document to Supabase Storage' })
  uploadMedia(
    @Body() body: { base64: string; fileName: string; bucket?: 'media' | 'kyc-docs' },
  ) {
    return this.entitiesService.uploadMedia(body);
  }

  @Get('audit-logs')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin', 'super_admin')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Admin: list recent audit logs' })
  getAuditLogs(@Query('limit') limit?: string) {
    return this.entitiesService.getAuditLogs(limit ? Number(limit) : 50);
  }

  @Patch('relationships/:relId/close')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Close a relationship (historical record)' })
  closeRelationship(
    @Param('relId') relId: string,
    @Body() body: { endDate?: string },
  ) {
    return this.entitiesService.closeRelationship(relId, body?.endDate);
  }

  @Patch(':id/admin-decision')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin', 'super_admin')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Admin: approve or reject an entity' })
  adminDecision(
    @Param('id') id: string,
    @Body() body: { status: 'approved' | 'rejected' | 'pending'; isVerified?: boolean },
  ) {
    return this.entitiesService.update(
      id,
      {
        status:
          body.status === 'rejected'
            ? 'suspended'
            : body.status === 'pending'
              ? 'pending_review'
              : 'approved',
        isVerified: body.isVerified,
      },
      { sub: 'admin', role: 'admin' } as any,
    );
  }
}
