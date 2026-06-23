import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { OffersMockModule } from './mock/offers/offers.mock.module';

@Module({
  imports: [OffersMockModule],
  controllers: [AppController],
})
export class AppModule {}
