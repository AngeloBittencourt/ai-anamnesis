import { Controller, Get, Param } from '@nestjs/common'
import { ApiOperation, ApiTags } from '@nestjs/swagger'
import { MessageProducer } from './producer.service'

@ApiTags('Courses')
@Controller('anamnesis/')
export class ProducerController {
  constructor(private readonly messageProducer: MessageProducer) {}

  @ApiOperation({ summary: 'Start the creation of the course' })
  @Get(':anamnesisId/createCourse')
  async sendSqsMessage(@Param('anamnesisId') anamnesisId: string): Promise<void> {
    await this.messageProducer.sendMessage({ anamnesisId })
  }

  @ApiOperation({ summary: 'Start the creation of the classes' })
  @Get(':courseId/createCourseClasses')
  async sendSqsMessageClass(@Param('courseId') courseId: string): Promise<void> {
    await this.messageProducer.sendMessage({ courseId })
  }
}
