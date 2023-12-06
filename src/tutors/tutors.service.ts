import { Injectable } from '@nestjs/common';
import { Tutor } from '@prisma/client';
import { CreateAiTutorDto, TutorExpertDto } from './dto/create-tutor.dto';
import { UpdateTutorDto } from './dto/update-tutor.dto';
import { TutorsRepository } from './tutors.repository';
import { AnamnesisService } from 'src/anamnesis/anamnesis.service';
import { LanguagesService } from 'src/languages/languages.service';
import { QuestionsService } from 'src/questions/questions.service';
import { TutorAiDto } from './dto/tutor-ai.dto';
import { TutorsAiService } from './tutors-ai.service';
import { PrismaService } from 'src/database/prisma.service';

@Injectable()
export class TutorsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly tutorsRepository: TutorsRepository,
    private readonly anamnesisService: AnamnesisService,
    private readonly languageService: LanguagesService,
    private readonly questionsService: QuestionsService,
    private readonly tutorsAiService: TutorsAiService,
  ) {}

  async createOrGetAiTutorsService(anamnesisId: string): Promise<Tutor[]> {
    const tutors = await this.tutorsRepository.findAll(anamnesisId);

    if (tutors.length > 0) {
      return tutors;
    }

    const anamnesis = await this.anamnesisService.findOne(anamnesisId);

    const sameProblem = await this.anamnesisService.findAnamnesisByProblem(
      anamnesis.problem,
      anamnesis.purpose,
      anamnesis.country,
    );
    if (sameProblem) {
      const sameTutors = await this.tutorsRepository.findAll(sameProblem.id);

      await this.tutorsRepository.createMany(sameTutors);

      return this.tutorsRepository.findAll(anamnesisId);
    }
    const language = await this.languageService.getLanguageId(
      anamnesis.languageId,
    );
    const questions = await this.questionsService.getAnsweredQuestions(
      anamnesisId,
    );
    const aiTutors = await this.tutorsAiService.createTutors(
      anamnesis,
      language.languageDescription,
      questions,
    );

    const createTutorDtos = await Promise.all(
      aiTutors.map(async (aiTutor: TutorAiDto) => {
        console.log(aiTutor);
        const stringKeywords = aiTutor.keywords.join(', ');
        const avatar = await this.tutorsAiService.createImage(
          aiTutor,
          language.languageDescription,
          '1024x1024',
          anamnesis.country,
        );

        const tutor = new CreateAiTutorDto(
          anamnesisId,
          aiTutor.name,
          aiTutor.gender,
          aiTutor.age,
          aiTutor.profession,
          aiTutor.description,
          stringKeywords,
          avatar,
        );

        return tutor;
      }),
    );

    await this.tutorsRepository.createMany(createTutorDtos);

    return this.tutorsRepository.findAll(anamnesisId);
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
