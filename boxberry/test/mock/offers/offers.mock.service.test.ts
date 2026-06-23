import { Test, TestingModule } from '@nestjs/testing';
import { OffersMockService } from '../../../src/mock/offers/offers.mock.service';
import { ResponseDto } from '../../../src/mock/offers/dto/response.dto';

describe('OffersMockService', () => {
  let service: OffersMockService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [OffersMockService],
    }).compile();

    service = module.get<OffersMockService>(OffersMockService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('count', () => {
    it('should return a ResponseDto with correct computed value for valid inputs', () => {
      const height = 10;
      const width = 20;
      const weight = 30;
      const address = 'Moscow';

      const result = service.count(height, width, weight, address);

      expect(result).toBeInstanceOf(ResponseDto);
      expect(result.sum).toBe(81);
    });

    it('should throw an error if address is empty string', () => {
      const height = 10;
      const width = 20;
      const weight = 30;
      const address = '';

      expect(() => service.count(height, width, weight, address)).toThrow(
        "Address can't be empty",
      );
    });

    it('should throw an error if address is null', () => {
      const height = 10;
      const width = 20;
      const weight = 30;
      const address = null as any;

      expect(() => service.count(height, width, weight, address)).toThrow(
        "Address can't be empty",
      );
    });

    it('should throw an error if address is undefined', () => {
      const height = 10;
      const width = 20;
      const weight = 30;
      const address = undefined as any;

      expect(() => service.count(height, width, weight, address)).toThrow(
        "Address can't be empty",
      );
    });

    it('should compute value correctly with different parameters', () => {
      const result = service.count(5, 5, 5, 'SPb');
      expect(result.sum).toBe(21.75);
    });
  });
});
