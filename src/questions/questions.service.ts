import { HttpException, HttpStatus, Injectable } from '@nestjs/common'
import { Choice, Question } from '@prisma/client'
import { PrismaService } from 'src/database/prisma.service'
import { CreateChoiceDto } from '../choices/dto/create-choice.dto'
import { AnamnesisRepository } from './../anamnesis/anamnesis.repository'
import { ChoicesRepository } from './../choices/choices.repository'
import { LanguagesRepository } from './../languages/language.repository'
import { TutorsRepository } from './../tutors/tutors.repository'
import { CreateQuestionDto } from './dto/create-question.dto'
import { UpdateQuestionDto } from './dto/update-question.dto'
import { QuestionsAiService } from './questions-ai.service'
import { QuestionsRepository } from './questions.repository'

interface CustomQuestions extends Question {
  choices: Choice[]
}
@Injectable()
export class QuestionsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly questionsRepository: QuestionsRepository,
    private readonly anamnesisRepository: AnamnesisRepository,
    private readonly questionsAiService: QuestionsAiService,
    private readonly choicesRepository: ChoicesRepository,
    private readonly languagesRepository: LanguagesRepository,
    private readonly tutorsRepository: TutorsRepository
  ) {}

  async findAllService(anamnesisId: string): Promise<CustomQuestions[]> {
    try {
      const anamnesis = await this.anamnesisRepository.findOne(anamnesisId)
      if (!anamnesis) {
        throw new HttpException('Invalid anamnesis', HttpStatus.NOT_FOUND)
      }
      switch (anamnesis.purpose) {
        case 'Expert':
          {
            const questionsCount = await this.questionsRepository.getQuestionsCountByAnamnesisId(
              anamnesisId
            )
            if (questionsCount >= 6) {
              return await this.questionsRepository.getQuestionsByAnamnesisId(anamnesisId, 6)
            }

            const sameProblem = await this.anamnesisRepository.findAnamnesisByProblem(
              anamnesis.problem,
              anamnesis.purpose,
              anamnesis.country
            )

            let sameQuestions: CustomQuestions[]
            if (sameProblem) {
              const countQuestions = await this.questionsRepository.getQuestionsCountByAnamnesisId(
                sameProblem.id
              )
              if (countQuestions >= 6) {
                sameQuestions = await this.questionsRepository.getQuestionsByAnamnesisId(
                  sameProblem.id,
                  6
                )
              }
            }
            if (sameQuestions) {
              for await (const question of sameQuestions) {
                const q = await this.questionsRepository.create({
                  stem: question.stem,
                  anamnesisId: anamnesis.id
                })
                const choices = []
                for await (const choice of question.choices) {
                  if (choice.aiQuestion === true) {
                    choices.push(new CreateChoiceDto(q.id, choice.choiceText, true))
                  }
                }
                await this.choicesRepository.createMany(choices)
              }
              return await this.questionsRepository.getQuestionsByAnamnesisId(anamnesis.id, 6)
            }

            const language = await this.languagesRepository.getLanguageId(anamnesis.languageId)

            if (questionsCount === 0) {
              const aiResponse = await this.questionsAiService.getExpertTopic(
                language.languageDescription,
                anamnesis.problem
              )

              const choices = []

              const question = await this.questionsRepository.create(
                new CreateQuestionDto(anamnesisId, aiResponse.question)
              )

              for (const option of aiResponse.options) {
                choices.push(new CreateChoiceDto(question.id, option, true))
              }

              await this.choicesRepository.createMany(choices)

              return [await this.questionsRepository.getQuestionById(question.id)]
            }
            const prevQuestions = await this.questionsRepository.getQuestionsByAnamnesisId(
              anamnesisId,
              6
            )
            if (questionsCount === 1) {
              const aiResponse = await this.questionsAiService.getExpertAudience(
                language.languageDescription,
                anamnesis.problem,
                prevQuestions
              )

              const choices = []

              const question = await this.questionsRepository.create(
                new CreateQuestionDto(anamnesisId, aiResponse.question)
              )

              for (const option of aiResponse.options) {
                choices.push(new CreateChoiceDto(question.id, option, true))
              }

              await this.choicesRepository.createMany(choices)

              return [await this.questionsRepository.getQuestionById(question.id)]
            }

            if (questionsCount === 2) {
              const aiResponse = await this.questionsAiService.getExpertObjective(
                language.languageDescription,
                anamnesis.problem,
                prevQuestions
              )

              const choices = []

              const question = await this.questionsRepository.create(
                new CreateQuestionDto(anamnesisId, aiResponse.question)
              )

              for (const option of aiResponse.options) {
                choices.push(new CreateChoiceDto(question.id, option, true))
              }

              await this.choicesRepository.createMany(choices)

              return [await this.questionsRepository.getQuestionById(question.id)]
            } else {
              const aiResponse = await this.questionsAiService.getQuestions(
                language.languageDescription,
                anamnesis.problem,
                prevQuestions,
                anamnesis.purpose
              )

              const choices = []

              const question = await this.questionsRepository.create(
                new CreateQuestionDto(anamnesisId, aiResponse.question)
              )

              for (const option of aiResponse.options) {
                choices.push(new CreateChoiceDto(question.id, option, true))
              }

              await this.choicesRepository.createMany(choices)

              return [await this.questionsRepository.getQuestionById(question.id)]
            }
          }
          break

        case 'Básica':
          {
            const questionsCount = await this.questionsRepository.getQuestionsCountByAnamnesisId(
              anamnesisId
            )
            if (questionsCount >= 4) {
              return await this.questionsRepository.getQuestionsByAnamnesisId(anamnesisId, 4)
            }

            const sameProblem = await this.anamnesisRepository.findAnamnesisByProblem(
              anamnesis.problem,
              anamnesis.purpose,
              anamnesis.country
            )

            let sameQuestions: CustomQuestions[]
            if (sameProblem) {
              const countQuestions = await this.questionsRepository.getQuestionsCountByAnamnesisId(
                sameProblem.id
              )
              if (countQuestions >= 4) {
                sameQuestions = await this.questionsRepository.getQuestionsByAnamnesisId(
                  sameProblem.id,
                  4
                )
              }
            }
            if (sameQuestions) {
              for await (const question of sameQuestions) {
                const q = await this.questionsRepository.create({
                  stem: question.stem,
                  anamnesisId: anamnesis.id
                })
                const choices = []
                for await (const choice of question.choices) {
                  if (choice.aiQuestion === true) {
                    choices.push(new CreateChoiceDto(q.id, choice.choiceText, true))
                  }
                }
                await this.choicesRepository.createMany(choices)
              }
              return await this.questionsRepository.getQuestionsByAnamnesisId(anamnesis.id, 4)
            }

            const language = await this.languagesRepository.getLanguageId(anamnesis.languageId)

            if (questionsCount === 0) {
              const aiResponse = await this.questionsAiService.getStudentInfo(
                language.languageDescription,
                anamnesis.problem,
                anamnesis.purpose,
                anamnesis.country
              )

              const choices = []

              const question = await this.questionsRepository.create(
                new CreateQuestionDto(anamnesisId, aiResponse.question)
              )

              for (const option of aiResponse.options) {
                choices.push(new CreateChoiceDto(question.id, option, true))
              }

              await this.choicesRepository.createMany(choices)

              return await this.questionsRepository.getQuestionsByAnamnesisId(anamnesisId, 1)
            }

            const prevQuestions = await this.questionsRepository.getQuestionsByAnamnesisId(
              anamnesisId,
              3
            )

            const aiResponse = await this.questionsAiService.getQuestions(
              language.languageDescription,
              anamnesis.problem,
              prevQuestions,
              anamnesis.purpose
            )

            const choices = []

            const question = await this.questionsRepository.create(
              new CreateQuestionDto(anamnesisId, aiResponse.question)
            )

            for (const option of aiResponse.options) {
              choices.push(new CreateChoiceDto(question.id, option, true))
            }

            await this.choicesRepository.createMany(choices)

            return [await this.questionsRepository.getQuestionById(question.id)]
            break
          }
          break

        default:
          {
            const questionsCount = await this.questionsRepository.getQuestionsCountByAnamnesisId(
              anamnesisId
            )
            if (questionsCount >= 3) {
              return await this.questionsRepository.getQuestionsByAnamnesisId(anamnesisId, 3)
            }

            const sameProblem = await this.anamnesisRepository.findAnamnesisByProblem(
              anamnesis.problem,
              anamnesis.purpose,
              anamnesis.country
            )

            let sameQuestions: CustomQuestions[]
            if (sameProblem) {
              const countQuestions = await this.questionsRepository.getQuestionsCountByAnamnesisId(
                sameProblem.id
              )
              if (countQuestions >= 3) {
                sameQuestions = await this.questionsRepository.getQuestionsByAnamnesisId(
                  sameProblem.id,
                  3
                )
              }
            }
            if (sameQuestions) {
              for await (const question of sameQuestions) {
                const q = await this.questionsRepository.create({
                  stem: question.stem,
                  anamnesisId: anamnesis.id
                })
                const choices = []
                for await (const choice of question.choices) {
                  if (choice.aiQuestion === true) {
                    choices.push(new CreateChoiceDto(q.id, choice.choiceText, true))
                  }
                }
                await this.choicesRepository.createMany(choices)
              }
              return await this.questionsRepository.getQuestionsByAnamnesisId(anamnesis.id, 3)
            }

            const language = await this.languagesRepository.getLanguageId(anamnesis.languageId)

            if (questionsCount === 0) {
              const aiResponse = await this.questionsAiService.getFirstQuestion(
                language.languageDescription,
                anamnesis.problem
              )

              const choices = []

              const question = await this.questionsRepository.create(
                new CreateQuestionDto(anamnesisId, aiResponse.question)
              )

              for (const option of aiResponse.options) {
                choices.push(new CreateChoiceDto(question.id, option, true))
              }

              await this.choicesRepository.createMany(choices)

              return await this.questionsRepository.getQuestionsByAnamnesisId(anamnesisId, 1)
            }

            const prevQuestions = await this.questionsRepository.getQuestionsByAnamnesisId(
              anamnesisId,
              2
            )

            const aiResponse = await this.questionsAiService.getQuestions(
              language.languageDescription,
              anamnesis.problem,
              prevQuestions,
              anamnesis.purpose
            )

            const choices = []

            const question = await this.questionsRepository.create(
              new CreateQuestionDto(anamnesisId, aiResponse.question)
            )

            for (const option of aiResponse.options) {
              choices.push(new CreateChoiceDto(question.id, option, true))
            }

            await this.choicesRepository.createMany(choices)

            return [await this.questionsRepository.getQuestionById(question.id)]
          }
          break
      }
    } catch (error) {
      throw new HttpException(error.message, error.status)
    }
  }

  async updateService(
    questionId: string,
    updateQuestionDto: UpdateQuestionDto
  ): Promise<CustomQuestions> {
    try {
      await this.questionsRepository.update(questionId, updateQuestionDto)
      if (updateQuestionDto.skipped === true) {
        await this.questionsRepository.markAsNotAnswered(questionId)
      } else {
        await this.questionsRepository.markAsAnswered(questionId)
      }
      return await this.questionsRepository.getQuestionById(questionId)
    } catch (error) {
      throw new Error(error.message)
    }
  }

  async moreQuestionsService(anamnesisId: string): Promise<CustomQuestions[]> {
    try {
      const anamnesis = await this.anamnesisRepository.findOne(anamnesisId)
      const language = await this.languagesRepository.getLanguageId(anamnesis.languageId)
      const questionsCount = await this.questionsRepository.getQuestionsCountByAnamnesisId(
        anamnesisId
      )

      let previousQuestions = await this.questionsRepository.getAnsweredQuestions(anamnesisId)

      const tutor = await this.tutorsRepository.findOne(anamnesis.tutorId)

      if (!tutor) {
        throw new HttpException('Tutor invalid or not selected', HttpStatus.NOT_FOUND)
      }

      if (anamnesis.purpose === 'Expert') {
        if (questionsCount === 6) {
          const investigationResponse = await this.questionsAiService.getExpertInvestigation(
            language.languageDescription,
            anamnesis.problem,
            tutor,
            previousQuestions
          )

          const choices = []

          const question = await this.questionsRepository.create(
            new CreateQuestionDto(anamnesisId, investigationResponse.question)
          )

          for (const option of investigationResponse.options) {
            choices.push(new CreateChoiceDto(question.id, option, true))
          }
          await this.choicesRepository.createMany(choices)
          const questions = [await this.questionsRepository.getQuestionById(question.id)]
          return questions
        } else if (questionsCount === 7) {
          const investigationResponse = await this.questionsAiService.getExpertInvestigationWishes(
            language.languageDescription,
            anamnesis.problem,
            tutor,
            previousQuestions
          )

          const choices = []

          const question = await this.questionsRepository.create(
            new CreateQuestionDto(anamnesisId, investigationResponse.question)
          )

          for (const option of investigationResponse.options) {
            choices.push(new CreateChoiceDto(question.id, option, true))
          }
          await this.choicesRepository.createMany(choices)
          const questions = [await this.questionsRepository.getQuestionById(question.id)]
          return questions
        } else if (questionsCount === 8) {
          const investigationResponse =
            await this.questionsAiService.getExpertInvestigationObjection(
              language.languageDescription,
              anamnesis.problem,
              tutor,
              previousQuestions
            )

          const choices = []

          const question = await this.questionsRepository.create(
            new CreateQuestionDto(anamnesisId, investigationResponse.question)
          )

          for (const option of investigationResponse.options) {
            choices.push(new CreateChoiceDto(question.id, option, true))
          }
          await this.choicesRepository.createMany(choices)
          const questions = [await this.questionsRepository.getQuestionById(question.id)]
          return questions
        } else if (questionsCount === 9) {
          const investigationResponse = await this.questionsAiService.getExpertInvestigationAvatar(
            language.languageDescription,
            anamnesis.problem,
            tutor,
            previousQuestions
          )

          const choices = []

          const question = await this.questionsRepository.create(
            new CreateQuestionDto(anamnesisId, investigationResponse.question)
          )

          for (const option of investigationResponse.options) {
            choices.push(new CreateChoiceDto(question.id, option, true))
          }
          await this.choicesRepository.createMany(choices)
          const questions = [await this.questionsRepository.getQuestionById(question.id)]
          return questions
        } else if (questionsCount === 10) {
          const investigationResponse = await this.questionsAiService.getExpertInvestigationTitle(
            language.languageDescription,
            anamnesis.problem,
            tutor,
            previousQuestions
          )

          const choices = []

          const question = await this.questionsRepository.create(
            new CreateQuestionDto(anamnesisId, investigationResponse.question)
          )

          for (const option of investigationResponse.options) {
            choices.push(new CreateChoiceDto(question.id, option, true))
          }

          await this.anamnesisRepository.update(anamnesisId, { title: question.id })
          await this.choicesRepository.createMany(choices)
          const questions = [await this.questionsRepository.getQuestionById(question.id)]
          return questions
        } else if (questionsCount === 11) {
          const investigationResponse = await this.questionsAiService.getExpertInvestigationPromise(
            language.languageDescription,
            anamnesis.problem,
            tutor,
            previousQuestions
          )

          const choices = []

          const question = await this.questionsRepository.create(
            new CreateQuestionDto(anamnesisId, investigationResponse.question)
          )

          for (const option of investigationResponse.options) {
            choices.push(new CreateChoiceDto(question.id, option, true))
          }
          await this.anamnesisRepository.update(anamnesisId, { promise: question.id })
          await this.choicesRepository.createMany(choices)
          const questions = [await this.questionsRepository.getQuestionById(question.id)]
          return questions
        } else if (questionsCount === 12) {
          previousQuestions = await this.questionsRepository.getQuestionsByAnamnesisId(
            anamnesisId,
            12
          )

          const investigationResponse = await this.questionsAiService.investigationQuestion(
            language.languageDescription,
            anamnesis.problem,
            tutor,
            previousQuestions,
            anamnesis.purpose
          )

          const choices = []

          const question = await this.questionsRepository.create(
            new CreateQuestionDto(anamnesisId, investigationResponse.question)
          )

          for (const option of investigationResponse.options) {
            choices.push(new CreateChoiceDto(question.id, option, true))
          }
          await this.choicesRepository.createMany(choices)
          const questions = [await this.questionsRepository.getQuestionById(question.id)]
          return questions
        } else if (questionsCount > 12) {
          const investigationResponse = await this.questionsRepository.getNewestsQuestions(
            anamnesis.id,
            7
          )

          return investigationResponse.reverse()
        }
      } else {
        if (questionsCount <= 11) {
          previousQuestions = await this.questionsRepository.getQuestionsByAnamnesisId(
            anamnesisId,
            11
          )

          const investigationResponse = await this.questionsAiService.investigationQuestion(
            language.languageDescription,
            anamnesis.problem,
            tutor,
            previousQuestions,
            anamnesis.purpose
          )

          const choices = []

          const question = await this.questionsRepository.create(
            new CreateQuestionDto(anamnesisId, investigationResponse.question)
          )

          for (const option of investigationResponse.options) {
            choices.push(new CreateChoiceDto(question.id, option, true))
          }

          await this.choicesRepository.createMany(choices)

          const questions = [await this.questionsRepository.getQuestionById(question.id)]
          return questions
        } else {
          if (anamnesis.purpose === 'Básica') {
            const investigationResponse = await this.questionsRepository.getNewestsQuestions(
              anamnesis.id,
              8
            )

            return investigationResponse.reverse()
          } else {
            const investigationResponse = await this.questionsRepository.getNewestsQuestions(
              anamnesis.id,
              9
            )

            return investigationResponse.reverse()
          }
        }
      }
    } catch (error) {
      throw new HttpException(error.message, error.status)
    }
  }
}
