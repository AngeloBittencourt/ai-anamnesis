import { Injectable } from '@nestjs/common'
import { Language, Prisma } from '@prisma/client'
import { PrismaService } from 'src/database/prisma.service'

@Injectable()
export class LanguagesRepository {
  constructor(private readonly prisma: PrismaService) {}

  async getLanguageByShortCode(shortCode: string): Promise<Language> {
    shortCode.toLowerCase()

    const lang = await this.prisma.language
      .findUnique({
        where: {
          tld: shortCode
        }
      })
      .catch((e) => {
        if (e instanceof Prisma.PrismaClientKnownRequestError) {
          console.error(e.message)
        }
        throw e
      })
    if (!lang) {
      return await this.prisma.language
        .findFirst({
          where: {
            tld: {
              startsWith: shortCode
            }
          }
        })
        .catch((e) => {
          if (e instanceof Prisma.PrismaClientKnownRequestError) {
            console.error(e.message)
          }
          throw e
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
    const languages = await this.prisma.language
      .findMany({
        orderBy: { id: 'asc' }
      })
      .catch((e) => {
        if (e instanceof Prisma.PrismaClientKnownRequestError) {
          console.error(e.message)
        }
        throw e
      })
    languages.sort((a, b) => parseInt(a.id, 10) - parseInt(b.id, 10))

    return languages
  }

  async getAllLanguagesByTld(): Promise<Language[]> {
    const languages = await this.prisma.$queryRaw<
      Language[]
    >`SELECT SUBSTRING(tld,1,2) tld, version FROM anamnesis.language GROUP BY SUBSTRING(tld,1,2), version;`

    return languages
  }

  async createLanguageFields(language, field, content) {
    await this.prisma.languageFields
      .create({
        data: {
          languageId: language.id,
          field: field,
          content: content
        }
      })
      .catch((e) => {
        if (e instanceof Prisma.PrismaClientKnownRequestError) {
          console.error(e.message)
        }
        throw e
      })
  }

  async getLanguageFields(language) {
    return await this.prisma.languageFields
      .findMany({
        where: {
          languageId: language.id
        }
      })
      .catch((e) => {
        if (e instanceof Prisma.PrismaClientKnownRequestError) {
          console.error(e.message)
        }
        throw e
      })
  }

  async getCountryInLanguage(code: string, tld: string) {
    const country = await this.prisma.location
      .findFirst({
        where: {
          country_iso_code: code,
          locale_code: tld
        }
      })
      .catch((e) => {
        if (e instanceof Prisma.PrismaClientKnownRequestError) {
          console.error(e.message)
        }
        throw e
      })
    if (country === null) {
      return await this.prisma.location
        .findFirst({
          where: {
            country_iso_code: code,
            locale_code: 'en'
          }
        })
        .catch((e) => {
          if (e instanceof Prisma.PrismaClientKnownRequestError) {
            console.error(e.message)
          }
          throw e
        })
    } else return country
  }

  async updateLanguage(id, version) {
    await this.prisma.language
      .update({
        where: {
          id
        },
        data: {
          version
        }
      })
      .catch((e) => {
        if (e instanceof Prisma.PrismaClientKnownRequestError) {
          console.error(e.message)
        }
        throw e
      })
  }
}
