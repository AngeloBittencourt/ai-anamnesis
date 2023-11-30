import { Body, Controller, Get, Param, Post, Headers } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { CreateFieldDto } from './dto/create-field.dto';
import { LanguageAiService } from './language-ai.service';
import { LanguagesService } from './languages.service';

@ApiTags('Languages')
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
  @ApiOperation({
    summary: 'Create a new field to translate',
  })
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
  @ApiOperation({
    summary: 'List all languages',
  })
  async getAllLanguages() {
    const languages = await this.languageService.getAllLanguages();
    return languages;
  }

  @Get('translation/:shortCode')
  @ApiOperation({
    summary: 'Return all the fields in the requested language',
  })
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

  @Get('locate/:countryCode')
  @ApiOperation({
    summary: 'Return the country translated to the location',
  })
  async locateCountry(
    @Param('countryCode') countryCode: string,
    @Headers() headers: string,
  ) {
    try {
      const language = headers['accept-language']
        ? headers['accept-language'].split(',')[0]
        : 'en-US';
      let tld: string;
      if (language === 'pt-BR' || language === 'zh-CN') {
        tld = language;
        return await this.languageService.getCountryInLanguage(
          countryCode,
          tld,
        );
      }
      tld = language.split('-')[0];
      return await this.languageService.getCountryInLanguage(countryCode, tld);
    } catch (error) {
      console.error(error);
    }
  }
}
