import { Controller, Get, HttpStatus } from '@nestjs/common';

@Controller('api')
export class AppController {
  constructor() {}

  @Get('healthy')
  ok(): HttpStatus {
    return HttpStatus.OK;
  }
}
