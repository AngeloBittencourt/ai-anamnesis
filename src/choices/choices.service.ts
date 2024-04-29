import { HttpException, HttpStatus, Injectable } from '@nestjs/common'
import { Choice, Question } from '@prisma/client'
import { QuestionsRepository } from './../questions/questions.repository'
import { QuestionsService } from './../questions/questions.service'
import { ChoicesRepository } from './choices.repository'
import { CreateChoiceDto } from './dto/create-choice.dto'
import { CreateCustomChoiceDto } from './dto/create-custom-choice.dto'

interface CustomQuestions extends Question {
  choices: Choice[]
}

@Injectable()
export class ChoicesService {
  constructor(
    private readonly choicesRepository: ChoicesRepository,
    private readonly questionsService: QuestionsService,
    private readonly questionsRepository: QuestionsRepository
  ) {}

  async answerManyService(
    anamnesisId: string,
    questionId: string,
    choiceIds: string[]
  ): Promise<void> {
    try {
      const choices = await this.choicesRepository.findManyByIds(questionId, choiceIds)

      if (choices.length != choiceIds.length) {
        const foundChoiceIds = choices.map((choice) => choice.id)
        const notFound = choiceIds.filter((choiceId) => foundChoiceIds.indexOf(choiceId) === -1)

        if (notFound.length > 0) {
          throw new HttpException(
            `Choice ID not found. ${JSON.stringify(notFound)}`,
            HttpStatus.BAD_REQUEST
          )
        }
      }

      const selectedChoices = await this.choicesRepository.findManyByChosen(questionId)

      if (selectedChoices.length !== choiceIds.length) {
        const removeid = selectedChoices.filter((choice) => !choiceIds.includes(choice.id))
        removeid[0] !== undefined &&
          (await this.choicesRepository.chooseMany(questionId, [removeid[0].id], false))
      }

      await this.choicesRepository.chooseMany(questionId, choiceIds, true)

      if (choiceIds.length === 0) {
        await this.questionsRepository.markAsNotAnswered(questionId)
      } else {
        await this.questionsRepository.markAsAnswered(questionId)
      }
    } catch (error) {
      console.error(error)
      throw new HttpException('choice not found', HttpStatus.NOT_FOUND)
    }
  }

  async createCustomChoiceService(
    anamnesisId: string,
    questionId: string,
    createCustomChoiceDto: CreateCustomChoiceDto
  ): Promise<CustomQuestions> {
    try {
      const repeatedChoiceTextCount = await this.choicesRepository.countChoicesByText(
        questionId,
        createCustomChoiceDto.choiceText
      )

      if (repeatedChoiceTextCount > 0) {
        throw new HttpException(
          "There's already a choice with the same text",
          HttpStatus.BAD_REQUEST
        )
      }

      await this.questionsRepository.markAsAnswered(questionId)

      const createChoiceDto: CreateChoiceDto = new CreateChoiceDto(
        questionId,
        createCustomChoiceDto.choiceText,
        createCustomChoiceDto.aiQuestion
      )

      await this.choicesRepository.create(createChoiceDto)
      return await this.questionsRepository.getQuestionById(questionId)
    } catch (error) {
      throw new Error(error.message)
    }
  }

  async deleteCustomChoiceService(choiceId: string): Promise<void> {
    const choice = await this.choicesRepository.deleteById(choiceId)
    const countChoice = await this.questionsRepository.countAsAnswered(choice.questionId)
    if (countChoice === 0) {
      await this.questionsRepository.markAsNotAnswered(choice.questionId)
    }
  }
}
