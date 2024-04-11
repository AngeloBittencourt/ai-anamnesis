import { Injectable } from '@nestjs/common'
import { Prisma, Tutor } from '@prisma/client'
import { PrismaService } from 'src/database/prisma.service'
import { CreateAiTutorDto, TutorExpertDto } from './dto/create-tutor.dto'
import { UpdateTutorDto } from './dto/update-tutor.dto'

@Injectable()
export class TutorsRepository {
  constructor(private readonly prisma: PrismaService) {}

  async createMany(createTutorDtos: CreateAiTutorDto[]): Promise<void> {
    await this.prisma.tutor
      .createMany({
        data: createTutorDtos
      })
      .catch((e) => {
        if (e instanceof Prisma.PrismaClientKnownRequestError) {
          console.error(e.message)
        }
        throw e
      })
  }

  async createUnique(createTutorDto: TutorExpertDto): Promise<TutorExpertDto> {
    return await this.prisma.tutor
      .create({
        data: createTutorDto
      })
      .catch((e) => {
        if (e instanceof Prisma.PrismaClientKnownRequestError) {
          console.error(e.message)
        }
        throw e
      })
  }

  async findAll(anamnesisId: string): Promise<Tutor[]> {
    return await this.prisma.tutor
      .findMany({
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

  async findOne(id: string): Promise<Tutor> {
    console.log(id)
    if (id === null) id = 'notExists'
    return await this.prisma.tutor.findUnique({ where: { id } }).catch((e) => {
      if (e instanceof Prisma.PrismaClientKnownRequestError) {
        console.error(e.message)
      }
      throw e
    })
  }

  async updateone(id: string, data: UpdateTutorDto): Promise<Tutor> {
    return await this.prisma.tutor.update({ where: { id }, data }).catch((e) => {
      if (e instanceof Prisma.PrismaClientKnownRequestError) {
        console.error(e.message)
      }
      throw e
    })
  }

  async remove(id: string): Promise<void> {
    await this.prisma.tutor
      .delete({
        where: {
          id
        }
      })
      .catch((e) => {
        if (e instanceof Prisma.PrismaClientKnownRequestError) {
          console.error(e.message)
        }
        throw e
      })
    return null
  }

  async removeAll(anamnesisId: string) {
    await this.prisma.tutor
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
