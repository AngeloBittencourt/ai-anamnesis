import { Module } from '@nestjs/common';
import { AiInterfaceModule } from 'src/ai-interface/ai-interface.module';
import { AiInterfaceService } from 'src/ai-interface/ai-interface.service';
import { PrismaModule } from 'src/database/prisma.module';
import { LanguagesModule } from 'src/languages/languages.module';
import { LanguagesService } from 'src/languages/languages.service';
import { QuestionsService } from 'src/questions/questions.service';
import { AnamnesisAiService } from './anamnesis-ai.service';
import { AnamnesisController } from './anamnesis.controller';
import { AnamnesisService } from './anamnesis.service';
import { ChoicesService } from 'src/choices/choices.service';

@Module({
  imports: [PrismaModule, AiInterfaceModule, LanguagesModule],
  controllers: [AnamnesisController],
  providers: [
    AnamnesisService,
    AiInterfaceService,
    AnamnesisAiService,
    LanguagesService,
    ChoicesService,
    QuestionsService,
  ],
})
export class AnamnesisModule {}
