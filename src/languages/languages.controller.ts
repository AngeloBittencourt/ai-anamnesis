import { Body, Controller, Get, Param, Post, Headers } from '@nestjs/common'
import { ApiOkResponse, ApiOperation, ApiTags } from '@nestjs/swagger'
import { CreateFieldDto } from './dto/create-field.dto'
import { LanguagesService } from './languages.service'
import { Language, UserLocation } from './interfaces/Language.interface'

@ApiTags('Languages')
@Controller('anamnesis/languages')
export class LanguagesController {
  constructor(private readonly languagesService: LanguagesService) {}

  @Post('fields')
  @ApiOperation({
    summary: 'Populate the db with the script for initial fields'
  })
  @ApiOkResponse({ status: 201, description: 'Create in the database v1 translations' })
  async createInitialFields(): Promise<void> {
    return await this.languagesService.createInitialFieldsService()
  }

  @Post('newField')
  @ApiOperation({
    summary: 'Create a new field to translate'
  })
  @ApiOkResponse({ status: 201, description: 'Create in the database new field and translations' })
  async createNewField(@Body() body: CreateFieldDto): Promise<void> {
    return await this.languagesService.createNewFieldService(body)
  }

  @Get('list')
  @ApiOperation({
    summary: 'List all languages'
  })
  @ApiOkResponse({
    status: 200,
    description: 'List all languages supported',
    content: {
      'application/json': {
        example: [
          {
            id: '1',
            languageDescription: 'Español de Argentina',
            country: 'Argentina',
            language: 'Español',
            tld: 'es-AR',
            version: 'v1'
          },
          {
            id: '2',
            languageDescription: 'Australia English',
            country: 'Australia',
            language: 'English',
            tld: 'en-AU',
            version: 'v1'
          },
          {
            id: '3',
            languageDescription: 'Nederlands van België',
            country: 'België',
            language: 'Nederlands',
            tld: 'nl-BE',
            version: 'v1'
          },
          {
            id: '4',
            languageDescription: 'Français de Belgique',
            country: 'Belgique',
            language: 'Français',
            tld: 'fr-BE',
            version: 'v1'
          },
          {
            id: '5',
            languageDescription: 'Português do Brasil',
            country: 'Brasil',
            language: 'Português',
            tld: 'pt-BR',
            version: 'v1'
          }
        ]
      }
    }
  })
  async getAllLanguages(): Promise<Language[]> {
    return await this.languagesService.getAllLanguagesService()
  }

  @Get('translation/:shortCode')
  @ApiOperation({
    summary: 'Return all the fields in the requested language'
  })
  @ApiOkResponse({
    status: 200,
    description: 'Return all translations from a language',
    content: {
      'application/json': {
        example: {
          'faq-question-9': 'Como receberei os dados de acesso?',
          'faq-question-6': 'Quais são as formas de pagamento?',
          'problem-field': 'Preencha aqui...',
          'faq-answer-3':
            'Se a inteligência artificial for treinada com dados que contêm vieses, esses vieses serão refletidos no conteúdo gerado. Por exemplo, se a inteligência artificial for alimentada com dados históricos que refletem desigualdades de gênero, raça ou outras formas de discriminação, essas desigualdades poderão ser perpetuadas no conteúdo criado.',
          'problem-tip':
            'Por favor, descreva de forma específica qual problema você deseja solucionar.',
          'faq-answer-16':
            'Sim, oferecemos garantia incondicional de 7 dias. Para reembolso, basta enviar um e-mail e devolveremos o valor integral pago, sem necessidade de justificativas ou procedimentos complexos.',
          'tutor-course-personal': 'Para meu próprio aprendizado e desenvolvimento pessoal',
          'button-details': 'Detalhes',
          'faq-answer-8':
            'O conteúdo é transmitido através de aulas escritas. Cada tema é abordado conforme os meios didáticos mais apropriados.',
          'tutor-course-basic': 'Sou um professor de educação básica',
          'faq-answer-2':
            'Ainda que a inteligência artificial seja capaz de gerar grandes quantidades de informações, a qualidade do conteúdo pode ser discutível. Ele pode não ser preciso, completo ou atual, o que pode impactar negativamente no aprendizado dos alunos.',
          '4-weeks': '4 semanas',
          'faq-answer-17':
            'Não, o acesso ao curso é individual. O uso simultâneo não é permitido e as informações do aluno são vinculadas aos vídeos, permitindo a identificação de compartilhamentos indevidos.',
          'problem-head':
            'Preencha com o que deseja resolver, aprender ou a habilidade que deseja adquirir.',
          'tutor-more-info-cta': 'Inserir informações',
          'tutors-head':
            'Selecione um tutor de inteligência artificial que vai te ajudar a montar esse curso',
          'faq-question-10': 'Posso acessar pelo celular ou pelo computador?',
          'faq-answer-15':
            'Somos uma empresa sediada nos Estados Unidos e você receberá uma fatura.',
          'faq-answer-14':
            'As visualizações são ilimitadas. No entanto, atividades suspeitas são monitoradas.',
          'button-course': 'Curso',
          'tutor-course-expert': 'Sou especialista, autoridade ou profissional na temática',
          'faq-question-17': 'Posso comprar e compartilhar o acesso com um amigo?',
          'button-back': 'Voltar',
          'title-create': 'Criar Curso',
          'button-problem': 'Problema',
          '6-weeks': '6 semanas',
          '3-weeks': '3 semanas',
          'tutor-course-purpose':
            'Por favor, selecione a opção que melhor descreve o seu principal propósito ao criar este curso:',
          'faq-answer-10':
            'Sim, a plataforma Lifewide pode ser acessada de qualquer dispositivo com acesso à internet.',
          'faq-answer-13':
            'No interior do curso, há uma área de perguntas gerenciada por uma inteligência artificial que está preparada para esclarecer quaisquer dúvidas sobre o material de ensino.',
          'tutor-more-info': 'Há alguma informação importante que deixamos de perguntar?',
          'faq-answer-5':
            'É essencial que os professores e especialistas em educação mantenham um papel ativo na revisão, validação e personalização do conteúdo produzido pela inteligência artificial.',
          'faq-answer-6': 'Aceitamos cartões de crédito.',
          'button-advance': 'Avançar',
          'faq-question-4': 'Existe alguma forma de avaliação crítica sobre o conteúdo?',
          'faq-question-12': 'Quando começa o treinamento?',
          'tutor-course-higher': 'Sou um professor de educação superior',
          'faq-answer-11':
            'Os conteúdos cadastrados em texto na plataforma podem ser impressos ou salvos em PDF utilizando o navegador, exceto por áudios e vídeos, quando houver.',
          'option-field': 'Insira aqui a opção de resposta',
          'faq-question-2': 'Qual é a qualidade do conteúdo?',
          'button-insert-option': 'Inserir opção',
          'faq-answer-18': 'Para outras dúvidas, envie um e-mail para help@lifewide.com.',
          'button-cancel': 'Cancelar',
          'button-tutors': 'Tutores',
          'faq-question-16': 'Posso desistir da compra?',
          'faq-question-13': 'Como posso esclarecer minhas dúvidas?',
          'button-insert': 'Inserir',
          'faq-answer-4':
            'A inteligência artificial não tem a capacidade de questionar ou avaliar o conteúdo gerado crítica e autonomamente, o que pode resultar na inclusão de erros ou informações incorretas no curso.',
          'faq-answer-1':
            'O curso é criado e ministrado de forma personalizada por uma inteligência artificial. Trata-se de um curso único.',
          'faq-question-7': 'Por quanto tempo terei acesso?',
          'button-investigation': 'Investigação',
          'faq-question-1': 'Como funciona o curso?',
          'tutor-more-question': 'Responda mais perguntas e personalize ainda mais o seu curso',
          'details-head':
            'Vamos fazer algumas perguntas. Por favor, selecione uma ou mais opções de resposta ou crie uma nova opção. Se não considerar a pergunta relevante, pode ocultá-la.',
          'faq-question-11': 'Posso baixar o material?',
          'faq-answer-12': 'O início é imediato, com os módulos sendo liberados progressivamente.',
          'faq-answer-9':
            'Após a confirmação do pagamento, o acesso ao ambiente é concedido imediatamente. Como o cadastro é feito com uma conta Google, é importante recordar-se de qual conta foi utilizada para realizar a assinatura.',
          'tutor-course-time': 'Em quantas semanas você gostaria de resolver esse problema?',
          'faq-question-14': 'Quantas vezes posso assistir às aulas?',
          'faq-answer-7':
            'O acesso é concedido pelo tempo desejado. Funciona por assinatura mensal, e você decide por quanto tempo quer continuar tendo acesso. Ao encerrar a assinatura, você perderá o acesso ao conteúdo do curso.',
          'tutor-course-corporate': 'O curso é destinado a um time de profissionais de uma empresa',
          'faq-question-15': 'É fornecido algum comprovante?',
          'tutor-more-question-cta': 'Responder mais perguntas',
          'faq-question-18': 'Como posso entrar em contato para esclarecer outras dúvidas?',
          '5-weeks': '5 semanas',
          'button-loading': 'Carregando',
          'faq-question-3': 'Podem existir vieses no conteúdo?',
          'faq-question-5': 'Como recomendam a validação do conteúdo?',
          'faq-question-8': 'Qual é o formato do treinamento/curso?'
        }
      }
    }
  })
  async getTranslation(@Param('shortCode') shortCode: string) {
    return await this.languagesService.getTranslationService(shortCode)
  }

  @Get('locate/:countryCode')
  @ApiOperation({
    summary: 'Return the country translated to the location'
  })
  @ApiOkResponse({
    status: 200,
    description: 'User country data',
    content: {
      'application/json': {
        example: {
          id: 1401,
          geoname_id: 2750405,
          locale_code: 'pt-BR',
          country_iso_code: 'NL',
          country_name: 'Holanda'
        }
      }
    }
  })
  async locateCountry(
    @Param('countryCode') countryCode: string,
    @Headers() headers: string
  ): Promise<UserLocation> {
    return await this.languagesService.locateCountryService(countryCode, headers)
  }
}
