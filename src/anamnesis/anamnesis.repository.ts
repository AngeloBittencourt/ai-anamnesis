import { Injectable } from '@nestjs/common'
import { Anamnesis, Prisma } from '@prisma/client'
import { PrismaService } from 'src/database/prisma.service'
import { CreateAnamnesisWithLanguageDto } from './dto/create-anamnesis-with-language.dto'
import { UpdateAnamnesisDto } from './dto/update-anamnesis.dto'

@Injectable()
export class AnamnesisRepository {
  constructor(private prisma: PrismaService) {}

  async findOne(anamnesisId: string): Promise<Anamnesis> {
    return await this.prisma.anamnesis
      .findUnique({
        where: { id: anamnesisId }
      })
      .catch((e) => {
        if (e instanceof Prisma.PrismaClientKnownRequestError) {
          console.error(e.message)
        }
        throw e
      })
  }

  async findAnamnesisByTokenAndProblem(token: string, problem: string): Promise<Anamnesis> {
    return await this.prisma.anamnesis
      .findFirst({
        where: {
          tokenId: token,
          problem: problem
        }
      })
      .catch((e) => {
        if (e instanceof Prisma.PrismaClientKnownRequestError) {
          console.error(e.message)
        }
        throw e
      })
  }

  async findAnamnesisByProblem(
    problem: string,
    purpose: string,
    country: string
  ): Promise<Anamnesis> {
    return await this.prisma.anamnesis
      .findFirst({
        where: {
          problem,
          purpose,
          country
        },
        orderBy: {
          createdAt: 'desc'
        },
        skip: 1
      })
      .catch((e) => {
        if (e instanceof Prisma.PrismaClientKnownRequestError) {
          console.error(e.message)
        }
        throw e
      })
  }

  async create(
    createAnamnesisWithLanguageDto: CreateAnamnesisWithLanguageDto,
    aiResponse
  ): Promise<Anamnesis> {
    if (aiResponse.block !== 'no' && aiResponse.block !== '') {
      return await this.prisma.anamnesis
        .create({
          data: {
            ...createAnamnesisWithLanguageDto,
            status: 'BLOCKED',
            whyBlock: aiResponse.why
          }
        })
        .catch((e) => {
          if (e instanceof Prisma.PrismaClientKnownRequestError) {
            console.error(e.message)
          }
          throw e
        })
    }

    return await this.prisma.anamnesis
      .create({
        data: {
          ...createAnamnesisWithLanguageDto
        }
      })
      .catch((e) => {
        if (e instanceof Prisma.PrismaClientKnownRequestError) {
          console.error(e.message)
        }
        throw e
      })
  }

  async update(id: string, updateAnamnesisDto: UpdateAnamnesisDto): Promise<Anamnesis> {
    return await this.prisma.anamnesis
      .update({
        where: {
          id
        },
        data: {
          ...updateAnamnesisDto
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
