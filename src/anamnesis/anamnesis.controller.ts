import {
  Body,
  Controller,
  Get,
  HttpException,
  HttpStatus,
  Param,
  Patch,
  Post,
} from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { Anamnesis } from '@prisma/client';
import { LanguagesService } from 'src/languages/languages.service';
import { QuestionsService } from 'src/questions/questions.service';
import { AnamnesisAiService } from './anamnesis-ai.service';
import { AnamnesisService } from './anamnesis.service';
import {
  CreateAnamnesisWithLanguageDto,
  CreateAnamnesisWithTokenDto,
} from './dto/create-anamnesis-with-language.dto';
import { CreateAnamnesisDto } from './dto/create-anamnesis.dto';
import { UpdateAnamnesisDto } from './dto/update-anamnesis.dto';

@ApiTags('Anamnese')
@Controller('anamnesis')
export class AnamnesisController {
  constructor(
    private readonly anamnesisService: AnamnesisService,
    private readonly languageService: LanguagesService,
    private readonly questionsService: QuestionsService,
    private readonly anamnesisAiService: AnamnesisAiService,
  ) {}

  @Post()
  @ApiOperation({ summary: 'Create new anamnesis' })
  async create(
    @Body() createAnamnesisDto: CreateAnamnesisDto,
  ): Promise<Anamnesis> {
    try {
      const language = await this.languageService.getLanguageByShortCode(
        createAnamnesisDto.language || 'pt-BR',
      );
      if (createAnamnesisDto.tokenId) {
        const anamnesis =
          await this.anamnesisService.findAnamnesisByTokenAndProblem(
            createAnamnesisDto.tokenId,
            createAnamnesisDto.problem,
          );
        if (anamnesis) {
          return anamnesis;
        } else {
          const result = await this.anamnesisService.create(
            new CreateAnamnesisWithTokenDto(
              createAnamnesisDto.problem,
              language.id,
              createAnamnesisDto.tokenId,
            ),
            language.languageDescription,
          );

          return result;
        }
      }

      const result = await this.anamnesisService.create(
        new CreateAnamnesisWithLanguageDto(
          createAnamnesisDto.problem,
          language.id,
        ),
        language.languageDescription,
      );

      return result;
    } catch (error) {
      console.error(error);
      return error.message;
    }
  }

  @Get(':anamnesisId/summary')
  @ApiOperation({ summary: 'Anamnesis explain message' })
  async getExplain(@Param('anamnesisId') anamnesisId: string) {
    try {
      const anamnesis = await this.anamnesisService.findOne(anamnesisId);
      if (anamnesis.explain) {
        return { explain: anamnesis.explain };
      }
      const language = await this.languageService.getLanguageId(
        anamnesis.languageId,
      );
      const questions = await this.questionsService.getAnsweredQuestions(
        anamnesisId,
      );
      const aiExplain = await this.anamnesisAiService.anamnesisExplain(
        anamnesis,
        language.languageDescription,
        questions,
      );
      console.log(aiExplain);
      await this.anamnesisService.update(anamnesisId, aiExplain);
      return aiExplain;
    } catch (error) {
      console.error(error);
    }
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
