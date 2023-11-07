import { Module } from '@nestjs/common';
import { AiInterfaceModule } from 'src/ai-interface/ai-interface.module';
import { AiInterfaceService } from 'src/ai-interface/ai-interface.service';
import { AnamnesisAiService } from 'src/anamnesis/anamnesis-ai.service';
import { AnamnesisModule } from 'src/anamnesis/anamnesis.module';
import { AnamnesisService } from 'src/anamnesis/anamnesis.service';
import { ChoicesModule } from 'src/choices/choices.module';
import { ChoicesService } from 'src/choices/choices.service';
import { PrismaModule } from 'src/database/prisma.module';
import { LanguagesModule } from 'src/languages/languages.module';
import { LanguagesService } from 'src/languages/languages.service';
import { TutorsService } from 'src/tutors/tutors.service';
import { QuestionsAiService } from './questions-ai.service';
import { QuestionsController } from './questions.controller';
import { QuestionsService } from './questions.service';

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
    TutorsService,
  ],
})
export class QuestionsModule {}
