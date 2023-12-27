import { HttpModule } from '@nestjs/axios'
import { PromptRepository } from './../prompts/prompt.repository'
import { PromptService } from './../prompts/prompt.service'
import { TutorsAiService } from './../tutors/tutors-ai.service'
import { TutorsRepository } from './../tutors/tutors.repository'
import { LanguageAiService } from './../languages/language-ai.service'
import { LanguagesRepository } from './../languages/language.repository'
import { TutorsService } from 'src/tutors/tutors.service'
import { QuestionsAiService } from './../questions/questions-ai.service'
import { QuestionsRepository } from './../questions/questions.repository'
import { ChoicesRepository } from './../choices/choices.repository'
import { Module } from '@nestjs/common'
import { AiInterfaceModule } from 'src/ai-interface/ai-interface.module'
import { AiInterfaceService } from 'src/ai-interface/ai-interface.service'
import { PrismaModule } from 'src/database/prisma.module'
import { LanguagesModule } from 'src/languages/languages.module'
import { LanguagesService } from 'src/languages/languages.service'
import { QuestionsService } from 'src/questions/questions.service'
import { AnamnesisAiService } from './anamnesis-ai.service'
import { AnamnesisController } from './anamnesis.controller'
import { AnamnesisService } from './anamnesis.service'
import { ChoicesService } from 'src/choices/choices.service'
import { AnamnesisRepository } from './anamnesis.repository'

@Module({
  imports: [PrismaModule, AiInterfaceModule, LanguagesModule, HttpModule],
  controllers: [AnamnesisController],
  providers: [
    AnamnesisService,
    AiInterfaceService,
    AnamnesisAiService,
    LanguagesService,
    ChoicesService,
    QuestionsService,
    AnamnesisRepository,
    ChoicesRepository,
    QuestionsRepository,
    TutorsService,
    QuestionsAiService,
    LanguagesRepository,
    LanguageAiService,
    TutorsRepository,
    TutorsAiService,
    PromptService,
    PromptRepository
  ]
})
export class AnamnesisModule {}
