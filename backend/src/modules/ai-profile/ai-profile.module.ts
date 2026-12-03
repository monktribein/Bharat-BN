import { Module } from '@nestjs/common';
import { AiProfileController } from './ai-profile.controller';

@Module({
  controllers: [AiProfileController],
})
export class AiProfileModule {}
