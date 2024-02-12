import { HttpModule } from '@nestjs/axios'
import { Module } from '@nestjs/common'
import { SqsModule } from '@ssut/nestjs-sqs'
import * as AWS from 'aws-sdk'
import { AiInterfaceService } from 'src/ai-interface/ai-interface.service'
import { AnamnesisAiService } from 'src/anamnesis/anamnesis-ai.service'
import { AnamnesisService } from 'src/anamnesis/anamnesis.service'
import { CoursesAiService } from 'src/courses/courses-ai.service'
import { CoursesRepository } from 'src/courses/courses.repository'
import { CoursesService } from 'src/courses/courses.service'
import { PrismaService } from 'src/database/prisma.service'
import { LanguagesService } from 'src/languages/languages.service'
import { QuestionsService } from 'src/questions/questions.service'
import { TutorsService } from 'src/tutors/tutors.service'
import { AnamnesisRepository } from '../anamnesis/anamnesis.repository'
import { ChoicesRepository } from './../choices/choices.repository'
import { LanguageAiService } from './../languages/language-ai.service'
import { LanguagesRepository } from './../languages/language.repository'
import { PromptRepository } from './../prompts/prompt.repository'
import { PromptService } from './../prompts/prompt.service'
import { QuestionsAiService } from './../questions/questions-ai.service'
import { QuestionsRepository } from './../questions/questions.repository'
import { TutorsAiService } from './../tutors/tutors-ai.service'
import { TutorsRepository } from './../tutors/tutors.repository'
import { ConsumerService } from './consumer.service'

AWS.config.update({
  region: process.env.AWS_REGION,
  credentials: {
    accessKeyId: process.env.AWS_ACCESS_KEY_ID,
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY
  }
})

@Module({
  imports: [
    HttpModule,
    SqsModule.register({
      consumers: [
        {
          name: process.env.AWS_QUEUE_NAME,
          queueUrl: process.env.AWS_QUEUE_URL,
          region: process.env.AWS_REGION
        }
      ],
      producers: []
    })
  ],
  providers: [
    PrismaService,
    AnamnesisAiService,
    AiInterfaceService,
    ConsumerService,
    AnamnesisService,
    LanguagesService,
    TutorsService,
    CoursesAiService,
    CoursesService,
    QuestionsAiService,
    QuestionsRepository,
    ChoicesRepository,
    QuestionsService,
    AnamnesisRepository,
    LanguagesRepository,
    LanguageAiService,
    TutorsRepository,
    TutorsAiService,
    PromptService,
    PromptRepository,
    CoursesRepository
  ],
  exports: [ConsumerService]
})
export class ConsumerModule {}
