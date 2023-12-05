import {
  Body,
  Controller,
  HttpException,
  HttpStatus,
  Param,
  Post,
} from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { CreateChoiceDto } from 'src/choices/dto/create-choice.dto';
import { QuestionsService } from 'src/questions/questions.service';
import { ChoicesService } from './choices.service';
import { CreateCustomChoiceDto } from './dto/create-custom-choice.dto';

@ApiTags('Choices')
@Controller('anamnesis/:anamnesisId/questions/:questionId')
export class ChoicesController {
  constructor(
    private readonly choicesService: ChoicesService,
    private readonly questionsService: QuestionsService,
  ) {}

  @Post('')
  @ApiOperation({ summary: 'Answer one question.' })
  async answerMany(
    @Param('anamnesisId') anamnesisId: string,
    @Param('questionId') questionId: string,
    @Body('choices') choiceIds: string[],
  ) {
    const choices = await this.choicesService.findManyByIds(
      questionId,
      choiceIds,
    );

    // if (!choiceIds || choiceIds?.length === 0) {
    //   throw new HttpException(
    //     `Choices IDs must be sent.`,
    //     HttpStatus.BAD_REQUEST,
    //   );
    // }

    if (choices.length != choiceIds.length) {
      const foundChoiceIds = choices.map((choice) => choice.id);
      const notFound = choiceIds.filter(
        (choiceId) => foundChoiceIds.indexOf(choiceId) === -1,
      );

      if (notFound.length > 0) {
        throw new HttpException(
          `Choice ID not found. ${JSON.stringify(notFound)}`,
          HttpStatus.BAD_REQUEST,
        );
      }
    }

    const selectedChoices = await this.choicesService.findManyByChosen(
      questionId,
    );

    console.log(selectedChoices);

    if (selectedChoices.length !== choiceIds.length) {
      const removeid = selectedChoices.filter(
        (choice) => !choiceIds.includes(choice.id),
      );
      console.log(removeid);
      removeid[0] !== undefined &&
        (await this.choicesService.chooseMany(
          questionId,
          [removeid[0].id],
          false,
        ));
    }

    await this.choicesService.chooseMany(questionId, choiceIds, true);
    await this.questionsService.markAsAnswered(questionId);
  }

  @Post('choices')
  @ApiOperation({ summary: 'Create a custom choice for a question.' })
  async createCustomChoice(
    @Param('anamnesisId') anamnesisId: string,
    @Param('questionId') questionId: string,
    @Body() createCustomChoiceDto: CreateCustomChoiceDto,
  ) {
    const repeatedChoiceTextCount =
      await this.choicesService.countChoicesByText(
        questionId,
        createCustomChoiceDto.choiceText,
      );

    if (repeatedChoiceTextCount > 0) {
      throw new HttpException(
        "There's already a choice with the same text",
        HttpStatus.BAD_REQUEST,
      );
    }

    await this.questionsService.markAsAnswered(questionId);

    const createChoiceDto: CreateChoiceDto = new CreateChoiceDto(
      questionId,
      createCustomChoiceDto.choiceText,
      createCustomChoiceDto.aiQuestion,
    );

    return this.choicesService.create(createChoiceDto);
  }
}
