import { Module } from '@nestjs/common';
import { UrlRegistryModule } from '../url-registry/url-registry.module';
import { EntitiesController } from './entities.controller';
import { EntitiesService } from './entities.service';

@Module({
  imports: [UrlRegistryModule],
  controllers: [EntitiesController],
  providers: [EntitiesService],
  exports: [EntitiesService],
})
export class EntitiesModule {}
