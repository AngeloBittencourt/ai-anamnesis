import { PromptService } from './../prompts/prompt.service'
import { Injectable } from '@nestjs/common'
import { Choice, Question, Tutor } from '@prisma/client'
import { AiInterfaceService } from 'src/ai-interface/ai-interface.service'
import { QuestionAiDto } from './dto/question-ai.dto'
import { IPromptField } from './../prompts/interfaces/prompt.interface'
import { GetPromptDto } from './../prompts/dto/get-prompt.dto'

@Injectable()
export class QuestionsAiService {
  constructor(
    private readonly aiInterfaceService: AiInterfaceService,
    private readonly promptService: PromptService
  ) {}

  async getFirstQuestion(language: string, problem: string): Promise<QuestionAiDto> {
    const variables = `
      //variáveis
      {{user-problem}} = "${problem}"`

    const data: GetPromptDto = {
      routine: 'questions',
      method: 'getFirstQuestion'
    }
    const questionPrompt: IPromptField = await this.promptService.loadingPromptService(
      data,
      variables
    )

    const aiResponse = await this.aiInterfaceService.requestToAi(language, questionPrompt)

    return new QuestionAiDto(
      aiResponse.content.question['details-question'],
      aiResponse.content.question['details-options']
    )
  }

  async getQuestions(
    language: string,
    problem: string,
    questions: Question[],
    purpose: string,
    country: string
  ): Promise<QuestionAiDto> {
    const baseQuestions = [
      {
        question: 'Qual é a principal razão que o inspirou a desenvolver este curso?',
        answer: purpose
      },
      {
        question: 'Qual é o seu país?',
        answer: country
      }
    ]
    const onelinedQuestions = questions.map((question: Question) => {
      return {
        question: question.stem
      }
    })

    const variables = `
      //variáveis
      {{user-problem}} = "${problem}"
      {{questions-count}} = ${1}
      {{user-answers}} = '${JSON.stringify(onelinedQuestions)}'
      {{base-questions}} = '${JSON.stringify(baseQuestions)}'`

    const data: GetPromptDto = {
      routine: 'questions',
      method: 'getQuestions'
    }
    const questionPrompt: IPromptField = await this.promptService.loadingPromptService(
      data,
      variables
    )

    const aiResponse = await this.aiInterfaceService.requestToAi(language, questionPrompt)

    return new QuestionAiDto(
      aiResponse.content.question['details-question'],
      aiResponse.content.question['details-options']
    )
  }

  async getExpertTopic(
    language: string,
    problem: string,
    purpose: string,
    country: string
  ): Promise<QuestionAiDto> {
    const onelinedQuestions = [
      {
        question: 'Qual é a principal razão que o inspirou a desenvolver este curso?',
        answer:
          'Como especialista, expert, autoridade ou profissional no tema, desejo compartilhar meu conhecimento através deste curso'
      },
      {
        question: 'Qual é o seu país?',
        answer: country
      }
    ]

    const variables = `
      //variáveis
      {{user-problem}} = "${problem}"
      {{user-answers}} = '${JSON.stringify(onelinedQuestions)}'
      {{questions-count}} = ${1}`

    const data: GetPromptDto = {
      routine: 'questions',
      method: 'getExpertTopic'
    }
    const questionPrompt: IPromptField = await this.promptService.loadingPromptService(
      data,
      variables
    )

    const aiResponse = await this.aiInterfaceService.requestToAi(language, questionPrompt)

    return new QuestionAiDto(
      aiResponse.content.question['details-question'],
      aiResponse.content.question['details-options']
    )
  }

  async getExpertAudience(
    language: string,
    problem: string,
    questions: Question[],
    purpose: string,
    country: string
  ): Promise<QuestionAiDto> {
    const baseQuestions = [
      {
        question: 'Qual é a principal razão que o inspirou a desenvolver este curso?',
        answer:
          'Como especialista, expert, autoridade ou profissional no tema, desejo compartilhar meu conhecimento através deste curso'
      },
      {
        question: 'Qual é o seu país?',
        answer: country
      }
    ]
    const onelinedQuestions = questions.map((question: Question) => {
      return {
        question: question.stem
      }
    })

    const variables = `
      //variáveis
      {{user-problem}} = "${problem}"
      {{questions-count}} = ${1}
      {{user-answers}} = '${JSON.stringify(onelinedQuestions)}'
      {{base-questions}} = '${JSON.stringify(baseQuestions)}'`

    const data: GetPromptDto = {
      routine: 'questions',
      method: 'getExpertAudience'
    }
    const questionPrompt: IPromptField = await this.promptService.loadingPromptService(
      data,
      variables
    )

    const aiResponse = await this.aiInterfaceService.requestToAi(language, questionPrompt)

    return new QuestionAiDto(
      aiResponse.content.question['details-question'],
      aiResponse.content.question['details-options']
    )
  }

  async getExpertObjective(
    language: string,
    problem: string,
    questions: Question[],
    purpose: string,
    country: string
  ): Promise<QuestionAiDto> {
    const baseQuestions = [
      {
        question: 'Qual é a principal razão que o inspirou a desenvolver este curso?',
        answer:
          'Como especialista, expert, autoridade ou profissional no tema, desejo compartilhar meu conhecimento através deste curso'
      },
      {
        question: 'Qual é o seu país?',
        answer: country
      }
    ]

    const onelinedQuestions = questions.map((question: Question) => {
      return {
        question: question.stem
      }
    })

    const variables = `
      //variáveis
      {{user-problem}} = "${problem}"
      {{questions-count}} = ${1}
      {{user-answers}} = '${JSON.stringify(onelinedQuestions)}'
      {{base-questions}} = '${JSON.stringify(baseQuestions)}'`

    const data: GetPromptDto = {
      routine: 'questions',
      method: 'getExpertObjective'
    }
    const questionPrompt: IPromptField = await this.promptService.loadingPromptService(
      data,
      variables
    )

    const aiResponse = await this.aiInterfaceService.requestToAi(language, questionPrompt)

    return new QuestionAiDto(
      aiResponse.content.question['details-question'],
      aiResponse.content.question['details-options']
    )
  }

  async getStudentInfo(
    language: string,
    problem: string,
    purpose: string,
    country: string
  ): Promise<QuestionAiDto> {
    const onelinedQuestions = [
      {
        question: 'Qual é a principal razão que o inspirou a desenvolver este curso?',
        answer: 'Sou professor de educação básica e estou criando este curso para meus alunos'
      },
      {
        question: 'Qual é o seu país?',
        answer: country
      }
    ]

    const variables = `
      //variáveis
      {{user-problem}} = "${problem}"
      {{user-answers}} = '${JSON.stringify(onelinedQuestions)}'
      {{questions-count}} = ${1}`

    const data: GetPromptDto = {
      routine: 'questions',
      method: 'getStudentInfo'
    }
    const questionPrompt: IPromptField = await this.promptService.loadingPromptService(
      data,
      variables
    )

    const aiResponse = await this.aiInterfaceService.requestToAi(language, questionPrompt)

    return new QuestionAiDto(
      aiResponse.content.question['details-question'],
      aiResponse.content.question['details-options']
    )
  }

  async investigationQuestion(
    language: string,
    problem: string,
    tutor: Tutor,
    questions: Question[]
  ): Promise<QuestionAiDto> {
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
      routine: 'questions',
      method: 'investigationQuestion'
    }
    const questionPrompt: IPromptField = await this.promptService.loadingPromptService(
      data,
      variables
    )

    const aiResponse = await this.aiInterfaceService.requestToAi(language, questionPrompt)

    return new QuestionAiDto(
      aiResponse.content.question['tutor-question'],
      aiResponse.content.question['tutor-options']
    )
  }

  async getExpertInvestigation(
    language: string,
    problem: string,
    tutor: Tutor,
    questions: Question[]
  ): Promise<QuestionAiDto> {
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
      routine: 'questions',
      method: 'getExpertInvestigation'
    }
    const questionPrompt: IPromptField = await this.promptService.loadingPromptService(
      data,
      variables
    )

    const aiResponse = await this.aiInterfaceService.requestToAi(language, questionPrompt)

    return new QuestionAiDto(
      aiResponse.content.question['tutor-question'],
      aiResponse.content.question['tutor-options']
    )
  }

  async getExpertInvestigationWishes(
    language: string,
    problem: string,
    tutor: Tutor,
    questions: Question[]
  ): Promise<QuestionAiDto> {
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
      routine: 'questions',
      method: 'getExpertInvestigationWishes'
    }
    const questionPrompt: IPromptField = await this.promptService.loadingPromptService(
      data,
      variables
    )

    const aiResponse = await this.aiInterfaceService.requestToAi(language, questionPrompt)

    return new QuestionAiDto(
      aiResponse.content.question['tutor-question'],
      aiResponse.content.question['tutor-options']
    )
  }

  async getExpertInvestigationObjection(
    language: string,
    problem: string,
    tutor: Tutor,
    questions: Question[]
  ): Promise<QuestionAiDto> {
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
      routine: 'questions',
      method: 'getExpertInvestigationObjection'
    }
    const questionPrompt: IPromptField = await this.promptService.loadingPromptService(
      data,
      variables
    )

    const aiResponse = await this.aiInterfaceService.requestToAi(language, questionPrompt)

    return new QuestionAiDto(
      aiResponse.content.question['tutor-question'],
      aiResponse.content.question['tutor-options']
    )
  }

  async getExpertInvestigationAvatar(
    language: string,
    problem: string,
    tutor: Tutor,
    questions: Question[]
  ): Promise<QuestionAiDto> {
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
      routine: 'questions',
      method: 'getExpertInvestigationAvatar'
    }
    const questionPrompt: IPromptField = await this.promptService.loadingPromptService(
      data,
      variables
    )

    const aiResponse = await this.aiInterfaceService.requestToAi(language, questionPrompt)

    return new QuestionAiDto(
      aiResponse.content.question['tutor-question'],
      aiResponse.content.question['tutor-options']
    )
  }

  async getExpertInvestigationTitle(
    language: string,
    problem: string,
    tutor: Tutor,
    questions: Question[]
  ): Promise<QuestionAiDto> {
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
      routine: 'questions',
      method: 'getExpertInvestigationTitle'
    }
    const questionPrompt: IPromptField = await this.promptService.loadingPromptService(
      data,
      variables
    )

    const aiResponse = await this.aiInterfaceService.requestToAi(language, questionPrompt)

    return new QuestionAiDto(
      aiResponse.content.question['tutor-question'],
      aiResponse.content.question['tutor-options']
    )
  }

  async getExpertInvestigationPromise(
    language: string,
    problem: string,
    tutor: Tutor,
    questions: Question[]
  ): Promise<QuestionAiDto> {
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
      routine: 'questions',
      method: 'getExpertInvestigationPromise'
    }
    const questionPrompt: IPromptField = await this.promptService.loadingPromptService(
      data,
      variables
    )

    const aiResponse = await this.aiInterfaceService.requestToAi(language, questionPrompt)

    return new QuestionAiDto(
      aiResponse.content.question['tutor-question'],
      aiResponse.content.question['tutor-options']
    )
  }
}
