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

  private async newFieldsLanguage(language: ILanguages, fieldContent: CreateFieldDto) {
    const data = {
      language,
      field: fieldContent.field,
      content: fieldContent.content
    }
    await firstValueFrom(
      this.httpService.post(`${process.env.QUEUE_SERVICE_URL}/queue/field`, data).pipe(
        catchError((error: AxiosError) => {
          console.error(error)
          throw new BadRequestException(error.cause)
        })
      )
    )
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
          console.error(error)
          throw new BadRequestException(error.cause)
        })
      )
    )
  }

  async createInitialFieldsService() {
    const promptField = await this.setPromptServiceLanguage()
    const languages = await this.languagesRepository.getAllLanguages()
    const languagesTld = await this.languagesRepository.getAllLanguagesByTld()
    const arrTldAdd = [
      { tld: 'zh-TW' },
      { tld: 'fr-CA' },
      { tld: 'pt-PT' },
      { tld: 'es-MX' }
    ] as unknown as ILanguages

    for (const language of languages) {
      await this.languagesRepository.updateLanguage(language.id, 'v1')
    }

    const arrTld = languagesTld.concat(arrTldAdd).sort()

    for (const language of arrTld) {
      await this.scriptLanguage(language, promptField)
    }
  }

  async createNewFieldService(body: CreateFieldDto) {
    const languages = await this.languagesRepository.getAllLanguages()

    const languagesTld = await this.languagesRepository.getAllLanguagesByTld()
    const arrTldAdd = [
      { tld: 'zh-TW', version: languagesTld[0].version },
      { tld: 'fr-CA', version: languagesTld[0].version },
      { tld: 'pt-PT', version: languagesTld[0].version },
      { tld: 'es-MX', version: languagesTld[0].version }
    ] as unknown as ILanguages

    for (const language of languages) {
      let versionNumber = parseInt(language.version.slice(1))
      versionNumber++
      const newVersion = 'v' + versionNumber

      await this.languagesRepository.updateLanguage(language.id, newVersion)
    }

    const arrTld = languagesTld.concat(arrTldAdd).sort()

    for (const language of arrTld) {
      await this.newFieldsLanguage(language, body)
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

      if (
        language.tld === 'zh-TW' ||
        language.tld === 'fr-CA' ||
        language.tld === 'pt-PT' ||
        language.tld === 'es-MX'
      ) {
        const fileName = `${language.tld}-${language.version}`

        const file = await bucketRead(fileName, process.env.AWS_S3_BUCKET_TRANSLATIONS)

        return JSON.parse(file)
      }
      const fileName = `${language.tld.slice(0, 2)}-${language.version}`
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
