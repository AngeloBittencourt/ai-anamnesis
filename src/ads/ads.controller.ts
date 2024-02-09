import { Controller, Get, Param } from '@nestjs/common'
import { ApiOperation, ApiTags } from '@nestjs/swagger'
import { AdsService } from './ads.service'

@ApiTags('Ads')
@Controller('anamnesis/:courseId/ads')
export class AdsController {
  constructor(private readonly adsService: AdsService) {}

  @ApiOperation({ summary: 'Return ads event names' })
  @Get('names')
  async createEventname(@Param('courseId') courseId: string) {
    return await this.adsService.getEventNamesService(courseId)
  }

  @ApiOperation({ summary: 'Return ads event names' })
  @Get('content')
  async createEventConent(@Param('courseId') courseId: string) {
    return await this.adsService.createEventContentService(courseId)
  }
}
