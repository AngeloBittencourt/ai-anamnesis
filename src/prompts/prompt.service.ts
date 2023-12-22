import { IPromptFieldResponse, IPromptField } from './interfaces/prompt.interface'
import { GetPromptDto } from './dto/get-prompt.dto'
import { PromptRepository } from './prompt.repository'
import { Injectable, HttpException, HttpStatus } from '@nestjs/common'

@Injectable()
export class PromptService {
  constructor(private readonly promptRepository: PromptRepository) {}

  async loadingPromptServiceLanguage(
    getPromptDto: GetPromptDto,
    variables?: string
  ): Promise<IPromptField> {
    const prompt: IPromptField = await this.promptRepository
      .getPromptsByRoutineAndMethod(getPromptDto)
      .then((promptData: IPromptFieldResponse) => {
        //Setups
        let setupValue = ''
        if (variables && variables !== '') {
          setupValue += `${variables}\n`
        }

        if (promptData.json && promptData.json !== '') {
          setupValue += `${promptData.json}\n`
        }
        if (promptData.context && promptData.context !== '') {
          setupValue += `${promptData.context}\n`
        }

        //Requests
        let requestValue = ''
        if (promptData.request && promptData.request !== '') {
          requestValue += `${promptData.request}\n`
        }
        if (promptData.complement && promptData.complement !== '') {
          requestValue += `${promptData.complement}\n`
        }

        return { setup: setupValue, request: requestValue }
      })
      .catch((error) => {
        throw new HttpException(error.message, HttpStatus.BAD_REQUEST)
      })

    return prompt
  }
}
