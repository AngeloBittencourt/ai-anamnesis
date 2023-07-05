import { Controller, Get, HttpException, HttpStatus } from '@nestjs/common';
import { HealthcheckService } from './healthcheck.service';

@Controller('healthcheck')
export class HealthcheckController {
  constructor(private readonly healthcheckService: HealthcheckService) {}

  @Get()
  async heatlthcheck() {
    const dbStatus = await this.healthcheckService.checkDB();
    if (!dbStatus) {
      throw new HttpException(
        'Database is not available',
        HttpStatus.SERVICE_UNAVAILABLE,
      );
    }

    return {
      status: 'OK',
    };
  }
}
