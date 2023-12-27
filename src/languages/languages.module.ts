import { HttpModule } from '@nestjs/axios'
import { PromptRepository } from './../prompts/prompt.repository'
import { PromptService } from './../prompts/prompt.service'
import { LanguagesRepository } from './language.repository'
import { Module } from '@nestjs/common'
import { AiInterfaceService } from 'src/ai-interface/ai-interface.service'
import { PrismaModule } from 'src/database/prisma.module'
import { LanguageAiService } from './language-ai.service'
import { LanguagesController } from './languages.controller'
import { LanguagesService } from './languages.service'

@Module({
  imports: [PrismaModule, HttpModule],
  providers: [
    LanguagesService,
    AiInterfaceService,
    LanguageAiService,
    LanguagesRepository,
    PromptService,
    PromptRepository
  ],
  controllers: [LanguagesController]
})
export class LanguagesModule {}
