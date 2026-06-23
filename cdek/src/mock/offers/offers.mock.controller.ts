import { Body, Controller, Inject, Post } from '@nestjs/common';
import { RequestDto } from './dto/request.dto';
import { ResponseDto } from './dto/response.dto';
import { OffersMockService } from './offers.mock.service';

@Controller('offer')
export class OffersMockController {
  constructor(
    @Inject(OffersMockService) private readonly service: OffersMockService,
  ) {}

  @Post()
  countOffer(@Body() dto: RequestDto): ResponseDto {
    return this.service.count(dto.height, dto.width, dto.weight, dto.address);
  }
}
