import { Module } from '@nestjs/common';
import { LanguagesService } from './languages.service';
import { PrismaModule } from 'src/database/prisma.module';
import { LanguagesController } from './languages.controller';
import { AiInterfaceService } from 'src/ai-interface/ai-interface.service';
import { LanguageAiService } from './language-ia.service';

@Module({
  imports: [PrismaModule],
  providers: [LanguagesService, AiInterfaceService, LanguageAiService],
  controllers: [LanguagesController],
})
export class LanguagesModule {}
