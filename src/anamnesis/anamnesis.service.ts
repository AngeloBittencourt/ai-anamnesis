import { Injectable } from '@nestjs/common';
import { Anamnesis } from '@prisma/client';
import { PrismaService } from 'src/database/prisma.service';
import { AnamnesisAiService } from './anamnesis-ai.service';
import { CreateAnamnesisWithLanguageDto } from './dto/create-anamnesis-with-language.dto';
import { UpdateAnamnesisDto } from './dto/update-anamnesis.dto';

@Injectable()
export class AnamnesisService {
  constructor(
    private prisma: PrismaService,
    private anamnesisAiService: AnamnesisAiService,
  ) {}

  findOne(anamnesisId: string): Promise<Anamnesis> {
    return this.prisma.anamnesis.findUnique({ where: { id: anamnesisId } });
  }

  async findAnamnesisByTokenAndProblem(token: string, problem: string) {
    return await this.prisma.anamnesis.findFirst({
      where: {
        tokenId: token,
        problem: problem,
      },
    });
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
    });
  }

  async create(
    createAnamnesisWithLanguageDto: CreateAnamnesisWithLanguageDto,
    language: string,
  ) {
    const aiResponse = await this.anamnesisAiService.validateProblem(
      language,
      createAnamnesisWithLanguageDto.problem,
    );

    if (aiResponse.block !== 'ok') {
      return await this.prisma.anamnesis.create({
        data: {
          ...createAnamnesisWithLanguageDto,
          status: 'BLOCKED',
          whyBlock: aiResponse.why,
        },
      });
      return aiResponse;
    }

    return this.prisma.anamnesis.create({
      data: {
        ...createAnamnesisWithLanguageDto,
      },
    });
  }

  update(id: string, updateAnamnesisDto: UpdateAnamnesisDto) {
    return this.prisma.anamnesis.update({
      where: {
        id,
      },
      data: {
        ...updateAnamnesisDto,
      },
    });
  }
}
