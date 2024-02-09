import { Body, Controller, Get, Param, Patch, Post } from '@nestjs/common'
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger'
import { AnamnesisService } from './anamnesis.service'
import { CreateAnamnesisDto } from './dto/create-anamnesis.dto'
import { UpdateAnamnesisDto } from './dto/update-anamnesis.dto'
import { IAnamnesisResponse } from './interfaces/anamnesis.interface'

@ApiTags('Anamnese')
@Controller('anamnesis')
export class AnamnesisController {
  constructor(private readonly anamnesisService: AnamnesisService) {}

  @Post()
  @ApiOperation({ summary: 'Create new anamnesis' })
  @ApiResponse({
    status: 201,
    description: 'Return new anamnesis created',
    content: {
      'application/json': {
        example: {
          id: 'f4082ac3-1a4a-4360-913c-6f7439a308dd',
          createdAt: '2023-12-28T11:53:28.592Z',
          updatedAt: '2023-12-28T11:53:28.592Z',
          languageId: '5',
          problem: 'vendas',
          status: 'INITIATED',
          tutorId: 'string',
          additionalInformation: 'string',
          duration: 4,
          explain: 'string',
          tokenId: '485fd9c4-780e-40be-baf5-2546dc658c0d',
          country: 'string',
          purpose: 'string',
          whyBlock: 'string',
          title: 'string'
        }
      }
    }
  })
  async create(@Body() createAnamnesisDto: CreateAnamnesisDto): Promise<IAnamnesisResponse> {
    return await this.anamnesisService.createService(createAnamnesisDto)
  }

  @Get(':anamnesisId/summary')
  @ApiOperation({ summary: 'Anamnesis explain message' })
  @ApiResponse({
    status: 200,
    description: 'Return explain message',
    content: {
      'application/json': {
        example: {
          explain:
            'Percebi que seu desafio está nas vendas e, analisando suas respostas anteriores, entendi ainda mais sua situação. Estamos prontos para oferecer três soluções de inteligência artificial que podem auxiliá-la na criação do seu curso.'
        }
      }
    }
  })
  async getExplain(@Param('anamnesisId') anamnesisId: string) {
    return await this.anamnesisService.getExplainService(anamnesisId)
  }

  @Patch('purpose/:id')
  @ApiOperation({ summary: 'Update anamnesis for fields purpose and country' })
  @ApiResponse({
    status: 201
  })
  async updatePurposeCoutry(
    @Param('id') id: string,
    @Body() updateAnamnesisDto: UpdateAnamnesisDto
  ) {
    return await this.anamnesisService.updateServicePurposeCountry(id, updateAnamnesisDto)
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a anamnesis' })
  @ApiResponse({
    status: 201
  })
  async update(@Param('id') id: string, @Body() updateAnamnesisDto: UpdateAnamnesisDto) {
    return await this.anamnesisService.updateService(id, updateAnamnesisDto)
  }
}
