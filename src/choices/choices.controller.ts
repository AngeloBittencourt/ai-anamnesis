import { Body, Controller, Param, Post } from '@nestjs/common'
import { ApiOperation, ApiTags } from '@nestjs/swagger'
import { Choice, Question } from '@prisma/client'
import { ChoicesService } from './choices.service'
import { CreateCustomChoiceDto } from './dto/create-custom-choice.dto'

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
    @Body('choices') choiceIds: string[]
  ) {
    return await this.choicesService.answerManyService(anamnesisId, questionId, choiceIds)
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
}
