import { Injectable } from '@nestjs/common';
import { Tutor } from '@prisma/client';
import { PrismaService } from 'src/database/prisma.service';
import { CreateAiTutorDto, TutorExpertDto } from './dto/create-tutor.dto';
import { UpdateTutorDto } from './dto/update-tutor.dto';

@Injectable()
export class TutorsService {
  constructor(private readonly prisma: PrismaService) {}

  async createMany(createTutorDtos: CreateAiTutorDto[]) {
    await this.prisma.tutor.createMany({
      data: createTutorDtos,
    });
  }

  async createManyService(createTutorDtos: CreateAiTutorDto[]) {
    console.log(createTutorDtos);
    await this.prisma.tutor.createMany({
      data: createTutorDtos,
    });
  }

  async createUnique(createTutorDto: TutorExpertDto): Promise<TutorExpertDto> {
    return await this.prisma.tutor.create({
      data: createTutorDto,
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

  async updateone(id: string, data: UpdateTutorDto): Promise<Tutor> {
    return await this.prisma.tutor.update({ where: { id }, data });
  }
}
