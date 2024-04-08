import { Injectable } from '@nestjs/common'
import { Anamnesis, Choice, Question, Tutor } from '@prisma/client'
import { AiInterfaceService } from 'src/ai-interface/ai-interface.service'
import { GetPromptDto } from './../prompts/dto/get-prompt.dto'
import { IPromptField } from './../prompts/interfaces/prompt.interface'
import { PromptService } from './../prompts/prompt.service'
import {
  ClassAditionalDto,
  ClassQuizzDto,
  CourseBonusDto,
  CourseCategoryDto,
  CourseModuleDto,
  CourseOtherDataDto,
  CoursePrerequisiteDto,
  CoursePromiseDto,
  CourseTitleDto
} from './dto/course-ai.dto'

@Injectable()
export class CoursesAiService {
  constructor(
    private aiInterfaceService: AiInterfaceService,
    private readonly promptService: PromptService
  ) {}

  async createTitle(
    anamnesis: Anamnesis,
    language,
    tutor: Tutor,
    questions: Question[]
  ): Promise<CourseTitleDto> {
    const onelinedQuestions = questions.map((question: Question) => {
      return {
        question: question.stem,
        answers: question['choices'].map((choice: Choice) => choice.choiceText)
      }
    })

    const variables = `
      //variáveis
      {{user-problem}} = "${anamnesis.problem}"
      {{user-answers}} = '${JSON.stringify(onelinedQuestions)}'
      {{tutor-name}} = "${tutor.name}"
      {{tutor-gender}} = "${tutor.gender}"
      {{tutor-age}} = "${tutor.age}"
      {{tutor-profession}} =  "${tutor.job}"
      {{tutor-description}} = "${tutor.bio}"
      {{course-time}} = "${anamnesis.duration}"
      {{course-details}} = "${anamnesis.additionalInformation}"`

    const data: GetPromptDto = {
      routine: 'courses',
      method: 'createTitle'
    }
    const questionPrompt: IPromptField = await this.promptService.loadingPromptService(
      data,
      variables
    )

    const aiResponse = await this.aiInterfaceService.requestToAi(language, questionPrompt)
    const { course } = aiResponse.content

    return new CourseTitleDto(
      course['course-title'],
      course['course-seo-title'],
      course['course-seo-description'],
      course['course-seo-keywords'],
      course['course-seo-url']
    )
  }

  async createExpertTitle(
    anamnesis: Anamnesis,
    language,
    tutor: Tutor,
    questions: Question[],
    title: string
  ): Promise<CourseTitleDto> {
    const onelinedQuestions = questions.map((question: Question) => {
      return {
        question: question.stem,
        answers: question['choices'].map((choice: Choice) => choice.choiceText)
      }
    })

    const variables = `
      //variáveis
      {{user-problem}} = "${anamnesis.problem}"
      {{user-answers}} = '${JSON.stringify(onelinedQuestions)}'
      {{tutor-name}} = "${tutor.name}"
      {{tutor-gender}} = "${tutor.gender}"
      {{tutor-age}} = "${tutor.age}"
      {{tutor-profession}} =  "${tutor.job}"
      {{tutor-description}} = "${tutor.bio}"
      {{course-time}} = "${anamnesis.duration}"
      {{course-details}} = "${anamnesis.additionalInformation}"
      {{course-title}} = "${title}"`

    const data: GetPromptDto = {
      routine: 'courses',
      method: 'createExpertTitle'
    }
    const questionPrompt: IPromptField = await this.promptService.loadingPromptService(
      data,
      variables
    )

    const aiResponse = await this.aiInterfaceService.requestToAi(language, questionPrompt)
    const { course } = aiResponse.content

    return new CourseTitleDto(
      course['course-title'],
      course['course-seo-title'],
      course['course-seo-description'],
      course['course-seo-keywords'],
      course['course-seo-url']
    )
  }

  async createCategory(
    anamnesis: Anamnesis,
    language,
    tutor: Tutor,
    questions,
    title: string
  ): Promise<CourseCategoryDto> {
    const variables = `
      //variáveis
      {{user-problem}} = "${anamnesis.problem}"
      {{user-answers}} = '${JSON.stringify(questions)}'
      {{course-details}} = "${anamnesis.additionalInformation}"
      {{tutor-name}} = "${tutor.name}"
      {{tutor-gender}} = "${tutor.gender}"
      {{tutor-age}} = "${tutor.age}"
      {{tutor-profession}} =  "${tutor.job}"
      {{tutor-description}} = "${tutor.bio}"
      {{course-time}} = "${anamnesis.duration}"
      {{course-title}} = "${title}"`

    const data: GetPromptDto = {
      routine: 'courses',
      method: 'createCategory'
    }
    const questionPrompt: IPromptField = await this.promptService.loadingPromptService(
      data,
      variables
    )

    const aiResponse = await this.aiInterfaceService.requestToAi(language, questionPrompt)
    const { course } = aiResponse.content

    return new CourseCategoryDto(course['course-category'])
  }

  async createModule(
    anamnesis: Anamnesis,
    language,
    tutor: Tutor,
    questions,
    title: string
  ): Promise<CourseModuleDto[]> {
    const variables = `
      //variáveis
        {{user-problem}} = "${anamnesis.problem}"
        {{user-answers}} = "${JSON.stringify(questions)}"
        {{course-details}} = "${anamnesis.additionalInformation}"
        {{tutor-name}} = "${tutor.name}"
        {{tutor-gender}} = "${tutor.gender}"
        {{tutor-age}} = "${tutor.age}"
        {{tutor-profession}} =  "${tutor.job}"
        {{tutor-description}} = "${tutor.bio}"
        {{course-time}} = "${anamnesis.duration}"
        {{class-quantity}} = "${anamnesis.classes}"
        {{course-title}} = "${title}"`

    const data: GetPromptDto = {
      routine: 'courses',
      method: 'createModule'
    }
    const questionPrompt: IPromptField = await this.promptService.loadingPromptService(
      data,
      variables
    )

    const aiResponse = await this.aiInterfaceService.requestToAi(language, questionPrompt)
    return aiResponse.content.course.map(
      (module) =>
        new CourseModuleDto(
          +module['course-module-number'],
          module['course-module-title'],
          module['course-module-benefit'],
          module['course-class']
        )
    )
  }

  async createPromise(
    anamnesis: Anamnesis,
    language,
    tutor: Tutor,
    questions,
    title: string
  ): Promise<CoursePromiseDto> {
    const variables = `
      //variáveis
      {{user-problem}} = "${anamnesis.problem}"
      {{user-answers}} = "${JSON.stringify(questions)}"
      {{course-details}} = "${anamnesis.additionalInformation}"
      {{tutor-name}} = "${tutor.name}"
      {{tutor-gender}} = "${tutor.gender}"
      {{tutor-age}} = "${tutor.age}"
      {{tutor-profession}} =  "${tutor.job}"
      {{tutor-description}} = "${tutor.bio}"
      {{course-time}} = "${anamnesis.duration}"
      {{course-title}} = "${title}"`

    const data: GetPromptDto = {
      routine: 'courses',
      method: 'createPromise'
    }
    const questionPrompt: IPromptField = await this.promptService.loadingPromptService(
      data,
      variables
    )

    const aiResponse = await this.aiInterfaceService.requestToAi(language, questionPrompt)
    const { course } = aiResponse.content

    return new CoursePromiseDto(course['course-promise'])
  }

  async createOtherData(
    anamnesis: Anamnesis,
    language,
    tutor: Tutor,
    questions,
    title: string,
    promise: string
  ): Promise<CourseOtherDataDto> {
    const variables = `
      //variáveis
      {{user-problem}} = "${anamnesis.problem}"
      {{user-answers}} = '${JSON.stringify(questions)}'
      {{course-details}} = "${anamnesis.additionalInformation}"
      {{tutor-name}} = "${tutor.name}"
      {{tutor-gender}} = "${tutor.gender}"
      {{tutor-age}} = "${tutor.age}"
      {{tutor-profession}} =  "${tutor.job}"
      {{tutor-description}} = "${tutor.bio}"
      {{course-time}} = "${anamnesis.duration}"
      {{course-title}} = "${title}"
      {{course-promise}} = "${promise}"`

    const data: GetPromptDto = {
      routine: 'courses',
      method: 'createOtherData'
    }
    const questionPrompt: IPromptField = await this.promptService.loadingPromptService(
      data,
      variables
    )

    const aiResponse = await this.aiInterfaceService.requestToAi(language, questionPrompt)
    const { course } = aiResponse.content

    return new CourseOtherDataDto(
      course['course-description'],
      course['course-learn'],
      course['course-puv'],
      course['course-is-for'],
      course['course-is-not']
    )
  }

  async createPreRequisites(
    anamnesis: Anamnesis,
    language,
    tutor: Tutor,
    questions,
    title: string,
    promise: string
  ): Promise<CoursePrerequisiteDto> {
    const variables = `
      //variáveis
      {{user-problem}} = "${anamnesis.problem}"
      {{user-answers}} = '${JSON.stringify(questions)}'
      {{course-details}} = "${anamnesis.additionalInformation}"
      {{tutor-name}} = "${tutor.name}"
      {{tutor-gender}} = "${tutor.gender}"
      {{tutor-age}} = "${tutor.age}"
      {{tutor-profession}} =  "${tutor.job}"
      {{tutor-description}} = "${tutor.bio}"
      {{course-time}} = "${anamnesis.duration}"
      {{course-title}} = "${title}"
      {{course-promise}} = "${promise}"`

    const data: GetPromptDto = {
      routine: 'courses',
      method: 'createPreRequisites'
    }
    const questionPrompt: IPromptField = await this.promptService.loadingPromptService(
      data,
      variables
    )

    const aiResponse = await this.aiInterfaceService.requestToAi(language, questionPrompt)

    const { course } = aiResponse.content
    return new CoursePrerequisiteDto(course['course-prerequisites'])
  }

  async createClasses(
    anamnesis: Anamnesis,
    language,
    tutor: Tutor,
    questions,
    title: string,
    promise: string,
    classe,
    modules
  ) {
    interface Classes {
      title: string
    }
    interface Module {
      title: string
      order: number
      classes: Classes[]
    }

    const onelinedModules = modules.map((module: Module) => {
      return {
        moduleOrder: module.order,
        moduleTitle: module.title,
        moduleClasses: module.classes.map((c) => c.title)
      }
    })

    const variables = `
      //variáveis
      {{user-problem}} = "${anamnesis.problem}"
      {{user-answers}} = '${JSON.stringify(questions)}'
      {{course-details}} = "${anamnesis.additionalInformation}"
      {{tutor-name}} = "${tutor.name}"
      {{tutor-gender}} = "${tutor.gender}"
      {{tutor-age}} = "${tutor.age}"
      {{tutor-profession}} =  "${tutor.job}"
      {{tutor-description}} = "${tutor.bio}"
      {{course-time}} = "${anamnesis.duration}"
      {{course-title}} = "${title}"
      {{course-promise}} = "${promise}"
      {{course-module}} = "${classe.module ? classe.module.title : title}"
      {{course-class}} = "${classe.title}"
      {{course-next-class}} = "${classe.hasNextClass ? classe.nextClass.title : title}"`

    const data: GetPromptDto = {
      routine: 'courses',
      method: 'createClasses'
    }
    const prompt: IPromptField = await this.promptService.loadingPromptService(data, variables)

    const questionPrompt: IPromptField = {
      setup: `${prompt.setup}
        ${onelinedModules.map((module) => {
          return `No módulo ${module.moduleOrder} que o título é ${module.moduleTitle}, temos as seguintes aulas ${module.moduleClasses} \n`
        })}`,
      request: `${prompt.request}
        ${
          classe.hasNextClass
            ? ` Ao final faça menção sobre a próxima aula {{course-next-class}}.`
            : ''
        }
        Verifique se o texto está bem estruturado e fácil de ler, com frases curtas e parágrafos claros.
        Responda apenas em texto, não crie topicos.`
    }
    const aiResponse = await this.aiInterfaceService.requestToAi(language, questionPrompt)

    return aiResponse.content
  }

  async aditionalClasses(
    anamnesis: Anamnesis,
    language,
    tutor: Tutor,
    questions,
    title: string,
    promise: string,
    classe
  ): Promise<ClassAditionalDto> {
    const variables = `
      //variáveis
      {{user-problem}} = "${anamnesis.problem}"
      {{user-answers}} = '${JSON.stringify(questions)}'
      {{course-details}} = "${anamnesis.additionalInformation}"
      {{tutor-name}} = "${tutor.name}"
      {{tutor-gender}} = "${tutor.gender}"
      {{tutor-age}} = "${tutor.age}"
      {{tutor-profession}} =  "${tutor.job}"
      {{tutor-description}} = "${tutor.bio}"
      {{course-time}} = "${anamnesis.duration}"
      {{course-title}} = "${title}"
      {{course-promise}} = "${promise}"
      {{course-module}} = "${classe.module.title}"
      {{course-class}} = "${classe.title}"`

    const data: GetPromptDto = {
      routine: 'courses',
      method: 'aditionalClasses'
    }
    const questionPrompt: IPromptField = await this.promptService.loadingPromptService(
      data,
      variables
    )

    const aiResponse = await this.aiInterfaceService.requestToAi(language, questionPrompt)

    const classes = aiResponse.content
    return new ClassAditionalDto(
      classes['class-example'],
      classes['class-wrapup'],
      classes['class-lifewide']
    )
  }

  async createBonus(
    anamnesis: Anamnesis,
    language,
    tutor: Tutor,
    questions,
    title: string
  ): Promise<CourseBonusDto> {
    const variables = `
      //variáveis
      {{user-problem}} = "${anamnesis.problem}"
      {{user-answers}} = '${JSON.stringify(questions)}'
      {{course-details}} = "${anamnesis.additionalInformation}"
      {{tutor-name}} = "${tutor.name}"
      {{tutor-gender}} = "${tutor.gender}"
      {{tutor-age}} = "${tutor.age}"
      {{tutor-profession}} =  "${tutor.job}"
      {{tutor-description}} = "${tutor.bio}"
      {{course-time}} = "${anamnesis.duration}"
      {{course-title}} = "${title}"`

    const data: GetPromptDto = {
      routine: 'courses',
      method: 'createBonus'
    }
    const questionPrompt: IPromptField = await this.promptService.loadingPromptService(
      data,
      variables
    )

    const aiResponse = await this.aiInterfaceService.requestToAi(language, questionPrompt)
    const { course } = aiResponse.content

    return new CourseBonusDto(course['course-bonus-objection'], course['course-bonus-future'])
  }

  async createQuizz(
    anamnesis: Anamnesis,
    language,
    tutor: Tutor,
    questions,
    title: string,
    promise: string,
    classe
  ): Promise<ClassQuizzDto[]> {
    const variables = `
      //variáveis
      {{user-problem}} = "${anamnesis.problem}"
      {{user-answers}} = '${JSON.stringify(questions)}'
      {{course-details}} = "${anamnesis.additionalInformation}"
      {{tutor-name}} = "${tutor.name}"
      {{tutor-gender}} = "${tutor.gender}"
      {{tutor-age}} = "${tutor.age}"
      {{tutor-profession}} =  "${tutor.job}"
      {{tutor-description}} = "${tutor.bio}"
      {{course-time}} = "${anamnesis.duration}"
      {{course-title}} = "${title}"
      {{course-promise}} = "${promise}"
      {{course-module}} = "${classe.module.title || ' '}"
      {{course-class}} = "${classe.title}"`

    const data: GetPromptDto = {
      routine: 'courses',
      method: 'createQuizz'
    }
    const questionPrompt: IPromptField = await this.promptService.loadingPromptService(
      data,
      variables
    )

    const aiResponse = await this.aiInterfaceService.requestToAi(language, questionPrompt)

    return aiResponse.content.course.map(
      (quizz) =>
        new ClassQuizzDto(
          +quizz['question-order-number'],
          quizz['question-title'],
          quizz['question-options'],
          quizz['correct-answer']
        )
    )
  }
}
