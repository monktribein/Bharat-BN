import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { DatabaseModule } from './database/database.module';
import { AuthModule } from './modules/auth/auth.module';
import { EntitiesModule } from './modules/entities/entities.module';
import { UrlRegistryModule } from './modules/url-registry/url-registry.module';
import { BusinessesModule } from './modules/businesses/businesses.module';
import { TaxonomyModule } from './modules/taxonomy/taxonomy.module';
import { ClaimsModule } from './modules/claims/claims.module';
import { FranchiseModule } from './modules/franchise/franchise.module';
import { LeadsModule } from './modules/leads/leads.module';
import { PayAsYouRankModule } from './modules/pay-as-you-rank/pay-as-you-rank.module';
import { CommerceModule } from './modules/commerce/commerce.module';
import { AiProfileModule } from './modules/ai-profile/ai-profile.module';
import { SocialModule } from './modules/social/social.module';
import { MarketplaceModule } from './modules/marketplace/marketplace.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    DatabaseModule,
    AuthModule,
    EntitiesModule,
    UrlRegistryModule,
    BusinessesModule,
    TaxonomyModule,
    ClaimsModule,
    FranchiseModule,
    LeadsModule,
    PayAsYouRankModule,
    CommerceModule,
    AiProfileModule,
    SocialModule,
    MarketplaceModule,
  ],
})
export class AppModule {}

