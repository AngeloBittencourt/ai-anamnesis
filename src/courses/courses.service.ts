import { Injectable } from '@nestjs/common'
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
    private readonly questionsRepository: QuestionsRepository
  ) {}

  async createCurseTitleService(anamnesisId: string): Promise<{ course: CourseTitle }> {
    const anamnesis = await this.anamnesisRepository.findOne(anamnesisId)
    const language = await this.languagesRepository.getLanguageId(anamnesis.languageId)

    const tutor = await this.tutorsRepository.findOne(anamnesis.tutorId)

    const questions = await this.questionsRepository.getAnsweredQuestions(anamnesisId)

    try {
      if (anamnesis.title) {
        const questionTitle = await this.questionsRepository.getQuestionById(anamnesis.title)
        const choiceAnswer = questionTitle.choices.find((question) => question.chosen === true)
        if (questionTitle.skipped === false && choiceAnswer) {
          const aiCourse = await this.coursesAiService.createExpertTitle(
            anamnesis,
            language.languageDescription,
            tutor,
            questions,
            choiceAnswer.choiceText
          )
          //curso expert
          const newCourse = await this.coursesRepository.createCourse(
            anamnesisId,
            aiCourse,
            anamnesis.tutorId,
            language.tld,
            false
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
          false
        )

        return newCourse
      }
    } catch (error) {
      console.error(error)
      throw new Error(error.message)
    }
  }
}
