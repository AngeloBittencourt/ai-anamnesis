import { Module } from '@nestjs/common';
import { TutorsService } from './tutors.service';
import { TutorsController } from './tutors.controller';
import { TutorsAiService } from './tutors-ai.service';
import { AiInterfaceService } from 'src/ai-interface/ai-interface.service';
import { AiInterfaceModule } from 'src/ai-interface/ai-interface.module';
import { AnamnesisModule } from 'src/anamnesis/anamnesis.module';
import { QuestionsModule } from 'src/questions/questions.module';
import { AnamnesisService } from 'src/anamnesis/anamnesis.service';
import { QuestionsService } from 'src/questions/questions.service';
import { LanguagesModule } from 'src/languages/languages.module';
import { LanguagesService } from 'src/languages/languages.service';
import { PrismaModule } from 'src/database/prisma.module';
import { AnamnesisAiService } from 'src/anamnesis/anamnesis-ai.service';

@Module({
  imports: [
    PrismaModule,
    AiInterfaceModule,
    AnamnesisModule,
    LanguagesModule,
    QuestionsModule,
  ],
  controllers: [TutorsController],
  providers: [
    TutorsService,
    TutorsAiService,
    AiInterfaceService,
    AnamnesisService,
    AnamnesisAiService,
    LanguagesService,
    QuestionsService,
  ],
})
export class TutorsModule {}
