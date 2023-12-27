import { HttpModule } from '@nestjs/axios'
import { PromptRepository } from './../prompts/prompt.repository'
import { PromptService } from './../prompts/prompt.service'
import { TutorsRepository } from './tutors.repository'
import { LanguageAiService } from './../languages/language-ai.service'
import { LanguagesRepository } from './../languages/language.repository'
import { ChoicesRepository } from './../choices/choices.repository'
import { QuestionsAiService } from './../questions/questions-ai.service'
import { QuestionsService } from 'src/questions/questions.service'
import { QuestionsRepository } from './../questions/questions.repository'
import { Module } from '@nestjs/common'
import { AiInterfaceModule } from 'src/ai-interface/ai-interface.module'
import { AiInterfaceService } from 'src/ai-interface/ai-interface.service'
import { AnamnesisAiService } from 'src/anamnesis/anamnesis-ai.service'
import { AnamnesisModule } from 'src/anamnesis/anamnesis.module'
import { AnamnesisService } from 'src/anamnesis/anamnesis.service'
import { PrismaModule } from 'src/database/prisma.module'
import { LanguagesModule } from 'src/languages/languages.module'
import { LanguagesService } from 'src/languages/languages.service'
import { QuestionsModule } from 'src/questions/questions.module'
import { TutorsAiService } from './tutors-ai.service'
import { TutorsController } from './tutors.controller'
import { TutorsService } from './tutors.service'
import { AnamnesisRepository } from '../anamnesis/anamnesis.repository'

@Module({
  imports: [
    PrismaModule,
    AiInterfaceModule,
    AnamnesisModule,
    LanguagesModule,
    QuestionsModule,
    HttpModule
  ],
  controllers: [TutorsController],
  providers: [
    TutorsService,
    TutorsAiService,
    AiInterfaceService,
    AnamnesisService,
    AnamnesisAiService,
    LanguagesService,
    QuestionsAiService,
    QuestionsService,
    ChoicesRepository,
    AnamnesisRepository,
    QuestionsRepository,
    LanguagesRepository,
    LanguageAiService,
    TutorsRepository,
    PromptService,
    PromptRepository
  ]
})
export class TutorsModule {}
