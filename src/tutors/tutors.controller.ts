import { Body, Controller, Delete, Get, Param, Post } from '@nestjs/common'
import { ApiOkResponse, ApiOperation, ApiTags } from '@nestjs/swagger'
import { Tutor } from '@prisma/client'
import { TutorsService } from 'src/tutors/tutors.service'
import { TutorExpertDto } from './dto/create-tutor.dto'

@ApiTags('Tutors')
@Controller('anamnesis/:anamnesisId/tutors')
export class TutorsController {
  constructor(private readonly tutorsService: TutorsService) {}

  @Get()
  @ApiOperation({ summary: 'Get the tutors' })
  @ApiOkResponse({
    description: 'Return a list of AI tutors',
    content: {
      'application/json': {
        example: [
          {
            name: 'Lúcia Ferreira',
            job: 'Especialista em Restauro',
            avatar: 'https://development-life-wide-s3-images.s3.us-east-2.amazonaws.com/w-3-50.jpg',
            anamnesisId: 'e7ad05b9-bb78-4256-a49d-799b0361db61',
            gender: 'Feminino',
            age: 52,
            keywords: 'restauro, caligrafia, textos antigos, história, recriação',
            explainMore: null,
            tutorId: '06b5de43-eca6-49d6-9287-26a84847048b',
            description:
              'Lúcia restaura textos antigos e raros, seu conhecimento em caligrafia histórica permite recriar estilos perdidos.'
          },
          {
            name: 'Isabel Moreira',
            job: 'Caligrafa Artística',
            avatar: 'https://development-life-wide-s3-images.s3.us-east-2.amazonaws.com/w-1-40.jpg',
            anamnesisId: 'e7ad05b9-bb78-4256-a49d-799b0361db61',
            gender: 'Feminino',
            age: 45,
            keywords: 'caligrafia, arte, manuscrito, ensino, estilos',
            explainMore: null,
            tutorId: '1a8448ac-750e-420e-8e98-bea4ec0cf5a9',
            description:
              'Isabel cria obras de arte manuscritas e ensina caligrafia clássica e moderna. Sua habilidade é inigualável em estilos e adornos.'
          },
          {
            name: 'Hugo Sotero',
            job: 'Designer Gráfico',
            avatar: 'https://development-life-wide-s3-images.s3.us-east-2.amazonaws.com/m-2-30.jpg',
            anamnesisId: 'e7ad05b9-bb78-4256-a49d-799b0361db61',
            gender: 'Masculino',
            age: 38,
            keywords: 'design, caligrafia, identidade visual, logotipos, digital',
            explainMore: null,
            tutorId: '22962c23-b2cd-4176-8ea3-dcb756adde41',
            description:
              'Hugo integra caligrafia com design digital, criando identidades visuais e logotipos que respeitam a técnica caligráfica.'
          }
        ]
      }
    }
  })
  async getAiTutors(@Param('anamnesisId') anamnesisId: string): Promise<Tutor[]> {
    return await this.tutorsService.getAiTutorsService(anamnesisId)
  }

  @Get('introduction')
  @ApiOperation({ summary: 'Tutor introduce message' })
  @ApiOkResponse({
    description: 'Return selected tutor intro',
    content: {
      'application/json': {
        example: {
          explainMore:
            'Sou Lúcia Ferreira, uma especialista em restauro e inteligência artificial pronta para atender suas necessidades em caligrafia.'
        }
      }
    }
  })
  async introduceQuestion(
    @Param('anamnesisId') anamnesisId: string
  ): Promise<{ [key: string]: string }> {
    return await this.tutorsService.introduceQuestionService(anamnesisId)
  }

  @ApiOperation({ summary: 'Create a tutor' })
  @ApiOkResponse({
    description: 'Return a list of AI tutors',
    content: {
      'application/json': {
        example: {
          name: 'Lúcia Ferreira',
          job: 'Especialista em Restauro',
          avatar: 'https://development-life-wide-s3-images.s3.us-east-2.amazonaws.com/w-3-50.jpg',
          anamnesisId: 'e7ad05b9-bb78-4256-a49d-799b0361db61',
          gender: 'Feminino',
          age: 52,
          keywords: 'restauro, caligrafia, textos antigos, história, recriação',
          tutorId: '06b5de43-eca6-49d6-9287-26a84847048b',
          description:
            'Lúcia restaura textos antigos e raros, seu conhecimento em caligrafia histórica permite recriar estilos perdidos.'
        }
      }
    }
  })
  @Post('create')
  async createTutor(
    @Param('anamnesisId') anamnesisId: string,
    @Body() createTutorDto: TutorExpertDto
  ): Promise<TutorExpertDto> {
    return await this.tutorsService.createTutorService(anamnesisId, createTutorDto)
  }

  @ApiOperation({ summary: 'Find a tutor' })
  @ApiOkResponse({
    description: 'Return a list of AI tutors',
    content: {
      'application/json': {
        example: {
          name: 'Lúcia Ferreira',
          job: 'Especialista em Restauro',
          avatar: 'https://development-life-wide-s3-images.s3.us-east-2.amazonaws.com/w-3-50.jpg',
          anamnesisId: 'e7ad05b9-bb78-4256-a49d-799b0361db61',
          gender: 'Feminino',
          age: 52,
          keywords: 'restauro, caligrafia, textos antigos, história, recriação',
          explainMore: 'null',
          tutorId: '06b5de43-eca6-49d6-9287-26a84847048b',
          description:
            'Lúcia restaura textos antigos e raros, seu conhecimento em caligrafia histórica permite recriar estilos perdidos.'
        }
      }
    }
  })
  @Get(':id')
  async findOne(@Param('id') id: string): Promise<Tutor> {
    return await this.tutorsService.findOneService(id)
  }

  @Delete(':id')
  async remove(@Param('id') id: string): Promise<void> {
    return await this.tutorsService.removeService(id)
  }
}
