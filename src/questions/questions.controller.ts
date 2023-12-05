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
        {
          const questionsCount =
            await this.questionsService.getQuestionsCountByAnamnesisId(
              anamnesisId,
            );
          if (questionsCount >= 6) {
            return await this.questionsService.getQuestionsByAnamnesisId(
              anamnesisId,
              6,
            );
          }

          const sameProblem =
            await this.anamnesisService.findAnamnesisByProblem(
              anamnesis.problem,
              anamnesis.purpose,
              anamnesis.country,
            );

          console.log(sameProblem);

          let sameQuestions: CustomQuestions[];
          if (sameProblem) {
            const countQuestions =
              await this.questionsService.getQuestionsCountByAnamnesisId(
                sameProblem.id,
              );
            console.log(countQuestions);
            if (countQuestions === 6) {
              sameQuestions =
                await this.questionsService.getQuestionsByAnamnesisId(
                  sameProblem.id,
                  6,
                );
            }
          }
          console.log(sameQuestions);
          if (sameQuestions) {
            for await (const question of sameQuestions) {
              const q = await this.questionsService.create({
                stem: question.stem,
                anamnesisId: anamnesis.id,
              });
              const choices = [];
              for await (const choice of question.choices) {
                choices.push(
                  new CreateChoiceDto(q.id, choice.choiceText, true),
                );
              }
              await this.choicesService.createMany(choices);
            }
            return await this.questionsService.getQuestionsByAnamnesisId(
              anamnesis.id,
              6,
            );
          }

          const language = await this.languageService.getLanguageId(
            anamnesis.languageId,
          );

          if (questionsCount === 0) {
            const aiResponse = await this.questionsAiService.getExpertTopic(
              language.languageDescription,
              anamnesis.problem,
              anamnesis.purpose,
              anamnesis.country,
            );

            const choices = [];

            const question = await this.questionsService.create(
              new CreateQuestionDto(anamnesisId, aiResponse.question),
            );

            for (const option of aiResponse.options) {
              choices.push(new CreateChoiceDto(question.id, option, true));
            }

            await this.choicesService.createMany(choices);

            return await this.questionsService.getQuestionById(question.id);
          }
          const prevQuestions =
            await this.questionsService.getQuestionsByAnamnesisId(
              anamnesisId,
              6,
            );
          if (questionsCount === 1) {
            const aiResponse = await this.questionsAiService.getExpertAudience(
              language.languageDescription,
              anamnesis.problem,
              prevQuestions,
              anamnesis.purpose,
              anamnesis.country,
            );

            const choices = [];

            const question = await this.questionsService.create(
              new CreateQuestionDto(anamnesisId, aiResponse.question),
            );

            for (const option of aiResponse.options) {
              choices.push(new CreateChoiceDto(question.id, option, true));
            }

            await this.choicesService.createMany(choices);

            return await this.questionsService.getQuestionById(question.id);
          }

          if (questionsCount === 2) {
            const aiResponse = await this.questionsAiService.getExpertObjective(
              language.languageDescription,
              anamnesis.problem,
              prevQuestions,
              anamnesis.purpose,
              anamnesis.country,
            );

            const choices = [];

            const question = await this.questionsService.create(
              new CreateQuestionDto(anamnesisId, aiResponse.question),
            );

            for (const option of aiResponse.options) {
              choices.push(new CreateChoiceDto(question.id, option, true));
            }

            await this.choicesService.createMany(choices);

            return await this.questionsService.getQuestionById(question.id);
          }

          const aiResponse = await this.questionsAiService.getQuestions(
            language.languageDescription,
            anamnesis.problem,
            prevQuestions,
            anamnesis.purpose,
            anamnesis.country,
          );

          const choices = [];

          const question = await this.questionsService.create(
            new CreateQuestionDto(anamnesisId, aiResponse.question),
          );

          for (const option of aiResponse.options) {
            choices.push(new CreateChoiceDto(question.id, option, true));
          }

          await this.choicesService.createMany(choices);

          return await this.questionsService.getQuestionById(question.id);
          break;
        }
        break;

      case 'Sou professor de educação básica e estou criando este curso para meus alunos':
        {
          const questionsCount =
            await this.questionsService.getQuestionsCountByAnamnesisId(
              anamnesisId,
            );
          if (questionsCount >= 4) {
            return await this.questionsService.getQuestionsByAnamnesisId(
              anamnesisId,
              4,
            );
          }

          const sameProblem =
            await this.anamnesisService.findAnamnesisByProblem(
              anamnesis.problem,
              anamnesis.purpose,
              anamnesis.country,
            );

          console.log(sameProblem);

          let sameQuestions: CustomQuestions[];
          if (sameProblem) {
            const countQuestions =
              await this.questionsService.getQuestionsCountByAnamnesisId(
                sameProblem.id,
              );
            console.log(countQuestions);
            if (countQuestions === 4) {
              sameQuestions =
                await this.questionsService.getQuestionsByAnamnesisId(
                  sameProblem.id,
                  4,
                );
            }
          }
          console.log(sameQuestions);
          if (sameQuestions) {
            for await (const question of sameQuestions) {
              const q = await this.questionsService.create({
                stem: question.stem,
                anamnesisId: anamnesis.id,
              });
              const choices = [];
              for await (const choice of question.choices) {
                choices.push(
                  new CreateChoiceDto(q.id, choice.choiceText, true),
                );
              }
              await this.choicesService.createMany(choices);
            }
            return await this.questionsService.getQuestionsByAnamnesisId(
              anamnesis.id,
              4,
            );
          }

          const language = await this.languageService.getLanguageId(
            anamnesis.languageId,
          );

          if (questionsCount === 0) {
            const aiResponse = await this.questionsAiService.getStudentInfo(
              language.languageDescription,
              anamnesis.problem,
              anamnesis.purpose,
              anamnesis.country,
            );

            const choices = [];

            const question = await this.questionsService.create(
              new CreateQuestionDto(anamnesisId, aiResponse.question),
            );

            for (const option of aiResponse.options) {
              choices.push(new CreateChoiceDto(question.id, option, true));
            }

            await this.choicesService.createMany(choices);

            return await this.questionsService.getQuestionsByAnamnesisId(
              anamnesisId,
              1,
            );
          }

          const prevQuestions =
            await this.questionsService.getQuestionsByAnamnesisId(
              anamnesisId,
              3,
            );

          const aiResponse = await this.questionsAiService.getQuestions(
            language.languageDescription,
            anamnesis.problem,
            prevQuestions,
            anamnesis.purpose,
            anamnesis.country,
          );

          const choices = [];

          const question = await this.questionsService.create(
            new CreateQuestionDto(anamnesisId, aiResponse.question),
          );

          for (const option of aiResponse.options) {
            choices.push(new CreateChoiceDto(question.id, option, true));
          }

          await this.choicesService.createMany(choices);

          return await this.questionsService.getQuestionById(question.id);
          break;
        }
        break;

      default:
        {
          const questionsCount =
            await this.questionsService.getQuestionsCountByAnamnesisId(
              anamnesisId,
            );
          if (questionsCount >= 3) {
            return await this.questionsService.getQuestionsByAnamnesisId(
              anamnesisId,
              3,
            );
          }

          const sameProblem =
            await this.anamnesisService.findAnamnesisByProblem(
              anamnesis.problem,
              anamnesis.purpose,
              anamnesis.country,
            );

          console.log(sameProblem);

          let sameQuestions: CustomQuestions[];
          if (sameProblem) {
            const countQuestions =
              await this.questionsService.getQuestionsCountByAnamnesisId(
                sameProblem.id,
              );
            console.log(countQuestions);
            if (countQuestions === 3) {
              sameQuestions =
                await this.questionsService.getQuestionsByAnamnesisId(
                  sameProblem.id,
                  3,
                );
            }
          }
          console.log(sameQuestions);
          if (sameQuestions) {
            for await (const question of sameQuestions) {
              const q = await this.questionsService.create({
                stem: question.stem,
                anamnesisId: anamnesis.id,
              });
              const choices = [];
              for await (const choice of question.choices) {
                choices.push(
                  new CreateChoiceDto(q.id, choice.choiceText, true),
                );
              }
              await this.choicesService.createMany(choices);
            }
            return await this.questionsService.getQuestionsByAnamnesisId(
              anamnesis.id,
              3,
            );
          }

          const language = await this.languageService.getLanguageId(
            anamnesis.languageId,
          );

          if (questionsCount === 0) {
            const aiResponse = await this.questionsAiService.getFirstQuestion(
              language.languageDescription,
              anamnesis.problem,
            );

            const choices = [];

            const question = await this.questionsService.create(
              new CreateQuestionDto(anamnesisId, aiResponse.question),
            );

            for (const option of aiResponse.options) {
              choices.push(new CreateChoiceDto(question.id, option, true));
            }

            await this.choicesService.createMany(choices);

            return await this.questionsService.getQuestionsByAnamnesisId(
              anamnesisId,
              1,
            );
          }

          const prevQuestions =
            await this.questionsService.getQuestionsByAnamnesisId(
              anamnesisId,
              2,
            );

          const aiResponse = await this.questionsAiService.getQuestions(
            language.languageDescription,
            anamnesis.problem,
            prevQuestions,
            anamnesis.purpose,
            anamnesis.country,
          );

          const choices = [];

          const question = await this.questionsService.create(
            new CreateQuestionDto(anamnesisId, aiResponse.question),
          );

          for (const option of aiResponse.options) {
            choices.push(new CreateChoiceDto(question.id, option, true));
          }

          await this.choicesService.createMany(choices);

          return await this.questionsService.getQuestionById(question.id);
        }
        break;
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
          choices.push(new CreateChoiceDto(question.id, option, true));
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
