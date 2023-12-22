import { PromptService } from './../prompts/prompt.service'
import { Injectable } from '@nestjs/common'
import { Anamnesis, Choice, Question, Tutor } from '@prisma/client'
import { AiInterfaceService } from 'src/ai-interface/ai-interface.service'
import { TutorAiDto } from './dto/tutor-ai.dto'
import { IPromptField } from './../prompts/interfaces/prompt.interface'
import { GetPromptDto } from './../prompts/dto/get-prompt.dto'

@Injectable()
export class TutorsAiService {
  constructor(
    private readonly aiInterfaceService: AiInterfaceService,
    private readonly promptService: PromptService
  ) {}

  async createTutors(anamnesis: Anamnesis, language, questions: Question[]): Promise<TutorAiDto[]> {
    const onelinedQuestions = questions.map((question: Question) => {
      return {
        question: question.stem,
        answers: question['choices'].map((choice: Choice) => choice.choiceText)
      }
    })

    const variables = `
      //variáveis
      {{user-problem}} = "${anamnesis.problem}"
      {{user-answers}} = "${JSON.stringify(onelinedQuestions)}"`

    const data: GetPromptDto = {
      routine: 'tutors',
      method: 'createTutors'
    }
    const tutorPrompt: IPromptField = await this.promptService.loadingPromptServiceLanguage(
      data,
      variables
    )

    const aiResponse = await this.aiInterfaceService.requestToAi(language, tutorPrompt)

    return aiResponse.content.tutors.map(
      (tutor) =>
        new TutorAiDto(
          tutor['tutor-number'],
          tutor['tutor-name'],
          tutor['tutor-gender'],
          tutor['tutor-gender-abbreviation'],
          tutor['tutor-age'],
          tutor['tutor-profession'],
          tutor['tutor-description'],
          tutor['tutor-keywords']
        )
    )
  }

  async createImage(tutor: TutorAiDto, language: string, size: string, country: string) {
    const variables = `
      //variáveis
      {{lang}} = "${language}"
      {{country}} = "${country}"
      {{tutor-name}} = "${tutor.name}"
      {{tutor-gender}} = "${tutor.gender}"
      {{tutor-age}} = "${tutor.age}"
      {{tutor-bio}} = "${tutor.description}"
      {{tutor-job}} = "${tutor.profession}"
      {{tutor-keywords}} = "${tutor.keywords}"
      {{size}} = ${size}`

    const data: GetPromptDto = {
      routine: 'tutors',
      method: 'createImage'
    }
    const tutorImagePrompt: IPromptField = await this.promptService.loadingPromptServiceLanguage(
      data,
      variables
    )

    const aiResponse = await this.aiInterfaceService.requestToAiImage(tutorImagePrompt, size)
    return aiResponse.content
  }

  async explainMore(
    language: string,
    problem: string,
    tutor: Tutor,
    questions: Question[]
  ): Promise<{ explainMore: string }> {
    const onelinedQuestions = questions.map((question: Question) => {
      return {
        question: question.stem,
        answers: question['choices'].map((choice: Choice) => choice.choiceText)
      }
    })

    const variables = `
      //variáveis
      {{user-problem}} = "${problem}"
      {{user-answers}} = '${JSON.stringify(onelinedQuestions)}'
      {{tutor-name}} = ${tutor.name}"
      {{tutor-gender}} = ${tutor.gender}"
      {{tutor-age}} = ${tutor.age}"
      {{tutor-profession}} =  ${tutor.job}"
      {{tutor-description}} = ${tutor.bio}"`

    const data: GetPromptDto = {
      routine: 'tutors',
      method: 'explainMore'
    }
    const tutorPrompt: IPromptField = await this.promptService.loadingPromptServiceLanguage(
      data,
      variables
    )

    const aiResponse = await this.aiInterfaceService.requestToAi(language, tutorPrompt)

    const explainMore = aiResponse.content['tutor-explain-more']

    return { explainMore }
  }
}
