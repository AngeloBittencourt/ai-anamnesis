import { Injectable } from '@nestjs/common'
import { Choice, Question, Tutor } from '@prisma/client'
import { AiInterfaceService } from 'src/ai-interface/ai-interface.service'
import { QuestionAiDto } from './dto/question-ai.dto'

@Injectable()
export class QuestionsAiService {
  constructor(private aiInterfaceService: AiInterfaceService) {}

  async getFirstQuestion(language: string, problem: string): Promise<QuestionAiDto> {
    const questionPrompt = {
      setup: `
        //variáveis
        {{user-problem}} = "${problem}"
        
        //json
        Retorne o código em formato JSON válido utilizando o seguinte exemplo: { "question": { "details-question": "", "details-options":[]}}

        //contexto
        Entendendo que a pessoa indicou que tem esse problema para resolver: {{user-problem}}.
        Considere que hipoteticamente você é um professor que quer ajudar e está precisando de mais detalhes para entender melhor o problema apresentado.
      `,
      request: `
        //pedido
        Faça uma pergunta para que a pessoa seja mais especifica em relação ao tema apresentado que é {{user-problem}} de forma que possamos ajudar ela com com o conteúdo do curso.
        Estamos tentando entender o conteúdo que vai existir nesse curso que vai resolver o tema {{user-problem}}, pergunte coisas que vão ajudar a formatar o curso e criar conteúdo para essa pessoa como os obstáculos, a profissão de quem vai se beneficiar do curso, mercado de atuação, tipo de pessoas que podem se beneficiar deste curso, riscos e informações similares.
        Não pergunte nada sobre o formato do curso, estrutura do curso, restrições do aluno, disponibilidade do aluno, tempo de curso, suporte, profissional que pode ajudar, tempo que a pessoa vai precisar para estuda, tempo de dedicação do aluno ou investimento que a pessoa precisa fazer. 

        //complemento
        Não pergunte novamente por algo similar ou co-relacionado as perguntas anteriores, investigue outra informação com foco no problema.
        Lembre-se que está fazendo um curso personalizado e as perguntas são direcionadas a pessoa que está respondendo. 
        Para cada a perguntas ofereça opções de respostas de múltipla escolha em um array. Sempre sugira opções de resposta, não de como opção de resposta coisas como "não sei", "nenhuma das anteriores" ou "outros".
        Essas opções de respostas devem ser claras e especificas e definitivas para entendermos o problema real.
      `,
    }
    const aiResponse = await this.aiInterfaceService.requestToAi(language, questionPrompt)

    console.log(aiResponse)

    return new QuestionAiDto(
      aiResponse.content.question['details-question'],
      aiResponse.content.question['details-options'],
    )
  }

  async getQuestions(
    language: string,
    problem: string,
    questions: Question[],
    purpose: string,
    country: string,
  ): Promise<QuestionAiDto> {
    const baseQuestions = [
      {
        question: 'Qual é a principal razão que o inspirou a desenvolver este curso?',
        answer: purpose,
      },
      {
        question: 'Qual é o seu país?',
        answer: country,
      },
    ]
    const onelinedQuestions = questions.map((question: Question) => {
      return {
        question: question.stem,
      }
    })
    const questionPrompt = {
      setup: `
        //variáveis
        {{user-problem}} = "${problem}"
        {{questions-count}} = ${1}
        {{user-answers}} = '${JSON.stringify(onelinedQuestions)}'
        {{base-questions}} = '${JSON.stringify(baseQuestions)}'

        //json
        Retorne o código em formato JSON válido utilizando o seguinte exemplo: { "question": {"details-question": "", "details-options":[]}}

        //contexto
        Entendendo que a pessoa indicou que tem esse problema para resolver: {{user-problem}}.
        Considere que hipoteticamente você é um professor que quer ajudar e está precisando de mais detalhes para entender melhor o problema apresentado.
      `,
      request: `
        //pedido
        Faça uma pergunta para que a pessoa seja mais especifica em relação ao tema apresentado que é {{user-problem}} de forma que possamos ajudar ela com com o conteúdo do curso.
        Estamos tentando entender o conteúdo que vai existir nesse curso que vai resolver o tema {{user-problem}}, pergunte coisas que vão ajudar a formatar o curso e criar conteúdo para essa pessoa como os obstáculos, a profissão de quem vai se beneficiar do curso, mercado de atuação, tipo de pessoas que podem se beneficiar deste curso, riscos e informações similares.
        Não pergunte nada sobre o formato do curso, estrutura do curso, restrições do aluno, disponibilidade do aluno, tempo de curso, suporte, profissional que pode ajudar, tempo que a pessoa vai precisar para estuda, tempo de dedicação do aluno ou investimento que a pessoa precisa fazer. 

        //complemento
        Entendendo que a pessoa já respondeu isso {{user-answers}} {{base-questions}}.
        Não pergunte novamente por algo similar ou co-relacionado as perguntas anteriores, investigue outra informação com foco no problema.
        Lembre-se que está fazendo um curso personalizado e as perguntas são direcionadas a pessoa que está respondendo. 
        Para cada a perguntas ofereça opções de respostas de múltipla escolha em um array. Sempre sugira opções de resposta, não de como opção de resposta coisas como "não sei", "nenhuma das anteriores" ou "outros".
        Essas opções de respostas devem ser claras e especificas e definitivas para entendermos o problema real.
      `,
    }
    const aiResponse = await this.aiInterfaceService.requestToAi(language, questionPrompt)

    return new QuestionAiDto(
      aiResponse.content.question['details-question'],
      aiResponse.content.question['details-options'],
    )
  }

  async getExpertTopic(
    language: string,
    problem: string,
    purpose: string,
    country: string,
  ): Promise<QuestionAiDto> {
    const onelinedQuestions = [
      {
        question: 'Qual é a principal razão que o inspirou a desenvolver este curso?',
        answer:
          'Como especialista, expert, autoridade ou profissional no tema, desejo compartilhar meu conhecimento através deste curso',
      },
      {
        question: 'Qual é o seu país?',
        answer: country,
      },
    ]

    const questionPrompt = {
      setup: `
        //variáveis
        {{user-problem}} = "${problem}"
        {{user-answers}} = '${JSON.stringify(onelinedQuestions)}'
        {{questions-count}} = ${1}

        //json
        Retorne o código em formato JSON válido utilizando o seguinte exemplo: { "question": {"details-question": "", "details-options":[]}}

        //contexto
        Entendendo que a pessoa indicou que tem esse problema para resolver: {{user-problem}} e que vamos resolver através de um curso online.
        Considere que hipoteticamente você é um professor que quer ajudar e está precisando de mais detalhes para entender melhor o problema apresentado.
      `,
      request: `
      //pedido
      Faça uma pergunta para que a pessoa seja mais especifica em relação ao tema apresentado que é {{user-problem}} de forma que possamos ajudar ela com com o conteúdo do curso. A pergunta que gostaria de fazer agora é para investigar qual o principal tópico ou habilidade ele deseja ensinar nesse curso. 

      //complemento
      Entendendo que a pessoa já respondeu isso {{user-answers}}.
      Não pergunte novamente por algo similar ou co-relacionado as perguntas anteriores, investigue outra informação com foco no problema.
      Lembre-se que está fazendo um curso personalizado e as perguntas são direcionadas a pessoa que está respondendo. 
      Para cada a perguntas ofereça opções de respostas de múltipla escolha em um array. Sempre sugira opções de resposta, não de como opção de resposta coisas como "não sei", "nenhuma das anteriores" ou "outros".
      Essas opções de respostas devem ser claras e especificas e definitivas para entendermos o problema real.  
      `,
    }
    const aiResponse = await this.aiInterfaceService.requestToAi(language, questionPrompt)

    return new QuestionAiDto(
      aiResponse.content.question['details-question'],
      aiResponse.content.question['details-options'],
    )
  }

  async getExpertAudience(
    language: string,
    problem: string,
    questions: Question[],
    purpose: string,
    country: string,
  ): Promise<QuestionAiDto> {
    const baseQuestions = [
      {
        question: 'Qual é a principal razão que o inspirou a desenvolver este curso?',
        answer:
          'Como especialista, expert, autoridade ou profissional no tema, desejo compartilhar meu conhecimento através deste curso',
      },
      {
        question: 'Qual é o seu país?',
        answer: country,
      },
    ]
    const onelinedQuestions = questions.map((question: Question) => {
      return {
        question: question.stem,
      }
    })
    const questionPrompt = {
      setup: `
        //variáveis
        {{user-problem}} = "${problem}"
        {{questions-count}} = ${1}
        {{user-answers}} = '${JSON.stringify(onelinedQuestions)}'
        {{base-questions}} = '${JSON.stringify(baseQuestions)}'

        //json
        Retorne o código em formato JSON válido utilizando o seguinte exemplo: { "question": {"details-question": "", "details-options":[]}}

        //contexto
        Entendendo que a pessoa indicou que tem esse problema para resolver: {{user-problem}} e que vamos resolver através de um curso online.
        Considere que hipoteticamente você é um professor que quer ajudar e está precisando de mais detalhes para entender melhor o problema apresentado.
      `,
      request: `
        //pedido
        Faça uma pergunta para que a pessoa seja mais especifica em relação ao tema apresentado que é {{user-problem}} de forma que possamos ajudar ela com com o conteúdo do curso. A pergunta que gostaria de fazer agora é para investigar quem a pessoa que está respondendo considera ser o público-alvo ideal para o seu curso?

        //complemento
        Entendendo que a pessoa já respondeu isso {{user-answers}}.
        Não pergunte novamente por algo similar ou co-relacionado as perguntas anteriores, investigue outra informação com foco no problema.
        Lembre-se que está fazendo um curso personalizado e as perguntas são direcionadas a pessoa que está respondendo. 
        Para cada a perguntas ofereça opções de respostas de múltipla escolha em um array. Sempre sugira opções de resposta, não de como opção de resposta coisas como "não sei", "nenhuma das anteriores" ou "outros".
        Essas opções de respostas devem ser claras e especificas e definitivas para entendermos o problema real.
      `,
    }
    const aiResponse = await this.aiInterfaceService.requestToAi(language, questionPrompt)

    return new QuestionAiDto(
      aiResponse.content.question['details-question'],
      aiResponse.content.question['details-options'],
    )
  }

  async getExpertObjective(
    language: string,
    problem: string,
    questions: Question[],
    purpose: string,
    country: string,
  ): Promise<QuestionAiDto> {
    const baseQuestions = [
      {
        question: 'Qual é a principal razão que o inspirou a desenvolver este curso?',
        answer:
          'Como especialista, expert, autoridade ou profissional no tema, desejo compartilhar meu conhecimento através deste curso',
      },
      {
        question: 'Qual é o seu país?',
        answer: country,
      },
    ]

    const onelinedQuestions = questions.map((question: Question) => {
      return {
        question: question.stem,
      }
    })
    const questionPrompt = {
      setup: `
        //variáveis
        {{user-problem}} = "${problem}"
        {{questions-count}} = ${1}
        {{user-answers}} = '${JSON.stringify(onelinedQuestions)}'
        {{base-questions}} = '${JSON.stringify(baseQuestions)}'

        //json
        Retorne o código em formato JSON válido utilizando o seguinte exemplo: { "question": {"details-question": "", "details-options":[]}}

        //contexto
        Entendendo que a pessoa indicou que tem esse problema para resolver: {{user-problem}} e que vamos resolver através de um curso online.
        Considere que hipoteticamente você é um professor que quer ajudar e está precisando de mais detalhes para entender melhor o problema apresentado.
      `,
      request: `
        //pedido
        Faça uma pergunta para que a pessoa seja mais especifica em relação ao tema apresentado que é {{user-problem}} de forma que possamos ajudar ela com com o conteúdo do curso.
        A pergunta que gostaria de fazer agora é para investigar quais são os objetivos de aprendizagem específicos que você deseja que os alunos alcancem nesse curso.
        
        //complemento
        Entendendo que a pessoa já respondeu isso {{user-answers}}.
        Não pergunte novamente por algo similar ou co-relacionado as perguntas anteriores, investigue outra informação com foco no problema.
        Lembre-se que está fazendo um curso personalizado e as perguntas são direcionadas a pessoa que está respondendo. 
        Para cada a perguntas ofereça opções de respostas de múltipla escolha em um array. Sempre sugira opções de resposta, não de como opção de resposta coisas como "não sei", "nenhuma das anteriores" ou "outros".
        Essas opções de respostas devem ser claras e especificas e definitivas para entendermos o problema real. 
      `,
    }
    const aiResponse = await this.aiInterfaceService.requestToAi(language, questionPrompt)

    return new QuestionAiDto(
      aiResponse.content.question['details-question'],
      aiResponse.content.question['details-options'],
    )
  }

  async getStudentInfo(
    language: string,
    problem: string,
    purpose: string,
    country: string,
  ): Promise<QuestionAiDto> {
    const onelinedQuestions = [
      {
        question: 'Qual é a principal razão que o inspirou a desenvolver este curso?',
        answer: 'Sou professor de educação básica e estou criando este curso para meus alunos',
      },
      {
        question: 'Qual é o seu país?',
        answer: country,
      },
    ]

    const questionPrompt = {
      setup: `
        //variáveis
        {{user-problem}} = "${problem}"
        {{user-answers}} = '${JSON.stringify(onelinedQuestions)}'
        {{questions-count}} = ${1}

        //json
        Retorne o código em formato JSON válido utilizando o seguinte exemplo: { "question": {"details-question": "", "details-options":[]}}

        //contexto
        Entendendo que a pessoa indicou que tem esse problema para resolver: {{user-problem}} e que vamos resolver através de um curso online.
        Considere que hipoteticamente você é um professor que quer ajudar e está precisando de mais detalhes para entender melhor o problema apresentado.
      `,
      request: `
        //pedido
        Faça uma pergunta para que a pessoa seja mais especifica em relação ao tema apresentado que é {{user-problem}} de forma que possamos ajudar ela com com o conteúdo do curso.
        A pergunta que gostaria de fazer agora é para entender que ano o possível aluno deste professor está, então pode me dar uma lista única, sem subitens, com a estrutura da educação básica no país que ela respondeu, lista ano por ano, sem agrupar.
        
        //complemento
        Entendendo que a pessoa já respondeu isso {{user-answers}}.
        Não pergunte novamente por algo similar ou co-relacionado as perguntas anteriores, investigue outra informação com foco no problema.
        Lembre-se que está fazendo um curso personalizado e as perguntas são direcionadas a pessoa que está respondendo. 
        Para cada a perguntas ofereça opções de respostas de múltipla escolha em um array. Sempre sugira opções de resposta, não de como opção de resposta coisas como "não sei", "nenhuma das anteriores" ou "outros".
        Essas opções de respostas devem ser claras e especificas e definitivas para entendermos o problema real.  
      `,
    }
    const aiResponse = await this.aiInterfaceService.requestToAi(language, questionPrompt)

    return new QuestionAiDto(
      aiResponse.content.question['details-question'],
      aiResponse.content.question['details-options'],
    )
  }

  async investigationQuestion(
    language: string,
    problem: string,
    tutor: Tutor,
    questions: Question[],
  ): Promise<QuestionAiDto> {
    const onelinedQuestions = questions.map((question: Question) => {
      return {
        question: question.stem,
        answers: question['choices'].map((choice: Choice) => choice.choiceText),
      }
    })
    const questionPrompt = {
      setup: `
        //variáveis
        {{user-problem}} = "${problem}"
        {{user-answers}} = '${JSON.stringify(onelinedQuestions)}'
        {{tutor-name}} = ${tutor.name}"
        {{tutor-gender}} = ${tutor.gender}"
        {{tutor-age}} = ${tutor.age}"
        {{tutor-profession}} =  ${tutor.job}"
        {{tutor-description}} = ${tutor.bio}"
        
        //json
        Retorne o código em formato JSON válido utilizando o seguinte exemplo: { "question": {"tutor-question": "", "tutor-options":[]}}

        //contexto
        Entendendo que a pessoa indicou que tem esse problema: {{user_problem}} e já respondeu isso {{user_answers}}.
        Considere que hipoteticamente você é uma pessoa com o nome: {{tutor-name}}, seu gênero é {{tutor-gender}}, sua idade {{tutor-age}}, é sua profissão é {{tutor-profession}}, suas especialidades: {{tutor-description}} e você vai criar um curso.
      `,
      request: `
        //pedido
        Sabendo que vamos oferecer um curso online rápido para ela, formule uma pergunta para que a pessoa fosse mais especifica em relação ao problema apresentado de forma que possamos ajudar ela com uma solução. 
        
        //complemento
        Não pergunte novamente por algo similar ou co-relacionado as perguntas anteriores, investigue outra informação com foco no problema.
        Não pergunte nada sobre o curso: formato do curso, se é online ou presencial, estrutura do curso, design do curso, método de ensino, restrições do aluno, progresso dos alunos, disponibilidade do aluno, tempo de curso, suporte, tempo de dedicação do aluno ou investimento que a pessoa precisa fazer. 
        Não pergunte também sobre outras ferrametas que pode ensinar no curso. As perguntas devem ser só sobre o conteúdo do problema apresentado. 
        Só faça perguntas que ele deve saber antes de fazer o curso, não adianta perguntar coisas que ele só vai aprender de fazer o curso. Lembre-se que vai usar essas perguntas para depois criar o conteúdo para o curso. Evite usar jargões da área nas perguntas. Não faça perguntas com respostas de sim/não. 
        As perguntas sempre devem ser feitas em primeira pessoa, como se só a pessoa que estiver respondendo fosse ser o aluno.
        Para cada a perguntas ofereça opções de respostas de múltipla escolha em um array. Ofereça o número que achar adequado de possiveis respostas. 
        Sempre sugira opções de resposta, não de como opção de resposta coisas como "não sei", "nenhuma das anteriores" ou "outros".
        Essas opções de respostas devem ser claras e especificas e definitivas para entendermos o problema real. Só faça perguntas que devem mudar o conteúdo do curso.
      `,
    }
    const aiResponse = await this.aiInterfaceService.requestToAi(language, questionPrompt)

    return new QuestionAiDto(
      aiResponse.content.question['tutor-question'],
      aiResponse.content.question['tutor-options'],
    )
  }

  async getExpertInvestigation(
    language: string,
    problem: string,
    tutor: Tutor,
    questions: Question[],
  ) {
    const onelinedQuestions = questions.map((question: Question) => {
      return {
        question: question.stem,
        answers: question['choices'].map((choice: Choice) => choice.choiceText),
      }
    })

    const questionPrompt = {
      setup: `
        //variáveis
        {{user-problem}} = "${problem}"
        {{user-answers}} = '${JSON.stringify(onelinedQuestions)}'
        {{tutor-name}} = ${tutor.name}"
        {{tutor-gender}} = ${tutor.gender}"
        {{tutor-age}} = ${tutor.age}"
        {{tutor-profession}} =  ${tutor.job}"
        {{tutor-description}} = ${tutor.bio}"
        
        //json
        Retorne em formato JSON válido seguindo este exemplo: { "question": {"tutor-question": "", "tutor-options":[]}}

        //contexto
        Entendendo que a pessoa indicou que tem esse problema: {{user_problem}} e já respondeu isso {{user_answers}} e que vamos oferecer um curso online rápido para isso.
        Considere que hipoteticamente você é uma pessoa com o nome: {{tutor-name}}, seu gênero é {{tutor-gender}}, sua idade {{tutor-age}}, é sua profissão é {{tutor-profession}}, suas especialidades: {{tutor-description}} e você vai criar um curso.
      `,
      request: `
        //pedido
        Aja como a melhor empresa de etnografia e liste as 10 principais "dores percebidas" ou objeções, sejam eles Pessoais, Profissionais, Físicas, Emocionais ou de Relacionamento, enfrentadas pelo possível público alvo para quem estamos criando este curso.
        Essas 'dores' devem refletir os desafios, problemas, ou preocupações que eles acreditam ter e que os motivam a buscar uma solução como o meu curso. Por favor, forneça uma explicação breve para cada 'dor' listada, ajudando-me a entender como elas se encaixam no contexto e necessidades do meu público-alvo.
        
        //complemento
        Não pergunte novamente por algo similar ou co-relacionado as perguntas anteriores, investigue outra informação com foco no problema.
        Não pergunte nada sobre o curso: formato do curso, se é online ou presencial, estrutura do curso, design do curso, método de ensino, restrições do aluno, progresso dos alunos, disponibilidade do aluno, tempo de curso, suporte, tempo de dedicação do aluno ou investimento que a pessoa precisa fazer. 
        Não pergunte também sobre outras ferrametas que pode ensinar no curso. As perguntas devem ser só sobre o conteúdo do problema apresentado. 
        Só faça perguntas que ele deve saber antes de fazer o curso, não adianta perguntar coisas que ele só vai aprender de fazer o curso. Lembre-se que vai usar essas perguntas para depois criar o conteúdo para o curso. Evite usar jargões da área nas perguntas. Não faça perguntas com respostas de sim/não. 
        As perguntas sempre devem ser feitas em primeira pessoa, como se só a pessoa que estiver respondendo fosse ser o aluno.
        Ofereça 10 opções de respostas de múltipla escolha em um array. Sempre sugira opções de resposta, não de como opção de resposta coisas como "não sei", "nenhuma das anteriores" ou "outros".
        Essas opções de respostas devem ser claras e especificas e definitivas para entendermos o problema real. Só faça perguntas que devem mudar o conteúdo do curso.
      `,
    }
    const aiResponse = await this.aiInterfaceService.requestToAi(language, questionPrompt)

    return new QuestionAiDto(
      aiResponse.content.question['tutor-question'],
      aiResponse.content.question['tutor-options'],
    )
  }

  async getExpertInvestigationWishes(
    language: string,
    problem: string,
    tutor: Tutor,
    questions: Question[],
  ) {
    const onelinedQuestions = questions.map((question: Question) => {
      return {
        question: question.stem,
        answers: question['choices'].map((choice: Choice) => choice.choiceText),
      }
    })

    const questionPrompt = {
      setup: `
        //variáveis
        {{user-problem}} = "${problem}"
        {{user-answers}} = '${JSON.stringify(onelinedQuestions)}'
        {{tutor-name}} = ${tutor.name}"
        {{tutor-gender}} = ${tutor.gender}"
        {{tutor-age}} = ${tutor.age}"
        {{tutor-profession}} =  ${tutor.job}"
        {{tutor-description}} = ${tutor.bio}"
        
        //json
        Retorne em formato JSON válido seguindo este exemplo: { "question": {"tutor-question": "", "tutor-options":[]}}

        //contexto
        Entendendo que a pessoa indicou que tem esse problema: {{user_problem}} e já respondeu isso {{user_answers}} e que vamos oferecer um curso online rápido para isso.
        Considere que hipoteticamente você é uma pessoa com o nome: {{tutor-name}}, seu gênero é {{tutor-gender}}, sua idade {{tutor-age}}, é sua profissão é {{tutor-profession}}, suas especialidades: {{tutor-description}} e você vai criar um curso.
      `,
      request: `
        //pedido
        Aja como a melhor empresa de etnografia e liste os 10 principais desejos percebidos ou aspirações, sejam eles Pessoais, Profissionais, Físicas, Emocionais ou de Relacionamento, enfrentadas pelo possível público alvo para quem estamos criando este curso.
        Esses 'desejos' devem refletir o que os motivam a buscar uma solução como o meu curso.  Por favor, forneça uma explicação breve para cada 'desejo' listada, ajudando-me a entender como elas se encaixam no contexto e necessidades do meu público-alvo.
        
        //complemento
        Não pergunte novamente por algo similar ou co-relacionado as perguntas anteriores, investigue outra informação com foco no problema.
        Não pergunte nada sobre o curso: formato do curso, se é online ou presencial, estrutura do curso, design do curso, método de ensino, restrições do aluno, progresso dos alunos, disponibilidade do aluno, tempo de curso, suporte, tempo de dedicação do aluno ou investimento que a pessoa precisa fazer. 
        Não pergunte também sobre outras ferrametas que pode ensinar no curso. As perguntas devem ser só sobre o conteúdo do problema apresentado. 
        Só faça perguntas que ele deve saber antes de fazer o curso, não adianta perguntar coisas que ele só vai aprender de fazer o curso. Lembre-se que vai usar essas perguntas para depois criar o conteúdo para o curso. Evite usar jargões da área nas perguntas. Não faça perguntas com respostas de sim/não. 
        As perguntas sempre devem ser feitas em primeira pessoa, como se só a pessoa que estiver respondendo fosse ser o aluno.
        Ofereça 10 opções de respostas de múltipla escolha em um array. Sempre sugira opções de resposta, não de como opção de resposta coisas como "não sei", "nenhuma das anteriores" ou "outros".
        Essas opções de respostas devem ser claras e especificas e definitivas para entendermos o problema real. Só faça perguntas que devem mudar o conteúdo do curso.      
      `,
    }
    const aiResponse = await this.aiInterfaceService.requestToAi(language, questionPrompt)

    return new QuestionAiDto(
      aiResponse.content.question['tutor-question'],
      aiResponse.content.question['tutor-options'],
    )
  }

  async getExpertInvestigationObjection(
    language: string,
    problem: string,
    tutor: Tutor,
    questions: Question[],
  ) {
    const onelinedQuestions = questions.map((question: Question) => {
      return {
        question: question.stem,
        answers: question['choices'].map((choice: Choice) => choice.choiceText),
      }
    })

    const questionPrompt = {
      setup: `
        //variáveis
        {{user-problem}} = "${problem}"
        {{user-answers}} = '${JSON.stringify(onelinedQuestions)}'
        {{tutor-name}} = ${tutor.name}"
        {{tutor-gender}} = ${tutor.gender}"
        {{tutor-age}} = ${tutor.age}"
        {{tutor-profession}} =  ${tutor.job}"
        {{tutor-description}} = ${tutor.bio}"
        
        //json
        Retorne em formato JSON válido seguindo este exemplo: { "question": {"tutor-question": "", "tutor-options":[]}}

        //contexto
        Entendendo que a pessoa indicou que tem esse problema: {{user_problem}} e já respondeu isso {{user_answers}} e que vamos oferecer um curso online rápido para isso.
        Considere que hipoteticamente você é uma pessoa com o nome: {{tutor-name}}, seu gênero é {{tutor-gender}}, sua idade {{tutor-age}}, é sua profissão é {{tutor-profession}}, suas especialidades: {{tutor-description}} e você vai criar um curso.
      `,
      request: `
        //pedido
        Aja como a melhor empresa de etnografia e liste as 10 principais objeções ou crenças limitantes que possam impedir que o público alvo de comprar um curso online desenvolvido justamente para resolver o seu problema.
        Essas objeções podem estar relacionadas à promessa de transformação do curso, bem como a dúvidas ou receios pessoais, profissionais, físicos ou emocionais.
        Por favor, forneça uma explicação breve para cada 'objeção' ou crença limitante listada, ajudando-me a entender como elas se encaixam no contexto e necessidades do meu público-alvo.
        
        //complemento
        Não pergunte novamente por algo similar ou co-relacionado as perguntas anteriores, investigue outra informação com foco no problema.
        Não pergunte nada sobre o curso: formato do curso, se é online ou presencial, estrutura do curso, design do curso, método de ensino, restrições do aluno, progresso dos alunos, disponibilidade do aluno, tempo de curso, suporte, tempo de dedicação do aluno ou investimento que a pessoa precisa fazer. 
        Não pergunte também sobre outras ferrametas que pode ensinar no curso. As perguntas devem ser só sobre o conteúdo do problema apresentado. 
        Só faça perguntas que ele deve saber antes de fazer o curso, não adianta perguntar coisas que ele só vai aprender de fazer o curso. Lembre-se que vai usar essas perguntas para depois criar o conteúdo para o curso. Evite usar jargões da área nas perguntas. Não faça perguntas com respostas de sim/não. 
        As perguntas sempre devem ser feitas em primeira pessoa, como se só a pessoa que estiver respondendo fosse ser o aluno.
        Ofereça 10 opções de respostas de múltipla escolha em um array. Sempre sugira opções de resposta, não de como opção de resposta coisas como "não sei", "nenhuma das anteriores" ou "outros".
        Essas opções de respostas devem ser claras e especificas e definitivas para entendermos o problema real. Só faça perguntas que devem mudar o conteúdo do curso.
      `,
    }
    const aiResponse = await this.aiInterfaceService.requestToAi(language, questionPrompt)

    return new QuestionAiDto(
      aiResponse.content.question['tutor-question'],
      aiResponse.content.question['tutor-options'],
    )
  }

  async getExpertInvestigationAvatar(
    language: string,
    problem: string,
    tutor: Tutor,
    questions: Question[],
  ) {
    const onelinedQuestions = questions.map((question: Question) => {
      return {
        question: question.stem,
        answers: question['choices'].map((choice: Choice) => choice.choiceText),
      }
    })

    const questionPrompt = {
      setup: `
        //variáveis
        {{user-problem}} = "${problem}"
        {{user-answers}} = '${JSON.stringify(onelinedQuestions)}'
        {{tutor-name}} = ${tutor.name}"
        {{tutor-gender}} = ${tutor.gender}"
        {{tutor-age}} = ${tutor.age}"
        {{tutor-profession}} =  ${tutor.job}"
        {{tutor-description}} = ${tutor.bio}"
        
        //json
        Retorne em formato JSON válido seguindo este exemplo: { "question": {"tutor-question": "", "tutor-options":[]}}

        //contexto
        Entendendo que a pessoa indicou que tem esse problema: {{user_problem}} e já respondeu isso {{user_answers}} e que vamos oferecer um curso online rápido para isso.
        Considere que hipoteticamente você é uma pessoa com o nome: {{tutor-name}}, seu gênero é {{tutor-gender}}, sua idade {{tutor-age}}, é sua profissão é {{tutor-profession}}, suas especialidades: {{tutor-description}} e você vai criar um curso.
      `,
      request: `
        //pedido
        Baseado em todas as informações já respondidas gostaria que você me listasse em uma única frase um título de perfil que quem são as prováveis personas deste curso e as principais características destas personas
        
        //complemento
        Não pergunte novamente por algo similar ou co-relacionado as perguntas anteriores, investigue outra informação com foco no problema.
        Não pergunte nada sobre o curso: formato do curso, se é online ou presencial, estrutura do curso, design do curso, método de ensino, restrições do aluno, progresso dos alunos, disponibilidade do aluno, tempo de curso, suporte, tempo de dedicação do aluno ou investimento que a pessoa precisa fazer. 
        Não pergunte também sobre outras ferrametas que pode ensinar no curso. As perguntas devem ser só sobre o conteúdo do problema apresentado. 
        Só faça perguntas que ele deve saber antes de fazer o curso, não adianta perguntar coisas que ele só vai aprender de fazer o curso. Lembre-se que vai usar essas perguntas para depois criar o conteúdo para o curso. Evite usar jargões da área nas perguntas. Não faça perguntas com respostas de sim/não. 
        As perguntas sempre devem ser feitas em primeira pessoa, como se só a pessoa que estiver respondendo fosse ser o aluno.
        Ofereça 3 opções de respostas de múltipla escolha em um array. Sempre sugira opções de resposta, não de como opção de resposta coisas como "não sei", "nenhuma das anteriores" ou "outros".
        Essas opções de respostas devem ser claras e especificas e definitivas para entendermos o problema real. Só faça perguntas que devem mudar o conteúdo do curso.
      `,
    }
    const aiResponse = await this.aiInterfaceService.requestToAi(language, questionPrompt)

    return new QuestionAiDto(
      aiResponse.content.question['tutor-question'],
      aiResponse.content.question['tutor-options'],
    )
  }

  async getExpertInvestigationTitle(
    language: string,
    problem: string,
    tutor: Tutor,
    questions: Question[],
  ) {
    const onelinedQuestions = questions.map((question: Question) => {
      return {
        question: question.stem,
        answers: question['choices'].map((choice: Choice) => choice.choiceText),
      }
    })

    const questionPrompt = {
      setup: `
        //variáveis
        {{user-problem}} = "${problem}"
        {{user-answers}} = '${JSON.stringify(onelinedQuestions)}'
        {{tutor-name}} = ${tutor.name}"
        {{tutor-gender}} = ${tutor.gender}"
        {{tutor-age}} = ${tutor.age}"
        {{tutor-profession}} =  ${tutor.job}"
        {{tutor-description}} = ${tutor.bio}"
        
        //json
        Retorne em formato JSON válido seguindo este exemplo: { "question": {"tutor-question": "", "tutor-options":[]}}

        //contexto
        Entendendo que a pessoa indicou que tem esse problema: {{user_problem}} e já respondeu isso {{user_answers}} e que vamos oferecer um curso online rápido para isso.
        Considere que hipoteticamente você é uma pessoa com o nome: {{tutor-name}}, seu gênero é {{tutor-gender}}, sua idade {{tutor-age}}, é sua profissão é {{tutor-profession}}, suas especialidades: {{tutor-description}} e você vai criar um curso.
      `,
      request: `
        //pedido
        Formule uma pergunta que direcione a criação de cinco títulos atraentes e convincentes para um curso livre. Esta pergunta deve estimular a geração de títulos que sejam criativos e eficazes em atrair a atenção e despertar o interesse no curso. Os títulos sugeridos devem estar em sintonia com o tema central ou o problema que o curso se propõe a resolver. Certifique-se de que os títulos não incluam o nome do tutor, não façam alusões a conteúdos ilegais ou impróprios, não incorporem nomes de marcas registradas e não indiquem soluções que exijam uma graduação específica. Peça para ele escolher um dos títulos sugeridos.
        
        //complemento
        Não pergunte novamente por algo similar ou co-relacionado as perguntas anteriores, investigue outra informação com foco no problema.
        Não pergunte nada sobre o curso: formato do curso, se é online ou presencial, estrutura do curso, design do curso, método de ensino, restrições do aluno, progresso dos alunos, disponibilidade do aluno, tempo de curso, suporte, tempo de dedicação do aluno ou investimento que a pessoa precisa fazer. 
        Não pergunte também sobre outras ferrametas que pode ensinar no curso. As perguntas devem ser só sobre o conteúdo do problema apresentado. 
        Só faça perguntas que ele deve saber antes de fazer o curso, não adianta perguntar coisas que ele só vai aprender de fazer o curso. Lembre-se que vai usar essas perguntas para depois criar o conteúdo para o curso. Evite usar jargões da área nas perguntas. Não faça perguntas com respostas de sim/não. 
        As perguntas sempre devem ser feitas em primeira pessoa, como se só a pessoa que estiver respondendo fosse ser o aluno.
        Ofereça opções de respostas de múltipla escolha em um array. Sempre sugira opções de resposta, não de como opção de resposta coisas como "não sei", "nenhuma das anteriores" ou "outros".
        Essas opções de respostas devem ser claras e especificas e definitivas para entendermos o problema real. Só faça perguntas que devem mudar o conteúdo do curso.
      `,
    }
    const aiResponse = await this.aiInterfaceService.requestToAi(language, questionPrompt)

    return new QuestionAiDto(
      aiResponse.content.question['tutor-question'],
      aiResponse.content.question['tutor-options'],
    )
  }

  async getExpertInvestigationPromise(
    language: string,
    problem: string,
    tutor: Tutor,
    questions: Question[],
  ) {
    const onelinedQuestions = questions.map((question: Question) => {
      return {
        question: question.stem,
        answers: question['choices'].map((choice: Choice) => choice.choiceText),
      }
    })

    const questionPrompt = {
      setup: `
        //variáveis
        {{user-problem}} = "${problem}"
        {{user-answers}} = '${JSON.stringify(onelinedQuestions)}'
        {{tutor-name}} = ${tutor.name}"
        {{tutor-gender}} = ${tutor.gender}"
        {{tutor-age}} = ${tutor.age}"
        {{tutor-profession}} =  ${tutor.job}"
        {{tutor-description}} = ${tutor.bio}"
        
        //json
        Retorne em formato JSON válido seguindo este exemplo: { "question": {"tutor-question": "", "tutor-options":[]}}

        //contexto
        Entendendo que a pessoa indicou que tem esse problema: {{user_problem}} e já respondeu isso {{user_answers}} e que vamos oferecer um curso online rápido para isso.
        Considere que hipoteticamente você é uma pessoa com o nome: {{tutor-name}}, seu gênero é {{tutor-gender}}, sua idade {{tutor-age}}, é sua profissão é {{tutor-profession}}, suas especialidades: {{tutor-description}} e você vai criar um curso.
      `,
      request: `
        //pedido
        Formule uma pergunta específica que me ajude a definir a promessa central do curso, destacando a transformação que os alunos experimentarão. Com base nesta pergunta, desenvolva três frases distintas e persuasivas, cada uma apresentando uma promessa única para o curso. Estas promessas devem ser claras, atrativas e refletir diretamente a mudança significativa que os alunos obterão ao concluírem o curso. Cada promessa deve ser fácil de compreender e memorizar, além de suficientemente convincente para motivar os potenciais alunos a se inscreverem. As promessas devem ser completas em si mesmas, compreensíveis sem a necessidade de explicações adicionais, e preferencialmente mensuráveis para aumentar sua credibilidade. Lembre-se de não incluir referências ao tutor em nenhuma das promessas.
        
        //complemento
        Não pergunte novamente por algo similar ou co-relacionado as perguntas anteriores, investigue outra informação com foco no problema.
        Não pergunte nada sobre o curso: formato do curso, se é online ou presencial, estrutura do curso, design do curso, método de ensino, restrições do aluno, progresso dos alunos, disponibilidade do aluno, tempo de curso, suporte, tempo de dedicação do aluno ou investimento que a pessoa precisa fazer. 
        Não pergunte também sobre outras ferrametas que pode ensinar no curso. As perguntas devem ser só sobre o conteúdo do problema apresentado. 
        Só faça perguntas que ele deve saber antes de fazer o curso, não adianta perguntar coisas que ele só vai aprender de fazer o curso. Lembre-se que vai usar essas perguntas para depois criar o conteúdo para o curso. Evite usar jargões da área nas perguntas. Não faça perguntas com respostas de sim/não. 
        As perguntas sempre devem ser feitas em primeira pessoa, como se só a pessoa que estiver respondendo fosse ser o aluno.
        Ofereça opções de respostas de múltipla escolha em um array. Sempre sugira opções de resposta, não de como opção de resposta coisas como "não sei", "nenhuma das anteriores" ou "outros".
        Essas opções de respostas devem ser claras e especificas e definitivas para entendermos o problema real. Só faça perguntas que devem mudar o conteúdo do curso.
      `,
    }
    const aiResponse = await this.aiInterfaceService.requestToAi(language, questionPrompt)

    return new QuestionAiDto(
      aiResponse.content.question['tutor-question'],
      aiResponse.content.question['tutor-options'],
    )
  }
}
