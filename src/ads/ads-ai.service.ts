import { Injectable } from '@nestjs/common'
import { Anamnesis, Tutor } from '@prisma/client'
import { AiInterfaceService } from 'src/ai-interface/ai-interface.service'
import { GetPromptDto } from '../prompts/dto/get-prompt.dto'
import { IPromptField } from '../prompts/interfaces/prompt.interface'
import { PromptService } from '../prompts/prompt.service'

@Injectable()
export class AdsAiService {
  constructor(
    private aiInterfaceService: AiInterfaceService,
    private readonly promptService: PromptService
  ) {}

  async createEventName(anamnesis: Anamnesis, language, tutor: Tutor, questions, promise: string) {
    const variables = `
      //variáveis
      {{user-problem}} = "${anamnesis.problem}"
      {{user-answers}} = '${JSON.stringify(questions)}'
      {{tutor-name}} = "${tutor.name}"
      {{tutor-gender}} = "${tutor.gender}"
      {{tutor-age}} = "${tutor.age}"
      {{tutor-profession}} =  "${tutor.job}"
      {{tutor-description}} = "${tutor.bio}"
      {{course-promise}} = "${promise}"`

    const data: GetPromptDto = {
      routine: 'ads',
      method: 'getEventName'
    }
    const questionPrompt: IPromptField = await this.promptService.loadingPromptService(
      data,
      variables
    )

    const aiResponse = await this.aiInterfaceService.requestToAi(language, questionPrompt)

    console.log(aiResponse.content)

    return aiResponse.content
  }

  async createEventScript(
    anamnesis: Anamnesis,
    language,
    tutor: Tutor,
    questions,
    promise: string
  ) {
    const variables = `
      //variáveis
      {{user-problem}} = "${anamnesis.problem}"
      {{user-answers}} = '${JSON.stringify(questions)}'
      {{tutor-name}} = "${tutor.name}"
      {{tutor-gender}} = "${tutor.gender}"
      {{tutor-age}} = "${tutor.age}"
      {{tutor-profession}} =  "${tutor.job}"
      {{tutor-description}} = "${tutor.bio}"
      {{course-promise}} = "${promise}"`

    const data: GetPromptDto = {
      routine: 'ads',
      method: 'getEventScript'
    }
    const questionPrompt: IPromptField = await this.promptService.loadingPromptService(
      data,
      variables
    )

    const aiResponse = await this.aiInterfaceService.requestToAi(language, questionPrompt)

    console.log(aiResponse.content)

    return aiResponse.content
  }

  async createEventCalendar(
    anamnesis: Anamnesis,
    language,
    tutor: Tutor,
    questions,
    promise: string
  ) {
    const variables = `
      //variáveis
      {{user-problem}} = "${anamnesis.problem}"
      {{user-answers}} = '${JSON.stringify(questions)}'
      {{tutor-name}} = "${tutor.name}"
      {{tutor-gender}} = "${tutor.gender}"
      {{tutor-age}} = "${tutor.age}"
      {{tutor-profession}} =  "${tutor.job}"
      {{tutor-description}} = "${tutor.bio}"
      {{course-promise}} = "${promise}"`

    const data: GetPromptDto = {
      routine: 'ads',
      method: 'getEventCalendar'
    }
    const questionPrompt: IPromptField = await this.promptService.loadingPromptService(
      data,
      variables
    )

    const aiResponse = await this.aiInterfaceService.requestToAi(language, questionPrompt)

    console.log(aiResponse.content)

    return aiResponse.content
  }

  async createEventArchetype(
    anamnesis: Anamnesis,
    language,
    tutor: Tutor,
    questions,
    promise: string
  ) {
    const variables = `
      //variáveis
      {{user-problem}} = "${anamnesis.problem}"
      {{user-answers}} = '${JSON.stringify(questions)}'
      {{tutor-name}} = "${tutor.name}"
      {{tutor-gender}} = "${tutor.gender}"
      {{tutor-age}} = "${tutor.age}"
      {{tutor-profession}} =  "${tutor.job}"
      {{tutor-description}} = "${tutor.bio}"
      {{course-promise}} = "${promise}"`

    const data: GetPromptDto = {
      routine: 'ads',
      method: 'getEventArchetype'
    }
    const questionPrompt: IPromptField = await this.promptService.loadingPromptService(
      data,
      variables
    )

    const aiResponse = await this.aiInterfaceService.requestToAi(language, questionPrompt)

    console.log(aiResponse.content)

    return aiResponse.content
  }
}
