import { Controller, Get, Param } from '@nestjs/common'
import { MessageProducer } from './producer.service'
import { ApiOperation, ApiTags } from '@nestjs/swagger'

@ApiTags('Courses')
@Controller('anamnesis/:anamnesisId/')
export class ProducerController {
  constructor(private readonly messageProducer: MessageProducer) {}

  @ApiOperation({ summary: 'Start the creation of the course' })
  @Get('createCourse')
  async sendSqsMessage(@Param('anamnesisId') anamnesisId: string): Promise<void> {
    await this.messageProducer.sendMessage({ anamnesisId })
  }
}
