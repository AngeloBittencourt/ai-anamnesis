import { Injectable } from '@nestjs/common'
import { Choice, Prisma } from '@prisma/client'
import { CreateChoiceDto } from 'src/choices/dto/create-choice.dto'
import { PrismaService } from 'src/database/prisma.service'

@Injectable()
export class ChoicesRepository {
  constructor(private readonly prisma: PrismaService) {}

  async create(createChoiceDto: CreateChoiceDto): Promise<Choice> {
    return await this.prisma.choice
      .create({
        data: {
          ...createChoiceDto,
          chosen: true
        }
      })
      .catch((e) => {
        if (e instanceof Prisma.PrismaClientKnownRequestError) {
          console.error(e.message)
        }
        throw e
      })
  }

  async createMany(createChoiceDtos: CreateChoiceDto[]) {
    return await this.prisma.choice
      .createMany({
        data: createChoiceDtos
      })
      .catch((e) => {
        if (e instanceof Prisma.PrismaClientKnownRequestError) {
          console.error(e.message)
        }
        throw e
      })
  }

  async findManyByIds(questionId: string, choiceIds: string[]): Promise<Choice[]> {
    return await this.prisma.choice
      .findMany({
        where: {
          questionId,
          id: {
            in: choiceIds
          }
        },
        orderBy: {
          aiQuestion: 'desc'
        }
      })
      .catch((e) => {
        if (e instanceof Prisma.PrismaClientKnownRequestError) {
          console.error(e.message)
        }
        throw e
      })
  }

  async findManyByChosen(questionId: string): Promise<Choice[]> {
    return await this.prisma.choice
      .findMany({
        where: {
          questionId,
          chosen: {
            equals: true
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

  async chooseMany(questionId: string, choiceIds: string[], selected: boolean) {
    return await this.prisma.choice
      .updateMany({
        where: {
          questionId,
          id: {
            in: choiceIds
          }
        },
        data: {
          chosen: selected
        }
      })
      .catch((e) => {
        if (e instanceof Prisma.PrismaClientKnownRequestError) {
          console.error(e.message)
        }
        throw e
      })
  }

  async countChoicesByText(questionId: string, choiceText: string): Promise<number> {
    return await this.prisma.choice
      .count({
        where: {
          questionId,
          choiceText
        }
      })
      .catch((e) => {
        if (e instanceof Prisma.PrismaClientKnownRequestError) {
          console.error(e.message)
        }
        throw e
      })
  }

  async deleteById(choiceId: string): Promise<Choice> {
    return await this.prisma.choice
      .delete({
        where: {
          id: choiceId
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
