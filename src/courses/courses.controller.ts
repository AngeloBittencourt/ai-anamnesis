import { Controller, Get, Param } from '@nestjs/common'
import { CoursesService } from './courses.service'
import { ApiOperation, ApiTags } from '@nestjs/swagger'

@ApiTags('Courses')
@Controller('anamnesis/:anamnesisId/courses')
export class CoursesController {
  constructor(private readonly coursesService: CoursesService) {}

  @ApiOperation({ summary: 'Return the course Title' })
  @Get('title')
  async createCurseTitle(@Param('anamnesisId') anamnesisId: string) {
    return await this.coursesService.createCurseTitleService(anamnesisId)
  }
}
