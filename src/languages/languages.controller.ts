import { Body, Controller, Get, Headers, Param, Post } from '@nestjs/common'
import { ApiOkResponse, ApiOperation, ApiTags } from '@nestjs/swagger'
import { CreateFieldDto } from './dto/create-field.dto'
import { Language, UserLocation } from './interfaces/Language.interface'
import { LanguagesService } from './languages.service'

@ApiTags('Languages')
@Controller('anamnesis/languages')
export class LanguagesController {
  constructor(private readonly languagesService: LanguagesService) {}

  @Post('fields')
  @ApiOperation({
    summary: 'Populate the db with the script for initial fields'
  })
  @ApiOkResponse({ status: 201, description: 'Create in the database v1 translations' })
  async createInitialFields(): Promise<void> {
    return await this.languagesService.createInitialFieldsService()
  }

  @Post('newField')
  @ApiOperation({
    summary: 'Create a new field to translate'
  })
  @ApiOkResponse({ status: 201, description: 'Create in the database new field and translations' })
  async createNewField(@Body() body: CreateFieldDto): Promise<void> {
    return await this.languagesService.createNewFieldService(body)
  }

  @Get('list')
  @ApiOperation({
    summary: 'List all languages'
  })
  @ApiOkResponse({
    status: 200,
    description: 'List all languages supported',
    content: {
      'application/json': {
        example: [
          {
            id: '1',
            languageDescription: 'Español de Argentina',
            country: 'Argentina',
            language: 'Español',
            tld: 'es-AR',
            version: 'v1'
          },
          {
            id: '2',
            languageDescription: 'Australia English',
            country: 'Australia',
            language: 'English',
            tld: 'en-AU',
            version: 'v1'
          },
          {
            id: '3',
            languageDescription: 'Nederlands van België',
            country: 'België',
            language: 'Nederlands',
            tld: 'nl-BE',
            version: 'v1'
          },
          {
            id: '4',
            languageDescription: 'Français de Belgique',
            country: 'Belgique',
            language: 'Français',
            tld: 'fr-BE',
            version: 'v1'
          },
          {
            id: '5',
            languageDescription: 'Português do Brasil',
            country: 'Brasil',
            language: 'Português',
            tld: 'pt-BR',
            version: 'v1'
          }
        ]
      }
    }
  })
  async getAllLanguages(): Promise<Language[]> {
    return await this.languagesService.getAllLanguagesService()
  }

  @Get('translation/:shortCode')
  @ApiOperation({
    summary: 'Return all the fields in the requested language'
  })
  @ApiOkResponse({
    status: 200,
    description: 'Return all translations from a language'
  })
  async getTranslation(@Param('shortCode') shortCode: string) {
    return await this.languagesService.getTranslationService(shortCode)
  }

  @Get('locate/:countryCode')
  @ApiOperation({
    summary: 'Return the country translated to the location'
  })
  @ApiOkResponse({
    status: 200,
    description: 'User country data',
    content: {
      'application/json': {
        example: {
          id: 1401,
          geoname_id: 2750405,
          locale_code: 'pt-BR',
          country_iso_code: 'NL',
          country_name: 'Holanda'
        }
      }
    }
  })
  async locateCountry(
    @Param('countryCode') countryCode: string,
    @Headers() headers: string
  ): Promise<UserLocation> {
    return await this.languagesService.locateCountryService(countryCode, headers)
  }
}
