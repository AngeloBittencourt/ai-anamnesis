import { HttpService } from '@nestjs/axios'
import { BadRequestException, Injectable } from '@nestjs/common'
import { Language } from '@prisma/client'
import { AxiosError } from 'axios'
import { catchError, firstValueFrom } from 'rxjs'
import { bucketDelete, bucketRead, bucketUpload } from 'src/aws/bucket'
import { GetPromptDto } from './../prompts/dto/get-prompt.dto'
import { IPromptField } from './../prompts/interfaces/prompt.interface'
import { PromptService } from './../prompts/prompt.service'
import { CreateFieldDto, TranslationDto } from './dto/create-field.dto'
import { UserLocation } from './interfaces/Language.interface'
import { ILanguages } from './interfaces/languages.interface'
import { LanguageAiService } from './language-ai.service'
import { LanguagesRepository } from './language.repository'

@Injectable()
export class LanguagesService {
  constructor(
    private readonly languageAiService: LanguageAiService,
    private readonly languagesRepository: LanguagesRepository,
    private readonly promptService: PromptService,
    private readonly httpService: HttpService
  ) {}

  //Passa o prompt de acordo com o metodo informado para buscar no banco
  private async setPromptServiceLanguage(): Promise<IPromptField> {
    try {
      const data: GetPromptDto = {
        routine: 'languages',
        method: 'setPromptServiceLanguage'
      }
      return await this.promptService.loadingPromptService(data)
    } catch (error) {
      throw new Error(error.message)
    }
  }

  /**
   * Pega o prompt e insere na ia
   */
  private async scriptLanguage(language: ILanguages, promptField: IPromptField): Promise<void> {
    const data: TranslationDto = {
      language: language.tld,
      prompt: promptField
    }

    await firstValueFrom(
      this.httpService.post(`${process.env.QUEUE_SERVICE_URL}/queue/translation`, data).pipe(
        catchError((error: AxiosError) => {
          console.error(error.response.data)
          throw new BadRequestException(error.response.data)
        })
      )
    )
  }

  async createInitialFieldsService() {
    const promptField = await this.setPromptServiceLanguage()
    const languagesTld = await this.languagesRepository.getAllLanguagesByTld()

    const arrTldAdd = [
      { tld: 'zh-TW' },
      { tld: 'fr-CA' },
      { tld: 'pt-PT' },
      { tld: 'es-MX' }
    ] as unknown as ILanguages

    const arrTld = languagesTld.concat(arrTldAdd).sort()

    for (const language of arrTld) {
      await this.scriptLanguage(language, promptField)
    }
  }

  async createNewFieldService(body: CreateFieldDto) {
    const languages = await this.languagesRepository.getAllLanguages()

    for (const language of languages) {
      try {
        const field = await this.languageAiService.newField(
          language.languageDescription,
          body.field,
          body.content
        )

        let versionNumber = parseInt(language.version.slice(1))
        const newVersion = 'v' + versionNumber++

        await this.languagesRepository.updateLanguage(language.id, newVersion)

        for (const [key, value] of Object.entries(field)) {
          await this.languagesRepository.createLanguageFields(language, key, value)
        }

        const fileName = `${language.tld}-${newVersion}`

        const fieldsArray = await this.languagesRepository.getLanguageFields(language)

        const translationJson = {}

        fieldsArray.forEach((item) => {
          translationJson[item.field] = item.content
        })

        const jsonString = JSON.stringify(translationJson)

        await bucketUpload(fileName, jsonString, process.env.AWS_S3_BUCKET_TRANSLATIONS)

        const oldFileName = `${language.tld}-${language.version}`

        await bucketDelete(oldFileName, process.env.AWS_S3_BUCKET_TRANSLATIONS)
      } catch (error) {
        throw new Error(error.message)
      }
    }
  }

  async getAllLanguagesService(): Promise<Language[]> {
    try {
      const languages = await this.languagesRepository.getAllLanguages()
      return languages
    } catch (error) {
      throw new Error(error.message)
    }
  }

  async getTranslationService(shortCode: string) {
    try {
      const language = await this.languagesRepository.getLanguageByShortCode(shortCode)

      const fileName = `${language.tld}-${language.version}`

      const file = await bucketRead(fileName, process.env.AWS_S3_BUCKET_TRANSLATIONS)

      return JSON.parse(file)
    } catch (error) {
      throw new Error(error.message)
    }
  }

  async locateCountryService(countryCode: string, headers: string): Promise<UserLocation> {
    try {
      const language = headers['accept-language']
        ? headers['accept-language'].split(',')[0]
        : 'en-US'
      let tld: string
      if (language === 'pt-BR' || language === 'zh-CN') {
        tld = language
        return await this.languagesRepository.getCountryInLanguage(countryCode, tld)
      }
      tld = language.split('-')[0]
      return await this.languagesRepository.getCountryInLanguage(countryCode, tld)
    } catch (error) {
      console.error(error)
      throw new Error(error.message)
    }
  }
}
