import { Injectable } from '@nestjs/common';
import { AiInterfaceService } from 'src/ai-interface/ai-interface.service';
import { QuestionAiDto } from './dto/question-ai.dto';

@Injectable()
export class QuestionsAiService {
  constructor(private aiInterfaceService: AiInterfaceService) {}

  async getQuestions(
    language: string,
    problem: string,
    quantity: number,
  ): Promise<QuestionAiDto[]> {
    const questionPrompt = {
      setup: `
        //variáveis
        {{user-problem}} = "${problem}"
        {{questions-count}} = ${quantity || 3}
        
        //json
        Retorne o código em formato JSON válido utilizando o seguinte exemplo: { "questions": [{"details-number": 1, "details-question": "", "details-options":[]}]}
        Sendo details-number um contador para cada pergunta.
        
        //contexto
        Entendendo que a pessoa indicou que tem esse problema para resolver: {{user-problem}}.
        Considere que hipoteticamente você é um professor que quer ajudar e está precisando de mais detalhes para entender melhor o problema apresentado.
      `,
      request: `
        //pedido
        Sabendo que vamos oferecer um curso online para ela, faça {{questions-count}} perguntas para que a pessoa seja mais especifica em relação ao tema apresentado que é {{user-problem}} de forma que possamos ajudar ela com com o conteúdo do curso.
        Não pergunte novamente por algo similar ou co-relacionado as perguntas anteriores, investigue outra informação com foco no problema.
        Não pergunte nada sobre o formato do curso, estrutura do curso, restrições do aluno, disponibilidade do aluno, tempo de curso, suporte, tempo de dedicação do aluno ou investimento que a pessoa precisa fazer. 
        Estamos tentando entender o conteúdo que vai existir nesse curso que vai resolver o tema {{user-problem}}, pergunte coisas que vão ajudar a formatar o curso e criar conteúdo para essa pessoa como os obstáculos, a profissão de quem vai se beneficiar do curso, mercado de atuação, tipo de pessoas que podem se beneficiar deste curso, riscos e informações similares.
        Para cada uma das perguntas ofereça opções de respostas de múltipla escolha em um array.
        Essas opções de respostas devem ser claras e especificas e definitivas para entendermos o problema real.  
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
          question['details-number'],
          question['details-question'],
          question['details-options'],
        ),
    );
  }
}
