import {
  Body,
  Controller,
  HttpException,
  HttpStatus,
  Param,
  Patch,
  Post,
} from '@nestjs/common';
import { Anamnesis } from '@prisma/client';
import { LanguagesService } from 'src/languages/languages.service';
import { AnamnesisService } from './anamnesis.service';
import { CreateAnamnesisWithLanguageDto } from './dto/create-anamnesis-with-language.dto';
import { CreateAnamnesisDto } from './dto/create-anamnesis.dto';
import { UpdateAnamnesisDto } from './dto/update-anamnesis.dto';
import { ApiOperation } from '@nestjs/swagger';

@Controller('anamnesis')
export class AnamnesisController {
  constructor(
    private readonly anamnesisService: AnamnesisService,
    private readonly languageService: LanguagesService,
  ) {}

  @Post()
  @ApiOperation({ summary: 'Create new anamnesis' })
  async create(
    @Body() createAnamnesisDto: CreateAnamnesisDto,
  ): Promise<Anamnesis> {
    const language = await this.languageService.getLanguageByShortCode(
      createAnamnesisDto.language || 'pt-BR',
    );

    const result = await this.anamnesisService.create(
      new CreateAnamnesisWithLanguageDto(
        createAnamnesisDto.problem,
        language.id,
      ),
    );

    if (!result) {
      throw new HttpException('Could continue', HttpStatus.BAD_REQUEST);
    }

    return result;
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a anamnesis' })
  update(
    @Param('id') id: string,
    @Body() updateAnamnesisDto: UpdateAnamnesisDto,
  ) {
    return this.anamnesisService.update(id, updateAnamnesisDto);
  }
}
