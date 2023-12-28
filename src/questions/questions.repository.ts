import { Injectable } from '@nestjs/common'
import { Choice, Question } from '@prisma/client'
import { PrismaService } from 'src/database/prisma.service'
import { CreateQuestionDto } from './dto/create-question.dto'
import { UpdateQuestionDto } from './dto/update-question.dto'

interface CustomQuestions extends Question {
  choices: Choice[]
}

@Injectable()
export class QuestionsRepository {
  constructor(private readonly prisma: PrismaService) {}

  async getQuestionsCountByAnamnesisId(anamnesisId: string) {
    return await this.prisma.question.count({
      where: {
        anamnesisId
      }
    })
  }

  async getQuestionsByAnamnesisId(anamnesisId: string, size: number): Promise<CustomQuestions[]> {
    return await this.prisma.question.findMany({
      orderBy: {
        createdAt: 'asc'
      },
      take: size,
      skip: 0,
      where: {
        anamnesisId
      },
      include: {
        choices: true
      }
    })
  }

  async getQuestionById(id: string): Promise<CustomQuestions> {
    return await this.prisma.question.findUnique({
      where: {
        id: id
      },
      include: {
        choices: true
      }
    })
  }

  async getNewestsQuestions(anamnesisId: string, size: number): Promise<CustomQuestions[]> {
    return await this.prisma.question.findMany({
      orderBy: {
        createdAt: 'desc'
      },
      take: size,
      where: {
        anamnesisId
      },
      include: {
        choices: true
      }
    })
  }

  async getAnsweredQuestions(anamnesisId: string): Promise<Question[]> {
    return await this.prisma.question.findMany({
      where: {
        anamnesisId,
        answered: true,
        skipped: false
      },
      include: {
        choices: {
          where: {
            chosen: true
          }
        }
      }
    })
  }

  async create(createQuestionDto: CreateQuestionDto): Promise<Question> {
    return await this.prisma.question.create({
      data: {
        ...createQuestionDto
      }
    })
  }

  async update(id: string, updateQuestionDto: UpdateQuestionDto): Promise<Question> {
    return await this.prisma.question.update({
      where: {
        id
      },
      data: {
        ...updateQuestionDto
      }
    })
  }

  async markAsAnswered(id: string) {
    return await this.prisma.question.update({
      where: {
        id
      },
      data: {
        answered: true
      }
    })
  }
}
