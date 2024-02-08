import { HttpService } from '@nestjs/axios'
import { BadRequestException, Injectable } from '@nestjs/common'
import { AxiosError } from 'axios'
import { catchError, firstValueFrom, map } from 'rxjs'
import { CourseTitleDto } from './dto/course-ai.dto'
import { CourseTitle } from './interfaces/Course.interface'

export interface Category {
  name: string
  id: string
}

export interface Courses {
  id?: string
  anamnesis_id?: string | null
  title?: string | null
  seo_title?: string | null
  seo_url?: string | null
  seo_description?: string | null
  description?: string | null
  promise?: string | null
  learnings?: string | null
  puv?: string | null
  is_for?: string | null
  is_not?: string | null
  prerequisites?: string | null
  professional_id?: string | null
  category_id?: string | null
  public?: boolean | null
  language?: string | null
}

@Injectable()
export class CoursesRepository {
  constructor(private readonly httpService: HttpService) {
    // initialize
  }

  async getCategoryData(courseCategory: string): Promise<Category> {
    return await firstValueFrom(
      this.httpService
        .get(`${process.env.COURSE_API_URL}/courses/category/${courseCategory}`)
        .pipe(
          map(async (response) => {
            return await response.data
          })
        )
        .pipe(
          catchError((error: AxiosError) => {
            console.error(error)
            throw new BadRequestException(error.message)
          })
        )
    )
  }

  async courseUpdate(courseId: string, data: Courses): Promise<Courses> {
    return await firstValueFrom(
      this.httpService
        .patch(`${process.env.COURSE_API_URL}/courses/${courseId}`, data)
        .pipe(
          map(async (response) => {
            return await response.data
          })
        )
        .pipe(
          catchError((error: AxiosError) => {
            console.error(error)
            throw new BadRequestException(error.message)
          })
        )
    )
  }

  async createCourse(
    anamnesisId: string,
    courseInfo: CourseTitleDto,
    tutorId: string,
    language: string,
    isPublic: boolean,
    promise: string
  ): Promise<{ course: CourseTitle }> {
    return await firstValueFrom(
      this.httpService
        .post(`${process.env.COURSE_API_URL}/courses`, {
          anamnesis_id: anamnesisId,
          title: courseInfo.title,
          seo_title: courseInfo.seo_title,
          seo_description: courseInfo.seo_description,
          seo_url: courseInfo.seo_url,
          seo_keywords: courseInfo.seo_keywords,
          professional_id: tutorId,
          promise: promise,
          language: language,
          public: isPublic
        })
        .pipe(
          map(async (response) => {
            return await response.data
          })
        )
        .pipe(
          catchError((error: AxiosError) => {
            console.error(error)
            throw new BadRequestException(error.message)
          })
        )
    )
  }
}
