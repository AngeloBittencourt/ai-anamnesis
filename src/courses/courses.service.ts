import { HttpService } from '@nestjs/axios'
import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common'
import axios, { AxiosError } from 'axios'
import { catchError, firstValueFrom, map } from 'rxjs'
import { AnamnesisRepository } from './../anamnesis/anamnesis.repository'
import { LanguagesRepository } from './../languages/language.repository'
import { QuestionsRepository } from './../questions/questions.repository'
import { TutorsRepository } from './../tutors/tutors.repository'
import { CoursesAiService } from './courses-ai.service'
import { CoursesRepository } from './courses.repository'
import { CourseTitle } from './interfaces/Course.interface'

@Injectable()
export class CoursesService {
  constructor(
    private readonly coursesRepository: CoursesRepository,
    private readonly languagesRepository: LanguagesRepository,
    private readonly coursesAiService: CoursesAiService,
    private readonly tutorsRepository: TutorsRepository,
    private readonly anamnesisRepository: AnamnesisRepository,
    private readonly questionsRepository: QuestionsRepository,
    private readonly httpService: HttpService
  ) {}

  async createCourseTitleService(anamnesisId: string): Promise<{ course: CourseTitle }> {
    const anamnesis = await this.anamnesisRepository.findOne(anamnesisId)

    // if (anamnesis.status === 'COMPLETED') {
    //   return null
    // }

    const language = await this.languagesRepository.getLanguageId(anamnesis.languageId)
    const tutor = await this.tutorsRepository.findOne(anamnesis.tutorId)
    const questions = await this.questionsRepository.getAnsweredQuestions(anamnesisId)

    await this.anamnesisRepository.update(anamnesisId, { status: 'COMPLETED' })

    try {
      if (anamnesis.title) {
        const questionData = await this.questionsRepository
          .getQuestionById(anamnesis.title)
          .then((response) => {
            return {
              choiceTitle: response.choices.find((question) => question.chosen === true),
              questionTitleSkipped: response.skipped
            }
          })

        const choicePromise = await this.questionsRepository
          .getQuestionById(anamnesis.promise)
          .then((response) => {
            return response.choices.find((question) => question.chosen === true)
          })

        if (questionData.questionTitleSkipped === false && questionData.choiceTitle) {
          const aiCourse = await this.coursesAiService.createExpertTitle(
            anamnesis,
            language.languageDescription,
            tutor,
            questions,
            questionData.choiceTitle.choiceText
          )
          //curso expert
          const newCourse = await this.coursesRepository.createCourse(
            anamnesisId,
            aiCourse,
            anamnesis.tutorId,
            language.tld,
            false,
            choicePromise.choiceText
          )

          return newCourse
        }
      } else {
        const aiCourse = await this.coursesAiService.createTitle(
          anamnesis,
          language.languageDescription,
          tutor,
          questions
        )

        // curso para alunos
        const newCourse = await this.coursesRepository.createCourse(
          anamnesisId,
          aiCourse,
          anamnesis.tutorId,
          language.tld,
          false,
          ''
        )

        await this.coursesAiService
          .createPromise(anamnesis, language.languageDescription, tutor, questions, aiCourse.title)
          .then((data) =>
            axios
              .patch(`${process.env.COURSE_API_URL}/courses/${newCourse.course.id}`, {
                promise: data.promise
              })
              .then((res) => res.data.course.promise)
          )

        return newCourse
      }
    } catch (error) {
      console.error(error)
      throw new Error(error.message)
    }
  }

  public async getClassContent(id: string): Promise<any> {
    try {
      const classContent = await this.classGenericService(
        `${process.env.COURSE_API_URL}/classes/${id}`
      )
      if (!classContent.class) throw new NotFoundException('Class not found')

      const { module } = await this.classGenericService(
        `${process.env.COURSE_API_URL}/modules/${classContent.class.module_id}`
      )

      const { course } = await this.classGenericService(
        `${process.env.COURSE_API_URL}/courses/${module.course_id}`
      )

      const { classes } = await this.classGenericService(
        `${process.env.COURSE_API_URL}/modules/${classContent.class.module_id}/classes`
      )

      delete classContent.class.module_id

      const previous = classes.find((cls) => cls.order === classContent.class.order - 1)

      const next = classes.find((cls) => cls.order === classContent.class.order + 1)

      classContent.class.quizzes.map((quizz) => {
        quizz.options = [quizz.option1, quizz.option2, quizz.option3, quizz.option4]
        delete quizz.option1, delete quizz.option2, delete quizz.option3, delete quizz.option4
      })
      const fullContent = {
        ...classContent.class,
        total: classes.length,

        module: { id: module.id, title: module.title },
        course: { id: course.id, title: course.title },
        hasNextClass: next ? true : false,
        nextClass: next ? { id: next.id, title: next.title } : null,
        hasPreviousClass: previous ? true : false,
        previousClass: previous ? { id: previous.id, title: previous.title } : null
      }
      return fullContent
    } catch (error) {
      throw new BadRequestException(error.message)
    }
  }

  public async getClassRoomService(id: string): Promise<any> {
    try {
      const course = await this.classGenericService(`${process.env.COURSE_API_URL}/courses/${id}`)

      const module = await this.classGenericService(
        `${process.env.COURSE_API_URL}/courses/${course.course.id}/modules`
      )

      const embeddedModule = await module.modules.map(async (module) => {
        await this.classGenericService(
          `${process.env.COURSE_API_URL}/modules/${module.id}/classes`
        ).then((data) => (module.classes = data.classes))
      })
      await Promise.all(embeddedModule)
      course.course.modules = module.modules
      return course
    } catch (error) {
      throw new BadRequestException(error.message)
    }
  }

  private async classGenericService(url: string) {
    return await firstValueFrom(
      this.httpService
        .get(`${url}`, {
          headers: { 'Cache-Control': process.env.REDIS_CACHE }
        })
        .pipe(
          map(async (response) => {
            return await response.data
          })
        )
        .pipe(
          catchError((error: AxiosError) => {
            throw new BadRequestException(error.message)
          })
        )
    )
  }
}
