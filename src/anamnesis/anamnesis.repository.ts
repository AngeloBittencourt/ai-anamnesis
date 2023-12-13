import { Anamnesis } from '@prisma/client'
import { Injectable } from '@nestjs/common'
import { PrismaService } from 'src/database/prisma.service'
import { UpdateAnamnesisDto } from './dto/update-anamnesis.dto'
import { CreateAnamnesisWithLanguageDto } from './dto/create-anamnesis-with-language.dto'

@Injectable()
export class AnamnesisRepository {
  constructor(private prisma: PrismaService) {}

  async findOne(anamnesisId: string): Promise<Anamnesis> {
    return await this.prisma.anamnesis.findUnique({
      where: { id: anamnesisId },
    })
  }

  async findAnamnesisByTokenAndProblem(token: string, problem: string) {
    return await this.prisma.anamnesis.findFirst({
      where: {
        tokenId: token,
        problem: problem,
      },
    })
  }

  async findAnamnesisByProblem(
    problem: string,
    purpose: string,
    country: string,
  ): Promise<Anamnesis> {
    return await this.prisma.anamnesis.findFirst({
      where: {
        problem,
        purpose,
        country,
      },
      orderBy: {
        createdAt: 'desc',
      },
      skip: 1,
    })
  }

  async create(
    createAnamnesisWithLanguageDto: CreateAnamnesisWithLanguageDto,
    language: string,
    aiResponse,
  ) {
    if (aiResponse.block !== 'ok') {
      return await this.prisma.anamnesis.create({
        data: {
          ...createAnamnesisWithLanguageDto,
          status: 'BLOCKED',
          whyBlock: aiResponse.why,
        },
      })
    }

    return this.prisma.anamnesis.create({
      data: {
        ...createAnamnesisWithLanguageDto,
      },
    })
  }

  update(id: string, updateAnamnesisDto: UpdateAnamnesisDto) {
    return this.prisma.anamnesis.update({
      where: {
        id,
      },
      data: {
        ...updateAnamnesisDto,
      },
    })
  }
}
