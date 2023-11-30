import { Controller, Get, Param } from '@nestjs/common';
import { AnamnesisService } from 'src/anamnesis/anamnesis.service';
import { LanguagesService } from 'src/languages/languages.service';
import { QuestionsService } from 'src/questions/questions.service';
import { TutorsService } from 'src/tutors/tutors.service';
import { CoursesAiService } from './courses-ai.service';
import { CoursesService } from './courses.service';
import { ApiOperation, ApiTags } from '@nestjs/swagger';

@ApiTags('Courses')
@Controller('anamnesis/:anamnesisId/courses')
export class CoursesController {
  constructor(
    private readonly coursesService: CoursesService,
    private readonly anamnesisService: AnamnesisService,
    private readonly languageService: LanguagesService,
    private readonly coursesAiService: CoursesAiService,
    private readonly tutorsService: TutorsService,
    private readonly questionsService: QuestionsService,
  ) {}

  @ApiOperation({ summary: 'Return the course Title' })
  @Get('title')
  async createCurseTitle(@Param('anamnesisId') anamnesisId: string) {
    const anamnesis = await this.anamnesisService.findOne(anamnesisId);
    const language = await this.languageService.getLanguageId(
      anamnesis.languageId,
    );

    const tutor = await this.tutorsService.findOne(anamnesis.tutorId);

    const questions = await this.questionsService.getAnsweredQuestions(
      anamnesisId,
    );

    try {
      const aiCourse = await this.coursesAiService.createTitle(
        anamnesis,
        language.languageDescription,
        tutor,
        questions,
      );

      const newCourse = await this.coursesService.createCourse(
        anamnesisId,
        aiCourse,
        anamnesis.tutorId,
      );

      return newCourse;
    } catch (error) {
      console.error(error);
    }
  }
}
