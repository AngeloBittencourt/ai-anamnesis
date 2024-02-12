import { HttpService } from '@nestjs/axios'
import { Injectable } from '@nestjs/common'
import axios from 'axios'
import { CoursesRepository } from 'src/courses/courses.repository'
import { AnamnesisRepository } from '../anamnesis/anamnesis.repository'
import { LanguagesRepository } from '../languages/language.repository'
import { QuestionsRepository } from '../questions/questions.repository'
import { TutorsRepository } from '../tutors/tutors.repository'
import { AdsAiService } from './ads-ai.service'
import { AdsRepository } from './ads.repository'

@Injectable()
export class AdsService {
  constructor(
    private readonly adsAiService: AdsAiService,
    private readonly coursesRepository: CoursesRepository,
    private readonly languagesRepository: LanguagesRepository,
    private readonly tutorsRepository: TutorsRepository,
    private readonly anamnesisRepository: AnamnesisRepository,
    private readonly questionsRepository: QuestionsRepository,
    private readonly httpService: HttpService,
    private readonly adsRepository: AdsRepository
  ) {}

  private async getCommonInformation(courseId: string) {
    const {
      data: { course }
    } = await axios.get(`${process.env.COURSE_API_URL}/courses/${courseId}`)

    const anamnesis = await this.anamnesisRepository.findOne(course.anamnesisId)
    const language = await this.languagesRepository.getLanguageId(anamnesis.languageId)

    const tutor = await this.tutorsRepository.findOne(anamnesis.tutorId)

    const questions = await this.questionsRepository.getAnsweredQuestions(course.anamnesisId)

    return { anamnesis, language, tutor, questions, course }
  }

  public async getEventNamesService(courseId: string) {
    const data = await this.getCommonInformation(courseId)

    const eventNames = await this.adsAiService.createEventName(
      data.anamnesis,
      data.language,
      data.tutor,
      data.questions,
      data.course.promise
    )
    return eventNames
  }

  public async createEventContentService(courseId: string) {
    const data = await this.getCommonInformation(courseId)

    const eventScript = await this.adsAiService.createEventScript(
      data.anamnesis,
      data.language,
      data.tutor,
      data.questions,
      data.course.promise
    )

    await this.adsRepository.createScriptRepository(courseId, eventScript['event-scripts'])

    const eventArchetype = await this.adsAiService.createEventArchetype(
      data.anamnesis,
      data.language,
      data.tutor,
      data.questions,
      data.course.promise
    )

    await this.adsRepository.createArchetypeRepository(courseId, eventArchetype['event-archetype'])
  }

  public async createEventCalendarService(courseId: string) {
    const data = await this.getCommonInformation(courseId)

    const ads = (await axios.get(`${process.env.COURSE_API_URL}/courses/ads/${courseId}`)).data

    const eventCalendar = await this.adsAiService.createEventCalendar(
      data.anamnesis,
      data.language,
      data.tutor,
      data.questions,
      data.course.promise
    )

    await this.adsRepository.createCalendarRepository(ads.id, eventCalendar['content-schedule'])
  }
}
