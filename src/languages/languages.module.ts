import { LanguagesRepository } from './language.repository'
import { Module } from '@nestjs/common'
import { AiInterfaceService } from 'src/ai-interface/ai-interface.service'
import { PrismaModule } from 'src/database/prisma.module'
import { LanguageAiService } from './language-ai.service'
import { LanguagesController } from './languages.controller'
import { LanguagesService } from './languages.service'

@Module({
  imports: [PrismaModule],
  providers: [LanguagesService, AiInterfaceService, LanguageAiService, LanguagesRepository],
  controllers: [LanguagesController],
})
export class LanguagesModule {}
