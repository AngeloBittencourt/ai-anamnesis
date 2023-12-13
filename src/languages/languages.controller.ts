import { Body, Controller, Get, Param, Post, Headers } from '@nestjs/common'
import { ApiOperation, ApiTags } from '@nestjs/swagger'
import { CreateFieldDto } from './dto/create-field.dto'
import { LanguagesService } from './languages.service'

@ApiTags('Languages')
@Controller('anamnesis/languages')
export class LanguagesController {
  constructor(private readonly languagesService: LanguagesService) {}

  @Post('fields')
  @ApiOperation({
    summary: 'Populate the db with the script for initial fields',
  })
  async createInitialFields() {
    return await this.languagesService.createInitialFieldsService()
  }

  @Post('newField')
  @ApiOperation({
    summary: 'Create a new field to translate',
  })
  async createNewField(@Body() body: CreateFieldDto) {
    return await this.languagesService.createNewFieldService(body)
  }

  @Get('list')
  @ApiOperation({
    summary: 'List all languages',
  })
  async getAllLanguages() {
    return await this.languagesService.getAllLanguagesService()
  }

  @Get('translation/:shortCode')
  @ApiOperation({
    summary: 'Return all the fields in the requested language',
  })
  async getTranslation(@Param('shortCode') shortCode: string) {
    return await this.languagesService.getTranslationService(shortCode)
  }

  @Get('locate/:countryCode')
  @ApiOperation({
    summary: 'Return the country translated to the location',
  })
  async locateCountry(@Param('countryCode') countryCode: string, @Headers() headers: string) {
    return await this.languagesService.locateCountryService(countryCode, headers)
  }
}
