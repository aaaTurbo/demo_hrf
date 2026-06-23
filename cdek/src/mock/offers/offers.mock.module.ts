import { Module } from '@nestjs/common';
import { OffersMockController } from './offers.mock.controller';
import { OffersMockService } from './offers.mock.service';

@Module({
  providers: [OffersMockService],
  controllers: [OffersMockController],
})
export class OffersMockModule {}
