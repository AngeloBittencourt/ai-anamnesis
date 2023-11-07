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

@Module({
  imports: [PrismaModule, AiInterfaceModule, LanguagesModule],
  controllers: [AnamnesisController],
  providers: [
    AnamnesisService,
    AiInterfaceService,
    AnamnesisAiService,
    LanguagesService,
    QuestionsService,
  ],
})
export class AnamnesisModule {}
