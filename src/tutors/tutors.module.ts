import { Module } from '@nestjs/common';
import { AiInterfaceModule } from 'src/ai-interface/ai-interface.module';
import { AiInterfaceService } from 'src/ai-interface/ai-interface.service';
import { AnamnesisAiService } from 'src/anamnesis/anamnesis-ai.service';
import { AnamnesisModule } from 'src/anamnesis/anamnesis.module';
import { AnamnesisService } from 'src/anamnesis/anamnesis.service';
import { PrismaModule } from 'src/database/prisma.module';
import { LanguagesModule } from 'src/languages/languages.module';
import { LanguagesService } from 'src/languages/languages.service';
import { QuestionsModule } from 'src/questions/questions.module';
import { QuestionsService } from 'src/questions/questions.service';
import { TutorsAiService } from './tutors-ai.service';
import { TutorsController } from './tutors.controller';
import { TutorsService } from './tutors.service';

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
