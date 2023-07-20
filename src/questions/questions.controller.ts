import {
  Body,
  Controller,
  Get,
  HttpException,
  HttpStatus,
  Param,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { QuestionsService } from './questions.service';
import { QuestionsAiService } from './questions-ai.service';
import { AnamnesisService } from 'src/anamnesis/anamnesis.service';
import { CreateQuestionDto } from './dto/create-question.dto';
import { CreateChoiceDto } from '../choices/dto/create-choice.dto';
import { ChoicesService } from 'src/choices/choices.service';
import { LanguagesService } from 'src/languages/languages.service';
import { UpdateQuestionDto } from './dto/update-question.dto';
import { CreateQuestionsRequestDto } from './dto/create-questions-request.dto';

@Controller('anamnesis/:anamnesisId/questions')
export class QuestionsController {
  constructor(
    private readonly anamnesisService: AnamnesisService,
    private readonly questionsService: QuestionsService,
    private readonly questionsAiService: QuestionsAiService,
    private readonly choicesService: ChoicesService,
    private readonly languageService: LanguagesService,
  ) {}

  @Post()
  async createQuestions(
    @Param('anamnesisId') anamnesisId: string,
    @Query('size') query: CreateQuestionsRequestDto,
  ) {
    const questionsCount =
      await this.questionsService.getQuestionsCountByAnamnesisId(anamnesisId);

    if (questionsCount >= 10) {
      throw new HttpException(
        'This anamnesis already has 10 questions.',
        HttpStatus.BAD_REQUEST,
      );
    }

    const anamnesis = await this.anamnesisService.findOne(anamnesisId);
    const language = await this.languageService.getLanguageId(
      anamnesis.languageId,
    );

    const aiResponse = await this.questionsAiService.getQuestions(
      language.languageDescription,
      anamnesis.problem,
      query.size || 3,
    );

    const choices = [];

    for (const questionAiDto of aiResponse) {
      const question = await this.questionsService.create(
        new CreateQuestionDto(anamnesisId, questionAiDto.question),
      );

      for (const option of questionAiDto.options) {
        choices.push(new CreateChoiceDto(question.id, option));
      }
    }

    await this.choicesService.createMany(choices);
  }

  @Get()
  async findAll(
    @Param('anamnesisId') anamnesisId: string,
    @Query('size') size: number,
  ) {
    return this.questionsService.getQuestionsByAnamnesisId(anamnesisId, size);
  }

  @Patch(':questionId')
  async update(
    @Param('anamnesisId') anamnesisId: string,
    @Param('questionId') questionId: string,
    @Body() updateQuestionDto: UpdateQuestionDto,
  ) {
    await this.questionsService.update(questionId, updateQuestionDto);
  }
}
