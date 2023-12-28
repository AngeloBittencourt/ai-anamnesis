import { HttpModule } from '@nestjs/axios'
import { PromptRepository } from './../prompts/prompt.repository'
import { PromptService } from './../prompts/prompt.service'
import { TutorsAiService } from './../tutors/tutors-ai.service'
import { TutorsRepository } from './../tutors/tutors.repository'
import { LanguageAiService } from './../languages/language-ai.service'
import { LanguagesRepository } from './../languages/language.repository'
import { QuestionsRepository } from './questions.repository'
import { ChoicesRepository } from './../choices/choices.repository'
import { Module } from '@nestjs/common'
import { AiInterfaceModule } from 'src/ai-interface/ai-interface.module'
import { AiInterfaceService } from 'src/ai-interface/ai-interface.service'
import { AnamnesisAiService } from 'src/anamnesis/anamnesis-ai.service'
import { AnamnesisModule } from 'src/anamnesis/anamnesis.module'
import { ChoicesModule } from 'src/choices/choices.module'
import { ChoicesService } from 'src/choices/choices.service'
import { PrismaModule } from 'src/database/prisma.module'
import { LanguagesModule } from 'src/languages/languages.module'
import { LanguagesService } from 'src/languages/languages.service'
import { TutorsService } from 'src/tutors/tutors.service'
import { QuestionsAiService } from './questions-ai.service'
import { QuestionsController } from './questions.controller'
import { QuestionsService } from './questions.service'
import { AnamnesisRepository } from '../anamnesis/anamnesis.repository'

@Module({
  imports: [
    PrismaModule,
    AiInterfaceModule,
    AnamnesisModule,
    ChoicesModule,
    LanguagesModule,
    HttpModule
  ],
  controllers: [QuestionsController],
  providers: [
    QuestionsService,
    AiInterfaceService,
    QuestionsAiService,
    AnamnesisAiService,
    ChoicesService,
    LanguagesService,
    TutorsService,
    AnamnesisRepository,
    ChoicesRepository,
    QuestionsRepository,
    LanguagesRepository,
    LanguageAiService,
    TutorsRepository,
    TutorsAiService,
    PromptService,
    PromptRepository
  ]
})
export class QuestionsModule {}
