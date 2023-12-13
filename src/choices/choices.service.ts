import { QuestionsRepository } from './../questions/questions.repository'
import { CreateChoiceDto } from './dto/create-choice.dto'
import { QuestionsService } from './../questions/questions.service'
import { CreateCustomChoiceDto } from './dto/create-custom-choice.dto'
import { ChoicesRepository } from './choices.repository'
import { Injectable, HttpException, HttpStatus } from '@nestjs/common'

@Injectable()
export class ChoicesService {
  constructor(
    private readonly choicesRepository: ChoicesRepository,
    private readonly questionsService: QuestionsService,
    private readonly questionsRepository: QuestionsRepository,
  ) {}

  async answerManyService(anamnesisId: string, questionId: string, choiceIds: string[]) {
    const choices = await this.choicesRepository.findManyByIds(questionId, choiceIds)

    if (choices.length != choiceIds.length) {
      const foundChoiceIds = choices.map((choice) => choice.id)
      const notFound = choiceIds.filter((choiceId) => foundChoiceIds.indexOf(choiceId) === -1)

      if (notFound.length > 0) {
        throw new HttpException(
          `Choice ID not found. ${JSON.stringify(notFound)}`,
          HttpStatus.BAD_REQUEST,
        )
      }
    }

    const selectedChoices = await this.choicesRepository.findManyByChosen(questionId)

    if (selectedChoices.length !== choiceIds.length) {
      const removeid = selectedChoices.filter((choice) => !choiceIds.includes(choice.id))
      console.log(removeid)
      removeid[0] !== undefined &&
        (await this.choicesRepository.chooseMany(questionId, [removeid[0].id], false))
    }

    await this.choicesRepository.chooseMany(questionId, choiceIds, true)
    await this.questionsRepository.markAsAnswered(questionId)
  }

  async createCustomChoiceService(
    anamnesisId: string,
    questionId: string,
    createCustomChoiceDto: CreateCustomChoiceDto,
  ) {
    const repeatedChoiceTextCount = await this.choicesRepository.countChoicesByText(
      questionId,
      createCustomChoiceDto.choiceText,
    )

    if (repeatedChoiceTextCount > 0) {
      throw new HttpException("There's already a choice with the same text", HttpStatus.BAD_REQUEST)
    }

    await this.questionsRepository.markAsAnswered(questionId)

    const createChoiceDto: CreateChoiceDto = new CreateChoiceDto(
      questionId,
      createCustomChoiceDto.choiceText,
      createCustomChoiceDto.aiQuestion,
    )

    return this.choicesRepository.create(createChoiceDto)
  }
}
