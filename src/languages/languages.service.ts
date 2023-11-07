import { Injectable } from '@nestjs/common';
import { Language } from '@prisma/client';
import { PrismaService } from 'src/database/prisma.service';

@Injectable()
export class LanguagesService {
  constructor(private readonly prisma: PrismaService) {}

  getLanguageByShortCode(shortCode: string): Promise<Language> {
    shortCode.toLowerCase();
    return this.prisma.language.findUnique({
      where: {
        languageShortCode: shortCode.toLowerCase(),
      },
    });
  }

  getLanguageId(id: string): Promise<Language> {
    return this.prisma.language.findUnique({
      where: {
        id: id,
      },
    });
  }
}
