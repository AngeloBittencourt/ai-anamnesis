import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { Tutor } from '@prisma/client';
import { AnamnesisService } from 'src/anamnesis/anamnesis.service';
import { LanguagesService } from 'src/languages/languages.service';
import { QuestionsService } from 'src/questions/questions.service';
import { CreateAiTutorDto, TutorExpertDto } from './dto/create-tutor.dto';
import { TutorsAiService } from './tutors-ai.service';
import { TutorsRepository } from './tutors.repository';
import { TutorsService } from './tutors.service';
import { TutorAiDto } from './dto/tutor-ai.dto';

@ApiTags('Tutors')
@Controller('anamnesis/:anamnesisId/tutors')
export class TutorsController {
  constructor(
    private readonly tutorsService: TutorsService,
    private readonly anamnesisService: AnamnesisService,
    private readonly languageService: LanguagesService,
    private readonly questionsService: QuestionsService,
    private readonly tutorsAiService: TutorsAiService,
  ) {}

  @Get()
  @ApiOperation({ summary: 'Get the tutors' })
  async getAiTutors(
    @Param('anamnesisId') anamnesisId: string,
  ): Promise<Tutor[]> {
    const tutors = await this.tutorsService.findAll(anamnesisId);

    if (tutors.length > 0) {
      return tutors;
    }

    const anamnesis = await this.anamnesisService.findOne(anamnesisId);

    const sameProblem = await this.anamnesisService.findAnamnesisByProblem(
      anamnesis.problem,
      anamnesis.purpose,
      anamnesis.country,
    );
    if (sameProblem) {
      const sameTutors = await this.tutorsService.findAll(sameProblem.id);

      await this.tutorsService.createMany(sameTutors);

      return this.tutorsService.findAll(anamnesisId);
    }
    const language = await this.languageService.getLanguageId(
      anamnesis.languageId,
    );
    const questions = await this.questionsService.getAnsweredQuestions(
      anamnesisId,
    );
    const aiTutors = await this.tutorsAiService.createTutors(
      anamnesis,
      language.languageDescription,
      questions,
    );

    const createTutorDtos = await Promise.all(
      aiTutors.map(async (aiTutor: TutorAiDto) => {
        console.log(aiTutor);
        const stringKeywords = aiTutor.keywords.join(', ');
        const avatar = await this.tutorsAiService.createImage(
          aiTutor,
          language.languageDescription,
          '1024x1024',
          anamnesis.country,
        );

        const tutor = new CreateAiTutorDto(
          anamnesisId,
          aiTutor.name,
          aiTutor.gender,
          aiTutor.age,
          aiTutor.profession,
          aiTutor.description,
          stringKeywords,
          avatar,
        );

        return tutor;
      }),
    );

    await this.tutorsService.createMany(createTutorDtos);

    return this.tutorsService.findAll(anamnesisId);
  }

  @Get('introduction')
  @ApiOperation({ summary: 'Tutor introduce message' })
  async introduceQuestion(@Param('anamnesisId') anamnesisId: string) {
    const anamnesis = await this.anamnesisService.findOne(anamnesisId);
    const language = await this.languageService.getLanguageId(
      anamnesis.languageId,
    );
    const tutor = await this.tutorsService.findOne(anamnesis.tutorId);
    if (tutor.explainMore) {
      return { explainMore: tutor.explainMore };
    }
    const questions = await this.questionsService.getAnsweredQuestions(
      anamnesisId,
    );

    const explainMore = await this.tutorsAiService.explainMore(
      language.languageDescription,
      anamnesis.problem,
      tutor,
      questions,
    );
    await this.tutorsService.updateone(tutor.id, explainMore);
    return explainMore;
  }

  @ApiOperation({ summary: 'Create a tutor' })
  @Post('create')
  async createTutor(
    @Param('anamnesisId') anamnesisId: string,
    @Body() createTutorDto: TutorExpertDto,
  ): Promise<TutorExpertDto> {
    try {
      return await this.tutorsService.createUnique({
        anamnesisId: anamnesisId,
        ...createTutorDto,
      });
    } catch (error) {
      console.error(error);
      return error;
    }
  }

  @ApiOperation({ summary: 'Find a tutor' })
  @Get(':id')
  async findOne(@Param('id') id: string): Promise<Tutor> {
    return await this.tutorsService.findOne(id);
  }
}
