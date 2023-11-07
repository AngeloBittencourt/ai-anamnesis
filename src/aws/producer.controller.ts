import { Controller, Get, Param } from '@nestjs/common';
import { MessageProducer } from './producer.service';

@Controller('anamnesis/:anamnesisId/')
export class ProducerController {
  constructor(private readonly messageProducer: MessageProducer) {}

  @Get('createCourse')
  async sendSqsMessage(@Param('anamnesisId') anamnesisId: string) {
    this.messageProducer.sendMessage({ anamnesisId });
  }
}
