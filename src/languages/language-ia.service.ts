import { Injectable } from '@nestjs/common';
import { AiInterfaceService } from 'src/ai-interface/ai-interface.service';

@Injectable()
export class LanguageAiService {
  constructor(private aiInterfaceService: AiInterfaceService) {}

  async scriptLanguage(language) {
    const validationPromptObject = {
      setup: `
        //json
        Retorne o código em formato JSON válido utilizando o seguinte exemplo: {"key1": "value1", "key2": "value2"}
      `,
      request: `
        //pedido
        Traga a tradução dos campos na linguagem especificada
        Não mude a mensagem, só melhore a gramática.
        "title-create”= "Criar Curso”
        "button-problem” = "Problema”
        "button-details” = "Detalhes”
        "button-tutors” = "Tutores”
        "button-investigation” = "Investigação”
        ”button-course” = "Curso”
        “problem-head" = ”Preencha com o que deseja resolver, aprender ou habilidade que deseja adquirir.”
        “problem-field" = ”Preencha aqui...”
        "problem-tip” = ”Por favor, descreva de forma específica qual problema você deseja solucionar.”
        "button-advance" =  "Avançar”
        "button-cancel" = "Cancelar”
        "button-insert” = "Inserir”
        ”button-back” = "Voltar"
        ”button-loading” = "Carregando”
        ”details-head” = ”Vamos fazer algumas perguntas. Por favor, selecione uma ou mais opções de resposta ou crie uma nova opção. Se não achar a pergunta relevante, pode esconder.”
        "button-insert-option” = “Inserir opção"
        ”option-field” = “Insira aqui a opção de resposta”
        ”tutors-head” = ”Selecione um tutor de inteligência artificial que vai te ajudar a montar esse curso”
        "tutor-more-question” = ”Responda mais perguntas e personalize mais o seu curso”
        ”tutor-more-question-cta” = "Responder mais perguntas"
        ”tutor-more-info” = "Existe alguma informação importante que não perguntamos?”
        "tutor-more-info-cta” = "Inserir informações”
        “tutor-course-time” = “Em quantas semanas você gostaria de resolver esse problema?”
        "3-weeks" = "3 semanas”
        "4-weeks" = "4 semanas”
        "5-weeks" = "5 semanas”
        "6-weeks” = "6 semanas”
      `,
    };

    const aiResponse = await this.aiInterfaceService.requestToAi(
      language,
      validationPromptObject,
    );

    return aiResponse.content;
  }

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
    };

    const aiResponse = await this.aiInterfaceService.requestToAi(
      language,
      newFieldPrompt,
    );

    return aiResponse.content;
  }
}
