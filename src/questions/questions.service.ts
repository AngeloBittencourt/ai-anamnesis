import { Injectable } from '@nestjs/common';
import { CreateQuestionDto } from './dto/create-question.dto';
import { UpdateQuestionDto } from './dto/update-question.dto';
import { PrismaService } from 'src/database/prisma.service';
import { Question } from '@prisma/client';

@Injectable()
export class QuestionsService {
  constructor(private readonly prisma: PrismaService) {}

  getQuestionsCountByAnamnesisId(anamnesisId: string) {
    return this.prisma.question.count({
      where: {
        anamnesisId,
      },
    });
  }

  getQuestionsByAnamnesisId(
    anamnesisId: string,
    size?: number,
  ): Promise<Question[]> {
    return this.prisma.question.findMany({
      take: size || 3,
      skip: 0,
      where: {
        anamnesisId,
      },
      include: {
        choices: true,
      },
    });
  }

  create(createQuestionDto: CreateQuestionDto) {
    return this.prisma.question.create({
      data: {
        ...createQuestionDto,
      },
    });
  }

  update(id: string, updateQuestionDto: UpdateQuestionDto) {
    return this.prisma.question.update({
      where: {
        id,
      },
      data: {
        ...updateQuestionDto,
      },
    });
  }

  markAsAnswered(id: string) {
    return this.prisma.question.update({
      where: {
        id,
      },
      data: {
        answered: true,
      },
    });
  }
}
