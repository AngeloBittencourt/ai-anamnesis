import { Module } from '@nestjs/common';
import { SqsModule } from '@ssut/nestjs-sqs';
import * as AWS from 'aws-sdk';
import { AiInterfaceService } from 'src/ai-interface/ai-interface.service';
import { AnamnesisAiService } from 'src/anamnesis/anamnesis-ai.service';
import { AnamnesisService } from 'src/anamnesis/anamnesis.service';
import { CoursesAiService } from 'src/courses/courses-ai.service';
import { PrismaService } from 'src/database/prisma.service';
import { LanguagesService } from 'src/languages/languages.service';
import { QuestionsService } from 'src/questions/questions.service';
import { TutorsService } from 'src/tutors/tutors.service';
import { MessageHandler } from './consumer';

AWS.config.update({
  region: process.env.AWS_REGION,
  credentials: {
    accessKeyId: process.env.AWS_ACCESS_KEY_ID,
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
  },
});

@Module({
  imports: [
    SqsModule.register({
      consumers: [
        {
          name: process.env.AWS_QUEUE_NAME,
          queueUrl: process.env.AWS_QUEUE_URL,
          region: process.env.AWS_REGION,
        },
      ],
      producers: [],
    }),
  ],
  providers: [
    PrismaService,
    AnamnesisAiService,
    AiInterfaceService,
    MessageHandler,
    AnamnesisService,
    LanguagesService,
    TutorsService,
    QuestionsService,
    CoursesAiService,
  ],
  exports: [MessageHandler],
})
export class ConsumerModule {}
