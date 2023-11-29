import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { ApiOperation } from '@nestjs/swagger';
import { CreateFieldDto } from './dto/create-field.dto';
import { LanguageAiService } from './language-ai.service';
import { LanguagesService } from './languages.service';

@Controller('anamnesis/languages')
export class LanguagesController {
  constructor(
    private readonly languageService: LanguagesService,
    private readonly languageAiService: LanguageAiService,
  ) {}

  @Post('fields')
  @ApiOperation({
    summary: 'Populate the db with the script for initial fields',
  })
  async createInitialFields() {
    const languages = await this.languageService.getAllLanguages();

    languages.forEach(async (language) => {
      const aiScript = await this.languageAiService.scriptLanguage(
        language.languageDescription,
      );
      for (const key in aiScript) {
        if (Object.hasOwnProperty.call(aiScript, key)) {
          const value = aiScript[key];
          await this.languageService.createLanguageFields(language, key, value);
        }
      }
    });

    languages.forEach(async (language) => {
      const aiScript = await this.languageAiService.scriptLanguagePart2(
        language.languageDescription,
      );
      for (const key in aiScript) {
        if (Object.hasOwnProperty.call(aiScript, key)) {
          const value = aiScript[key];
          await this.languageService.createLanguageFields(language, key, value);
        }
      }
    });
  }

  @Post('newField')
  async createNewField(@Body() body: CreateFieldDto) {
    const languages = await this.languageService.getAllLanguages();

    languages.forEach(async (language) => {
      const field = await this.languageAiService.newField(
        language.languageDescription,
        body.field,
        body.content,
      );

      for (const [key, value] of Object.entries(field)) {
        await this.languageService.createLanguageFields(language, key, value);
      }
    });
  }

  @Get('list')
  async getAllLanguages() {
    const languages = await this.languageService.getAllLanguages();
    return languages;
  }

  @Get(':shortCode/translations')
  async getTranslation(@Param('shortCode') shortCode: string) {
    const language = await this.languageService.getLanguageByShortCode(
      shortCode,
    );

    const fieldsArray = await this.languageService.getLanguageFields(language);

    const novoFormato = {};

    fieldsArray.forEach((item) => {
      novoFormato[item.field] = item.content;
    });

    return novoFormato;
  }
}
