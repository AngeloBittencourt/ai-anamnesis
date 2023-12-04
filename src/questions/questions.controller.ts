import {
  Body,
  Controller,
  Get,
  Param,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { AnamnesisService } from 'src/anamnesis/anamnesis.service';
import { ChoicesService } from 'src/choices/choices.service';
import { LanguagesService } from 'src/languages/languages.service';
import { TutorsService } from 'src/tutors/tutors.service';
import { CreateChoiceDto } from '../choices/dto/create-choice.dto';
import { CreateQuestionDto } from './dto/create-question.dto';
import { UpdateQuestionDto } from './dto/update-question.dto';
import { QuestionsAiService } from './questions-ai.service';
import { QuestionsService } from './questions.service';
import { Choice, Question } from '@prisma/client';

interface CustomQuestions extends Question {
  choices: Choice[];
}
@ApiTags('Questions')
@Controller('anamnesis/:anamnesisId/questions')
export class QuestionsController {
  constructor(
    private readonly anamnesisService: AnamnesisService,
    public readonly questionsService: QuestionsService,
    private readonly questionsAiService: QuestionsAiService,
    private readonly choicesService: ChoicesService,
    private readonly languageService: LanguagesService,
    private readonly tutorsService: TutorsService,
  ) {}

  @Get()
  @ApiOperation({ summary: 'Get the details questions' })
  async findAll(
    @Param('anamnesisId') anamnesisId: string,
  ): Promise<CustomQuestions[] | any> {
    const anamnesis = await this.anamnesisService.findOne(anamnesisId);
    switch (anamnesis.purpose) {
      case 'Como especialista, expert, autoridade ou profissional no tema, desejo compartilhar meu conhecimento através deste curso':
        break;

      case 'Sou professor de educação básica e estou criando este curso para meus alunos':

      default:
    }
  }

  @Patch(':questionId')
  @ApiOperation({ summary: 'Update a question' })
  async update(
    @Param('anamnesisId') anamnesisId: string,
    @Param('questionId') questionId: string,
    @Body() updateQuestionDto: UpdateQuestionDto,
  ) {
    await this.questionsService.update(questionId, updateQuestionDto);
  }

  @Post()
  @ApiOperation({ summary: 'Create 3 new questions based on the previous' })
  async moreQuestions(
    @Param('anamnesisId') anamnesisId: string,
    @Query('size') size: number,
  ) {
    if (!size) size = 3;
    if (size > 3) size = 3;

    const questionsCount =
      await this.questionsService.getQuestionsCountByAnamnesisId(anamnesisId);

    if (questionsCount <= 11) {
      const anamnesis = await this.anamnesisService.findOne(anamnesisId);
      const language = await this.languageService.getLanguageId(
        anamnesis.languageId,
      );

      const previousQuestions =
        await this.questionsService.getAnsweredQuestions(anamnesisId);

      const tutor = await this.tutorsService.findOne(anamnesis.tutorId);

      const investigationResponse =
        await this.questionsAiService.investigationQuestion(
          language.languageDescription,
          anamnesis.problem,
          size,
          tutor,
          previousQuestions,
        );

      const choices = [];

      for (const questionAiDto of investigationResponse) {
        const question = await this.questionsService.create(
          new CreateQuestionDto(anamnesisId, questionAiDto.question),
        );

        for (const option of questionAiDto.options) {
          choices.push(new CreateChoiceDto(question.id, option));
        }
      }

      await this.choicesService.createMany(choices);

      const questions = await this.questionsService.getNewestsQuestions(
        anamnesisId,
        size,
      );

      console.log(questions);

      console.log({ questions, questionsCount });

      return { questions, questionsCount };
    }
    return { questionsCount };
  }
}
