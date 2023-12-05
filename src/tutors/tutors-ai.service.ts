import { Injectable } from '@nestjs/common';
import { Anamnesis, Choice, Question, Tutor } from '@prisma/client';
import { AiInterfaceService } from 'src/ai-interface/ai-interface.service';
import { TutorAiDto } from './dto/tutor-ai.dto';
import { CreateAiTutorDto } from './dto/create-tutor.dto';

@Injectable()
export class TutorsAiService {
  constructor(private readonly aiInterfaceService: AiInterfaceService) {}

  async createTutors(
    anamnesis: Anamnesis,
    language,
    questions: Question[],
  ): Promise<TutorAiDto[]> {
    const onelinedQuestions = questions.map((question: Question) => {
      return {
        question: question.stem,
        answers: question['choices'].map((choice: Choice) => choice.choiceText),
      };
    });

    const tutorPrompt = {
      setup: `
        //variáveis
        {{user-problem}} = "${anamnesis.problem}"
        {{user-answers}} = '${JSON.stringify(onelinedQuestions)}'

        //json
        Retorne em formato JSON válido seguindo o exemplo: {"tutors": [{"tutor-number": 1, "tutor-name": "", "tutor-gender":"", "tutor-age":30, "tutor-profession": "", "tutor-description": "", "tutor-keywords": []}]}

        //contexto
        Entendendo que a pessoa indicou que tem esse problema: {{user_problem}} e já respondeu isso {{user_answers}}.
      `,
      request: `
        //pedido
        Traga os 3 melhores profissionais fictícios para resolver esse problema. 
        Para cada profissional desta lista de um nome completo (com nome e sobrenome) fictício. 
        Traga o sexo biológico destes profissional. Traga a idade deste profissional. 
        Traga a profissão desta pessoa. 
        Traga também uma descrição de 200 caracteres do que essa pessoa faz no dia a dia que justifica ela ser o melhor profissional para resolver esse problema com as respostas já fornecidas. 
        Traga para cada profissional um array com as palavras-chave ligadas a cada especialidade.`,
    };

    const aiResponse = await this.aiInterfaceService.requestToAi(
      language,
      tutorPrompt,
    );

    return aiResponse.content.tutors.map(
      (tutor) =>
        new TutorAiDto(
          tutor['tutor-number'],
          tutor['tutor-name'],
          tutor['tutor-gender'],
          tutor['tutor-age'],
          tutor['tutor-profession'],
          tutor['tutor-description'],
          tutor['tutor-keywords'],
        ),
    );
  }

  async createImage(
    tutor: TutorAiDto,
    language: string,
    size: string,
    country: string,
  ) {
    const tutorImagePrompt = {
      setup: `
        //variáveis
        {{lang}} = "${language}"
        {{country}} = "${country}"
        {{tutor-name}} = "${tutor.name}"
        {{tutor-gender}} = "${tutor.gender}"
        {{tutor-age}} = "${tutor.age}"
        {{tutor-bio}} = "${tutor.description}"
        {{tutor-job}} = "${tutor.profession}"
        {{tutor-keywords}} = "${tutor.keywords}"
        {{size}} = ${size}
      `,
      request: `
        //pedido
        Crie uma única imagem quadrada, {{size}} pixels, retrato, portrait, somente do rosto, realista, sem o corpo de um educador com as seguintes características:
        nome: {{tutor-name}}
        genero: {{tutor-gender}}
        idade: {{tutor-age}}
        profissão: {{tutor-job}}
        descrição: {{tutor-bio}}
        palavras-chave: {{tutor-keywords}}
        `,
    };

    const aiResponse = await this.aiInterfaceService.requestToAiImage(
      tutorImagePrompt,
      size,
    );
    return aiResponse.content;
  }

  async explainMore(
    language: string,
    problem: string,
    tutor: Tutor,
    questions: Question[],
  ): Promise<{ explainMore: string }> {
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
        
        //json
        Retorne em apenas uma frase curta em formato JSON válido usando o seguinte exemplo: {"tutor-explain-more": ""}

        //contexto
        Entendendo que a pessoa indicou que tem esse problema: {{user_problem}} e já respondeu isso {{user_answers}}.
        Considere que hipoteticamente você é uma pessoa com o nome: {{tutor-name}}, seu gênero é {{tutor-gender}}, sua idade {{tutor-age}}, é sua profissão é {{tutor-profession}} e suas especialidades: {{tutor-description}}.
      `,
      request: `
        //pedido
        Comece se apresentando de forma resumida, em uma frase curta, explicando que além da sua profissão, também é uma inteligência artificial.
        Fale também de forma resumida que a partir de agora você vai fazer o atendimento.
        Continue na mesma frase afirmativa para uma pessoa que diz ter esse problema: {{user-problem}} e que já respondeu essas perguntas: {{user-answers}}; que diz que precisa deste profissional.
        Não precisa repetir o problema e as perguntas, mas mostre que entendeu.
        Explique que por ter essas especialidades: {{tutor-description}} e também por ser uma inteligência artificial, vai poder ajudar.
        Deixe claro que é uma inteligência artificial.
        Não faça nenhuma pergunta.
      `,
    };
    const aiResponse = await this.aiInterfaceService.requestToAi(
      language,
      questionPrompt,
    );

    const explainMore = aiResponse.content['tutor-explain-more'];

    return { explainMore };
  }
}
