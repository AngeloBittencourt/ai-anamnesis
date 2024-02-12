import { HttpModule } from '@nestjs/axios'
import { Module } from '@nestjs/common'
import { AiInterfaceModule } from 'src/ai-interface/ai-interface.module'
import { AiInterfaceService } from 'src/ai-interface/ai-interface.service'
import { AnamnesisAiService } from 'src/anamnesis/anamnesis-ai.service'
import { AnamnesisModule } from 'src/anamnesis/anamnesis.module'
import { AnamnesisService } from 'src/anamnesis/anamnesis.service'
import { PrismaModule } from 'src/database/prisma.module'
import { LanguagesModule } from 'src/languages/languages.module'
import { LanguagesService } from 'src/languages/languages.service'
import { QuestionsService } from 'src/questions/questions.service'
import { TutorsService } from 'src/tutors/tutors.service'
import { AnamnesisRepository } from '../anamnesis/anamnesis.repository'
import { ChoicesRepository } from '../choices/choices.repository'
import { LanguageAiService } from '../languages/language-ai.service'
import { LanguagesRepository } from '../languages/language.repository'
import { PromptRepository } from '../prompts/prompt.repository'
import { PromptService } from '../prompts/prompt.service'
import { QuestionsAiService } from '../questions/questions-ai.service'
import { QuestionsRepository } from '../questions/questions.repository'
import { TutorsAiService } from '../tutors/tutors-ai.service'
import { TutorsRepository } from '../tutors/tutors.repository'
import { AdsController } from './ads.controller'
import { CoursesAiService } from 'src/courses/courses-ai.service'
import { CoursesRepository } from 'src/courses/courses.repository'
import { CoursesService } from 'src/courses/courses.service'
import { AdsAiService } from './ads-ai.service'
import { AdsRepository } from './ads.repository'
import { AdsService } from './ads.service'

@Module({
  imports: [PrismaModule, AiInterfaceModule, AnamnesisModule, LanguagesModule, HttpModule],
  controllers: [AdsController],
  providers: [
    AdsService,
    CoursesService,
    AiInterfaceService,
    AnamnesisAiService,
    AnamnesisService,
    LanguagesService,
    CoursesAiService,
    TutorsService,
    AnamnesisRepository,
    ChoicesRepository,
    QuestionsAiService,
    QuestionsService,
    QuestionsRepository,
    CoursesRepository,
    LanguagesRepository,
    LanguageAiService,
    TutorsRepository,
    TutorsAiService,
    PromptService,
    PromptRepository,
    AdsRepository,
    AdsAiService
  ]
})
export class AdsModule {}
