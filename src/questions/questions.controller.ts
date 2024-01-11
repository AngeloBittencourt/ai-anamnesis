import { Body, Controller, Get, Param, Patch, Post } from '@nestjs/common'
import { ApiOkResponse, ApiOperation, ApiTags } from '@nestjs/swagger'
import { Choice, Question } from '@prisma/client'
import { UpdateQuestionDto } from './dto/update-question.dto'
import { QuestionsService } from './questions.service'

interface CustomQuestions extends Question {
  choices: Choice[]
}
@ApiTags('Questions')
@Controller('anamnesis/:anamnesisId/questions')
export class QuestionsController {
  constructor(public readonly questionsService: QuestionsService) {}

  @Get()
  @ApiOperation({ summary: 'Get the details questions' })
  @ApiOkResponse({
    description: 'Return investigation questions',
    content: {
      'application/json': {
        example: {
          questions: [
            {
              anamnesisId: 'f2972fb4-0218-457f-8fb0-93529296edbc',
              stem: 'Qual aspecto específico da caligrafia você gostaria de melhorar com este curso?',
              skipped: false,
              answered: false,
              createdAt: '2023-12-28T18:07:25.151Z',
              updatedAt: '2023-12-28T18:07:25.151Z',
              choices: [
                {
                  choiceText: 'Melhorar a precisão e a uniformidade das letras e números',
                  questionId: 'c848ccc2-4961-4217-a181-4304cc0bf31b',
                  chosen: false,
                  aiQuestion: true,
                  choiceId: '3b37cf64-068c-4e85-8a24-b9df8fceaa60'
                },
                {
                  choiceText: 'Aumentar a velocidade ao escrever à mão mantendo a clareza',
                  questionId: 'c848ccc2-4961-4217-a181-4304cc0bf31b',
                  chosen: false,
                  aiQuestion: true,
                  choiceId: 'd535fad1-49b7-4163-853e-a90f40f0dd5c'
                },
                {
                  choiceText: 'Desenvolver um estilo de escrita mais artístico e decorativo',
                  questionId: 'c848ccc2-4961-4217-a181-4304cc0bf31b',
                  chosen: false,
                  aiQuestion: true,
                  choiceId: 'd7490236-40a4-4c93-ad12-48a005ada737'
                },
                {
                  choiceText: 'Aprimorar a legibilidade da minha escrita manual',
                  questionId: 'c848ccc2-4961-4217-a181-4304cc0bf31b',
                  chosen: false,
                  aiQuestion: true,
                  choiceId: 'e434e8be-6e3b-4e77-bdfd-54bac613ed0c'
                }
              ],
              questionId: 'c848ccc2-4961-4217-a181-4304cc0bf31b'
            }
          ]
        }
      }
    }
  })
  async findAll(@Param('anamnesisId') anamnesisId: string): Promise<CustomQuestions[] | any> {
    return await this.questionsService.findAllService(anamnesisId)
  }

  @Patch(':questionId')
  @ApiOperation({ summary: 'Update a question' })
  async update(
    @Param('questionId') questionId: string,
    @Body() updateQuestionDto: UpdateQuestionDto
  ): Promise<CustomQuestions> {
    return await this.questionsService.updateService(questionId, updateQuestionDto)
  }

  @Post()
  @ApiOperation({ summary: 'Get the investigation questions' })
  @ApiOkResponse({
    description: 'Return investigation questions',
    content: {
      'application/json': {
        example: {
          questions: [
            {
              anamnesisId: 'f2972fb4-0218-457f-8fb0-93529296edbc',
              stem: 'Qual aspecto específico da caligrafia você gostaria de melhorar com este curso?',
              skipped: false,
              answered: false,
              createdAt: '2023-12-28T18:07:25.151Z',
              updatedAt: '2023-12-28T18:07:25.151Z',
              choices: [
                {
                  choiceText: 'Melhorar a precisão e a uniformidade das letras e números',
                  questionId: 'c848ccc2-4961-4217-a181-4304cc0bf31b',
                  chosen: false,
                  aiQuestion: true,
                  choiceId: '3b37cf64-068c-4e85-8a24-b9df8fceaa60'
                },
                {
                  choiceText: 'Aumentar a velocidade ao escrever à mão mantendo a clareza',
                  questionId: 'c848ccc2-4961-4217-a181-4304cc0bf31b',
                  chosen: false,
                  aiQuestion: true,
                  choiceId: 'd535fad1-49b7-4163-853e-a90f40f0dd5c'
                },
                {
                  choiceText: 'Desenvolver um estilo de escrita mais artístico e decorativo',
                  questionId: 'c848ccc2-4961-4217-a181-4304cc0bf31b',
                  chosen: false,
                  aiQuestion: true,
                  choiceId: 'd7490236-40a4-4c93-ad12-48a005ada737'
                },
                {
                  choiceText: 'Aprimorar a legibilidade da minha escrita manual',
                  questionId: 'c848ccc2-4961-4217-a181-4304cc0bf31b',
                  chosen: false,
                  aiQuestion: true,
                  choiceId: 'e434e8be-6e3b-4e77-bdfd-54bac613ed0c'
                }
              ],
              questionId: 'c848ccc2-4961-4217-a181-4304cc0bf31b'
            }
          ]
        }
      }
    }
  })
  async moreQuestions(@Param('anamnesisId') anamnesisId: string): Promise<CustomQuestions[]> {
    return await this.questionsService.moreQuestionsService(anamnesisId)
  }
}
