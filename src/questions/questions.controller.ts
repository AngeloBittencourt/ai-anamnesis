import { Body, Controller, Get, Param, Patch, Query } from '@nestjs/common';
import { AnamnesisService } from 'src/anamnesis/anamnesis.service';
import { ChoicesService } from 'src/choices/choices.service';
import { LanguagesService } from 'src/languages/languages.service';
import { CreateChoiceDto } from '../choices/dto/create-choice.dto';
import { CreateQuestionDto } from './dto/create-question.dto';
import { UpdateQuestionDto } from './dto/update-question.dto';
import { QuestionsAiService } from './questions-ai.service';
import { QuestionsService } from './questions.service';

@Controller('anamnesis/:anamnesisId/questions')
export class QuestionsController {
  constructor(
    private readonly anamnesisService: AnamnesisService,
    private readonly questionsService: QuestionsService,
    private readonly questionsAiService: QuestionsAiService,
    private readonly choicesService: ChoicesService,
    private readonly languageService: LanguagesService,
  ) {}

  @Get()
  async findAll(
    @Param('anamnesisId') anamnesisId: string,
    @Query('size') size: number,
  ) {
    if (!size) size = 3;
    if (size > 10) size = 10;

    const questionsCount =
      await this.questionsService.getQuestionsCountByAnamnesisId(anamnesisId);

    if (questionsCount >= size) {
      return this.questionsService.getQuestionsByAnamnesisId(anamnesisId, size);
    }

    const anamnesis = await this.anamnesisService.findOne(anamnesisId);
    const language = await this.languageService.getLanguageId(
      anamnesis.languageId,
    );

    const aiResponse = await this.questionsAiService.getQuestions(
      language.languageDescription,
      anamnesis.problem,
      size - questionsCount,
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
