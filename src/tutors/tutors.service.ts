import { HttpException, HttpStatus, Injectable } from '@nestjs/common'
import { Tutor } from '@prisma/client'
import { AnamnesisRepository } from './../anamnesis/anamnesis.repository'
import { LanguagesRepository } from './../languages/language.repository'
import { QuestionsRepository } from './../questions/questions.repository'
import { CreateAiTutorDto, TutorExpertDto } from './dto/create-tutor.dto'
import { TutorAiDto } from './dto/tutor-ai.dto'
import { TutorsAiService } from './tutors-ai.service'
import { TutorsRepository } from './tutors.repository'

@Injectable()
export class TutorsService {
  constructor(
    private readonly languagesRepository: LanguagesRepository,
    private readonly tutorsAiService: TutorsAiService,
    private readonly anamnesisRepository: AnamnesisRepository,
    private readonly questionsRepository: QuestionsRepository,
    private readonly tutorsRepository: TutorsRepository
  ) {}

  async getAiTutorsService(anamnesisId: string): Promise<Tutor[]> {
    try {
      const tutors = await this.tutorsRepository.findAll(anamnesisId)

      if (tutors.length > 0) {
        return tutors
      }

      const anamnesis = await this.anamnesisRepository.findOne(anamnesisId)

      const sameProblem = await this.anamnesisRepository.findAnamnesisByProblem(
        anamnesis.problem,
        anamnesis.purpose,
        anamnesis.country
      )
      if (sameProblem) {
        const sameTutors = await this.tutorsRepository.findAll(sameProblem.id)
        if (sameTutors.length > 0) {
          await this.tutorsRepository.createMany(sameTutors)

          return await this.tutorsRepository.findAll(anamnesisId)
        }
      }
      const language = await this.languagesRepository.getLanguageId(anamnesis.languageId)
      const questions = await this.questionsRepository.getAnsweredQuestions(anamnesisId)
      const aiTutors = await this.tutorsAiService.createTutors(
        anamnesis,
        language.languageDescription,
        questions
      )

      const createTutorDtos = await Promise.all(
        aiTutors.map(async (aiTutor: TutorAiDto) => {
          let imageUrl: string
          if (aiTutor.genderAbbreviation === 'F') {
            if (aiTutor.age < 30) {
              imageUrl = `w-${aiTutor.seq}-20.jpg`
            } else if (aiTutor.age >= 30 && aiTutor.age < 40) {
              imageUrl = `w-${aiTutor.seq}-30.jpg`
            } else if (aiTutor.age >= 40 && aiTutor.age < 50) {
              imageUrl = `w-${aiTutor.seq}-40.jpg`
            } else if (aiTutor.age >= 50 && aiTutor.age < 60) {
              imageUrl = `w-${aiTutor.seq}-50.jpg`
            } else if (aiTutor.age >= 60) {
              imageUrl = `w-${aiTutor.seq}-60.jpg`
            }
          } else if (aiTutor.genderAbbreviation === 'M') {
            if (aiTutor.age < 30) {
              imageUrl = `m-${aiTutor.seq}-20.jpg`
            } else if (aiTutor.age >= 30 && aiTutor.age < 40) {
              imageUrl = `m-${aiTutor.seq}-30.jpg`
            } else if (aiTutor.age >= 40 && aiTutor.age < 50) {
              imageUrl = `m-${aiTutor.seq}-40.jpg`
            } else if (aiTutor.age >= 50 && aiTutor.age < 60) {
              imageUrl = `m-${aiTutor.seq}-50.jpg`
            } else if (aiTutor.age >= 60) {
              imageUrl = `m-${aiTutor.seq}-60.jpg`
            }
          }
          const stringKeywords = aiTutor.keywords.join(', ')
          const tutor = new CreateAiTutorDto(
            anamnesisId,
            aiTutor.name,
            aiTutor.gender,
            aiTutor.age,
            aiTutor.profession,
            aiTutor.description,
            stringKeywords,
            `${process.env.AWS_IMAGE_URL}/${imageUrl}`
          )

          return tutor
        })
      )

      await this.tutorsRepository.createMany(createTutorDtos)

      return await this.tutorsRepository.findAll(anamnesisId)
    } catch (error) {
      throw new Error(error.message)
    }
  }

  async introduceQuestionService(anamnesisId: string): Promise<{ [key: string]: string }> {
    try {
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
        questions
      )
      await this.tutorsRepository.updateone(tutor.id, explainMore)
      return explainMore
    } catch (error) {
      throw new Error(error.message)
    }
  }

  async createTutorService(
    anamnesisId: string,
    createTutorDto: TutorExpertDto
  ): Promise<TutorExpertDto> {
    try {
      return await this.tutorsRepository.createUnique({
        anamnesisId: anamnesisId,
        ...createTutorDto
      })
    } catch (error) {
      throw new HttpException(error.message.replace(/\n/g, ''), HttpStatus.BAD_REQUEST)
    }
  }

  async findOneService(id: string): Promise<Tutor> {
    try {
      const t = await this.tutorsRepository.findOne(id)
      if (!t) {
        throw new HttpException('Not found', HttpStatus.NOT_FOUND)
      }
      return t
    } catch (error) {
      throw new HttpException(error.message.replace(/\n/g, ''), HttpStatus.NOT_FOUND)
    }
  }

  async removeService(id: string): Promise<void> {
    try {
      await this.tutorsRepository.remove(id)
    } catch (error) {
      console.error(error.message)
      throw new HttpException(error.message.replace(/\n/g, ''), HttpStatus.NOT_FOUND)
    }
  }
}
