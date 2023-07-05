import { Injectable } from '@nestjs/common';
import { CreateTutorDto } from './dto/create-tutor.dto';
import { PrismaService } from 'src/database/prisma.service';
import { Tutor } from '@prisma/client';

@Injectable()
export class TutorsService {
  constructor(private readonly prisma: PrismaService) {}

  async createMany(createTutorDtos: CreateTutorDto[]) {
    await this.prisma.tutor.createMany({
      data: createTutorDtos,
    });
  }

  findAll(anamnesisId: string): Promise<Tutor[]> {
    return this.prisma.tutor.findMany({
      where: {
        anamnesisId,
      },
    });
  }

  findOne(id: string): Promise<Tutor> {
    return this.prisma.tutor.findUnique({ where: { id } });
  }
}
