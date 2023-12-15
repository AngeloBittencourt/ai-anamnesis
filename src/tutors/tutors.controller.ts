import { TutorsService } from 'src/tutors/tutors.service'
import { Body, Controller, Get, Param, Post } from '@nestjs/common'
import { ApiOperation, ApiTags } from '@nestjs/swagger'
import { Tutor } from '@prisma/client'
import { TutorExpertDto } from './dto/create-tutor.dto'

@ApiTags('Tutors')
@Controller('anamnesis/:anamnesisId/tutors')
export class TutorsController {
  constructor(private readonly tutorsService: TutorsService) {}

  @Get()
  @ApiOperation({ summary: 'Get the tutors' })
  async getAiTutors(@Param('anamnesisId') anamnesisId: string): Promise<Tutor[]> {
    return await this.tutorsService.getAiTutorsService(anamnesisId)
  }

  @Get('introduction')
  @ApiOperation({ summary: 'Tutor introduce message' })
  async introduceQuestion(@Param('anamnesisId') anamnesisId: string) {
    return await this.tutorsService.introduceQuestionService(anamnesisId)
  }

  @ApiOperation({ summary: 'Create a tutor' })
  @Post('create')
  async createTutor(
    @Param('anamnesisId') anamnesisId: string,
    @Body() createTutorDto: TutorExpertDto,
  ): Promise<TutorExpertDto> {
    return await this.tutorsService.createTutorService(anamnesisId, createTutorDto)
  }

  @ApiOperation({ summary: 'Find a tutor' })
  @Get(':id')
  async findOne(@Param('id') id: string): Promise<Tutor> {
    return await this.tutorsService.findOneService(id)
  }
}
