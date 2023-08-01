import { Injectable } from '@nestjs/common';
import { Anamnesis, Choice, Question } from '@prisma/client';
import { AiInterfaceService } from 'src/ai-interface/ai-interface.service';
import { TutorAiDto } from './dto/tutor-ai.dto';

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
        Traga os 3 melhores tutores fictícios para resolver esse problema. Para cada tutor desta lista de um nome completo (com nome e sobrenome) fictício. Traga o sexo biológico destes tutores. Traga a idade deste tutor. Traga a profissão desta pessoa. Traga também uma descrição de 200 caracteres do que essa pessoa faz no dia a dia que justifica ela ser o melhor tutor para resolver esse problema com as respostas já fornecidas. Traga para cada tutor um array com as palavras-chave ligadas a cada especialidade.
      `,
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
}
