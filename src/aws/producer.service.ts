import { Injectable } from '@nestjs/common'
import { SqsService } from '@ssut/nestjs-sqs'

@Injectable()
export class MessageProducer {
  constructor(private readonly sqsService: SqsService) {}
  async sendMessage(body: any): Promise<void> {
    const message: any = JSON.stringify(body)
    try {
      await this.sqsService.send(process.env.AWS_QUEUE_NAME, {
        id: body.anamnesisId || body.courseId,
        body: message
      })
    } catch (error) {
      console.error('error in producing queue!', error)
      throw new Error(error.message)
    }
  }

  //insert course

  //insert classe

  //update course

  //update classe
}
