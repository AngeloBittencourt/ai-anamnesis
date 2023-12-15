import { Injectable } from '@nestjs/common'
import { AiInterfaceService } from 'src/ai-interface/ai-interface.service'

@Injectable()
export class LanguageAiService {
  constructor(private aiInterfaceService: AiInterfaceService) {}
  
  async newField(language, field, content) {
    const newFieldPrompt = {
      setup: `
        //variáveis
        {{field}} = "${field}"
        {{content}} = "${content}"

        //json
        Retorne o código em formato JSON válido utilizando o seguinte exemplo:  {"key": "value"}
      `,
      request: `
        //pedido
        Traga a tradução dos campos na linguagem especificada
        Não mude a mensagem, só melhore a gramática.
        {{field}}= {{content}}
      `,
    }

    const aiResponse = await this.aiInterfaceService.requestToAi(language, newFieldPrompt)

    return aiResponse.content
  }
}
