import { Injectable } from '@nestjs/common';
import { Choice, Question, Tutor } from '@prisma/client';
import { AiInterfaceService } from 'src/ai-interface/ai-interface.service';
import { QuestionAiDto } from './dto/question-ai.dto';

@Injectable()
export class QuestionsAiService {
  constructor(private aiInterfaceService: AiInterfaceService) {}

  async getFirstQuestion(
    language: string,
    problem: string,
  ): Promise<QuestionAiDto> {
    const questionPrompt = {
      setup: `
        //variáveis
        {{user-problem}} = "${problem}"
        {{questions-count}} = ${1}
        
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
    };
    const aiResponse = await this.aiInterfaceService.requestToAi(
      language,
      questionPrompt,
    );

    return new QuestionAiDto(
      aiResponse.content.question['details-question'],
      aiResponse.content.question['details-options'],
    );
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
        question:
          'Qual é a principal razão que o inspirou a desenvolver este curso?',
        answer: purpose,
      },
      {
        question: 'Qual é o seu país?',
        answer: country,
      },
    ];
    const onelinedQuestions = questions.map((question: Question) => {
      return {
        question: question.stem,
      };
    });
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
    };
    const aiResponse = await this.aiInterfaceService.requestToAi(
      language,
      questionPrompt,
    );

    return new QuestionAiDto(
      aiResponse.content.question['details-question'],
      aiResponse.content.question['details-options'],
    );
  }

  async getExpertTopic(
    language: string,
    problem: string,
    purpose: string,
    country: string,
  ): Promise<QuestionAiDto> {
    const onelinedQuestions = [
      {
        question:
          'Qual é a principal razão que o inspirou a desenvolver este curso?',
        answer: purpose,
      },
      {
        question: 'Qual é o seu país?',
        answer: country,
      },
    ];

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
    };
    const aiResponse = await this.aiInterfaceService.requestToAi(
      language,
      questionPrompt,
    );

    return new QuestionAiDto(
      aiResponse.content.question['details-question'],
      aiResponse.content.question['details-options'],
    );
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
        question:
          'Qual é a principal razão que o inspirou a desenvolver este curso?',
        answer: purpose,
      },
      {
        question: 'Qual é o seu país?',
        answer: country,
      },
    ];
    const onelinedQuestions = questions.map((question: Question) => {
      return {
        question: question.stem,
      };
    });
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
    };
    const aiResponse = await this.aiInterfaceService.requestToAi(
      language,
      questionPrompt,
    );

    return new QuestionAiDto(
      aiResponse.content.question['details-question'],
      aiResponse.content.question['details-options'],
    );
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
        question:
          'Qual é a principal razão que o inspirou a desenvolver este curso?',
        answer: purpose,
      },
      {
        question: 'Qual é o seu país?',
        answer: country,
      },
    ];

    const onelinedQuestions = questions.map((question: Question) => {
      return {
        question: question.stem,
      };
    });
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
    };
    const aiResponse = await this.aiInterfaceService.requestToAi(
      language,
      questionPrompt,
    );

    return new QuestionAiDto(
      aiResponse.content.question['details-question'],
      aiResponse.content.question['details-options'],
    );
  }

  async getStudentInfo(
    language: string,
    problem: string,
    purpose: string,
    country: string,
  ): Promise<QuestionAiDto> {
    const onelinedQuestions = [
      {
        question:
          'Qual é a principal razão que o inspirou a desenvolver este curso?',
        answer: purpose,
      },
      {
        question: 'Qual é o seu país?',
        answer: country,
      },
    ];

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
    };
    const aiResponse = await this.aiInterfaceService.requestToAi(
      language,
      questionPrompt,
    );

    return new QuestionAiDto(
      aiResponse.content.question['details-question'],
      aiResponse.content.question['details-options'],
    );
  }

  async investigationQuestion(
    language: string,
    problem: string,
    quantity: number,
    tutor: Tutor,
    questions: Question[],
  ): Promise<QuestionAiDto[]> {
    const onelinedQuestions = questions.map((question: Question) => {
      return {
        question: question.stem,
        answers: question['choices'].map((choice: Choice) => choice.choiceText),
      };
    });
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
        {{questions-count}} = ${quantity || 3}
        
        //json
        Retorne o código em formato JSON válido utilizando o seguinte exemplo: { "questions": [{"details-number": 1, "details-question": "", "details-options":[]}]}
        Sendo details-number um contador para cada pergunta.

        //contexto
        Entendendo que a pessoa indicou que tem esse problema: {{user_problem}} e já respondeu isso {{user_answers}}.
        Considere que hipoteticamente você é uma pessoa com o nome: {{tutor-name}}, seu gênero é {{tutor-gender}}, sua idade {{tutor-age}}, é sua profissão é {{tutor-profession}}, suas especialidades: {{tutor-description}} e você vai criar um curso.
      `,
      request: `
        //pedido
        Sabendo que vamos oferecer um curso online rápido para ela, formule {{questions-count}} perguntas para que a pessoa fosse mais especifica em relação ao problema apresentado de forma que possamos ajudar ela com uma solução? 
        Não pergunte novamente por algo similar ou co-relacionado as perguntas anteriores, investigue outra informação com foco no problema.
        Não pergunte nada sobre o curso: formato do curso, se é online ou presencial, estrutura do curso, design do curso, método de ensino, restrições do aluno, progresso dos alunos, disponibilidade do aluno, tempo de curso, suporte, tempo de dedicação do aluno ou investimento que a pessoa precisa fazer. Não pergunte também sobre outras ferrametas que pode ensinar no curso. As perguntas devem ser só sobre o conteúdo do problema apresentado. Só faça perguntas que ele deve saber antes de fazer o curso, não adianta perguntar coisas que ele só vai aprender de fazer o curso. Lembre-se que vai usar essas perguntas para depois criar o conteúdo para o curso. Evite usar jargões da área nas perguntas. Evite perguntas com respostas de sim/não. As perguntas sempre devem ser feitas em primeira pessoa, como se só a pessoa que estiver respondendo fosse ser o aluno.
        Para cada uma das perguntas ofereça opções de respostas de múltipla escolha em um array.
        Essas opções de respostas devem ser claras e especificas e definitivas para entendermos o problema real. Só faça perguntas que devem mudar o conteúdo do curso.
        Nunca traga uma opção de resposta aberta como "Outros".
      `,
    };
    const aiResponse = await this.aiInterfaceService.requestToAi(
      language,
      questionPrompt,
    );

    return aiResponse.content.questions.map(
      (question) =>
        new QuestionAiDto(
          question['details-question'],
          question['details-options'],
        ),
    );
  }
}
