import { Injectable } from '@nestjs/common'
import { readFileSync } from 'fs'
import { join } from 'path'

@Injectable()
export class PromptService {
  /**
   * Separa o arquivo prompt a cada 10 linhas e envia para a IA traduzir
   * O arquivo prompt/.prompt sempre deve ter o comentário //request para separar cada pedido até que o administrador seja feito
   */
  async loadingPromptServiceLanguage(filename: string) {
    const contents = readFileSync(join(__dirname, filename), 'utf-8')
    const arr = contents.split(/\r?\n/)

    let setupValue = ''
    let requestValue = ''

    const validationPromptObjectArr: object[] = []

    for (const line of arr) {
      setupValue += `${line}\n`

      if (line.includes('//request')) {
        break
      }
    }

    for (const line of arr) {
      if (line.includes('//request')) {
        requestValue += `${line}.\n`
      }
      if (!line.includes('//request') && !line.includes('//json')) requestValue += `${line}\n`
    }

    validationPromptObjectArr.push({ setup: setupValue, request: requestValue })

    return validationPromptObjectArr
  }
}
