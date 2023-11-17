import { Injectable } from '@nestjs/common';
import { Language } from '@prisma/client';
import { PrismaService } from 'src/database/prisma.service';

@Injectable()
export class LanguagesService {
  constructor(private readonly prisma: PrismaService) {}

  async getLanguageByShortCode(shortCode: string): Promise<Language> {
    shortCode.toLowerCase();
    const lang = await this.prisma.language.findUnique({
      where: {
        languageShortCode: shortCode,
      },
    });
    if (!lang) {
      return await this.prisma.language.findUnique({
        where: {
          languageShortCode: 'en-us',
        },
      });
    }
    return lang;
  }

  async getLanguageId(id: string): Promise<Language> {
    return await this.prisma.language.findUnique({
      where: {
        id: id,
      },
    });
  }

  async getAllLanguages(): Promise<Language[]> {
    const languages = await this.prisma.language.findMany({
      orderBy: { id: 'asc' },
    });
    languages.sort((a, b) => parseInt(a.id, 10) - parseInt(b.id, 10));

    return languages;
  }

  async createLanguageFields(language, field, content) {
    await this.prisma.languageFields.create({
      data: {
        languageId: language.id,
        field: field,
        content: content,
      },
    });
  }

  async getLanguageFields(language) {
    return await this.prisma.languageFields.findMany({
      where: {
        languageId: language.id,
      },
    });
  }
}
