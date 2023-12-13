import { LanguageAiService } from './language-ai.service'
import { CreateFieldDto } from './dto/create-field.dto'
import { LanguagesRepository } from './language.repository'
import { Injectable } from '@nestjs/common'

@Injectable()
export class LanguagesService {
  constructor(
    private readonly languageAiService: LanguageAiService,
    private readonly languagesRepository: LanguagesRepository
  ) {}

  async createInitialFieldsService() {
    const languages = await this.languagesRepository.getAllLanguages()

    languages.forEach(async (language) => {
      const aiScript = await this.languageAiService.scriptLanguage(language.languageDescription)
      for (const key in aiScript) {
        if (Object.hasOwnProperty.call(aiScript, key)) {
          const value = aiScript[key]
          await this.languagesRepository.createLanguageFields(language, key, value)
        }
      }
    })

    languages.forEach(async (language) => {
      const aiScript = await this.languageAiService.scriptLanguagePart2(
        language.languageDescription
      )
      for (const key in aiScript) {
        if (Object.hasOwnProperty.call(aiScript, key)) {
          const value = aiScript[key]
          await this.languagesRepository.createLanguageFields(language, key, value)
        }
      }
    })
  }

  async createNewFieldService(body: CreateFieldDto) {
    const languages = await this.languagesRepository.getAllLanguages()

    languages.forEach(async (language) => {
      const field = await this.languageAiService.newField(
        language.languageDescription,
        body.field,
        body.content
      )

      for (const [key, value] of Object.entries(field)) {
        await this.languagesRepository.createLanguageFields(language, key, value)
      }
    })
  }

  async getAllLanguagesService() {
    const languages = await this.languagesRepository.getAllLanguages()
    return languages
  }

  async getTranslationService(shortCode: string) {
    const language = await this.languagesRepository.getLanguageByShortCode(shortCode)

    const fieldsArray = await this.languagesRepository.getLanguageFields(language)

    const novoFormato = {}

    fieldsArray.forEach((item) => {
      novoFormato[item.field] = item.content
    })

    return novoFormato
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
