import { Injectable } from '@nestjs/common'
import { Language } from '@prisma/client'
import { PrismaService } from 'src/database/prisma.service'

@Injectable()
export class LanguagesRepository {
  constructor(private readonly prisma: PrismaService) {}

  async getLanguageByShortCode(shortCode: string): Promise<Language> {
    shortCode.toLowerCase()
    const lang = await this.prisma.language.findUnique({
      where: {
        tld: shortCode
      }
    })
    if (!lang) {
      return await this.prisma.language.findUnique({
        where: {
          tld: 'en-us'
        }
      })
    }
    return lang
  }

  async getLanguageId(id: string): Promise<Language> {
    return await this.prisma.language.findUnique({
      where: {
        id: id
      }
    })
  }

  async getAllLanguages(): Promise<Language[]> {
    const languages = await this.prisma.language.findMany({
      orderBy: { tld: 'asc' }
    })
    languages.sort((a, b) => parseInt(a.id, 10) - parseInt(b.id, 10))

    return languages
  }

  async getAllLanguagesByTld(): Promise<Language[]> {
    const languages = await this.prisma.$queryRaw<
      Language[]
    >`SELECT SUBSTRING(tld,1,2) tld FROM anamnesis.language GROUP BY SUBSTRING(tld,1,2);`

    return languages
  }

  async createLanguageFields(language, field, content) {
    await this.prisma.languageFields.create({
      data: {
        languageId: language.id,
        field: field,
        content: content
      }
    })
  }

  async getLanguageFields(language) {
    return await this.prisma.languageFields.findMany({
      where: {
        languageId: language.id
      }
    })
  }

  async getCountryInLanguage(code: string, tld: string) {
    const country = await this.prisma.location.findFirst({
      where: {
        country_iso_code: code,
        locale_code: tld
      }
    })
    if (country === null) {
      return await this.prisma.location.findFirst({
        where: {
          country_iso_code: code,
          locale_code: 'en'
        }
      })
    } else return country
  }

  async updateLanguage(id, version) {
    await this.prisma.language.update({
      where: {
        id
      },
      data: {
        version
      }
    })
  }
}
