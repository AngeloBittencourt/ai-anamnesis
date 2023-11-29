import { Injectable } from '@nestjs/common';
import { Choice, Question } from '@prisma/client';
import { PrismaService } from 'src/database/prisma.service';
import { CreateQuestionDto } from './dto/create-question.dto';
import { UpdateQuestionDto } from './dto/update-question.dto';

interface CustomQuestions extends Question {
  choices: Choice[];
}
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
    size: number,
  ): Promise<CustomQuestions[]> {
    return this.prisma.question.findMany({
      orderBy: {
        createdAt: 'asc',
      },
      take: size,
      skip: 0,
      where: {
        anamnesisId,
      },
      include: {
        choices: true,
      },
    });
  }

  getQuestionById(id: string) {
    return this.prisma.question.findMany({
      where: {
        id: id,
      },
      include: {
        choices: true,
      },
    });
  }

  getNewestsQuestions(anamnesisId: string, size: number): Promise<Question[]> {
    return this.prisma.question.findMany({
      orderBy: {
        createdAt: 'asc',
      },
      skip: size,
      where: {
        anamnesisId,
      },
      include: {
        choices: true,
      },
    });
  }

  getAnsweredQuestions(anamnesisId: string): Promise<Question[]> {
    return this.prisma.question.findMany({
      where: {
        anamnesisId,
        answered: true,
        skipped: false,
      },
      include: {
        choices: {
          where: {
            chosen: true,
          },
        },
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
