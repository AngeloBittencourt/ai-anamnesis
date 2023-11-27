import { Module } from '@nestjs/common';
import { AiInterfaceModule } from 'src/ai-interface/ai-interface.module';
import { AiInterfaceService } from 'src/ai-interface/ai-interface.service';
import { AnamnesisAiService } from 'src/anamnesis/anamnesis-ai.service';
import { AnamnesisModule } from 'src/anamnesis/anamnesis.module';
import { AnamnesisService } from 'src/anamnesis/anamnesis.service';
import { PrismaModule } from 'src/database/prisma.module';
import { LanguagesModule } from 'src/languages/languages.module';
import { LanguagesService } from 'src/languages/languages.service';
import { QuestionsService } from 'src/questions/questions.service';
import { TutorsService } from 'src/tutors/tutors.service';
import { CoursesAiService } from './courses-ai.service';
import { CoursesController } from './courses.controller';
import { CoursesService } from './courses.service';

@Module({
  imports: [PrismaModule, AiInterfaceModule, AnamnesisModule, LanguagesModule],
  controllers: [CoursesController],
  providers: [
    CoursesService,
    AiInterfaceService,
    AnamnesisAiService,
    AnamnesisService,
    LanguagesService,
    CoursesAiService,
    TutorsService,
    QuestionsService,
  ],
})
export class CoursesModule {}
