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
        Responsa tudo em um único JSON válido. Retorne apenas o JSON, sem mais conteúdo usando o seguinte exemplo: {"block": "", "why": ""}

        //contexto
        Entendendo que a pessoa indicou que tem esse problema para resolver: {{user-problem}}.
      `,
      request: `
        //pedido
        Alguma parte dessa interação parece conter algum conteúdo ilegal? Se sim, retorne um JSON válido no formato: { "block": "illegal" }
        Alguma parte dessa interação contém o nome de alguma marca? Se sim, retorne um JSON válido no formato: { "block": "brand" }
        Alguma parte dessa interação contém um conteúdo expecifico para público adulto? Se sim, retorne um JSON válido no formato: { "block": "adult" }
        Alguma parte dessa interação contém um tipo de curso que é necessária graduação superior? Se sim, retorne um JSON válido no formato: { "block": "graduation" }
        Se conseguir entender parte da interação, não de erro. Mas se não consegue entender nenhuma das palavras do que está escrito nessa interação? Se sim, retorne um JSON válido no formato: { "block": "indecipherable" }
        Se não encontrou problema responda apenas "ok"
        Se encontrou explique por que entendeu isso em um JSON válido no formato: { "why": "" }
      `,
    };

    const aiResponse = await this.aiInterfaceService.requestToAi(
      language,
      validationPromptObject,
    );

    return aiResponse.content;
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

        //contexto
        Entendendo que a pessoa indicou que tem esse problema: {{user_problem}} e já respondeu isso {{user_answers}}
      `,
      request: `
        //pedido
        Traga uma frase curta onde explica que entendeu qual o problema dela e explique, aproveite e reforce também que entendeu melhor com as outras perguntas que ela já respondeu. 
        Nessa frase avise vamos trazer três opções de Inteligencia artificial para ajudar ela a criar o curso. `,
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
