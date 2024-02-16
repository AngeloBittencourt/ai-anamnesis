import { Injectable } from '@nestjs/common'
import { SqsService } from '@ssut/nestjs-sqs'
import axios, { AxiosError } from 'axios'

@Injectable()
export class MessageProducer {
  constructor(private readonly sqsService: SqsService) {}
  async sendMessage(body: any): Promise<void> {
    const message: any = JSON.stringify(body)
    try {
      await this.sqsService.send(process.env.AWS_QUEUE_NAME, {
        id: body.anamnesisId || body.courseId,
        body: message
      })
    } catch (error) {
      console.error('error in producing queue!', error)
      throw new Error(error.message)
    }
  }

  //insert course
  async insertCourse(courseId: string) {
    await axios
      .post(`${process.env.COURSE_API_URL}/courses/webhooks/course`, {
        courseId: courseId,
        status: 'IN_PROGRESS'
      })
      .catch((error: AxiosError) => {
        console.error('axios error: ' + error.message)
        return error.message
      })
  }

  //insert classe
  async insertClass(courseId: string) {
    await axios
      .post(`${process.env.COURSE_API_URL}/courses/webhooks/class`, {
        courseId: courseId,
        status: 'IN_PROGRESS'
      })
      .catch((error: AxiosError) => {
        console.error('axios error: ' + error.message)
        return error.message
      })
  }

  //update course
  async updateCourse(courseId: string) {
    await axios
      .patch(`${process.env.COURSE_API_URL}/courses/webhooks/course/${courseId}`, {
        status: 'COMPLETED'
      })
      .catch((error: AxiosError) => {
        console.error('axios error: ' + error.message)
        return error.message
      })
  }

  //update classe
  async updateClass(courseId: string) {
    await axios
      .patch(`${process.env.COURSE_API_URL}/courses/webhooks/class/${courseId}`, {
        status: 'COMPLETED'
      })
      .catch((error: AxiosError) => {
        console.error('axios error: ' + error.message)
        return error.message
      })
  }
}
