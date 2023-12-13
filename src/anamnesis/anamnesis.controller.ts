import { Body, Controller, Get, Param, Patch, Post } from '@nestjs/common'
import { ApiOperation, ApiTags } from '@nestjs/swagger'
import { Anamnesis } from '@prisma/client'
import { CreateAnamnesisDto } from './dto/create-anamnesis.dto'
import { UpdateAnamnesisDto } from './dto/update-anamnesis.dto'
import { AnamnesisService } from './anamnesis.service'

@ApiTags('Anamnese')
@Controller('anamnesis')
export class AnamnesisController {
  constructor(private readonly anamnesisService: AnamnesisService) {}

  @Post()
  @ApiOperation({ summary: 'Create new anamnesis' })
  async create(@Body() createAnamnesisDto: CreateAnamnesisDto): Promise<Anamnesis> {
    return this.anamnesisService.createService(createAnamnesisDto)
  }

  @Get(':anamnesisId/summary')
  @ApiOperation({ summary: 'Anamnesis explain message' })
  async getExplain(@Param('anamnesisId') anamnesisId: string) {
    return this.anamnesisService.getExplainService(anamnesisId)
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a anamnesis' })
  update(@Param('id') id: string, @Body() updateAnamnesisDto: UpdateAnamnesisDto) {
    return this.anamnesisService.updateService(id, updateAnamnesisDto)
  }
}
