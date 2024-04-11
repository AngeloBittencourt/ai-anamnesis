import { HttpException, HttpStatus, Injectable } from '@nestjs/common'
import { TutorsRepository } from 'src/tutors/tutors.repository'
import { LanguagesRepository } from './../languages/language.repository'
import { QuestionsRepository } from './../questions/questions.repository'
import { AnamnesisAiService } from './anamnesis-ai.service'
import { AnamnesisRepository } from './anamnesis.repository'
import {
  CreateAnamnesisWithLanguageDto,
  CreateAnamnesisWithTokenDto
} from './dto/create-anamnesis-with-language.dto'
import { CreateAnamnesisDto } from './dto/create-anamnesis.dto'
import { UpdateAnamnesisDto } from './dto/update-anamnesis.dto'
import { IAnamnesisResponse } from './interfaces/anamnesis.interface'

@Injectable()
export class AnamnesisService {
  private purpose: string
  private country: string
  constructor(
    private readonly languagesRepository: LanguagesRepository,
    private readonly anamnesisAiService: AnamnesisAiService,
    private readonly anamnesisRepository: AnamnesisRepository,
    private readonly questionsRepository: QuestionsRepository,
    private readonly tutorsRepository: TutorsRepository
  ) {}

  async createService(createAnamnesisDto: CreateAnamnesisDto): Promise<IAnamnesisResponse> {
    try {
      const language = await this.languagesRepository.getLanguageByShortCode(
        createAnamnesisDto.language || 'pt-BR'
      )
      if (createAnamnesisDto.tokenId) {
        const anamnesis = await this.anamnesisRepository.findAnamnesisByTokenAndProblem(
          createAnamnesisDto.tokenId,
          createAnamnesisDto.problem
        )
        if (anamnesis) {
          return anamnesis
        } else {
          const aiResponse = await this.anamnesisAiService.validateProblem(
            language.languageDescription,
            createAnamnesisDto.problem
          )
          const result = await this.anamnesisRepository.create(
            new CreateAnamnesisWithTokenDto(
              createAnamnesisDto.problem,
              language.id,
              createAnamnesisDto.tokenId
            ),
            aiResponse
          )

          return result
        }
      }

      const aiResponse = await this.anamnesisAiService.validateProblem(
        language.languageDescription,
        createAnamnesisDto.problem
      )

      const result = await this.anamnesisRepository.create(
        new CreateAnamnesisWithLanguageDto(createAnamnesisDto.problem, language.id),
        aiResponse
      )

      return result
    } catch (error) {
      console.error(error)
      throw new HttpException(error.message.replace(/\n/g, ''), HttpStatus.BAD_REQUEST)
    }
  }

  async getExplainService(anamnesisId: string): Promise<{ [key: string]: string }> {
    try {
      const anamnesis = await this.anamnesisRepository.findOne(anamnesisId)
      if (anamnesis.explain) {
        return { explain: anamnesis.explain }
      }
      const language = await this.languagesRepository.getLanguageId(anamnesis.languageId)
      const questions = await this.questionsRepository.getAnsweredQuestions(anamnesisId)
      const aiExplain = await this.anamnesisAiService.anamnesisExplain(
        anamnesis,
        language.languageDescription,
        questions
      )

      await this.anamnesisRepository.update(anamnesisId, aiExplain)
      return aiExplain
    } catch (error) {
      throw new HttpException(error.message.replace(/\n/g, ''), HttpStatus.BAD_REQUEST)
    }
  }

  async updateServicePurposeCountry(
    id: string,
    updateAnamnesisDto: UpdateAnamnesisDto
  ): Promise<IAnamnesisResponse> {
    const anamnesis = await this.anamnesisRepository.findOne(id)
    if (!anamnesis) {
      throw new HttpException('Id not found', HttpStatus.NOT_FOUND)
    }
    try {
      if (
        updateAnamnesisDto.purpose !== this.purpose ||
        updateAnamnesisDto.country !== this.country
      ) {
        //guarda o proposito e o país anterior
        this.purpose = updateAnamnesisDto.purpose
        this.country = updateAnamnesisDto.country

        await this.questionsRepository.deleteAll(id)
        await this.tutorsRepository.removeAll(id)
      }
      return await this.anamnesisRepository.update(id, updateAnamnesisDto)
    } catch (error) {
      console.error(error.message)
      throw new HttpException(error.message, HttpStatus.BAD_REQUEST)
    }
  }

  async updateService(
    id: string,
    updateAnamnesisDto: UpdateAnamnesisDto
  ): Promise<IAnamnesisResponse> {
    try {
      return await this.anamnesisRepository.update(id, updateAnamnesisDto)
    } catch (error) {
      console.error(error.message)
      throw new HttpException(error.message, HttpStatus.BAD_REQUEST)
    }
  }
}
