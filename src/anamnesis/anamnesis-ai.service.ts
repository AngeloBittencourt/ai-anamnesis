import { Injectable } from '@nestjs/common';
import { AiInterfaceService } from 'src/ai-interface/ai-interface.service';

@Injectable()
export class AnamnesisAiService {
  constructor(private aiInterfaceService: AiInterfaceService) {}

  async validateProblem(problem) {
    const validationPromptObject = {
      setup: `
        //variáveis
        {{user-problem}} = "${problem}"
        
        //json
        Responsa utilizando JSON válido seguindo o exemplo: {"problem-improper":true/false, "problem-graduation":true/false, "problem-brand":true/false}
        
        //contexto
        Entendendo que a pessoa indicou que tem esse problema para resolver: {{user-problem}}.
      `,
      request: `
        //pedido
        Traga se parece ser algo ilegal?
        Traga se acha que precisa de uma graduação especifica para isso?
        Se existe o nome de alguma marca na descrição do problema, responda Sim, se não existir responda Não.
      `,
    };
    const aiResponse = await this.aiInterfaceService.requestToAi(
      null,
      validationPromptObject,
    );

    if (aiResponse.content['problem-improper']) {
      return false;
    }

    if (aiResponse.content['problem-graduation']) {
      return false;
    }

    if (aiResponse.content['problem-brand']) {
      return false;
    }

    return true;
  }
}
