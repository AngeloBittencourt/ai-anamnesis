import { LanguageAiService } from './language-ai.service'
import { CreateFieldDto } from './dto/create-field.dto'
import { LanguagesRepository } from './language.repository'
import { Injectable } from '@nestjs/common'

import { bucketDelete, bucketRead, bucketUpload } from 'src/aws/bucket'

import { AiInterfaceService } from 'src/ai-interface/ai-interface.service'
import { readFileSync } from 'fs'
import { join } from 'path'


@Injectable()
export class LanguagesService {
  constructor(
    private readonly languageAiService: LanguageAiService,
    private aiInterfaceService: AiInterfaceService,
    private readonly languagesRepository: LanguagesRepository

  ) {}

  /**
   * Separa o arquivo prompt a cada 10 linhas e envia para a IA traduzir
   * O arquivo prompt/.prompt sempre deve ter o comentário //request para separar cada pedido até que o administrador seja feito
   */
  private async loadingPromptService(): Promise<object[]> {
    const filename = `${process.env.PROMPT_FILE}`
    const contents = readFileSync(join(__dirname, filename), 'utf-8')
    const arr = contents.split(/\r?\n/)

    let requestValue = `//request\nTraga a tradução dos campos na linguagem especificada\nNão mude a mensagem, só melhore a gramática.\n`
    let count = 0

    const validationPromptObjectArr: object[] = []
    const setupValue = `//json\nRetorne o código em formato JSON válido utilizando o seguinte exemplo: {"key1": "value1", "key2": "value2"}`

    for (const line of arr) {
      if (count === 10 || (line.includes('//request') && count > 0)) {
        validationPromptObjectArr.push({ setup: setupValue, request: requestValue })
        count = 0
        requestValue = `//request\nTraga a tradução dos campos na linguagem especificada\nNão mude a mensagem, só melhore a gramática.\n`
      }

      if (!line.includes('//request')) requestValue += `${line}\n`
      count++
    }
    validationPromptObjectArr.push({ setup: setupValue, request: requestValue })
    return validationPromptObjectArr
  }

  /**
   * Pega o array que retorna de loadingPromptService e insere na ia
   */
  private async scriptLanguage(language) {
    const validationPromptObjectArr = await this.loadingPromptService()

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
    for (const language of languages) {
      await this.scriptLanguage(language)
      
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
        body.content,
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
    })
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
