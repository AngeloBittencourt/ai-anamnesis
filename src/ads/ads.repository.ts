import { HttpService } from '@nestjs/axios'
import { BadRequestException, Injectable } from '@nestjs/common'
import { AxiosError } from 'axios'
import { firstValueFrom, map } from 'rxjs'

@Injectable()
export class AdsRepository {
  constructor(private readonly httpService: HttpService) {
    // initialize
  }

  public async createScriptRepository(courseId, script) {
    return await firstValueFrom(
      this.httpService
        .patch(`${process.env.COURSE_API_URL}/courses/ads/${courseId}`, {
          eventScript1: script['script-option-1'],
          eventScript2: script['script-option-2'],
          eventScript3: script['script-option-3'],
          eventScript4: script['script-option-4'],
          eventScript5: script['script-option-5'],
          eventScript6: script['script-option-6']
        })
        .pipe(
          map(async (response) => {
            return await response.data
          })
        )
    ).catch((error: AxiosError) => {
      console.error('axios error: ' + error.message)
      throw new BadRequestException(error.message)
    })
  }

  public async createArchetypeRepository(courseId, archetype) {
    return await firstValueFrom(
      this.httpService
        .patch(`${process.env.COURSE_API_URL}/courses/ads/${courseId}`, {
          archetype: archetype['chosen-archetype'],
          justification: archetype['justification']
        })
        .pipe(
          map(async (response) => {
            return await response.data
          })
        )
    ).catch((error: AxiosError) => {
      console.error('axios error: ' + error.message)
      throw new BadRequestException(error.message)
    })
  }

  public async createCalendarRepository(id, calendar) {
    const updateWeekPromises = calendar.map(async ({ week, themes }) => {
      const weekData = {
        week,
        ...themes.reduce((acc, theme, index) => ({ ...acc, [`theme${index + 1}`]: theme }), {})
      }

      try {
        const response = await firstValueFrom(
          this.httpService.post(
            `${process.env.COURSE_API_URL}/courses/ads/calendar/${id}`,
            weekData
          )
        )
        return response.data
      } catch (error) {
        console.error('axios error: ' + error.message)
        throw new BadRequestException(error.message)
      }
    })

    await Promise.all(updateWeekPromises)

    console.log(calendar)
  }
}
