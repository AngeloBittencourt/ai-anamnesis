import { Module } from '@nestjs/common';
import { SqsModule } from '@ssut/nestjs-sqs';
import { MessageHandler } from './consumer';
import * as AWS from 'aws-sdk';
import { AnamnesisService } from 'src/anamnesis/anamnesis.service';
import { LanguagesService } from 'src/languages/languages.service';
import { TutorsService } from 'src/tutors/tutors.service';
import { QuestionsService } from 'src/questions/questions.service';
import { PrismaService } from 'src/database/prisma.service';
import { AnamnesisAiService } from 'src/anamnesis/anamnesis-ai.service';
import { AiInterfaceService } from 'src/ai-interface/ai-interface.service';
import { CoursesAiService } from 'src/courses/courses-ia.service';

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
