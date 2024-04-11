import { Injectable } from '@nestjs/common'
import { Prisma } from '@prisma/client'
import { PrismaService } from 'src/database/prisma.service'
import { GetPromptDto } from './dto/get-prompt.dto'
import { UpdatePromptsDto } from './dto/update-prompts.dto'
import { IPromptFieldResponse } from './interfaces/prompt.interface'

@Injectable()
export class PromptRepository {
  constructor(private readonly prisma: PrismaService) {}

  async getPromptsByRoutineAndMethod(getPromptDto: GetPromptDto): Promise<IPromptFieldResponse> {
    return await this.prisma.promptFields
      .findFirst({
        where: {
          routine: getPromptDto.routine,
          method: getPromptDto.method
        }
      })
      .catch((e) => {
        if (e instanceof Prisma.PrismaClientKnownRequestError) {
          console.error(e.message)
        }
        throw e
      })
  }

  async getAllPrompts(): Promise<IPromptFieldResponse[]> {
    return await this.prisma.promptFields
      .findMany({
        orderBy: {
          routine: 'desc'
        }
      })
      .catch((e) => {
        if (e instanceof Prisma.PrismaClientKnownRequestError) {
          console.error(e)
        }
        throw e
      })
  }

  async updatePrompts(updatePromptsDto: UpdatePromptsDto): Promise<IPromptFieldResponse> {
    return await this.prisma.promptFields
      .update({
        where: {
          id: updatePromptsDto.id
        },
        data: {
          json: !updatePromptsDto.json ? '' : updatePromptsDto.json,
          context: !updatePromptsDto.context ? '' : updatePromptsDto.context,
          request: !updatePromptsDto.request ? '' : updatePromptsDto.request,
          complement: !updatePromptsDto.complement ? '' : updatePromptsDto.complement
        }
      })
      .catch((e) => {
        if (e instanceof Prisma.PrismaClientKnownRequestError) {
          console.error(e)
        }
        throw e
      })
  }
}
