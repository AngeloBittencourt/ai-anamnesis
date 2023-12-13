import { CreateAiTutorDto, TutorExpertDto } from './dto/create-tutor.dto'
import { TutorAiDto } from './dto/tutor-ai.dto'
import { Tutor } from '@prisma/client'
import { TutorsRepository } from './tutors.repository'
import { QuestionsRepository } from './../questions/questions.repository'
import { AnamnesisRepository } from './../anamnesis/anamnesis.repository'
import { TutorsAiService } from './tutors-ai.service'
import { LanguagesRepository } from './../languages/language.repository'
import { Injectable } from '@nestjs/common'

@Injectable()
export class TutorsService {
  constructor(
    private readonly languagesRepository: LanguagesRepository,
    private readonly tutorsAiService: TutorsAiService,
    private readonly anamnesisRepository: AnamnesisRepository,
    private readonly questionsRepository: QuestionsRepository,
    private readonly tutorsRepository: TutorsRepository,
  ) {}

  async getAiTutorsService(anamnesisId: string): Promise<Tutor[]> {
    const tutors = await this.tutorsRepository.findAll(anamnesisId)

    if (tutors.length > 0) {
      return tutors
    }

    const anamnesis = await this.anamnesisRepository.findOne(anamnesisId)

    const sameProblem = await this.anamnesisRepository.findAnamnesisByProblem(
      anamnesis.problem,
      anamnesis.purpose,
      anamnesis.country,
    )
    if (sameProblem) {
      const sameTutors = await this.tutorsRepository.findAll(sameProblem.id)

      await this.tutorsRepository.createMany(sameTutors)

      return this.tutorsRepository.findAll(anamnesisId)
    }
    const language = await this.languagesRepository.getLanguageId(anamnesis.languageId)
    const questions = await this.questionsRepository.getAnsweredQuestions(anamnesisId)
    const aiTutors = await this.tutorsAiService.createTutors(
      anamnesis,
      language.languageDescription,
      questions,
    )

    const createTutorDtos = await Promise.all(
      aiTutors.map(async (aiTutor: TutorAiDto) => {
        console.log(aiTutor)
        const stringKeywords = aiTutor.keywords.join(', ')
        const tutor = new CreateAiTutorDto(
          anamnesisId,
          aiTutor.name,
          aiTutor.gender,
          aiTutor.age,
          aiTutor.profession,
          aiTutor.description,
          stringKeywords,
          '',
        )

        return tutor
      }),
    )

    await this.tutorsRepository.createMany(createTutorDtos)

    return this.tutorsRepository.findAll(anamnesisId)
  }

  async introduceQuestionService(anamnesisId: string) {
    const anamnesis = await this.anamnesisRepository.findOne(anamnesisId)
    const language = await this.languagesRepository.getLanguageId(anamnesis.languageId)
    const tutor = await this.tutorsRepository.findOne(anamnesis.tutorId)
    if (tutor.explainMore) {
      return { explainMore: tutor.explainMore }
    }
    const questions = await this.questionsRepository.getAnsweredQuestions(anamnesisId)

    const explainMore = await this.tutorsAiService.explainMore(
      language.languageDescription,
      anamnesis.problem,
      tutor,
      questions,
    )
    await this.tutorsRepository.updateone(tutor.id, explainMore)
    return explainMore
  }

  async createTutorService(
    anamnesisId: string,
    createTutorDto: TutorExpertDto,
  ): Promise<TutorExpertDto> {
    try {
      return await this.tutorsRepository.createUnique({
        anamnesisId: anamnesisId,
        ...createTutorDto,
      })
    } catch (error) {
      console.error(error)
      return error
    }
  }

  async findOneService(id: string): Promise<Tutor> {
    return await this.tutorsRepository.findOne(id)
  }
}
