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
import { ApiOperation } from '@nestjs/swagger';
import { Anamnesis } from '@prisma/client';
import { LanguagesService } from 'src/languages/languages.service';
import { QuestionsService } from 'src/questions/questions.service';
import { AnamnesisAiService } from './anamnesis-ai.service';
import { AnamnesisService } from './anamnesis.service';
import { CreateAnamnesisWithLanguageDto } from './dto/create-anamnesis-with-language.dto';
import { CreateAnamnesisDto } from './dto/create-anamnesis.dto';
import { UpdateAnamnesisDto } from './dto/update-anamnesis.dto';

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
    if (createAnamnesisDto.tokenId) {
      return await this.anamnesisService.findAnamnesisByTokenAndProblem(
        createAnamnesisDto.tokenId,
        createAnamnesisDto.problem,
      );
    }

    // const sameProblem = await this.anamnesisService.findAnamnesisByProblem(
    //   createAnamnesisDto.problem,
    // );

    // let questionsId: string;
    // let sameQuestions: CustomQuestions[];
    // if (sameProblem) {
    //   const countQuestions =
    //     await this.questionsService.getQuestionsCountByAnamnesisId(
    //       sameProblem.id,
    //     );
    //   if (countQuestions === 3) {
    //     sameQuestions = await this.questionsService.getQuestionsByAnamnesisId(
    //       sameProblem.id,
    //       3,
    //     );
    //   }
    // }
    // const language = await this.languageService.getLanguageByShortCode(
    //   createAnamnesisDto.language || 'pt-BR',
    // );
    // const result = await this.anamnesisService.create(
    //   new CreateAnamnesisWithLanguageDto(
    //     createAnamnesisDto.problem,
    //     language.id,
    //   ),
    //   language.languageDescription,
    // );

    // if (sameQuestions) {
    //   for (const question of sameQuestions) {
    //     const q = await this.questionsService.create({
    //       stem: question.stem,
    //       anamnesisId: result.id,
    //     });
    //     const choices = [];
    //     for (const choice of question.choices) {
    //       choices.push(new CreateChoiceDto(q.id, choice.choiceText));
    //     }
    //     await this.choicesService.createMany(choices);
    //   }
    // }

    const language = await this.languageService.getLanguageByShortCode(
      createAnamnesisDto.language || 'pt-BR',
    );
    const result = await this.anamnesisService.create(
      new CreateAnamnesisWithLanguageDto(
        createAnamnesisDto.problem,
        language.id,
      ),
      language.languageDescription,
    );

    if (!result) {
      throw new HttpException('Could continue', HttpStatus.BAD_REQUEST);
    }

    return result;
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
