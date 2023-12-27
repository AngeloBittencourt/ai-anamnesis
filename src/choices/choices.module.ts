import { HttpModule } from '@nestjs/axios'
import { PromptRepository } from './../prompts/prompt.repository'
import { PromptService } from './../prompts/prompt.service'
import { TutorsAiService } from './../tutors/tutors-ai.service'
import { TutorsRepository } from './../tutors/tutors.repository'
import { LanguageAiService } from './../languages/language-ai.service'
import { LanguagesRepository } from './../languages/language.repository'
import { AiInterfaceService } from 'src/ai-interface/ai-interface.service'
import { TutorsService } from 'src/tutors/tutors.service'
import { LanguagesService } from 'src/languages/languages.service'
import { QuestionsAiService } from './../questions/questions-ai.service'
import { AnamnesisRepository } from './../anamnesis/anamnesis.repository'
import { QuestionsService } from 'src/questions/questions.service'
import { QuestionsRepository } from './../questions/questions.repository'
import { ChoicesRepository } from './choices.repository'
import { Module } from '@nestjs/common'
import { PrismaModule } from 'src/database/prisma.module'
import { ChoicesController } from './choices.controller'
import { ChoicesService } from './choices.service'

@Module({
  imports: [PrismaModule, HttpModule],
  controllers: [ChoicesController],
  providers: [
    ChoicesService,
    QuestionsService,
    TutorsService,
    AiInterfaceService,
    ChoicesRepository,
    QuestionsRepository,
    AnamnesisRepository,
    QuestionsAiService,
    LanguagesService,
    LanguagesRepository,
    LanguageAiService,
    TutorsRepository,
    TutorsAiService,
    PromptService,
    PromptRepository
  ]
})
export class ChoicesModule {}
