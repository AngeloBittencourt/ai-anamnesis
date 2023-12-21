import { Language } from '@prisma/client'
import { PromptService } from './../utils/prompt.service'
import { LanguageAiService } from './language-ai.service'
import { CreateFieldDto } from './dto/create-field.dto'
import { LanguagesRepository } from './language.repository'
import { Injectable } from '@nestjs/common'

import { bucketDelete, bucketRead, bucketUpload } from 'src/aws/bucket'

import { AiInterfaceService } from 'src/ai-interface/ai-interface.service'

@Injectable()
export class LanguagesService {
  constructor(
    private readonly languageAiService: LanguageAiService,
    private aiInterfaceService: AiInterfaceService,
    private readonly languagesRepository: LanguagesRepository,
    private readonly promptService: PromptService
  ) {}

  private async setPromptServiceLanguage(): Promise<object[]> {
    const fileName = `prompts/language.prompt`
    return await this.promptService.loadingPromptServiceLanguage(fileName)
  }

  /**
   * Pega o array que retorna de loadingPromptService e insere na ia
   */
  private async scriptLanguage(language: Language, validationPromptObjectArr: object[]) {
    for (const validationPrompt of validationPromptObjectArr) {
      const aiScript = await this.aiInterfaceService
        .requestToAi(language.languageDescription, validationPrompt)
        .then((data) => data.content)

      for (const key in aiScript) {
        if (Object.hasOwnProperty.call(aiScript, key)) {
          const value = aiScript[key]
          await this.languagesRepository.createLanguageFields(language, key, value)
        }
      }
    }
  }

  async createInitialFieldsService() {
    const languages = await this.languagesRepository.getAllLanguages()
    const validationPromptObjectArr = await this.setPromptServiceLanguage()

    for (const language of languages) {
      await this.scriptLanguage(language, validationPromptObjectArr)

      await this.languagesRepository.updateLanguage(language.id, 'v1')

      const fileName = language.tld + '-v1'

      const fieldsArray = await this.languagesRepository.getLanguageFields(language)

      const translationJson = {}

      fieldsArray.forEach((item) => {
        translationJson[item.field] = item.content
      })

      const jsonString = JSON.stringify(translationJson)

      console.log(jsonString)
      await bucketUpload(fileName, jsonString, process.env.AWS_S3_BUCKET_TRANSLATIONS)
    }
  }

  async createNewFieldService(body: CreateFieldDto) {
    const languages = await this.languagesRepository.getAllLanguages()

    for (const language of languages) {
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
    }
  }

  async getAllLanguagesService() {
    const languages = await this.languagesRepository.getAllLanguages()
    return languages
  }

  async getTranslationService(shortCode: string) {
    const language = await this.languagesRepository.getLanguageByShortCode(shortCode)

    const fileName = `${language.tld}-${language.version}`

    const file = await bucketRead(fileName, process.env.AWS_S3_BUCKET_TRANSLATIONS)

    return JSON.parse(file)
  }

  async locateCountryService(countryCode: string, headers: string) {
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
    }
  }
}
