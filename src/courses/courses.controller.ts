import { Controller, Get, Param } from '@nestjs/common'
import { ApiOkResponse, ApiOperation, ApiTags } from '@nestjs/swagger'
import { CoursesService } from './courses.service'
import { CourseTitle } from './interfaces/Course.interface'

@ApiTags('Courses')
@Controller('anamnesis/:anamnesisId/courses')
export class CoursesController {
  constructor(private readonly coursesService: CoursesService) {}

  @ApiOperation({ summary: 'Return the course Title' })
  @ApiOkResponse({
    status: 200,
    description: 'Return the course created AI title and SEO',
    content: {
      'application/json': {
        example: {
          course: {
            id: '9ce651d7-806d-4d8a-804d-31905521a183',
            anamnesisId: 'e7ad05b9-bb78-4256-a49d-799b0361db61',
            title: 'Escrita Elegante: Domine a Arte da Caligrafia',
            seoTitle: 'Curso Arte Caligrafia Escrita Elegante',
            seoUrl: 'escrita-caligrafia-arte-letra',
            seoDescription:
              'Aprenda caligrafia e dê vida à escrita! Curso para criar letras lindas e melhorar sua letra.',
            description: null,
            promise: null,
            learnings: null,
            puv: null,
            isFor: null,
            isNot: null,
            prerequisites: null,
            objectionTitle: null,
            objectionContent: null,
            futureTitle: null,
            futureContent: null,
            public: true,
            language: 'pt-BR',
            professionalId: '06b5de43-eca6-49d6-9287-26a84847048b',
            categoryId: null
          }
        }
      }
    }
  })
  @Get('title')
  async createCourseTitle(
    @Param('anamnesisId') anamnesisId: string
  ): Promise<{ course: CourseTitle }> {
    return await this.coursesService.createCourseTitleService(anamnesisId)
  }
}
