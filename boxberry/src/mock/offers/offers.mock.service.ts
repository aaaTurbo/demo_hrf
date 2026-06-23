import { Injectable } from '@nestjs/common';
import { ResponseDto } from './dto/response.dto';

@Injectable()
export class OffersMockService {
  count(
    height: number,
    width: number,
    weight: number,
    address: string,
  ): ResponseDto {
    if (!address) throw new Error("Address can't be empty");

    return new ResponseDto((height + width + weight) * 1.25 + address.length);
  }
}
