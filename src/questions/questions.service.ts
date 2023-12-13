import { TutorsRepository } from './../tutors/tutors.repository'
import { LanguagesRepository } from './../languages/language.repository'
import { UpdateQuestionDto } from './dto/update-question.dto'
import { ChoicesRepository } from './../choices/choices.repository'
import { QuestionsAiService } from './questions-ai.service'
import { AnamnesisRepository } from './../anamnesis/anamnesis.repository'
import { QuestionsRepository } from './questions.repository'
import { Injectable } from '@nestjs/common'
import { Choice, Question } from '@prisma/client'
import { PrismaService } from 'src/database/prisma.service'
import { CreateChoiceDto } from '../choices/dto/create-choice.dto'
import { CreateQuestionDto } from './dto/create-question.dto'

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

  async findAllService(anamnesisId: string): Promise<CustomQuestions[] | any> {
    const anamnesis = await this.anamnesisRepository.findOne(anamnesisId)
    switch (anamnesis.purpose) {
      case 'Como especialista, expert, autoridade ou profissional no tema, desejo compartilhar meu conhecimento através deste curso':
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
            if (countQuestions === 6) {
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
                choices.push(new CreateChoiceDto(q.id, choice.choiceText, true))
              }
              await this.choicesRepository.createMany(choices)
            }
            return await this.questionsRepository.getQuestionsByAnamnesisId(anamnesis.id, 6)
          }

          const language = await this.languagesRepository.getLanguageId(anamnesis.languageId)

          if (questionsCount === 0) {
            const aiResponse = await this.questionsAiService.getExpertTopic(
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

            return await this.questionsRepository.getQuestionById(question.id)
          }
          const prevQuestions = await this.questionsRepository.getQuestionsByAnamnesisId(
            anamnesisId,
            6
          )
          if (questionsCount === 1) {
            const aiResponse = await this.questionsAiService.getExpertAudience(
              language.languageDescription,
              anamnesis.problem,
              prevQuestions,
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

            return await this.questionsRepository.getQuestionById(question.id)
          }

          if (questionsCount === 2) {
            const aiResponse = await this.questionsAiService.getExpertObjective(
              language.languageDescription,
              anamnesis.problem,
              prevQuestions,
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

            return await this.questionsRepository.getQuestionById(question.id)
          }

          const aiResponse = await this.questionsAiService.getQuestions(
            language.languageDescription,
            anamnesis.problem,
            prevQuestions,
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

          return await this.questionsRepository.getQuestionById(question.id)
          break
        }
        break

      case 'Sou professor de educação básica e estou criando este curso para meus alunos':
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

          console.log(sameProblem)

          let sameQuestions: CustomQuestions[]
          if (sameProblem) {
            const countQuestions = await this.questionsRepository.getQuestionsCountByAnamnesisId(
              sameProblem.id
            )
            console.log(countQuestions)
            if (countQuestions === 4) {
              sameQuestions = await this.questionsRepository.getQuestionsByAnamnesisId(
                sameProblem.id,
                4
              )
            }
          }
          console.log(sameQuestions)
          if (sameQuestions) {
            for await (const question of sameQuestions) {
              const q = await this.questionsRepository.create({
                stem: question.stem,
                anamnesisId: anamnesis.id
              })
              const choices = []
              for await (const choice of question.choices) {
                choices.push(new CreateChoiceDto(q.id, choice.choiceText, true))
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

          return await this.questionsRepository.getQuestionById(question.id)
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

          console.log(sameProblem)

          let sameQuestions: CustomQuestions[]
          if (sameProblem) {
            const countQuestions = await this.questionsRepository.getQuestionsCountByAnamnesisId(
              sameProblem.id
            )
            console.log(countQuestions)
            if (countQuestions === 3) {
              sameQuestions = await this.questionsRepository.getQuestionsByAnamnesisId(
                sameProblem.id,
                3
              )
            }
          }
          console.log(sameQuestions)
          if (sameQuestions) {
            for await (const question of sameQuestions) {
              const q = await this.questionsRepository.create({
                stem: question.stem,
                anamnesisId: anamnesis.id
              })
              const choices = []
              for await (const choice of question.choices) {
                choices.push(new CreateChoiceDto(q.id, choice.choiceText, true))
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

          return await this.questionsRepository.getQuestionById(question.id)
        }
        break
    }
  }

  async updateService(
    anamnesisId: string,
    questionId: string,
    updateQuestionDto: UpdateQuestionDto
  ) {
    await this.questionsRepository.update(questionId, updateQuestionDto)
  }

  async moreQuestionsService(anamnesisId: string, size: number) {
    if (!size) size = 3
    if (size > 3) size = 3

    const questionsCount = await this.questionsRepository.getQuestionsCountByAnamnesisId(
      anamnesisId
    )

    if (questionsCount <= 11) {
      const anamnesis = await this.anamnesisRepository.findOne(anamnesisId)
      const language = await this.languagesRepository.getLanguageId(anamnesis.languageId)

      const previousQuestions = await this.questionsRepository.getAnsweredQuestions(anamnesisId)

      const tutor = await this.tutorsRepository.findOne(anamnesis.tutorId)

      const investigationResponse = await this.questionsAiService.investigationQuestion(
        language.languageDescription,
        anamnesis.problem,
        size,
        tutor,
        previousQuestions
      )

      const choices = []

      for (const questionAiDto of investigationResponse) {
        const question = await this.questionsRepository.create(
          new CreateQuestionDto(anamnesisId, questionAiDto.question)
        )

        for (const option of questionAiDto.options) {
          choices.push(new CreateChoiceDto(question.id, option, true))
        }
      }

      await this.choicesRepository.createMany(choices)

      const questions = await this.questionsRepository.getNewestsQuestions(anamnesisId, size)

      console.log(questions)

      console.log({ questions, questionsCount })

      return { questions, questionsCount }
    }
    return { questionsCount }
  }
}
