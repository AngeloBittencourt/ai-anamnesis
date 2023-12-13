import { LanguagesRepository } from './../languages/language.repository'
import { QuestionsRepository } from './../questions/questions.repository'
import { Injectable } from '@nestjs/common'
import { AnamnesisAiService } from './anamnesis-ai.service'
import {
  CreateAnamnesisWithLanguageDto,
  CreateAnamnesisWithTokenDto,
} from './dto/create-anamnesis-with-language.dto'
import { AnamnesisRepository } from './anamnesis.repository'
import { CreateAnamnesisDto } from './dto/create-anamnesis.dto'
import { QuestionsService } from '../questions/questions.service'
import { Anamnesis } from '@prisma/client'
import { UpdateAnamnesisDto } from './dto/update-anamnesis.dto'

@Injectable()
export class AnamnesisService {
  constructor(
    private readonly languagesRepository: LanguagesRepository,
    private readonly questionsService: QuestionsService,
    private readonly anamnesisAiService: AnamnesisAiService,
    private readonly anamnesisRepository: AnamnesisRepository,
    private readonly questionsRepository: QuestionsRepository,
  ) {}

  async createService(createAnamnesisDto: CreateAnamnesisDto): Promise<Anamnesis> {
    try {
      const language = await this.languagesRepository.getLanguageByShortCode(
        createAnamnesisDto.language || 'pt-BR',
      )
      if (createAnamnesisDto.tokenId) {
        const anamnesis = await this.anamnesisRepository.findAnamnesisByTokenAndProblem(
          createAnamnesisDto.tokenId,
          createAnamnesisDto.problem,
        )

        if (anamnesis) {
          return anamnesis
        } else {
          const createAnamnesisWithToken = new CreateAnamnesisWithTokenDto(
            createAnamnesisDto.problem,
            language.id,
            createAnamnesisDto.tokenId,
          )
          const aiResponseToken = await this.anamnesisAiService.validateProblem(
            language,
            createAnamnesisWithToken,
          )

          const result = await this.anamnesisRepository.create(
            createAnamnesisWithToken,
            language.languageDescription,
            aiResponseToken,
          )

          return result
        }
      }

      const createAnamnesisWithLanguage = new CreateAnamnesisWithLanguageDto(
        createAnamnesisDto.problem,
        language.id,
      )
      const aiResponseLanguage = await this.anamnesisAiService.validateProblem(
        language,
        createAnamnesisWithLanguage,
      )

      const result = await this.anamnesisRepository.create(
        createAnamnesisWithLanguage,
        language.languageDescription,
        aiResponseLanguage,
      )

      return result
    } catch (error) {
      console.error(error)
      return error.message
    }
  }

  async getExplainService(anamnesisId: string) {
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
        questions,
      )

      await this.anamnesisRepository.update(anamnesisId, aiExplain)
      return aiExplain
    } catch (error) {
      return error.message
    }
  }

  updateService(id: string, updateAnamnesisDto: UpdateAnamnesisDto) {
    try {
      return this.anamnesisRepository.update(id, updateAnamnesisDto)
    } catch (error) {
      return error.message
    }
  }
}
