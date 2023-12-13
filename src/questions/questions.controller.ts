import { Body, Controller, Get, Param, Patch, Post, Query } from '@nestjs/common'
import { ApiOperation, ApiTags } from '@nestjs/swagger'
import { UpdateQuestionDto } from './dto/update-question.dto'
import { QuestionsService } from './questions.service'
import { Choice, Question } from '@prisma/client'

interface CustomQuestions extends Question {
  choices: Choice[]
}
@ApiTags('Questions')
@Controller('anamnesis/:anamnesisId/questions')
export class QuestionsController {
  constructor(public readonly questionsService: QuestionsService) {}

  @Get()
  @ApiOperation({ summary: 'Get the details questions' })
  async findAll(@Param('anamnesisId') anamnesisId: string): Promise<CustomQuestions[] | any> {
    return await this.questionsService.findAllService(anamnesisId)
  }

  @Patch(':questionId')
  @ApiOperation({ summary: 'Update a question' })
  async update(
    @Param('anamnesisId') anamnesisId: string,
    @Param('questionId') questionId: string,
    @Body() updateQuestionDto: UpdateQuestionDto
  ) {
    return await this.questionsService.updateService(anamnesisId, questionId, updateQuestionDto)
  }

  @Post()
  @ApiOperation({ summary: 'Create 3 new questions based on the previous' })
  async moreQuestions(@Param('anamnesisId') anamnesisId: string, @Query('size') size: number) {
    return await this.questionsService.moreQuestionsService(anamnesisId, size)
  }
}
