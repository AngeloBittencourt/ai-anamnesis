import { IPromptField } from './../prompts/interfaces/prompt.interface'
import { GetPromptDto } from './../prompts/dto/get-prompt.dto'
import { Language } from '@prisma/client'
import { PromptService } from './../prompts/prompt.service'
import { LanguageAiService } from './language-ai.service'
import { CreateFieldDto } from './dto/create-field.dto'
import { LanguagesRepository } from './language.repository'
import { Injectable } from '@nestjs/common'

import { bucketDelete, bucketRead, bucketUpload } from 'src/aws/bucket'

import { AiInterfaceService } from 'src/ai-interface/ai-interface.service'
import { UserLocation } from './interfaces/Language.interface'

@Injectable()
export class LanguagesService {
  constructor(
    private readonly languageAiService: LanguageAiService,
    private aiInterfaceService: AiInterfaceService,
    private readonly languagesRepository: LanguagesRepository,
    private readonly promptService: PromptService
  ) {}

  //Busca o prompt de acordo com o metodo informado para buscar no banco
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
  private async scriptLanguage(language: Language, promptField: IPromptField) {
    try {
      const aiScript = await this.aiInterfaceService
        .requestToAi(language.languageDescription, promptField)
        .then((data) => data.content)

      for (const key in aiScript) {
        if (Object.hasOwnProperty.call(aiScript, key)) {
          const value = aiScript[key]
          await this.languagesRepository.createLanguageFields(language, key, value)
        }
      }
    } catch (error) {
      throw new Error(error.message)
    }
  }

  async createInitialFieldsService() {
    const promptField = await this.setPromptServiceLanguage()
    const languages = await this.languagesRepository.getAllLanguages()

    for (const language of languages) {
      try {
        await this.scriptLanguage(language, promptField)
        await this.languagesRepository.updateLanguage(language.id, 'v1')

        const fileName = language.tld + '-v1'

        const fieldsArray = await this.languagesRepository.getLanguageFields(language)

        const translationJson = {}

        fieldsArray.forEach((item) => {
          translationJson[item.field] = item.content
        })

        const jsonString = JSON.stringify(translationJson)

        await bucketUpload(fileName, jsonString, process.env.AWS_S3_BUCKET_TRANSLATIONS)
      } catch (error) {
        console.error(error)
        throw new Error(error.message)
      }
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
        versionNumber++
        const newVersion = 'v' + versionNumber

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
