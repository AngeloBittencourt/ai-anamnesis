import { Body, Controller, Delete, Param, Post } from '@nestjs/common'
import { ApiOperation, ApiTags } from '@nestjs/swagger'
import { Choice, Question } from '@prisma/client'
import { ChoicesService } from './choices.service'
import { ChoseCustomChoiceDto, CreateCustomChoiceDto } from './dto/create-custom-choice.dto'

interface CustomQuestions extends Question {
  choices: Choice[]
}
@ApiTags('Choices')
@Controller('anamnesis/:anamnesisId/questions/:questionId')
export class ChoicesController {
  constructor(private readonly choicesService: ChoicesService) {}

  @Post('')
  @ApiOperation({ summary: 'Answer one question.' })
  async answerMany(
    @Param('anamnesisId') anamnesisId: string,
    @Param('questionId') questionId: string,
    @Body() choiceIds: ChoseCustomChoiceDto
  ) {
    return await this.choicesService.answerManyService(anamnesisId, questionId, choiceIds.choices)
  }

  @Post('choices')
  @ApiOperation({ summary: 'Create a custom choice for a question.' })
  async createCustomChoice(
    @Param('anamnesisId') anamnesisId: string,
    @Param('questionId') questionId: string,
    @Body() createCustomChoiceDto: CreateCustomChoiceDto
  ): Promise<CustomQuestions> {
    return await this.choicesService.createCustomChoiceService(
      anamnesisId,
      questionId,
      createCustomChoiceDto
    )
  }

  @Delete('choices/:choiceId')
  @ApiOperation({ summary: 'Delete a choice from a question.' })
  async deleteCustomChoice(@Param('choiceId') choiceId: string): Promise<void> {
    await this.choicesService.deleteCustomChoiceService(choiceId)
  }
}
