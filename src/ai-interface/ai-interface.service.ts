import { HttpService } from '@nestjs/axios'
import { BadRequestException, Injectable } from '@nestjs/common'
import { catchError, firstValueFrom, map } from 'rxjs'
import { AxiosError } from 'axios'

@Injectable()
export class AiInterfaceService {
  constructor(private readonly httpService: HttpService) {}

  async requestToAi(language, prompt): Promise<any> {
    const basePromptConfiguration = `
      {{lang}} = "${language || 'Português do Brasil'}"
      Ignore tudo o que a gente já falou antes.
      Aja como um robô que só sabe responder perguntas em JSON válido.
      Traga somente o JSON, sem outras explicações.
      Nunca traga uma variável nas perguntas ou respostas, sempre o conteúdo das variáveis já interpretado.
      De sua resposta na melhor gramática em {{lang}}. Mas não traduza o nome das propriedades do JSON.
      `

    const config = {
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

    const response = await firstValueFrom(
      this.httpService
        .post(`${process.env.OPEN_AI_API_URL}`, config)
        .pipe(
          map(async (response) => {
            return await response.data
          })
        )
        .pipe(
          catchError((error: AxiosError) => {
            console.error(error)
            throw new BadRequestException(error.message)
          })
        )
    )

    console.log('requestToAi', response.data)

    return {
      content: this._validateResponse(
        this._parsePromptResponse(this._extractPromptResponse(response))
      )
    }
  }

  async requestToAiImage(prompt, size) {
    const config = {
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

    const response = await firstValueFrom(
      this.httpService
        .post(`${process.env.OPEN_AI_API_URL_IMAGE}`, config)
        .pipe(
          map(async (response) => {
            return await response.data
          })
        )
        .pipe(
          catchError((error: AxiosError) => {
            console.error(error)
            throw new BadRequestException(error.message)
          })
        )
    )

    console.log('requestToAiImage', response.data)

    return { content: this._validateImage(response.data) }
  }

  _validateImage(imageData) {
    const valid = imageData.data[0]
    // return valid.url;
    return valid.b64_json
  }

  _validateResponse(parsedResponse) {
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

  _parsePromptResponse(content) {
    try {
      return JSON.parse(content)
    } catch (error) {
      console.log(content)
      console.error(error)
      throw new Error(`OpenAI Client - AI did not repond in JSON format.`)
    }
  }

  _extractPromptResponse(response) {
    const assistantChoices = this._getChoices(response)
    if (assistantChoices.length === 0) {
      throw new Error(`OpenAI Client - No answer returned.`)
    }

    return this._getContent(assistantChoices)
  }

  _checkChoices(response) {
    return response.data && response.data.choices
  }

  _getChoices(response) {
    // Pensar no `finish_reason: length`
    return this._checkChoices(response)
      ? response.data.choices.filter((choice) => choice.message.role === 'assistant')
      : []
  }

  _getContent(choices) {
    return choices.map((choice) => choice.message.content).join(`\n`)
  }
}
