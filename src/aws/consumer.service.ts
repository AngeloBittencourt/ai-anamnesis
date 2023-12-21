import { TutorsRepository } from './../tutors/tutors.repository'
import { LanguagesRepository } from './../languages/language.repository'
import { QuestionsRepository } from './../questions/questions.repository'
import { Injectable } from '@nestjs/common'
import { Choice, Question } from '@prisma/client'
import { SqsMessageHandler } from '@ssut/nestjs-sqs'
import * as AWS from 'aws-sdk'
import axios from 'axios'
import { CoursesAiService } from 'src/courses/courses-ai.service'
import { QuestionsService } from 'src/questions/questions.service'
import { AnamnesisRepository } from '../anamnesis/anamnesis.repository'

@Injectable()
export class ConsumerService {
  constructor(
    private readonly languagesRepository: LanguagesRepository,
    private readonly tutorsRepository: TutorsRepository,
    private readonly questionsService: QuestionsService,
    private readonly coursesAiService: CoursesAiService,
    private readonly anamnesisRepository: AnamnesisRepository,
    private readonly questionsRepository: QuestionsRepository,
  ) {}
  @SqsMessageHandler(process.env.AWS_QUEUE_NAME, false)
  async handleMessage(message: AWS.SQS.Message) {
    const { anamnesisId }: any = JSON.parse(message.Body) as {
      message: string
      date: string
    }

    const anamnesis = await this.anamnesisRepository.findOne(anamnesisId)

    const sqs = new AWS.SQS()
    sqs.deleteMessage(
      {
        QueueUrl: process.env.AWS_QUEUE_URL,
        ReceiptHandle: message.ReceiptHandle,
      },
      (error, data) => {
        if (error) {
          console.log(error)
        } else {
          console.log(data)
        }
      },
    )

    const language = await this.languagesRepository.getLanguageId(anamnesis.languageId)

    const tutor = await this.tutorsRepository.findOne(anamnesis.tutorId)

    const questions = await this.questionsRepository.getAnsweredQuestions(anamnesisId)

    const onelinedQuestions = questions.map((question: Question) => {
      return {
        question: question.stem,
        answers: question['choices'].map((choice: Choice) => choice.choiceText),
      }
    })

    const {
      data: { course },
    } = await axios.get(`${process.env.COURSE_API_URL}/anamnesis/${anamnesisId}`)

    console.log(course)

    const [, bonus, modules, promise] = await Promise.all([
      this.coursesAiService
        .createCategory(
          anamnesis,
          language.languageDescription,
          tutor,
          onelinedQuestions,
          course.title,
        )
        .then((data) =>
          axios.get(`${process.env.COURSE_API_URL}/category/${data.category}`).then(({ data }) =>
            axios.patch(`${process.env.COURSE_API_URL}/${course.id}`, {
              category_id: data.id,
            }),
          ),
        ),

      //aula bonus
      this.coursesAiService
        .createBonus(
          anamnesis,
          language.languageDescription,
          tutor,
          onelinedQuestions,
          course.title,
        )
        .then((data) =>
          axios
            .patch(`${process.env.COURSE_API_URL}/${course.id}`, {
              objection_title: data.bonusObjection,
              future_title: data.bonusFuture,
            })
            .then((res) => res.data.course),
        ),

      //modules
      (async () => {
        const data = await this.coursesAiService.createModule(
          anamnesis,
          language.languageDescription,
          tutor,
          onelinedQuestions,
          course.title,
        )
        const modulesPromises = data.map(async (module) => {
          const res = await axios.post(`${process.env.COURSE_API_URL}/${course.id}/modules`, {
            title: module.title,
            summary: module.benefit,
            benefit: module.benefit,
            order: module.order,
          })

          const classesPromises = module.classes.map(async (clas, index) => {
            const c = await axios.post(
              `${process.env.COURSE_API_URL}/${course.id}/modules/${res.data.module.id}/classes`,
              {
                title: clas,
                content: '',
                order: index + 1,
              },
            )
            return c.data
          })

          return Promise.all(classesPromises)
        })

        return Promise.all(modulesPromises)
      })(),

      // course promise
      this.coursesAiService
        .createPromise(
          anamnesis,
          language.languageDescription,
          tutor,
          onelinedQuestions,
          course.title,
        )
        .then((data) =>
          axios
            .patch(`${process.env.COURSE_API_URL}/${course.id}`, {
              promise: data.promise,
            })
            .then((res) => res.data.course.promise),
        ),
    ])

    // const {
    //   data: {
    //     course: { modules: moduleInfo },
    //   },
    // } = await axios.get(`${process.env.BFF_URL}/classroom/${course.id}`)

    // console.log(moduleInfo)

    const moduleInfo = await axios.get(`${process.env.COURSE_API_URL}/courses/${course.id}/modules`)

    const embeddedModule = await moduleInfo.data.modules.map(async (module) => {
      await axios
        .get(`${process.env.COURSE_API_URL}/modules/${module.id}/classes`)
        .then((res) => (module.classes = res.data.classes))
    })
    await Promise.all(embeddedModule)

    console.log(embeddedModule)
    
    //course update info
    await Promise.all([
      this.coursesAiService
        .createOtherData(
          anamnesis,
          language.languageDescription,
          tutor,
          onelinedQuestions,
          course.title,
          promise,
        )
        .then((data) =>
          axios.patch(`${process.env.COURSE_API_URL}/${course.id}`, {
            description: data.description,
            puv: data.puv,
            learnings: data.learn,
            is_for: data.is_for,
            is_not: data.is_not,
          }),
        ),

      this.coursesAiService
        .createPreRequisites(
          anamnesis,
          language.languageDescription,
          tutor,
          onelinedQuestions,
          course.title,
          promise,
        )
        .then((data) =>
          axios.patch(`${process.env.COURSE_API_URL}/${course.id}`, {
            prerequisites: data.prerequisites,
          }),
        ),
    ]) 

    //bonus content
    try {
      await this.coursesAiService
        .createClasses(
          anamnesis,
          language.languageDescription,
          tutor,
          onelinedQuestions,
          course.title,
          promise,
          { title: bonus.objectionTitle, hasNextClass: false },
          embeddedModule,
        )
        .then((data) =>
          axios.patch(`${process.env.COURSE_API_URL}/${course.id}`, {
            objection_content: data['class-content'],
          }),
        )
    } catch (error) {
      console.log(error)
    }

    await this.coursesAiService
      .createClasses(
        anamnesis,
        language.languageDescription,
        tutor,
        onelinedQuestions,
        course.title,
        promise,
        { title: bonus.futureTitle, hasNextClass: false },
        embeddedModule,
      )
      .then((data) =>
        axios.patch(`${process.env.COURSE_API_URL}/${course.id}`, {
          future_content: data['class-content'],
        }),
      )

    // class content
    for (const module of modules) {
      await Promise.all(
        module.map(async ({ class: classe }) => {
          try {
            const { data } = await axios.get(`${process.env.BFF_URL}/classes/${classe.id}`)

            const createdClassesData = await this.coursesAiService.createClasses(
              anamnesis,
              language.languageDescription,
              tutor,
              onelinedQuestions,
              course.title,
              promise,
              data,
              embeddedModule,
            )

            await axios.patch(
              `${process.env.COURSE_API_URL}/${course.id}/modules/moduleId/classes/${data.id}`,
              {
                content: createdClassesData['class-content'],
              },
            )
          } catch (error) {
            console.log(error)
          }
        }),
      )
    }

    // // class info
    for (const module of modules) {
      await Promise.all(
        module.map(async ({ class: classe }) => {
          try {
            const { data } = await axios.get(`${process.env.BFF_URL}/classes/${classe.id}`)

            const updateClassesData = await this.coursesAiService.aditionalClasses(
              anamnesis,
              language.languageDescription,
              tutor,
              onelinedQuestions,
              course.title,
              promise,
              data,
            )
            await axios.patch(
              `${process.env.COURSE_API_URL}/${course.id}/modules/moduleId/classes/${data.id}`,
              {
                example: updateClassesData.example,
                wrapup: updateClassesData.wrapup,
                lifewide: updateClassesData.lifewide,
              },
            )
          } catch (error) {
            console.log(error)
          }
        }),
      )
    }

    //quizz questions
    for (const module of modules) {
      await Promise.all(
        module.map(async ({ class: classe }) => {
          try {
            const { data } = await axios.get(`${process.env.BFF_URL}/classes/${classe.id}`)

            const createdQuizz = await this.coursesAiService.createQuizz(
              anamnesis,
              language.languageDescription,
              tutor,
              onelinedQuestions,
              course.title,
              promise,
              data,
            )

            createdQuizz.map(async (quizz) => {
              console.log(quizz)
              try {
                await axios.post(`${process.env.COURSE_API_URL}/${classe.id}/quizz`, {
                  order: quizz.order,
                  question: quizz.question,
                  option1: quizz.answers[0],
                  option2: quizz.answers[1],
                  option3: quizz.answers[2],
                  option4: quizz.answers[3],
                  answer: quizz.correct,
                })
              } catch (error) {
                console.log(error)
              }
            })
          } catch (error) {
            console.log(error)
          }
        }),
      )
    }

    sqs.deleteMessage(
      {
        QueueUrl: process.env.AWS_QUEUE_URL,
        ReceiptHandle: message.ReceiptHandle,
      },
      (error, data) => {
        if (error) {
          console.log(error)
        } else {
          console.log(data)
        }
      },
    )
  }
}
