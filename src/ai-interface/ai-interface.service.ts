import {
  IAiRequestInterfaceResponse,
  IAiImageInterfaceResponse
} from './interface/ai-interface.interface'
import { HttpService } from '@nestjs/axios'
import { BadRequestException, Injectable } from '@nestjs/common'
import { AxiosRequestConfig } from 'axios'

@Injectable()
export class AiInterfaceService {
  constructor(private readonly httpService: HttpService) {}

  /**
   * requestToAi
   */
  async requestToAi(language, prompt): Promise<IAiRequestInterfaceResponse> {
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

    try {
      const response = await this.httpService.axiosRef.request(config)
      return {
        content: this.validateResponse(
          this.parsePromptResponse(this.extractPromptResponse(response))
        )
      }
    } catch (error) {
      console.error(error.message)
      throw new BadRequestException(error.message)
    }
  }

  /**
   * requestToAiImage
   */
  async requestToAiImage(prompt, size): Promise<IAiImageInterfaceResponse> {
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
      const responseImg = await this.httpService.axiosRef.request(config)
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
          console.log(parsedResponse)
          throw new Error('Something illegal')
        case 'branch':
          console.log(parsedResponse)
          throw new Error('Something envolving a brand')
        default:
          break
      }
    }

    return parsedResponse
  }

  private parsePromptResponse(content) {
    try {
      return JSON.parse(content)
    } catch (error) {
      console.log(content)
      console.error(error)
      throw new Error(`OpenAI Client - AI did not repond in JSON format.`)
    }
  }

  private extractPromptResponse(response) {
    const assistantChoices = this.getChoices(response)
    if (assistantChoices.length === 0) {
      throw new Error(`OpenAI Client - No answer returned.`)
    }

    return this.getContent(assistantChoices)
  }

  private checkChoices(response) {
    return response.data && response.data.choices
  }

  private getChoices(response) {
    // Pensar no `finish_reason: length`
    return this.checkChoices(response)
      ? response.data.choices.filter((choice) => choice.message.role === 'assistant')
      : []
  }

  private getContent(choices) {
    return choices.map((choice) => choice.message.content).join(`\n`)
  }
}
