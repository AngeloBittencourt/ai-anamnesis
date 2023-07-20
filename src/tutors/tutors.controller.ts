import {
  Controller,
  Get,
  HttpException,
  HttpStatus,
  Param,
  Post,
} from '@nestjs/common';
import { Tutor } from '@prisma/client';
import { AnamnesisService } from 'src/anamnesis/anamnesis.service';
import { LanguagesService } from 'src/languages/languages.service';
import { QuestionsService } from 'src/questions/questions.service';
import { CreateTutorDto } from './dto/create-tutor.dto';
import { TutorAiDto } from './dto/tutor-ai.dto';
import { TutorsAiService } from './tutors-ai.service';
import { TutorsService } from './tutors.service';

@Controller('anamnesis/:anamnesisId/tutors')
export class TutorsController {
  constructor(
    private readonly tutorsService: TutorsService,
    private readonly anamnesisService: AnamnesisService,
    private readonly languageService: LanguagesService,
    private readonly questionsService: QuestionsService,
    private readonly tutorsAiService: TutorsAiService,
  ) {}

  @Post()
  async create(@Param('anamnesisId') anamnesisId: string) {
    const tutors = await this.tutorsService.findAll(anamnesisId);

    if (tutors.length > 0) {
      throw new HttpException(
        "There's already tutors for this anamnesis.",
        HttpStatus.BAD_REQUEST,
      );
    }

    const anamnesis = await this.anamnesisService.findOne(anamnesisId);
    const language = await this.languageService.getLanguageId(
      anamnesis.languageId,
    );
    const questions = await this.questionsService.getQuestionsByAnamnesisId(
      anamnesisId,
      100,
    );

    const aiTutors = await this.tutorsAiService.createProfessionals(
      anamnesis,
      language.languageDescription,
      questions,
    );

    console.log(aiTutors);

    const createTutorDtos = aiTutors.map((aiTutor: TutorAiDto) => {
      const tutor = new CreateTutorDto(
        anamnesisId,
        aiTutor.name,
        aiTutor.gender,
        aiTutor.age,
        aiTutor.profession,
        aiTutor.description,
      );
      return tutor;
    });

    await this.tutorsService.createMany(createTutorDtos);
  }

  @Get()
  findAll(@Param('anamnesisId') anamnesisId: string): Promise<Tutor[]> {
    return this.tutorsService.findAll(anamnesisId);
  }

  @Get(':id')
  findOne(@Param('id') id: string): Promise<Tutor> {
    return this.tutorsService.findOne(id);
  }
}
