import { PromptService } from './../prompts/prompt.service'
import { IPromptField } from './../prompts/interfaces/prompt.interface'
import { Injectable } from '@nestjs/common'
import { AiInterfaceService } from 'src/ai-interface/ai-interface.service'
import { GetPromptDto } from './../prompts/dto/get-prompt.dto'

@Injectable()
export class LanguageAiService {
  constructor(
    private aiInterfaceService: AiInterfaceService,
    private readonly promptService: PromptService
  ) {}

  async newField(language, field, content) {
    const variables = `
      //variáveis
      {{field}} = "${field}"
      {{content}} = "${content}"`

    const data: GetPromptDto = {
      routine: 'languages',
      method: 'newField'
    }
    const newFieldPrompt: IPromptField = await this.promptService.loadingPromptServiceLanguage(
      data,
      variables
    )

    const aiResponse = await this.aiInterfaceService.requestToAi(language, newFieldPrompt)

    return aiResponse.content
  }
}
