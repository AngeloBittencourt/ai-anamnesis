import { Injectable } from '@nestjs/common'
import { Anamnesis, Choice, Question, Tutor } from '@prisma/client'
import { AiInterfaceService } from 'src/ai-interface/ai-interface.service'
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
  constructor(private aiInterfaceService: AiInterfaceService) {}

  async createTitle(anamnesis: Anamnesis, language, tutor: Tutor, questions: Question[]) {
    const onelinedQuestions = questions.map((question: Question) => {
      return {
        question: question.stem,
        answers: question['choices'].map((choice: Choice) => choice.choiceText)
      }
    })

    const questionPrompt = {
      setup: `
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
        
        //json
        Retorne em formato JSON válido seguindo o seguinte exemplo: { "course": {"course-title": "", "course-seo-title": "", "course-seo-description": "", "course-seo-keywords": [], "course-seo-url": ""}}.
        
        //contexto
        Entendendo que a pessoa indicou que tem esse problema: {{user-problem}} e já respondeu isso {{user-answers}} {{course-details}}.
        Considere que hipoteticamente você é uma pessoa com o nome: {{tutor-name}}, seu gênero é {{tutor-gender}}, sua idade {{tutor-age}}, é sua profissão é {{tutor-profession}} e suas especialidades: {{tutor-description}}.
        `,
      request: `
        //pedido
        Agora você vai criar um título para um curso livre. Nunca use o nome do tutor nesse título.
        Traga um título para um curso para resolver esse problema e com base nessas respostas. Esse título deve ser criativo e persuasivo para esse curso e deve estar ligado ao problema. A pessoa deve ficar interessada em ver o curso por esse título. No título não deve existir nenhuma referência a algo ilegal ou impróprio, também não deve usar o nome de uma marca ou ainda trazer alguma solução que dependa de uma gradução especifica. 
        Traga também esse mesmo título com limite de até 60 caracteres para meta title.
        Traga também uma descrição com foco em SEO com até 160 caracteres para meta description.
        Traga também 5 palavras-chave sobre o conteúdo do curso com foco em SEO para esse curso. Seja especifico nessas palavras-chave trazendo conteúdos do curso. Traga 3 palavras simples e outras 2 compostas. Não traga palavras ligadas o nível ou formato do curso.
        Traga também uma URL do curso, que seja boa para seo, utilizando somente os substantivos. Se o idioma do curso não for do alfabeto latino ou romano, deixar a url em inglês.
      `
    }
    const aiResponse = await this.aiInterfaceService.requestToAi(language, questionPrompt)

    console.log(aiResponse)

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
  ) {
    const onelinedQuestions = questions.map((question: Question) => {
      return {
        question: question.stem,
        answers: question['choices'].map((choice: Choice) => choice.choiceText)
      }
    })

    const questionPrompt = {
      setup: `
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
        {{course-title}} = "${title}"
        
        //json
        Retorne em formato JSON válido seguindo o seguinte exemplo: { "course": {"course-title": "", "course-seo-title": "", "course-seo-description": "", "course-seo-keywords": [], "course-seo-url": ""}}.
        
        //contexto
        Entendendo que a pessoa indicou que tem esse problema: {{user-problem}} e já respondeu isso {{user-answers}} {{course-details}}.
        Considere que hipoteticamente você é uma pessoa com o nome: {{tutor-name}}, seu gênero é {{tutor-gender}}, sua idade {{tutor-age}}, é sua profissão é {{tutor-profession}} e suas especialidades: {{tutor-description}}.
        `,
      request: `
        //pedido
        Sabendo que ele escolheu já esse título: {{course-title}}
        Traga também esse mesmo título, sem alterar, com limite de até 60 caracteres para meta title.
        Traga também uma descrição com foco em SEO com até 160 caracteres para meta description.
        Traga também 5 palavras-chave sobre o conteúdo do curso com foco em SEO para esse curso. Seja especifico nessas palavras-chave trazendo conteúdos do curso. Traga 3 palavras simples e outras 2 compostas. Não traga palavras ligadas o nível ou formato do curso.
        Traga também uma URL do curso, que seja boa para seo, utilizando somente os substantivos do título. Se o idioma do curso não for do alfabeto latino ou romano, deixar a url em inglês.
      `
    }
    const aiResponse = await this.aiInterfaceService.requestToAi(language, questionPrompt)

    console.log(aiResponse)

    const { course } = aiResponse.content

    return new CourseTitleDto(
      course['course-title'],
      course['course-seo-title'],
      course['course-seo-description'],
      course['course-seo-keywords'],
      course['course-seo-url']
    )
  }

  async createCategory(anamnesis: Anamnesis, language, tutor: Tutor, questions, title: string) {
    const questionPrompt = {
      setup: `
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
        
        //json
        Retorne em formato JSON válido seguindo o exemplo: {"course": { "course-category": "" }}

        //contexto
        Entendendo que a pessoa indicou que tem esse problema: {{user-problem}} e já respondeu isso {{user-answers}}.
        Considere que hipoteticamente você é uma pessoa com o nome: {{tutor-name}}, seu gênero é {{tutor-gender}}, sua idade {{tutor-age}}, é sua profissão é {{tutor-profession}} e suas especialidades: {{tutor-description}}.
        Entendendo que o nome do curso é esse: {{course-title}}.
      `,
      request: `
        //pedido
        Sabendo que temos essas categorias: 
        Conhecimento geral: cursos que cobrem assuntos variados, como história, geografia, artes, literatura, ciências, etc.
        Habilidades práticas: cursos que ajudam as pessoas a desenvolver habilidades práticas, como design, idiomas, negociação, pensamento crítico, comunicação, criatividade e inovação, liderança e gestão, etc.
        Profissional: cursos voltados para desenvolvimento de carreira, como finanças, gestão de negócios, recursos humanos, marketing, etc.
        Saúde e bem-estar: cursos que tratam de saúde física, mental e emocional, como medicina, nutrição, fisioterapia, psicologia e yoga, etc.
        Educação: cursos voltados para o ensino, como pedagogia, didática, tecnologia educacional, liderança escolar e ensino de idiomas, etc.
        Tecnologia: cursos sobre tecnologia, como informática, análise de dados, programação, inteligência artificial, internet das coisas, segurança cibernética, etc. 
        Qual destas categorias esse curso se encaixa?
        Na resposta traga somente a categoria.
      `
    }
    const aiResponse = await this.aiInterfaceService.requestToAi(language, questionPrompt)

    const { course } = aiResponse.content
    console.log(aiResponse.content)

    return new CourseCategoryDto(course['course-category'])
  }

  async createModule(anamnesis: Anamnesis, language, tutor: Tutor, questions, title: string) {
    const questionPrompt = {
      setup: `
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
        
        //json
        Retorne em formato JSON válido seguindo o seguinte exemplo: {"course": [{ "course-module-number": "", "course-module-title": "", "course-module-benefit": "", "course-class": [] }] }.

        //contexto
        Entendendo que a pessoa indicou que tem esse problema: {{user-problem}} e já respondeu isso {{user-answers}}.
        Considere que hipoteticamente você é uma pessoa com o nome: {{tutor-name}}, seu gênero é {{tutor-gender}}, sua idade {{tutor-age}}, é sua profissão é {{tutor-profession}} e suas especialidades: {{tutor-description}}.
        Entendendo que o nome do curso é esse: {{course-title}}.
      `,
      request: `
        //pedido
        Preciso que você formule a ementa de um curso de {{course-time}} módulos. Para cada módulo explique qual o beneficio de aprender esse módulo e que dor ele resolve.
        Para cada módulo, traga 2 aulas em um array simples. Retorne apenas o JSON, com o título de cada módulo e o array com os títulos das aulas.
      `
    }
    const aiResponse = await this.aiInterfaceService.requestToAi(language, questionPrompt)
    console.log(aiResponse.content)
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

  async createPromise(anamnesis: Anamnesis, language, tutor: Tutor, questions, title: string) {
    const questionPrompt = {
      setup: `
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
        
        //json
        Retorne em formato JSON válido seguindo o exemplo: {"course" {"course-promise": "" }}

        //contexto
        Entendendo que a pessoa indicou que tem esse problema: {{user-problem}} e já respondeu isso {{user-answers}}.
        Considere que hipoteticamente você é uma pessoa com o nome: {{tutor-name}}, seu gênero é {{tutor-gender}}, sua idade {{tutor-age}}, é sua profissão é {{tutor-profession}} e suas especialidades: {{tutor-description}}.
        Entendendo que o nome do curso é esse: {{course-title}}.
        Entendendo que é um curso de {{course-time}} módulos. 
      `,
      request: `
        //pedido
        Defina em uma promessa em uma frase que defina qual a principal transformação que seu conhecimento oferece de forma clara, objetiva e atrativa.
        Entendendo que essa promessa é o destino que os alunos precisam chegar quando consome o seu conteúdo. Onde a pessoa vai chegar se fizer esse curso. Deve ser um destino e precisa ser simples de entender e atrativa o suficiente pra que os alunos queiram fazer o curso. Deve ser uma promessa fácil de entender e memorizar facilmente. As pessoas têm que entender a promessa sem que você precise contextualizar o que ela significa, por isso tem que ser simples.
        Essa promessa deve ser persuasiva e atrativa. Na promessa não traga nada referente ao tutor.
        Pra finalizar, é válido que sua promessa possa ser medida ou mensurada, uma promessa que não estabelece formar de saber se foi cumprida acaba perdendo força.
        Agora defina em uma promessa em uma frase que defina qual a principal transformação que seu conhecimento oferece de forma clara, objetiva e atrativa.
      `
    }
    const aiResponse = await this.aiInterfaceService.requestToAi(language, questionPrompt)

    console.log(aiResponse.content)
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
  ) {
    const questionPrompt = {
      setup: `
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
        
        //json
        Retorne em formato JSON válido seguindo o seguinte exemplo: {"course": { "course-description": "", "course-learn": "", "course-puv": "", "course-is-for": "", "course-is-not": ""} }.

        //contexto
        Entendendo que a pessoa indicou que tem esse problema: {{user-problem}} e já respondeu isso {{user-answers}}.
        Considere que hipoteticamente você é uma pessoa com o nome: {{tutor-name}}, seu gênero é {{tutor-gender}}, sua idade {{tutor-age}}, é sua profissão é {{tutor-profession}} e suas especialidades: {{tutor-description}}.
        Entendendo que o nome do curso é esse: {{course-title}}.
        Entendendo que é um curso de {{course-time}} módulos. 
        Entendendo que a promessa do curso é {{course-promise}}.
      `,
      request: `
        //pedido
        Traga essas respostas no JSON sem outras explicações.
        1. Escreva de forma reduzida uma descrição para o curso.
        2. Descreva o que a pessoa vai aprender no curso.
        3. Defina a proposição única de vendas deste curso, sem citar quem da aula, por que o curso é diferente de tudo o que existe no mercado. Explique por que alguém deveria comprar esse curso e não um similar.
        4. Como descreve o perfil das pessoas que precisam dos seus conhecimentos? 
        5. Descreva para quem não é esse curso de forma satírica. 
      `
    }
    const aiResponse = await this.aiInterfaceService.requestToAi(language, questionPrompt)
    console.log(aiResponse.content)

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
  ) {
    const questionPrompt = {
      setup: `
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
        
        //json
        Retorne em formato JSON válido seguindo o exemplo: {"course": { "course-prerequisites": "" }}.

        //contexto
        Entendendo que a pessoa indicou que tem esse problema: {{user-problem}} e já respondeu isso {{user-answers}}.
        Considere que hipoteticamente você é uma pessoa com o nome: {{tutor-name}}, seu gênero é {{tutor-gender}}, sua idade {{tutor-age}}, é sua profissão é {{tutor-profession}} e suas especialidades: {{tutor-description}}.
        Entendendo que o nome do curso é esse: {{course-title}}.
        Entendendo que é um curso de {{course-time}} módulos. 
        Entendendo que a promessa do curso é {{course-promise}}. 
      `,
      request: `
        //pedido
        Preciso que responda apenas se existem pre-requisitos para esse curso em uma frase curta.
        É um curso livre. Ao trazer esses pré-requisitos explique se acha que precisa de uma graduação especifica para isso.
        Informe também se é importante que a pessoa tenha algum conhecimento prévio para fazer esse curso.
        Se achar que ele é exclusivo para profissionais de uma área, indicar que estar cursando essa formação é um pré-requisito.
        Não trazer nenhuma informação sobre o tutor. Se for necessário, continue na mesma frase explicando que tipo de profissional é indicado para esse curso.
        Que é sempre recomendado procurar uma profissional com essa formação.
        Por fim, ainda na mesma frase, termine lembrando para pessoa que esse curso está sendo desenvolvido por uma inteligência artificial.
        E para finalizar, somente se parecer que é um curso para pessoas que tem mais de 13 anos, termine a frase com essa indicação.
        Traga apenas essa resposta sem mais explicações.
      `
    }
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

    const questionPrompt = {
      setup: `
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
        {{course-next-class}} = "${classe.hasNextClass ? classe.nextClass.title : title}"
        
        //json
        Retorne em formato JSON válido seguindo o exemplo: { "class-content": "" }
        O conteúdo de "class-content" tem que ser apenas texto

        //contexto
        Entendendo que a pessoa indicou que tem esse problema: {{user-problem}} e já respondeu isso {{user-answers}}.
        Considere que hipoteticamente você é uma pessoa com o nome: {{tutor-name}}, seu gênero é {{tutor-gender}}, sua idade {{tutor-age}}, é sua profissão é {{tutor-profession}} e suas especialidades: {{tutor-description}}.
        Entendendo que o nome do curso é esse: {{course-title}}.
        Entendendo que é um curso de {{course-time}} módulos. 
        Entendendo que a promessa do curso é {{course-promise}}.
        ${onelinedModules.map((module) => {
          return `No módulo ${module.moduleOrder} que o título é ${module.moduleTitle}, temos as seguintes aulas ${module.moduleClasses} \n`
        })}
      `,
      request: `  
        //pedido
        Crie um texto de no mínimo 500 palavras que explique em detalhes com conteúdo do: {{course-module}} , {{course-class}}. 
        Traga nesse texto todo o conteúdo da aula explicando todos os conceitos. Lembre-se esta aula após gravada deve ter no mínimo 500 palavras.
        ${
          classe.hasNextClass
            ? ` Ao final faça menção sobre a próxima aula {{course-next-class}}.`
            : ''
        }
        Verifique se o texto está bem estruturado e fácil de ler, com frases curtas e parágrafos claros.
        Responda apenas em texto, não crie topicos.
      `
    }
    const aiResponse = await this.aiInterfaceService.requestToAi(language, questionPrompt)
    console.log(aiResponse)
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
  ) {
    const questionPrompt = {
      setup: `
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
        {{course-class}} = "${classe.title}"
        
        //json
        Retorne em formato JSON válido seguindo o seguinte exemplo: { "class-example": "", "class-wrapup": "", "class-lifewide": ""}.

        //contexto
        Entendendo que a pessoa indicou que tem esse problema: {{user-problem}} e já respondeu isso {{user-answers}}.
        Considere que hipoteticamente você é uma pessoa com o nome: {{tutor-name}}, seu gênero é {{tutor-gender}}, sua idade {{tutor-age}}, é sua profissão é {{tutor-profession}} e suas especialidades: {{tutor-description}}.
        Entendendo que o nome do curso é esse: {{course-title}}.
        Entendendo que é um curso de {{course-time}} módulos. 
        Entendendo que a promessa do curso é {{course-promise}}.
      `,
      request: `
        //pedido
        Para esse módulo {{course-module}} e essa aula {{course-class}}.
        Traga exemplo possível de mercado para essa aula.
        Traga um wrap-up para esse aula.
        Traga uma proposta de prática imaginando a metodologia lifewide learning. Já traga como uma tarefa como se fosse o aluno já lendo o que deve fazer. 
        Lembrando que não precisa entregar, executar a tarefa só ajuda o aluno a melhorar o que aprendeu.
        Não crie novas chaves no objeto apenas retorne conforme o exmplo.
      `
    }
    const aiResponse = await this.aiInterfaceService.requestToAi(language, questionPrompt)

    const classes = aiResponse.content
    return new ClassAditionalDto(
      classes['class-example'],
      classes['class-wrapup'],
      classes['class-lifewide']
    )
  }

  async createBonus(anamnesis: Anamnesis, language, tutor: Tutor, questions, title: string) {
    const questionPrompt = {
      setup: `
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
        
        //json
        Retorne em formato JSON válido seguindo o seguinte exemplo: {"course": { "course-bonus-objection": "", "course-bonus-future": ""}}.

        //contexto
        Entendendo que a pessoa indicou que tem esse problema: {{user-problem}} e já respondeu isso {{user-answers}}.
        Considere que hipoteticamente você é uma pessoa com o nome: {{tutor-name}}, seu gênero é {{tutor-gender}}, sua idade {{tutor-age}}, é sua profissão é {{tutor-profession}} e suas especialidades: {{tutor-description}}.
        Entendendo que o nome do curso é esse: {{course-title}}.
      `,
      request: `
        //pedido
        Preciso que você formule o título de uma aula ou ferramenta bônus que mate uma objeção que poderia impedir uma pessoa de fazer o curso.
        E preciso que formule o título de outra aula ou ferramenta bônus que ajude a pessoa a resolver um problema futuro que ela possa vir a ter assim que passe a ter resultados relevantes com o conhecimento que o curso lhe dará. 
      `
    }
    const aiResponse = await this.aiInterfaceService.requestToAi(language, questionPrompt)
    console.log(aiResponse.content)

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
  ) {
    const questionPrompt = {
      setup: `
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
        {{course-class}} = "${classe.title}"
        
        //json
        Retorne em formato JSON válido seguindo o seguinte exemplo:  {"course": [{ "question-order-number": "", "question-title": "", "question-options": []}]}.

        //contexto
        Entendendo que a pessoa indicou que tem esse problema: {{user-problem}} e já respondeu isso {{user-answers}}.
        Considere que hipoteticamente você é uma pessoa com o nome: {{tutor-name}}, seu gênero é {{tutor-gender}}, sua idade {{tutor-age}}, é sua profissão é {{tutor-profession}} e suas especialidades: {{tutor-description}}.
        Entendendo que o nome do curso é esse: {{course-title}}.
        Entendendo que é um curso de {{course-time}} módulos. 
        Entendendo que a promessa do curso é {{course-promise}}.
      `,
      request: `
        //pedido
        Faça 3 perguntas para esse módulo  {{course-module}} e essa aula {{course-class}}.
        Para cada uma das 3 perguntas ofereça 4 opções de respostas de múltipla escolha em um array.
        Essas opções de respostas devem ser claras e especificas e definitivas para entendermos o problema real.
        Indique qual a resposta correta.
      `
    }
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
