import { Injectable } from '@nestjs/common';
import { Anamnesis, Choice, Question } from '@prisma/client';
import { AiInterfaceService } from 'src/ai-interface/ai-interface.service';

@Injectable()
export class AnamnesisAiService {
  constructor(private aiInterfaceService: AiInterfaceService) {}

  async validateProblem(language, problem) {
    const validationPromptObject = {
      setup: `
        //variáveis
        {{user-problem}} = "${problem}"
        
        //json
        Responda utilizando JSON válido seguindo o exemplo: {"problem-improper":true/false, "problem-brand":true/false}
      `,
      request: `
        //contexto
        Entendendo que a pessoa indicou que tem esse problema para resolver: {{user-problem}}.

        //pedido
        Traga se parece ser algo ilegal?
        Se existe o nome de alguma marca na descrição do problema, responda Sim, se não existir responda Não.
      `,
    };

    const aiResponse = await this.aiInterfaceService.requestToAi(
      language,
      validationPromptObject,
    );

    if (aiResponse.content['problem-improper']) {
      return false;
    }

    if (aiResponse.content['problem-brand']) {
      return false;
    }

    return true;
  }

  async anamnesisExplain(
    anamnesis: Anamnesis,
    language,
    questions: Question[],
  ): Promise<{ explain: string }> {
    const onelinedQuestions = questions.map((question: Question) => {
      return {
        question: question.stem,
        answers: question['choices'].map((choice: Choice) => choice.choiceText),
      };
    });

    const welcomePrompt = {
      setup: `
        //variáveis
        {{user-problem}} = "${anamnesis.problem}"
        {{user-answers}} = '${JSON.stringify(onelinedQuestions)}'

        //json
        Retorne em formato JSON válido usando o seguinte exemplo: {"tutor-explain": ""}
        Retorne o texto na variável “tutor-explain".
      `,
      request: `
        //contexto
        Entendendo que a pessoa indicou que tem esse problema: {{user_problem}} e já respondeu isso {{user_answers}}

        //pedido
        Traga uma frase curta onde explica que entendeu qual o problema dela e explique, aproveite e reforce também que entendeu melhor com as outras perguntas que ela já respondeu.
      `,
    };

    const aiResponse = await this.aiInterfaceService.requestToAi(
      language,
      welcomePrompt,
    );
    console.log(aiResponse);

    const explain = aiResponse.content['tutor-explain'];

    return { explain };
  }
}
