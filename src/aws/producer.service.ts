import { Injectable } from '@nestjs/common';
import { SqsService } from '@ssut/nestjs-sqs';

@Injectable()
export class MessageProducer {
  constructor(private readonly sqsService: SqsService) {}
  async sendMessage(body: any) {
    const message: any = JSON.stringify(body);

    try {
      await this.sqsService.send(process.env.AWS_QUEUE_NAME, {
        id: body.anamnesisId,
        body: message,
      });
    } catch (error) {
      console.log('error in producing image!', error);
    }
  }
}
