import { PromptRepository } from './../prompts/prompt.repository'
import { PromptService } from './../prompts/prompt.service'
import { TutorsAiService } from './../tutors/tutors-ai.service'
import { TutorsRepository } from './../tutors/tutors.repository'
import { LanguageAiService } from './../languages/language-ai.service'
import { LanguagesRepository } from './../languages/language.repository'
import { CoursesRepository } from './courses.repository'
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
import { TutorsService } from 'src/tutors/tutors.service'
import { CoursesAiService } from './courses-ai.service'
import { CoursesController } from './courses.controller'
import { CoursesService } from './courses.service'
import { AnamnesisRepository } from '../anamnesis/anamnesis.repository'
import { HttpModule } from '@nestjs/axios'
import { ConsumerService } from 'src/aws/consumer.service'

@Module({
  imports: [PrismaModule, AiInterfaceModule, AnamnesisModule, LanguagesModule, HttpModule],
  controllers: [CoursesController],
  providers: [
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
    PromptRepository
  ]
})
export class CoursesModule {}
