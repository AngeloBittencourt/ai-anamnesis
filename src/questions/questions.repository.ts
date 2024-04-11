import { Injectable } from '@nestjs/common'
import { Choice, Prisma, Question } from '@prisma/client'
import { PrismaService } from 'src/database/prisma.service'
import { CreateQuestionDto } from './dto/create-question.dto'
import { UpdateQuestionDto } from './dto/update-question.dto'

interface CustomQuestions extends Question {
  choices: Choice[]
}

@Injectable()
export class QuestionsRepository {
  constructor(private readonly prisma: PrismaService) {}

  async getQuestionsCountByAnamnesisId(anamnesisId: string): Promise<number> {
    return await this.prisma.question
      .count({
        where: {
          anamnesisId
        }
      })
      .catch((e) => {
        if (e instanceof Prisma.PrismaClientKnownRequestError) {
          console.error(e.message)
        }
        throw e
      })
  }

  async getQuestionsByAnamnesisId(anamnesisId: string, size: number): Promise<CustomQuestions[]> {
    return await this.prisma.question
      .findMany({
        orderBy: {
          createdAt: 'asc'
        },
        take: size,
        skip: 0,
        where: {
          anamnesisId
        },
        include: {
          choices: {
            orderBy: { aiQuestion: 'desc' }
          }
        }
      })
      .catch((e) => {
        if (e instanceof Prisma.PrismaClientKnownRequestError) {
          console.error(e.message)
        }
        throw e
      })
  }

  async getQuestionById(id: string): Promise<CustomQuestions> {
    return await this.prisma.question
      .findUnique({
        where: {
          id: id
        },
        include: {
          choices: {
            orderBy: { aiQuestion: 'desc' }
          }
        }
      })
      .catch((e) => {
        if (e instanceof Prisma.PrismaClientKnownRequestError) {
          console.error(e.message)
        }
        throw e
      })
  }

  async getNewestsQuestions(anamnesisId: string, size: number): Promise<CustomQuestions[]> {
    return await this.prisma.question
      .findMany({
        orderBy: {
          createdAt: 'desc'
        },
        take: size,
        where: {
          anamnesisId
        },
        include: {
          choices: {
            orderBy: { aiQuestion: 'desc' }
          }
        }
      })
      .catch((e) => {
        if (e instanceof Prisma.PrismaClientKnownRequestError) {
          console.error(e.message)
        }
        throw e
      })
  }

  async getAnsweredQuestions(anamnesisId: string): Promise<Question[]> {
    return await this.prisma.question
      .findMany({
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
      .catch((e) => {
        if (e instanceof Prisma.PrismaClientKnownRequestError) {
          console.error(e.message)
        }
        throw e
      })
  }

  async create(createQuestionDto: CreateQuestionDto): Promise<Question> {
    return await this.prisma.question
      .create({
        data: {
          ...createQuestionDto
        }
      })
      .catch((e) => {
        if (e instanceof Prisma.PrismaClientKnownRequestError) {
          console.error(e.message)
        }
        throw e
      })
  }

  async update(id: string, updateQuestionDto: UpdateQuestionDto): Promise<Question> {
    return await this.prisma.question
      .update({
        where: {
          id
        },
        data: {
          ...updateQuestionDto
        }
      })
      .catch((e) => {
        if (e instanceof Prisma.PrismaClientKnownRequestError) {
          console.error(e.message)
        }
        throw e
      })
  }

  async markAsAnswered(id: string): Promise<Question> {
    return await this.prisma.question
      .update({
        where: {
          id
        },
        data: {
          answered: true
        }
      })
      .catch((e) => {
        if (e instanceof Prisma.PrismaClientKnownRequestError) {
          console.error(e.message)
        }
        throw e
      })
  }

  async markAsNotAnswered(id: string): Promise<Question> {
    return await this.prisma.question
      .update({
        where: {
          id
        },
        data: {
          answered: false
        }
      })
      .catch((e) => {
        if (e instanceof Prisma.PrismaClientKnownRequestError) {
          console.error(e.message)
        }
        throw e
      })
  }

  async countAsAnswered(id: string): Promise<number> {
    return await this.prisma.question.count({
      where: {
        id,
        choices: {
          some: {
            chosen: {
              equals: true
            }
          }
        }
      }
    })
  }

  async deleteAll(anamnesisId: string) {
    await this.prisma.question
      .deleteMany({
        where: {
          anamnesisId: anamnesisId
        }
      })
      .catch((e) => {
        if (e instanceof Prisma.PrismaClientKnownRequestError) {
          console.error(e.message)
        }
        throw e
      })
  }
}
