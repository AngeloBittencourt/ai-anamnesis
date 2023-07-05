import { Module } from '@nestjs/common';
import { QuestionsService } from './questions.service';
import { QuestionsController } from './questions.controller';
import { PrismaModule } from 'src/database/prisma.module';
import { AiInterfaceModule } from 'src/ai-interface/ai-interface.module';
import { AiInterfaceService } from 'src/ai-interface/ai-interface.service';
import { AnamnesisModule } from 'src/anamnesis/anamnesis.module';
import { QuestionsAiService } from './questions-ai.service';
import { AnamnesisService } from 'src/anamnesis/anamnesis.service';
import { AnamnesisAiService } from 'src/anamnesis/anamnesis-ai.service';
import { ChoicesService } from 'src/choices/choices.service';
import { ChoicesModule } from 'src/choices/choices.module';
import { LanguagesService } from 'src/languages/languages.service';
import { LanguagesModule } from 'src/languages/languages.module';

@Module({
  imports: [
    PrismaModule,
    AiInterfaceModule,
    AnamnesisModule,
    ChoicesModule,
    LanguagesModule,
  ],
  controllers: [QuestionsController],
  providers: [
    QuestionsService,
    AiInterfaceService,
    QuestionsAiService,
    AnamnesisAiService,
    AnamnesisService,
    ChoicesService,
    LanguagesService,
  ],
})
export class QuestionsModule {}
