import { Injectable } from '@nestjs/common'
import { Choice, Question } from '@prisma/client'
import { SqsMessageHandler } from '@ssut/nestjs-sqs'
import * as AWS from 'aws-sdk'
import axios from 'axios'
import { CoursesAiService } from 'src/courses/courses-ai.service'
import { QuestionsService } from 'src/questions/questions.service'
import { AnamnesisRepository } from '../anamnesis/anamnesis.repository'
import { LanguagesRepository } from './../languages/language.repository'
import { QuestionsRepository } from './../questions/questions.repository'
import { TutorsRepository } from './../tutors/tutors.repository'
import { CoursesService } from 'src/courses/courses.service'

@Injectable()
export class ConsumerService {
  constructor(
    private readonly languagesRepository: LanguagesRepository,
    private readonly tutorsRepository: TutorsRepository,
    private readonly questionsService: QuestionsService,
    private readonly coursesAiService: CoursesAiService,
    private readonly anamnesisRepository: AnamnesisRepository,
    private readonly questionsRepository: QuestionsRepository,
    private readonly coursesService: CoursesService
  ) {}
  @SqsMessageHandler(process.env.AWS_QUEUE_NAME, false)
  async handleMessage(message: AWS.SQS.Message) {
    const { anamnesisId, courseId }: any = JSON.parse(message.Body) as {
      message: string
      date: string
    }

    if (anamnesisId) {
      const sqs = new AWS.SQS()
      await sqs
        .deleteMessage(
          {
            QueueUrl: process.env.AWS_QUEUE_URL,
            ReceiptHandle: message.ReceiptHandle
          },
          (error, data) => {
            if (error) {
              console.error(error)
            } else {
              console.log(data)
            }
          }
        )
        .promise()

      const anamnesis = await this.anamnesisRepository.findOne(anamnesisId)

      const language = await this.languagesRepository.getLanguageId(anamnesis.languageId)

      const tutor = await this.tutorsRepository.findOne(anamnesis.tutorId)

      const questions = await this.questionsRepository.getAnsweredQuestions(anamnesisId)

      const onelinedQuestions = questions.map((question: Question) => {
        return {
          question: question.stem,
          answers: question['choices'].map((choice: Choice) => choice.choiceText)
        }
      })

      let moduleInfo

      const {
        data: { course }
      } = await axios.get(`${process.env.COURSE_API_URL}/courses/anamnesis/${anamnesisId}`)

      //insert webhook

      const [, bonus, modules] = await Promise.all([
        this.coursesAiService
          .createCategory(
            anamnesis,
            language.languageDescription,
            tutor,
            onelinedQuestions,
            course.title
          )
          .then((data) =>
            axios
              .get(`${process.env.COURSE_API_URL}/courses/category/${data.category}`)
              .then(({ data }) =>
                axios.patch(`${process.env.COURSE_API_URL}/courses/${course.id}`, {
                  category_id: data.id
                })
              )
              .catch((err) => {
                console.error(err)
              })
          ),

        //aula bonus
        this.coursesAiService
          .createBonus(
            anamnesis,
            language.languageDescription,
            tutor,
            onelinedQuestions,
            course.title
          )
          .then((data) =>
            axios
              .patch(`${process.env.COURSE_API_URL}/courses/${course.id}`, {
                objection_title: data.bonusObjection,
                future_title: data.bonusFuture
              })
              .then((res) => res.data.course)
              .catch((err) => {
                console.error(err)
              })
          ),

        //modules
        (async () => {
          const data = await this.coursesAiService.createModule(
            anamnesis,
            language.languageDescription,
            tutor,
            onelinedQuestions,
            course.title
          )
          const modulesPromises = data.map(async (module) => {
            const res = await axios.post(
              `${process.env.COURSE_API_URL}/courses/${course.id}/modules`,
              {
                title: module.title,
                summary: module.benefit,
                benefit: module.benefit,
                order: module.order
              }
            )

            const classesPromises = module.classes.map(async (clas, index) => {
              const c = await axios.post(
                `${process.env.COURSE_API_URL}/courses/${course.id}/modules/${res.data.module.id}/classes`,
                {
                  title: clas,
                  content: '',
                  order: index + 1
                }
              )
              return c.data
            })

            return Promise.all(classesPromises)
          })

          return Promise.all(modulesPromises)
        })()
      ])

      //course update info
      await Promise.all([
        this.coursesAiService
          .createOtherData(
            anamnesis,
            language.languageDescription,
            tutor,
            onelinedQuestions,
            course.title,
            course.promise
          )
          .then((data) =>
            axios
              .patch(`${process.env.COURSE_API_URL}/courses/${course.id}`, {
                description: data.description,
                puv: data.puv,
                learnings: data.learn,
                is_for: data.is_for,
                is_not: data.is_not
              })
              .catch((err) => {
                console.error(err)
              })
          ),

        this.coursesAiService
          .createPreRequisites(
            anamnesis,
            language.languageDescription,
            tutor,
            onelinedQuestions,
            course.title,
            course.promise
          )
          .then((data) =>
            axios.patch(`${process.env.COURSE_API_URL}/courses/${course.id}`, {
              prerequisites: data.prerequisites
            })
          )
          .catch((err) => {
            console.error(err)
          })
      ])

      try {
        const {
          course: { modules: fetchedModules }
        } = await this.coursesService.getClassRoomService(course.id)
        moduleInfo = fetchedModules
      } catch (error) {
        console.error(error)
      }

      await Promise.all([
        //bonus content
        await this.coursesAiService
          .createClasses(
            anamnesis,
            language.languageDescription,
            tutor,
            onelinedQuestions,
            course.title,
            course.promise,
            { title: bonus.objectionTitle, hasNextClass: false },
            moduleInfo
          )
          .then((data) => {
            axios.patch(`${process.env.COURSE_API_URL}/courses/${course.id}`, {
              objection_content: data['class-content']
            })
          }),

        await this.coursesAiService
          .createClasses(
            anamnesis,
            language.languageDescription,
            tutor,
            onelinedQuestions,
            course.title,
            course.promise,
            { title: bonus.futureTitle, hasNextClass: false },
            moduleInfo
          )
          .then((data) =>
            axios.patch(`${process.env.COURSE_API_URL}/courses/${course.id}`, {
              future_content: data['class-content']
            })
          )
      ]).catch((error) => console.error(error))

      ////update tabela webhook courses
      for (const module of modules) {
        await Promise.all(
          module.map(async ({ class: classe }) => {
            try {
              const data = await this.coursesService.getClassContent(classe.id)

              const createdClassesData = await this.coursesAiService.createClasses(
                anamnesis,
                language.languageDescription,
                tutor,
                onelinedQuestions,
                course.title,
                course.promise,
                data,
                moduleInfo
              )

              await axios.patch(
                `${process.env.COURSE_API_URL}/courses/${course.id}/modules/moduleId/classes/${data.id}`,
                {
                  content: createdClassesData['class-content']
                }
              )
            } catch (error) {
              console.error(error)
              throw new Error(error.message)
            }
          })
        )
      }

      // // class info
      for (const module of modules) {
        await Promise.all(
          module.map(async ({ class: classe }) => {
            try {
              const data = await this.coursesService.getClassContent(classe.id)
              const updateClassesData = await this.coursesAiService.aditionalClasses(
                anamnesis,
                language.languageDescription,
                tutor,
                onelinedQuestions,
                course.title,
                course.promise,
                data
              )
              await axios.patch(
                `${process.env.COURSE_API_URL}/courses/${course.id}/modules/moduleId/classes/${data.id}`,
                {
                  example: updateClassesData.example,
                  wrapup: updateClassesData.wrapup,
                  lifewide: updateClassesData.lifewide
                }
              )
            } catch (error) {
              console.error(error)
              throw new Error(error.message)
            }
          })
        )
      }

      //quizz questions
      for (const module of modules) {
        await Promise.all(
          module.map(async ({ class: classe }) => {
            try {
              const data = await this.coursesService.getClassContent(classe.id)
              const createdQuizz = await this.coursesAiService.createQuizz(
                anamnesis,
                language.languageDescription,
                tutor,
                onelinedQuestions,
                course.title,
                course.promise,
                data
              )

              createdQuizz.map(async (quizz) => {
                try {
                  await axios.post(`${process.env.COURSE_API_URL}/courses/${classe.id}/quizz`, {
                    order: quizz.order,
                    question: quizz.question,
                    option1: quizz.answers[0],
                    option2: quizz.answers[1],
                    option3: quizz.answers[2],
                    option4: quizz.answers[3],
                    answer: quizz.correct
                  })
                } catch (error) {
                  console.error(error)
                  throw new Error(error.message)
                }
              })
            } catch (error) {
              console.error(error)
              throw new Error(error.message)
            }
          })
        )
      }
    }
    if (courseId) {
      const sqs = new AWS.SQS()
      await sqs
        .deleteMessage(
          {
            QueueUrl: process.env.AWS_QUEUE_URL,
            ReceiptHandle: message.ReceiptHandle
          },
          (error, data) => {
            if (error) {
              console.error(error)
            } else {
              console.log(data)
            }
          }
        )
        .promise()

      // const {
      //   data: { course }
      // } = await axios.get(`${process.env.COURSE_API_URL}/courses/${courseId}`)

      // const anamnesis = await this.anamnesisRepository.findOne(course.anamnesisId)

      // const language = await this.languagesRepository.getLanguageId(anamnesis.languageId)

      // const tutor = await this.tutorsRepository.findOne(course.professionalId)

      // const questions = await this.questionsRepository.getAnsweredQuestions(course.anamnesisId)

      // const onelinedQuestions = questions.map((question: Question) => {
      //   return {
      //     question: question.stem,
      //     answers: question['choices'].map((choice: Choice) => choice.choiceText)
      //   }
      // })

      // let moduleInfo

      // const {
      //   data: { modules }
      // } = await axios.get(`${process.env.COURSE_API_URL}/courses/${courseId}/modules/classes`)

      // try {
      //   const {
      //     course: { modules: fetchedModules }
      //   } = await this.coursesService.getClassRoomService(course.id)
      //   moduleInfo = fetchedModules
      // } catch (error) {
      //   console.error(error)
      // }

      // for (const module of modules) {
      //   await Promise.all(
      //     module.classes.map(async (classe) => {
      //       try {
      //         const data = await this.coursesService.getClassContent(classe.id)

      //         const createdClassesData = await this.coursesAiService.createClasses(
      //           anamnesis,
      //           language.languageDescription,
      //           tutor,
      //           onelinedQuestions,
      //           course.title,
      //           course.promise,
      //           data,
      //           moduleInfo
      //         )

      //         await axios.patch(
      //           `${process.env.COURSE_API_URL}/courses/${course.id}/modules/moduleId/classes/${data.id}`,
      //           {
      //             content: createdClassesData['class-content']
      //           }
      //         )
      //       } catch (error) {
      //         console.error(error)
      //         throw new Error(error.message)
      //       }
      //     })
      //   )
      // }

      // // // class info
      // for (const module of modules) {
      //   await Promise.all(
      //     module.classes.map(async (classe) => {
      //       try {
      //         const data = await this.coursesService.getClassContent(classe.id)
      //         const updateClassesData = await this.coursesAiService.aditionalClasses(
      //           anamnesis,
      //           language.languageDescription,
      //           tutor,
      //           onelinedQuestions,
      //           course.title,
      //           course.promise,
      //           data
      //         )
      //         await axios.patch(
      //           `${process.env.COURSE_API_URL}/courses/${course.id}/modules/moduleId/classes/${data.id}`,
      //           {
      //             example: updateClassesData.example,
      //             wrapup: updateClassesData.wrapup,
      //             lifewide: updateClassesData.lifewide
      //           }
      //         )
      //       } catch (error) {
      //         console.error(error)
      //         throw new Error(error.message)
      //       }
      //     })
      //   )
      // }

      // //quizz questions
      // for (const module of modules) {
      //   await Promise.all(
      //     module.classes.map(async (classe) => {
      //       try {
      //         const data = await this.coursesService.getClassContent(classe.id)
      //         const createdQuizz = await this.coursesAiService.createQuizz(
      //           anamnesis,
      //           language.languageDescription,
      //           tutor,
      //           onelinedQuestions,
      //           course.title,
      //           course.promise,
      //           data
      //         )

      //         createdQuizz.map(async (quizz) => {
      //           try {
      //             await axios.post(`${process.env.COURSE_API_URL}/courses/${classe.id}/quizz`, {
      //               order: quizz.order,
      //               question: quizz.question,
      //               option1: quizz.answers[0],
      //               option2: quizz.answers[1],
      //               option3: quizz.answers[2],
      //               option4: quizz.answers[3],
      //               answer: quizz.correct
      //             })
      //           } catch (error) {
      //             console.error(error)
      //             throw new Error(error.message)
      //           }
      //         })
      //       } catch (error) {
      //         console.error(error)
      //         throw new Error(error.message)
      //       }
      //     })
      //   )
      // }
    }
  }
}
