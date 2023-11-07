import { Injectable } from '@nestjs/common';
import { Choice } from '@prisma/client';
import { CreateChoiceDto } from 'src/choices/dto/create-choice.dto';
import { PrismaService } from 'src/database/prisma.service';

@Injectable()
export class ChoicesService {
  constructor(private readonly prisma: PrismaService) {}

  async create(createChoiceDto: CreateChoiceDto): Promise<Choice> {
    return this.prisma.choice.create({
      data: {
        ...createChoiceDto,
        chosen: true,
      },
    });
  }

  async createMany(createChoiceDtos: CreateChoiceDto[]) {
    return this.prisma.choice.createMany({
      data: createChoiceDtos,
    });
  }

  async findManyByIds(
    questionId: string,
    choiceIds: string[],
  ): Promise<Choice[]> {
    return this.prisma.choice.findMany({
      where: {
        questionId,
        id: {
          in: choiceIds,
        },
      },
    });
  }

  async findManyByChosen(questionId: string): Promise<Choice[]> {
    return this.prisma.choice.findMany({
      where: {
        questionId,
        chosen: {
          equals: true,
        },
      },
    });
  }

  chooseMany(questionId: string, choiceIds: string[], selected: boolean) {
    return this.prisma.choice.updateMany({
      where: {
        questionId,
        id: {
          in: choiceIds,
        },
      },
      data: {
        chosen: selected,
      },
    });
  }

  countChoicesByText(questionId: string, choiceText: string) {
    return this.prisma.choice.count({
      where: {
        questionId,
        choiceText,
      },
    });
  }
}
