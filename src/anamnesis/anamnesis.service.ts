import { Injectable } from '@nestjs/common';
import { UpdateAnamnesisDto } from './dto/update-anamnesis.dto';
import { PrismaService } from 'src/database/prisma.service';
import { CreateAnamnesisWithLanguageDto } from './dto/create-anamnesis-with-language.dto';
import { AnamnesisAiService } from './anamnesis-ai.service';
import { Anamnesis } from '@prisma/client';

@Injectable()
export class AnamnesisService {
  constructor(
    private prisma: PrismaService,
    private anamnesisAiService: AnamnesisAiService,
  ) {}

  findOne(anamnesisId: string): Promise<Anamnesis> {
    return this.prisma.anamnesis.findUnique({ where: { id: anamnesisId } });
  }

  async create(createAnamnesisWithLanguageDto: CreateAnamnesisWithLanguageDto) {
    const aiResponse = await this.anamnesisAiService.validateProblem(
      createAnamnesisWithLanguageDto.problem,
    );

    if (!aiResponse) {
      return false;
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
