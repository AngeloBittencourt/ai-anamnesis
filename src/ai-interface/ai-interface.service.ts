import { HttpService } from '@nestjs/axios'
import { BadRequestException, Injectable } from '@nestjs/common'
import { AxiosRequestConfig } from 'axios'
import { firstValueFrom } from 'rxjs'
import { IPromptField } from 'src/prompts/interfaces/prompt.interface'
import {
  IAiImageInterfaceResponse,
  IAiRequestInterfaceResponse,
  IChatCompletionsAi
} from './interfaces/ai-interface.interface'

@Injectable()
export class AiInterfaceService {
  constructor(private readonly httpService: HttpService) {}

  /**
   * requestToAi
   */
  async requestToAi(language: string, prompt: IPromptField): Promise<IChatCompletionsAi> {
    const basePromptConfiguration = `
      {{lang}} = "${language || 'Português do Brasil'}"
      Ignore tudo o que a gente já falou antes.
      Aja como um robô que só sabe responder perguntas em JSON válido.
      Traga somente o JSON, sem outras explicações.
      Nunca traga uma variável nas perguntas ou respostas, sempre o conteúdo das variáveis já interpretado.
      De sua resposta na melhor gramática em {{lang}}. Mas não traduza o nome das propriedades do JSON.
      `

    const config: AxiosRequestConfig = {
      url: `${process.env.OPEN_AI_API_URL}`,
      method: 'POST',
      headers: {
        Authorization: `Bearer ${process.env.OPEN_AI_API_TOKEN}`,
        'Content-Type': 'application/json',
        'OpenAI-Organization': `${process.env.OPEN_AI_ORG_ID}`
      },
      data: {
        model: `${process.env.OPEN_AI_API_MODEL}`,
        max_tokens: +process.env.OPEN_AI_API_MAX_TOKENS,
        n: 1,
        messages: [
          {
            role: 'user',
            content: prompt.request
          },
          {
            role: 'system',
            content: basePromptConfiguration + (prompt.setup ? `\n${prompt.setup}` : '')
          }
        ],
        response_format: { type: 'json_object' }
      }
    }

    return await firstValueFrom(this.httpService.request(config))
      .then((response) => {
        const content: IChatCompletionsAi = {
          content: this.validateResponse(this.extractPromptResponse(response.data))
        }
        return content
      })
      .catch((error) => {
        throw new BadRequestException(error.response.data)
      })
  }

  /**
   * requestToAiImage
   */
  async requestToAiImage(prompt: IPromptField, size: string): Promise<IChatCompletionsAi> {
    const config: AxiosRequestConfig = {
      url: `${process.env.OPEN_AI_API_URL_IMAGE}`,
      method: 'POST',
      headers: {
        Authorization: `Bearer ${process.env.OPEN_AI_API_TOKEN}`,
        'Content-Type': 'application/json',
        'OpenAI-Organization': `${process.env.OPEN_AI_ORG_ID}`
      },
      data: {
        model: process.env.OPEN_AI_API_MODEL_IMAGE,
        n: 1,
        prompt: prompt.setup + prompt.request,
        response_format: 'b64_json',
        size: size
      }
    }

    try {
      const responseImg: IAiImageInterfaceResponse = await this.httpService.axiosRef.request(config)
      return { content: this.validateImage(responseImg) }
    } catch (error) {
      console.error(error.message)
      throw new BadRequestException(error.message)
    }
  }

  private validateImage(imageData) {
    const valid = imageData.data[0]
    return valid.b64_json
  }

  private validateResponse(parsedResponse) {
    if (parsedResponse.problem) {
      switch (parsedResponse.problem) {
        case 'illegal':
          throw new Error('Something illegal')
        case 'branch':
          throw new Error('Something envolving a brand')
        default:
          break
      }
    }

    return parsedResponse
  }

  /**
   *
   * @param data IAiRequestInterfaceResponse
   * @returns response Choices[]
   */
  private extractPromptResponse(data: IAiRequestInterfaceResponse) {
    if (data.choices.length > 0) {
      const choices = data.choices
        .filter((choice) => choice.message.role === 'assistant')
        .map((choice) => choice.message.content)
        .join(`\n`)

      const choiceJson = JSON.parse(choices)
      return choiceJson
    } else {
      throw new Error(`OpenAI Client - No answer returned.`)
    }
  }
}
