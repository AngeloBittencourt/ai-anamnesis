import { IPromptField } from './../prompts/interfaces/prompt.interface'
import { GetPromptDto } from './../prompts/dto/get-prompt.dto'
import { PromptService } from './../prompts/prompt.service'
import { Injectable } from '@nestjs/common'
import { Anamnesis, Choice, Question } from '@prisma/client'
import { AiInterfaceService } from 'src/ai-interface/ai-interface.service'

@Injectable()
export class AnamnesisAiService {
  constructor(
    private readonly aiInterfaceService: AiInterfaceService,
    private readonly promptService: PromptService
  ) {}

  async validateProblem(language, problem) {
    const variables = `
      //variáveis
      {{user-problem}} = "${problem}"`

    const data: GetPromptDto = {
      routine: 'anamnesis',
      method: 'validateProblem'
    }
    const validationPromptObject: IPromptField =
      await this.promptService.loadingPromptServiceLanguage(data, variables)

    const aiResponse = await this.aiInterfaceService.requestToAi(language, validationPromptObject)
    return aiResponse.content
  }

  async anamnesisExplain(
    anamnesis: Anamnesis,
    language,
    questions: Question[]
  ): Promise<{ explain: string }> {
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
      routine: 'anamnesis',
      method: 'anamnesisExplain'
    }
    const welcomePrompt: IPromptField = await this.promptService.loadingPromptServiceLanguage(
      data,
      variables
    )

    const aiResponse = await this.aiInterfaceService.requestToAi(language, welcomePrompt)
    const explain = aiResponse.content['tutor-explain']

    return { explain }
  }
}
