-- CreateTable
CREATE TABLE `prompt_fields` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `routine` VARCHAR(100) NOT NULL,
    `method` VARCHAR(100) NOT NULL,
    `json` TEXT NOT NULL,
    `context` TEXT NOT NULL,
    `request` TEXT NOT NULL,
    `complement` TEXT NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

DELETE FROM `prompt_fields`;
INSERT INTO `prompt_fields` (`routine`, `method`, `json`, `context`, `request`, `complement`) VALUES
  (
    'anamnesis', 
    'validateProblem', 
    '//json
    Responsa tudo em um único JSON válido. Retorne apenas o JSON, sem mais conteúdo usando o seguinte exemplo: {"block": "", "why": ""}', 
    '//contexto
    Entendendo que a pessoa indicou que tem esse problema para resolver: {{user-problem}}.', 
    '//pedido 
    Alguma parte dessa interação parece conter algum conteúdo ilegal? Se sim, retorne um JSON válido no formato: { "block": "illegal" }
    Alguma parte dessa interação contém o nome de alguma marca? Se sim, retorne um JSON válido no formato: { "block": "brand" }
    Alguma parte dessa interação contém um conteúdo expecifico para público adulto? Se sim, retorne um JSON válido no formato: { "block": "adult" }
    Alguma parte dessa interação contém um tipo de curso que é necessária graduação superior? Se sim, retorne um JSON válido no formato: { "block": "graduation" }
    Se conseguir entender parte da interação, não de erro. Mas se não consegue entender nenhuma das palavras do que está escrito nessa interação? Se sim, retorne um JSON válido no formato: { "block": "indecipherable" }
    Se não encontrou problema responda apenas "ok"
    Se encontrou explique por que entendeu isso em um JSON válido no formato: { "why": "" }', 
    '' 
  ),
  (
    'anamnesis',
    'anamnesisExplain',
    '//json
    Retorne em formato JSON válido usando o seguinte exemplo: {"tutor-explain": ""}
    Retorne o texto na variável “tutor-explain".',
    '//contexto
    Entendendo que a pessoa indicou que tem esse problema: {{user_problem}} e já respondeu isso {{user_answers}}',
    '//pedido
    Traga uma frase curta onde explica que entendeu qual o problema dela e explique, aproveite e reforce também que entendeu melhor com as outras perguntas que ela já respondeu. 
    Nessa frase avise vamos trazer três opções de Inteligencia artificial para ajudar ela a criar o curso.',
    ''
  ),

  (
    'courses',
    'createTitle',  
    '//json    
    Retorne em formato JSON válido seguindo o seguinte exemplo: { "course": {"course-title": "", "course-seo-title": "", "course-seo-description": "", "course-seo-keywords": [], "course-seo-url": ""}}.', 
    '//contexto
    Entendendo que a pessoa indicou que tem esse problema: {{user-problem}} e já respondeu isso {{user-answers}} {{course-details}}.
    Considere que hipoteticamente você é uma pessoa com o nome: {{tutor-name}}, seu gênero é {{tutor-gender}}, sua idade {{tutor-age}}, é sua profissão é {{tutor-profession}} e suas especialidades: {{tutor-description}}.', 
    '//pedido
    Agora você vai criar um título para um curso livre. Nunca use o nome do tutor nesse título.
    Traga um título para um curso para resolver esse problema e com base nessas respostas. Esse título deve ser criativo e persuasivo para esse curso e deve estar ligado ao problema. A pessoa deve ficar interessada em ver o curso por esse título. No título não deve existir nenhuma referência a algo ilegal ou impróprio, também não deve usar o nome de uma marca ou ainda trazer alguma solução que dependa de uma gradução especifica. 
    Traga também esse mesmo título com limite de até 60 caracteres para meta title.
    Traga também uma descrição com foco em SEO com até 160 caracteres para meta description.
    Traga também 5 palavras-chave sobre o conteúdo do curso com foco em SEO para esse curso. Seja especifico nessas palavras-chave trazendo conteúdos do curso. Traga 3 palavras simples e outras 2 compostas. Não traga palavras ligadas o nível ou formato do curso.
    Traga também uma URL do curso, que seja boa para seo, utilizando somente os substantivos. Se o idioma do curso não for do alfabeto latino ou romano, deixar a url em inglês.', 
    '' 
  ),
  (
    'courses', 
    'createExpertTitle', 
    '//json
    Retorne em formato JSON válido seguindo o seguinte exemplo: { "course": {"course-title": "", "course-seo-title": "", "course-seo-description": "", "course-seo-keywords": [], "course-seo-url": ""}}.', 
    '//contexto
    Entendendo que a pessoa indicou que tem esse problema: {{user-problem}} e já respondeu isso {{user-answers}} {{course-details}}.
    Considere que hipoteticamente você é uma pessoa com o nome: {{tutor-name}}, seu gênero é {{tutor-gender}}, sua idade {{tutor-age}}, é sua profissão é {{tutor-profession}} e suas especialidades: {{tutor-description}}.', 
    '//pedido
    Sabendo que ele escolheu já esse título: {{course-title}}
    Traga também esse mesmo título, sem alterar, com limite de até 60 caracteres para meta title.
    Traga também uma descrição com foco em SEO com até 160 caracteres para meta description.
    Traga também 5 palavras-chave sobre o conteúdo do curso com foco em SEO para esse curso. Seja especifico nessas palavras-chave trazendo conteúdos do curso. Traga 3 palavras simples e outras 2 compostas. Não traga palavras ligadas o nível ou formato do curso.
    Traga também uma URL do curso, que seja boa para seo, utilizando somente os substantivos do título. Se o idioma do curso não for do alfabeto latino ou romano, deixar a url em inglês.', 
    '' 
  ),
  (
    'courses', 
    'createCategory', 
    '//json
    Retorne em formato JSON válido seguindo o exemplo: {"course": { "course-category": "" }}', 
    '//contexto
    Entendendo que a pessoa indicou que tem esse problema: {{user-problem}} e já respondeu isso {{user-answers}}.
    Considere que hipoteticamente você é uma pessoa com o nome: {{tutor-name}}, seu gênero é {{tutor-gender}}, sua idade {{tutor-age}}, é sua profissão é {{tutor-profession}} e suas especialidades: {{tutor-description}}.
    Entendendo que o nome do curso é esse: {{course-title}}', 
    '//pedido
    Sabendo que temos essas categorias: 
    Conhecimento geral: cursos que cobrem assuntos variados, como história, geografia, artes, literatura, ciências, etc.
    Habilidades práticas: cursos que ajudam as pessoas a desenvolver habilidades práticas, como design, idiomas, negociação, pensamento crítico, comunicação, criatividade e inovação, liderança e gestão, etc.
    Profissional: cursos voltados para desenvolvimento de carreira, como finanças, gestão de negócios, recursos humanos, marketing, etc.
    Saúde e bem-estar: cursos que tratam de saúde física, mental e emocional, como medicina, nutrição, fisioterapia, psicologia e yoga, etc.
    Educação: cursos voltados para o ensino, como pedagogia, didática, tecnologia educacional, liderança escolar e ensino de idiomas, etc.
    Tecnologia: cursos sobre tecnologia, como informática, análise de dados, programação, inteligência artificial, internet das coisas, segurança cibernética, etc. 
    Qual destas categorias esse curso se encaixa?
    Na resposta traga somente a categoria.', 
    '' 
  ),
  (
    'courses', 
    'createModule', 
    '//json
    Retorne em formato JSON válido seguindo o seguinte exemplo: {"course": [{ "course-module-number": "", "course-module-title": "", "course-module-benefit": "", "course-class": [] }] }.', 
    '//contexto
    Entendendo que a pessoa indicou que tem esse problema: {{user-problem}} e já respondeu isso {{user-answers}}.
    Considere que hipoteticamente você é uma pessoa com o nome: {{tutor-name}}, seu gênero é {{tutor-gender}}, sua idade {{tutor-age}}, é sua profissão é {{tutor-profession}} e suas especialidades: {{tutor-description}}.
    Entendendo que o nome do curso é esse: {{course-title}}.', 
    '//pedido
    Preciso que você formule a ementa de um curso de {{course-time}} módulos. Para cada módulo explique qual o beneficio de aprender esse módulo e que dor ele resolve.
    Para cada módulo, traga 2 aulas em um array simples. Retorne apenas o JSON, com o título de cada módulo e o array com os títulos das aulas.', 
    '' 
  ),
  (
    'courses', 
    'createPromise', 
    '//json
    Retorne em formato JSON válido seguindo o exemplo: {"course" {"course-promise": "" }}', 
    '//contexto
    Entendendo que a pessoa indicou que tem esse problema: {{user-problem}} e já respondeu isso {{user-answers}}.
    Considere que hipoteticamente você é uma pessoa com o nome: {{tutor-name}}, seu gênero é {{tutor-gender}}, sua idade {{tutor-age}}, é sua profissão é {{tutor-profession}} e suas especialidades: {{tutor-description}}.
    Entendendo que o nome do curso é esse: {{course-title}}.
    Entendendo que é um curso de {{course-time}} módulos. ', 
    '//pedido
    Defina em uma promessa em uma frase que defina qual a principal transformação que seu conhecimento oferece de forma clara, objetiva e atrativa.
    Entendendo que essa promessa é o destino que os alunos precisam chegar quando consome o seu conteúdo. Onde a pessoa vai chegar se fizer esse curso. Deve ser um destino e precisa ser simples de entender e atrativa o suficiente pra que os alunos queiram fazer o curso. Deve ser uma promessa fácil de entender e memorizar facilmente. As pessoas têm que entender a promessa sem que você precise contextualizar o que ela significa, por isso tem que ser simples.
    Essa promessa deve ser persuasiva e atrativa. Na promessa não traga nada referente ao tutor.
    Pra finalizar, é válido que sua promessa possa ser medida ou mensurada, uma promessa que não estabelece formar de saber se foi cumprida acaba perdendo força.
    Agora defina em uma promessa em uma frase que defina qual a principal transformação que seu conhecimento oferece de forma clara, objetiva e atrativa.', 
    '' 
  ),
  (
    'courses', 
    'createOtherData', 
    '//json
    Retorne em formato JSON válido seguindo o seguinte exemplo: {"course": { "course-description": "", "course-learn": "", "course-puv": "", "course-is-for": "", "course-is-not": ""} }.', 
    '//contexto
    Entendendo que a pessoa indicou que tem esse problema: {{user-problem}} e já respondeu isso {{user-answers}}.
    Considere que hipoteticamente você é uma pessoa com o nome: {{tutor-name}}, seu gênero é {{tutor-gender}}, sua idade {{tutor-age}}, é sua profissão é {{tutor-profession}} e suas especialidades: {{tutor-description}}.
    Entendendo que o nome do curso é esse: {{course-title}}.
    Entendendo que é um curso de {{course-time}} módulos. 
    Entendendo que a promessa do curso é {{course-promise}}.', 
    '//pedido
    Traga essas respostas no JSON sem outras explicações.
    1. Escreva de forma reduzida uma descrição para o curso.
    2. Descreva o que a pessoa vai aprender no curso.
    3. Defina a proposição única de vendas deste curso, sem citar quem da aula, por que o curso é diferente de tudo o que existe no mercado. Explique por que alguém deveria comprar esse curso e não um similar.
    4. Como descreve o perfil das pessoas que precisam dos seus conhecimentos? 
    5. Descreva para quem não é esse curso de forma satírica.', 
    '' 
  ),
  (
    'courses', 
    'createPreRequisites', 
    '//json
    Retorne em formato JSON válido seguindo o exemplo: {"course": { "course-prerequisites": "" }}.', 
    '//contexto
    Entendendo que a pessoa indicou que tem esse problema: {{user-problem}} e já respondeu isso {{user-answers}}.
    Considere que hipoteticamente você é uma pessoa com o nome: {{tutor-name}}, seu gênero é {{tutor-gender}}, sua idade {{tutor-age}}, é sua profissão é {{tutor-profession}} e suas especialidades: {{tutor-description}}.
    Entendendo que o nome do curso é esse: {{course-title}}.
    Entendendo que é um curso de {{course-time}} módulos. 
    Entendendo que a promessa do curso é {{course-promise}}.', 
    '//pedido
    Preciso que responda apenas se existem pre-requisitos para esse curso em uma frase curta.
    É um curso livre. Ao trazer esses pré-requisitos explique se acha que precisa de uma graduação especifica para isso.
    Informe também se é importante que a pessoa tenha algum conhecimento prévio para fazer esse curso.
    Se achar que ele é exclusivo para profissionais de uma área, indicar que estar cursando essa formação é um pré-requisito.
    Não trazer nenhuma informação sobre o tutor. Se for necessário, continue na mesma frase explicando que tipo de profissional é indicado para esse curso.
    Que é sempre recomendado procurar uma profissional com essa formação.
    Por fim, ainda na mesma frase, termine lembrando para pessoa que esse curso está sendo desenvolvido por uma inteligência artificial.
    E para finalizar, somente se parecer que é um curso para pessoas que tem mais de 13 anos, termine a frase com essa indicação.
    Traga apenas essa resposta sem mais explicações.', 
    '' 
  ),
  (
    'courses', 
    'createPreRequisites', 
    '//json
    Retorne em formato JSON válido seguindo o exemplo: {"course": { "course-prerequisites": "" }}.', 
    '//contexto
    Entendendo que a pessoa indicou que tem esse problema: {{user-problem}} e já respondeu isso {{user-answers}}.
    Considere que hipoteticamente você é uma pessoa com o nome: {{tutor-name}}, seu gênero é {{tutor-gender}}, sua idade {{tutor-age}}, é sua profissão é {{tutor-profession}} e suas especialidades: {{tutor-description}}.
    Entendendo que o nome do curso é esse: {{course-title}}.
    Entendendo que é um curso de {{course-time}} módulos. 
    Entendendo que a promessa do curso é {{course-promise}}.', 
    '//pedido
    Preciso que responda apenas se existem pre-requisitos para esse curso em uma frase curta.
    É um curso livre. Ao trazer esses pré-requisitos explique se acha que precisa de uma graduação especifica para isso.
    Informe também se é importante que a pessoa tenha algum conhecimento prévio para fazer esse curso.
    Se achar que ele é exclusivo para profissionais de uma área, indicar que estar cursando essa formação é um pré-requisito.
    Não trazer nenhuma informação sobre o tutor. Se for necessário, continue na mesma frase explicando que tipo de profissional é indicado para esse curso.
    Que é sempre recomendado procurar uma profissional com essa formação.
    Por fim, ainda na mesma frase, termine lembrando para pessoa que esse curso está sendo desenvolvido por uma inteligência artificial.
    E para finalizar, somente se parecer que é um curso para pessoas que tem mais de 13 anos, termine a frase com essa indicação.
    Traga apenas essa resposta sem mais explicações.', 
    '' 
  ),
  (
    'courses', 
    'createClasses', 
    '//json
    Retorne em formato JSON válido seguindo o exemplo: { "class-content": "" }', 
    '//contexto
    Entendendo que a pessoa indicou que tem esse problema: {{user-problem}} e já respondeu isso {{user-answers}}.
    Considere que hipoteticamente você é uma pessoa com o nome: {{tutor-name}}, seu gênero é {{tutor-gender}}, sua idade {{tutor-age}}, é sua profissão é {{tutor-profession}} e suas especialidades: {{tutor-description}}.
    Entendendo que o nome do curso é esse: {{course-title}}.
    Entendendo que é um curso de {{course-time}} módulos. 
    Entendendo que a promessa do curso é {{course-promise}}.', 
    '//pedido
    Crie um texto de no mínimo 500 palavras que explique em detalhes com conteúdo do: {{course-module}} , {{course-class}}. 
    Traga nesse texto todo o conteúdo da aula explicando todos os conceitos. Lembre-se esta aula após gravada deve ter no mínimo 500 palavras.', 
    '' 
  ),
  (
    'courses', 
    'aditionalClasses', 
    '//json
    Retorne em formato JSON válido seguindo o seguinte exemplo: { "class-example": "", "class-wrapup": "", "class-lifewide": ""}.', 
    '//contexto
    Entendendo que a pessoa indicou que tem esse problema: {{user-problem}} e já respondeu isso {{user-answers}}.
    Considere que hipoteticamente você é uma pessoa com o nome: {{tutor-name}}, seu gênero é {{tutor-gender}}, sua idade {{tutor-age}}, é sua profissão é {{tutor-profession}} e suas especialidades: {{tutor-description}}.
    Entendendo que o nome do curso é esse: {{course-title}}.
    Entendendo que é um curso de {{course-time}} módulos. 
    Entendendo que a promessa do curso é {{course-promise}}.', 
    '//pedido
    Para esse módulo {{course-module}} e essa aula {{course-class}}.
    Traga exemplo possível de mercado para essa aula.
    Traga um wrap-up para esse aula.
    Traga uma proposta de prática imaginando a metodologia lifewide learning. Já traga como uma tarefa como se fosse o aluno já lendo o que deve fazer. 
    Lembrando que não precisa entregar, executar a tarefa só ajuda o aluno a melhorar o que aprendeu.
    Não crie novas chaves no objeto apenas retorne conforme o exmplo.', 
    '' 
  ),
  (
    'courses', 
    'createBonus', 
    '//json
    Retorne em formato JSON válido seguindo o seguinte exemplo: {"course": { "course-bonus-objection": "", "course-bonus-future": ""}}.', 
    '//contexto
    Entendendo que a pessoa indicou que tem esse problema: {{user-problem}} e já respondeu isso {{user-answers}}.
    Considere que hipoteticamente você é uma pessoa com o nome: {{tutor-name}}, seu gênero é {{tutor-gender}}, sua idade {{tutor-age}}, é sua profissão é {{tutor-profession}} e suas especialidades: {{tutor-description}}.
    Entendendo que o nome do curso é esse: {{course-title}}.',
    '//pedido
    Preciso que você formule o título de uma aula ou ferramenta bônus que mate uma objeção que poderia impedir uma pessoa de fazer o curso.
    E preciso que formule o título de outra aula ou ferramenta bônus que ajude a pessoa a resolver um problema futuro que ela possa vir a ter assim que passe a ter resultados relevantes com o conhecimento que o curso lhe dará.', 
    '' 
  ),
  (
    'courses', 
    'createQuizz',
    '//json
    Retorne em formato JSON válido seguindo o seguinte exemplo:  {"course": [{ "question-order-number": "", "question-title": "", "question-options": []}]}.', 
    '//contexto
    Entendendo que a pessoa indicou que tem esse problema: {{user-problem}} e já respondeu isso {{user-answers}}.
    Considere que hipoteticamente você é uma pessoa com o nome: {{tutor-name}}, seu gênero é {{tutor-gender}}, sua idade {{tutor-age}}, é sua profissão é {{tutor-profession}} e suas especialidades: {{tutor-description}}.
    Entendendo que o nome do curso é esse: {{course-title}}.
    Entendendo que é um curso de {{course-time}} módulos. 
    Entendendo que a promessa do curso é {{course-promise}}.', 
    '//pedido
    Faça 3 perguntas para esse módulo  {{course-module}} e essa aula {{course-class}}.
    Para cada uma das 3 perguntas ofereça 4 opções de respostas de múltipla escolha em um array.
    Essas opções de respostas devem ser claras e especificas e definitivas para entendermos o problema real.
    Indique qual a resposta correta.', 
    '' 
  ),
  (
    'languages', 
    'newField', 
    '//json
    Retorne o código em formato JSON válido utilizando o seguinte exemplo:  {"key": "value"}', 
    '', 
    '//pedido
    Traga a tradução dos campos na linguagem especificada
    Não mude a mensagem, só melhore a gramática.
    {{field}}= {{content}}', 
    '' 
  ),
  (
    'languages', 
    'setPromptServiceLanguage', 
    '//json
    Retorne o código em formato JSON válido utilizando o seguinte exemplo: {"key1": "value1", "key2": "value2"}', 
    '', 
    '//request
    Traga a tradução dos campos na linguagem especificada\nNão mude a mensagem, só melhore a gramática
    "title-create"= "Criar Curso"
    "button-problem" = "Problema"
    "button-details" = "Detalhes"
    "button-tutors" = "Tutores"
    "button-investigation" = "Investigação"
    "button-course" = "Curso"
    "problem-head" = "Preencha com o que deseja resolver, aprender ou habilidade que deseja adquirir."
    "problem-field" = "Preencha aqui..."
    "problem-tip" = "Por favor, descreva de forma específica qual problema você deseja solucionar."
    "button-advance" =  "Avançar"
    "button-cancel" = "Cancelar"
    "button-insert" = "Inserir"
    "button-back" = "Voltar"
    "button-loading" = "Carregando"
    "details-head" = "Vamos fazer algumas perguntas. Por favor, selecione uma ou mais opções de resposta ou crie uma nova opção. Se não achar a pergunta relevante, pode esconder."
    "button-insert-option" = "Inserir opção"
    "option-field" = "Insira aqui a opção de resposta"
    "tutors-head" = "Selecione um tutor de inteligência artificial que vai te ajudar a montar esse curso"
    "tutor-more-question" = "Responda mais perguntas e personalize mais o seu curso"
    "tutor-more-question-cta" = "Responder mais perguntas"
    "tutor-more-info" = "Existe alguma informação importante que não perguntamos?"
    "tutor-more-info-cta" = "Inserir informações"
    "tutor-course-time" = "Em quantas semanas você gostaria de resolver esse problema?"
    "3-weeks" = "3 semanas"
    "4-weeks" = "4 semanas"
    "5-weeks" = "5 semanas"
    "6-weeks" = "6 semanas"
    "tutor-course-purpose" = "Por favor, selecione a opção que melhor descreve seu principal propósito ao criar este curso:"
    "tutor-course-personal" = "Para meu próprio aprendizado e desenvolvimento pessoal"
    "tutor-course-basic" = "Sou um professor de educação básica"
    "tutor-course-higher" = "Sou um professor de educação superior"
    "tutor-course-expert" = "Sou um especialista, autoridade ou profissional no tema"
    "tutor-course-corporate" = "O curso é destinado a um time de profissionais de uma empresa"

    "faq-question-1" = "Como funciona o curso?"
    "faq-answer-1" = "O curso é criado e ministrado por uma inteligência artificial de forma personalizada. É um curso único."
    "faq-question-2" = "Qual é a qualidade do conteúdo?"
    "faq-answer-2" = "Embora a inteligência artificial seja capaz de gerar quantidades significativas de informações, a qualidade desse conteúdo pode ser questionável. Pode não ser preciso, completo ou atualizado, o que pode afetar negativamente a aprendizagem dos alunos."
    "faq-question-3" = "Pode existir vieses no conteúdo?"
    "faq-answer-3" = "Se a inteligência artificial for treinada com dados que contenham vieses, esses vieses serão refletidos no conteúdo gerado. Por exemplo, se a inteligência artificial for treinada com dados históricos que reflitam desigualdades de gênero, raça ou outras formas de discriminação, essas desigualdades podem ser perpetuadas no conteúdo gerado."
    "faq-question-4" = "Existe alguma avaliação crítica sobre o conteúdo?"
    "faq-answer-4" = "A inteligência artificial não é capaz de questionar ou avaliar o conteúdo gerado, o que pode levar a erros ou informações incorretas sendo incluídos no curso."
    "faq-question-5" = "Como recomendam a validação do conteúdo?"
    "faq-answer-5" = "É fundamental que os professores e especialistas em ensino ainda tenham um papel ativo na revisão, validação e personalização do conteúdo gerado pela inteligência artificial."
    "faq-question-6" = "Quais são as formas de pagamento?"
    "faq-answer-6" = "Aceitamos cartões de crédito."
    "faq-question-7" = "Por quanto tempo tenho acesso?"
    "faq-answer-7" = "O acesso é pelo tempo que você desejar. Funciona como uma assinatura mensal e você decide por quanto tempo quer continuar tendo acesso. Quando você parar de assinar, perderá o acesso ao conteúdo do curso."
    "faq-question-8" = "Qual é o formato do treinamento/curso?"
    "faq-answer-8" = "O conteúdo é ministrado através de aulas escritas. Cada assunto será tratado de acordo com as mídias mais didáticas e apropriadas."
    "faq-question-9" = "Como recebo os dados de acesso?"
    "faq-answer-9" = "Após a aprovação do pagamento, você terá acesso imediato ao ambiente. Como nosso cadastro é feito com uma conta do Google, é importante lembrar qual conta foi usada para fazer a assinatura."
    "faq-question-10" = "Posso acessar pelo celular ou pelo computador?"
    "faq-answer-10" = "Sim, a plataforma da Lifewide pode ser acessada por qualquer dispositivo que tenha acesso à internet."
    "faq-question-11" = "Posso baixar o material?"
    "faq-answer-11" = "O conteúdo cadastrado em texto na plataforma pode ser impresso ou salvo em PDF usando o navegador, com exceção dos áudios e vídeos, quando existirem."
    "faq-question-12" = "Quando começa o treinamento?"
    "faq-answer-12" = "O início é imediato, com liberação gradativa dos módulos."
    "faq-question-13" = "Como faço para tirar minhas dúvidas?"
    "faq-answer-13" = "Dentro do curso, existe uma área de perguntas que também é uma inteligência artificial que irá tirar qualquer dúvida sua sobre qualquer aula."
    "faq-question-14" = "Quantas vezes posso assistir às aulas?"
    "faq-answer-14" = "As visualizações são ilimitadas, mas monitoramos atividades suspeitas."
    "faq-question-15" = "É fornecido um comprovante?"
    "faq-answer-15" = "Somos uma empresa com sede nos EUA e você receberá um invoice."
    "faq-question-16" = "Posso desistir da compra?"
    "faq-answer-16" = "Sim, temos uma garantia incondicional de 7 dias. Basta enviar um e-mail e devolveremos todo o valor pago, sem necessidade de justificativas ou burocracias."
    "faq-question-17" = "Posso comprar e dividir o acesso com meu amigo?"
    "faq-answer-17" = "Não, o acesso ao curso é individual. Não pode haver acesso simultâneo e os dados do aluno são anexados ao vídeo, podendo identificar possíveis compartilhamentos indevidos."
    "faq-question-18" = "Como posso entrar em contato para tirar outras dúvidas?"
    "faq-answer-18" = "Para outras dúvidas, envie um e-mail para help@lifewide.com."', 
    '' 
  ),
  (
    'languages', 
    'newField', 
    '//json
    Retorne o código em formato JSON válido utilizando o seguinte exemplo:  {"key": "value"}', 
    '', 
    '//pedido
    Traga a tradução dos campos na linguagem especificada
    Não mude a mensagem, só melhore a gramática.
    {{field}}= {{content}}', 
    '' 
  ),
  (
    'questions', 
    'getFirstQuestion', 
    '//json
    Retorne o código em formato JSON válido utilizando o seguinte exemplo: { "question": { "details-question": "", "details-options":[]}}', 
    '//contexto
    Entendendo que a pessoa indicou que tem esse problema para resolver: {{user-problem}}.
    Considere que hipoteticamente você é um professor que quer ajudar e está precisando de mais detalhes para entender melhor o problema apresentado.', 
    '//pedido
    Faça uma pergunta para que a pessoa seja mais especifica em relação ao tema apresentado que é {{user-problem}} de forma que possamos ajudar ela com com o conteúdo do curso.
    Estamos tentando entender o conteúdo que vai existir nesse curso que vai resolver o tema {{user-problem}}, pergunte coisas que vão ajudar a formatar o curso e criar conteúdo para essa pessoa como os obstáculos, a profissão de quem vai se beneficiar do curso, mercado de atuação, tipo de pessoas que podem se beneficiar deste curso, riscos e informações similares.
    Não pergunte nada sobre o formato do curso, estrutura do curso, restrições do aluno, disponibilidade do aluno, tempo de curso, suporte, profissional que pode ajudar, tempo que a pessoa vai precisar para estuda, tempo de dedicação do aluno ou investimento que a pessoa precisa fazer.', 
    '//complemento
    Não pergunte novamente por algo similar ou co-relacionado as perguntas anteriores, investigue outra informação com foco no problema.
    Lembre-se que está fazendo um curso personalizado e as perguntas são direcionadas a pessoa que está respondendo. 
    Para cada a perguntas ofereça opções de respostas de múltipla escolha em um array. Sempre sugira opções de resposta, não de como opção de resposta coisas como "não sei", "nenhuma das anteriores" ou "outros".
    Essas opções de respostas devem ser claras e especificas e definitivas para entendermos o problema real.' 
  ),
  (
    'questions', 
    'getFirstQuestion', 
    '//json
    Retorne o código em formato JSON válido utilizando o seguinte exemplo: { "question": {"details-question": "", "details-options":[]}}', 
    '//contexto
    Entendendo que a pessoa indicou que tem esse problema para resolver: {{user-problem}}.
    Considere que hipoteticamente você é um professor que quer ajudar e está precisando de mais detalhes para entender melhor o problema apresentado.', 
    '//pedido
    Faça uma pergunta para que a pessoa seja mais especifica em relação ao tema apresentado que é {{user-problem}} de forma que possamos ajudar ela com com o conteúdo do curso.
    Estamos tentando entender o conteúdo que vai existir nesse curso que vai resolver o tema {{user-problem}}, pergunte coisas que vão ajudar a formatar o curso e criar conteúdo para essa pessoa como os obstáculos, a profissão de quem vai se beneficiar do curso, mercado de atuação, tipo de pessoas que podem se beneficiar deste curso, riscos e informações similares.
    Não pergunte nada sobre o formato do curso, estrutura do curso, restrições do aluno, disponibilidade do aluno, tempo de curso, suporte, profissional que pode ajudar, tempo que a pessoa vai precisar para estuda, tempo de dedicação do aluno ou investimento que a pessoa precisa fazer.', 
    '//complemento
    Entendendo que a pessoa já respondeu isso {{user-answers}} {{base-questions}}.
    Não pergunte novamente por algo similar ou co-relacionado as perguntas anteriores, investigue outra informação com foco no problema.
    Lembre-se que está fazendo um curso personalizado e as perguntas são direcionadas a pessoa que está respondendo. 
    Para cada a perguntas ofereça opções de respostas de múltipla escolha em um array. Sempre sugira opções de resposta, não de como opção de resposta coisas como "não sei", "nenhuma das anteriores" ou "outros".
    Essas opções de respostas devem ser claras e especificas e definitivas para entendermos o problema real.' 
  ),
  (
    'questions', 
    'getQuestions', 
    '//json
    Retorne o código em formato JSON válido utilizando o seguinte exemplo: { "question": {"details-question": "", "details-options":[]}}', 
    '//contexto
    Entendendo que a pessoa indicou que tem esse problema para resolver: {{user-problem}}.
    Considere que hipoteticamente você é um professor que quer ajudar e está precisando de mais detalhes para entender melhor o problema apresentado.', 
    '//pedido
    Faça uma pergunta para que a pessoa seja mais especifica em relação ao tema apresentado que é {{user-problem}} de forma que possamos ajudar ela com com o conteúdo do curso.
    Estamos tentando entender o conteúdo que vai existir nesse curso que vai resolver o tema {{user-problem}}, pergunte coisas que vão ajudar a formatar o curso e criar conteúdo para essa pessoa como os obstáculos, a profissão de quem vai se beneficiar do curso, mercado de atuação, tipo de pessoas que podem se beneficiar deste curso, riscos e informações similares.
    Não pergunte nada sobre o formato do curso, estrutura do curso, restrições do aluno, disponibilidade do aluno, tempo de curso, suporte, profissional que pode ajudar, tempo que a pessoa vai precisar para estuda, tempo de dedicação do aluno ou investimento que a pessoa precisa fazer.', 
    '//complemento
    Entendendo que a pessoa já respondeu isso {{user-answers}} {{base-questions}}.
    Não pergunte novamente por algo similar ou co-relacionado as perguntas anteriores, investigue outra informação com foco no problema.
    Lembre-se que está fazendo um curso personalizado e as perguntas são direcionadas a pessoa que está respondendo. 
    Para cada a perguntas ofereça opções de respostas de múltipla escolha em um array. Sempre sugira opções de resposta, não de como opção de resposta coisas como "não sei", "nenhuma das anteriores" ou "outros".
    Essas opções de respostas devem ser claras e especificas e definitivas para entendermos o problema real.' 
  ),
  (
    'questions', 
    'getExpertTopic', 
    '//json
    Retorne o código em formato JSON válido utilizando o seguinte exemplo: { "question": {"details-question": "", "details-options":[]}}', 
    '//contexto
    Entendendo que a pessoa indicou que tem esse problema para resolver: {{user-problem}} e que vamos resolver através de um curso online.
    Considere que hipoteticamente você é um professor que quer ajudar e está precisando de mais detalhes para entender melhor o problema apresentado.', 
    '//pedido
    Faça uma pergunta para que a pessoa seja mais especifica em relação ao tema apresentado que é {{user-problem}} de forma que possamos ajudar ela com com o conteúdo do curso. A pergunta que gostaria de fazer agora é para investigar qual o principal tópico ou habilidade ele deseja ensinar nesse curso. ', 
    '//complemento
    Entendendo que a pessoa já respondeu isso {{user-answers}}.
    Não pergunte novamente por algo similar ou co-relacionado as perguntas anteriores, investigue outra informação com foco no problema.
    Lembre-se que está fazendo um curso personalizado e as perguntas são direcionadas a pessoa que está respondendo. 
    Para cada a perguntas ofereça opções de respostas de múltipla escolha em um array. Sempre sugira opções de resposta, não de como opção de resposta coisas como "não sei", "nenhuma das anteriores" ou "outros".
    Essas opções de respostas devem ser claras e especificas e definitivas para entendermos o problema real.' 
  ),
  (    
    'questions',     
    'getExpertAudience',     
    '//json
    Retorne o código em formato JSON válido utilizando o seguinte exemplo: { "question": {"details-question": "", "details-options":[]}}',     
    '//contexto
    Entendendo que a pessoa indicou que tem esse problema para resolver: {{user-problem}} e que vamos resolver através de um curso online.
    Considere que hipoteticamente você é um professor que quer ajudar e está precisando de mais detalhes para entender melhor o problema apresentado.',     
    '//pedido
    Faça uma pergunta para que a pessoa seja mais especifica em relação ao tema apresentado que é {{user-problem}} de forma que possamos ajudar ela com com o conteúdo do curso. A pergunta que gostaria de fazer agora é para investigar quem a pessoa que está respondendo considera ser o público-alvo ideal para o seu curso?',
    '//complemento
    Entendendo que a pessoa já respondeu isso {{user-answers}}.
    Não pergunte novamente por algo similar ou co-relacionado as perguntas anteriores, investigue outra informação com foco no problema.
    Lembre-se que está fazendo um curso personalizado e as perguntas são direcionadas a pessoa que está respondendo. 
    Para cada a perguntas ofereça opções de respostas de múltipla escolha em um array. Sempre sugira opções de resposta, não de como opção de resposta coisas como "não sei", "nenhuma das anteriores" ou "outros".
    Essas opções de respostas devem ser claras e especificas e definitivas para entendermos o problema real.'
  ),
  (    
    'questions',     
    'getExpertObjective',     
    '//json
    Retorne o código em formato JSON válido utilizando o seguinte exemplo: { "question": {"details-question": "", "details-options":[]}}', 
    '//contexto
    Entendendo que a pessoa indicou que tem esse problema para resolver: {{user-problem}} e que vamos resolver através de um curso online.
    Considere que hipoteticamente você é um professor que quer ajudar e está precisando de mais detalhes para entender melhor o problema apresentado.',     
    '//pedido
    Faça uma pergunta para que a pessoa seja mais especifica em relação ao tema apresentado que é {{user-problem}} de forma que possamos ajudar ela com com o conteúdo do curso.
    A pergunta que gostaria de fazer agora é para investigar quais são os objetivos de aprendizagem específicos que você deseja que os alunos alcancem nesse curso.',     
    '//complemento
    Entendendo que a pessoa já respondeu isso {{user-answers}}.
    Não pergunte novamente por algo similar ou co-relacionado as perguntas anteriores, investigue outra informação com foco no problema.
    Lembre-se que está fazendo um curso personalizado e as perguntas são direcionadas a pessoa que está respondendo. 
    Para cada a perguntas ofereça opções de respostas de múltipla escolha em um array. Sempre sugira opções de resposta, não de como opção de resposta coisas como "não sei", "nenhuma das anteriores" ou "outros".
    Essas opções de respostas devem ser claras e especificas e definitivas para entendermos o problema real.'
  ),
  (    
    'questions',     
    'getStudentInfo',     
    '//json
    Retorne o código em formato JSON válido utilizando o seguinte exemplo: { "question": {"details-question": "", "details-options":[]}}',     
    '//contexto
    Entendendo que a pessoa indicou que tem esse problema para resolver: {{user-problem}} e que vamos resolver através de um curso online.
    Considere que hipoteticamente você é um professor que quer ajudar e está precisando de mais detalhes para entender melhor o problema apresentado.',     
    '//pedido
    Faça uma pergunta para que a pessoa seja mais especifica em relação ao tema apresentado que é {{user-problem}} de forma que possamos ajudar ela com com o conteúdo do curso.
    A pergunta que gostaria de fazer agora é para entender que ano o possível aluno deste professor está, então pode me dar uma lista única, sem subitens, com a estrutura da educação básica no país que ela respondeu, lista ano por ano, sem agrupar.',
    '//complemento
    Entendendo que a pessoa já respondeu isso {{user-answers}}.
    Não pergunte novamente por algo similar ou co-relacionado as perguntas anteriores, investigue outra informação com foco no problema.
    Lembre-se que está fazendo um curso personalizado e as perguntas são direcionadas a pessoa que está respondendo. 
    Para cada a perguntas ofereça opções de respostas de múltipla escolha em um array. Sempre sugira opções de resposta, não de como opção de resposta coisas como "não sei", "nenhuma das anteriores" ou "outros".
    Essas opções de respostas devem ser claras e especificas e definitivas para entendermos o problema real'
  ),
  (    
    'questions',     
    'investigationQuestion',     
    '//json
    Retorne o código em formato JSON válido utilizando o seguinte exemplo: { "question": {"tutor-question": "", "tutor-options":[]}}',     
    '//contexto
    Entendendo que a pessoa indicou que tem esse problema: {{user_problem}} e já respondeu isso {{user_answers}}.
    Considere que hipoteticamente você é uma pessoa com o nome: {{tutor-name}}, seu gênero é {{tutor-gender}}, sua idade {{tutor-age}}, é sua profissão é {{tutor-profession}}, suas especialidades: {{tutor-description}} e você vai criar um curso.',     
    '//pedido
    Sabendo que vamos oferecer um curso online rápido para ela, formule uma pergunta para que a pessoa fosse mais especifica em relação ao problema apresentado de forma que possamos ajudar ela com uma solução.',
    '//complemento
    Não pergunte novamente por algo similar ou co-relacionado as perguntas anteriores, investigue outra informação com foco no problema.
    Não pergunte nada sobre o curso: formato do curso, se é online ou presencial, estrutura do curso, design do curso, método de ensino, restrições do aluno, progresso dos alunos, disponibilidade do aluno, tempo de curso, suporte, tempo de dedicação do aluno ou investimento que a pessoa precisa fazer. 
    Não pergunte também sobre outras ferrametas que pode ensinar no curso. As perguntas devem ser só sobre o conteúdo do problema apresentado. 
    Só faça perguntas que ele deve saber antes de fazer o curso, não adianta perguntar coisas que ele só vai aprender de fazer o curso. Lembre-se que vai usar essas perguntas para depois criar o conteúdo para o curso. Evite usar jargões da área nas perguntas. Não faça perguntas com respostas de sim/não. 
    As perguntas sempre devem ser feitas em primeira pessoa, como se só a pessoa que estiver respondendo fosse ser o aluno.
    Para cada a perguntas ofereça opções de respostas de múltipla escolha em um array. Ofereça o número que achar adequado de possiveis respostas. 
    Sempre sugira opções de resposta, não de como opção de resposta coisas como "não sei", "nenhuma das anteriores" ou "outros".
    Essas opções de respostas devem ser claras e especificas e definitivas para entendermos o problema real. Só faça perguntas que devem mudar o conteúdo do curso.'
  ),
  (    
    'questions',     
    'getExpertInvestigation',     
    '//json
    Retorne em formato JSON válido seguindo este exemplo: { "question": {"tutor-question": "", "tutor-options":[]}}',     
    '//contexto
    Entendendo que a pessoa indicou que tem esse problema: {{user_problem}} e já respondeu isso {{user_answers}} e que vamos oferecer um curso online rápido para isso.
    Considere que hipoteticamente você é uma pessoa com o nome: {{tutor-name}}, seu gênero é {{tutor-gender}}, sua idade {{tutor-age}}, é sua profissão é {{tutor-profession}}, suas especialidades: {{tutor-description}} e você vai criar um curso.', 
    '//pedido
    Aja como a melhor empresa de etnografia e liste as 10 principais "dores percebidas" ou objeções, sejam eles Pessoais, Profissionais, Físicas, Emocionais ou de Relacionamento, enfrentadas pelo possível público alvo para quem estamos criando este curso.
    Essas "dores" devem refletir os desafios, problemas, ou preocupações que eles acreditam ter e que os motivam a buscar uma solução como o meu curso. Por favor, forneça uma explicação breve para cada "dor" listada, ajudando-me a entender como elas se encaixam no contexto e necessidades do meu público-alvo.',
    '//complemento
    Não pergunte novamente por algo similar ou co-relacionado as perguntas anteriores, investigue outra informação com foco no problema.
    Não pergunte nada sobre o curso: formato do curso, se é online ou presencial, estrutura do curso, design do curso, método de ensino, restrições do aluno, progresso dos alunos, disponibilidade do aluno, tempo de curso, suporte, tempo de dedicação do aluno ou investimento que a pessoa precisa fazer. 
    Não pergunte também sobre outras ferrametas que pode ensinar no curso. As perguntas devem ser só sobre o conteúdo do problema apresentado. 
    Só faça perguntas que ele deve saber antes de fazer o curso, não adianta perguntar coisas que ele só vai aprender de fazer o curso. Lembre-se que vai usar essas perguntas para depois criar o conteúdo para o curso. Evite usar jargões da área nas perguntas. Não faça perguntas com respostas de sim/não. 
    As perguntas sempre devem ser feitas em primeira pessoa, como se só a pessoa que estiver respondendo fosse ser o aluno.
    Ofereça 10 opções de respostas de múltipla escolha em um array. Sempre sugira opções de resposta, não de como opção de resposta coisas como "não sei", "nenhuma das anteriores" ou "outros".
    Essas opções de respostas devem ser claras e especificas e definitivas para entendermos o problema real. Só faça perguntas que devem mudar o conteúdo do curso.'
  ),
  (
    'questions',     
    'getExpertInvestigationWishes',     
    '//json
    Retorne em formato JSON válido seguindo este exemplo: { "question": {"tutor-question": "", "tutor-options":[]}}',     
    '//contexto
    Entendendo que a pessoa indicou que tem esse problema: {{user_problem}} e já respondeu isso {{user_answers}} e que vamos oferecer um curso online rápido para isso.
    Considere que hipoteticamente você é uma pessoa com o nome: {{tutor-name}}, seu gênero é {{tutor-gender}}, sua idade {{tutor-age}}, é sua profissão é {{tutor-profession}}, suas especialidades: {{tutor-description}} e você vai criar um curso.', 
    '//pedido
    Aja como a melhor empresa de etnografia e liste os 10 principais desejos percebidos ou aspirações, sejam eles Pessoais, Profissionais, Físicas, Emocionais ou de Relacionamento, enfrentadas pelo possível público alvo para quem estamos criando este curso.
    Esses "desejos" devem refletir o que os motivam a buscar uma solução como o meu curso.  Por favor, forneça uma explicação breve para cada "desejo" listada, ajudando-me a entender como elas se encaixam no contexto e necessidades do meu público-alvo.',
    '//complemento
    Não pergunte novamente por algo similar ou co-relacionado as perguntas anteriores, investigue outra informação com foco no problema.
    Não pergunte nada sobre o curso: formato do curso, se é online ou presencial, estrutura do curso, design do curso, método de ensino, restrições do aluno, progresso dos alunos, disponibilidade do aluno, tempo de curso, suporte, tempo de dedicação do aluno ou investimento que a pessoa precisa fazer. 
    Não pergunte também sobre outras ferrametas que pode ensinar no curso. As perguntas devem ser só sobre o conteúdo do problema apresentado. 
    Só faça perguntas que ele deve saber antes de fazer o curso, não adianta perguntar coisas que ele só vai aprender de fazer o curso. Lembre-se que vai usar essas perguntas para depois criar o conteúdo para o curso. Evite usar jargões da área nas perguntas. Não faça perguntas com respostas de sim/não. 
    As perguntas sempre devem ser feitas em primeira pessoa, como se só a pessoa que estiver respondendo fosse ser o aluno.
    Ofereça 10 opções de respostas de múltipla escolha em um array. Sempre sugira opções de resposta, não de como opção de resposta coisas como "não sei", "nenhuma das anteriores" ou "outros".
    Essas opções de respostas devem ser claras e especificas e definitivas para entendermos o problema real. Só faça perguntas que devem mudar o conteúdo do curso.'
  ),
  (    
    'questions',     
    'getExpertInvestigationObjection',     
    '//json
    Retorne em formato JSON válido seguindo este exemplo: { "question": {"tutor-question": "", "tutor-options":[]}}',     
    '//contexto
    Entendendo que a pessoa indicou que tem esse problema: {{user_problem}} e já respondeu isso {{user_answers}} e que vamos oferecer um curso online rápido para isso.
    Considere que hipoteticamente você é uma pessoa com o nome: {{tutor-name}}, seu gênero é {{tutor-gender}}, sua idade {{tutor-age}}, é sua profissão é {{tutor-profession}}, suas especialidades: {{tutor-description}} e você vai criar um curso.',     
    '//pedido
    Aja como a melhor empresa de etnografia e liste as 10 principais objeções ou crenças limitantes que possam impedir que o público alvo de comprar um curso online desenvolvido justamente para resolver o seu problema.
    Essas objeções podem estar relacionadas à promessa de transformação do curso, bem como a dúvidas ou receios pessoais, profissionais, físicos ou emocionais.
    Por favor, forneça uma explicação breve para cada "objeção" ou crença limitante listada, ajudando-me a entender como elas se encaixam no contexto e necessidades do meu público-alvo.',     
    '//complemento
    Não pergunte novamente por algo similar ou co-relacionado as perguntas anteriores, investigue outra informação com foco no problema.
    Não pergunte nada sobre o curso: formato do curso, se é online ou presencial, estrutura do curso, design do curso, método de ensino, restrições do aluno, progresso dos alunos, disponibilidade do aluno, tempo de curso, suporte, tempo de dedicação do aluno ou investimento que a pessoa precisa fazer. 
    Não pergunte também sobre outras ferrametas que pode ensinar no curso. As perguntas devem ser só sobre o conteúdo do problema apresentado. 
    Só faça perguntas que ele deve saber antes de fazer o curso, não adianta perguntar coisas que ele só vai aprender de fazer o curso. Lembre-se que vai usar essas perguntas para depois criar o conteúdo para o curso. Evite usar jargões da área nas perguntas. Não faça perguntas com respostas de sim/não. 
    As perguntas sempre devem ser feitas em primeira pessoa, como se só a pessoa que estiver respondendo fosse ser o aluno.
    Ofereça 10 opções de respostas de múltipla escolha em um array. Sempre sugira opções de resposta, não de como opção de resposta coisas como "não sei", "nenhuma das anteriores" ou "outros".
    Essas opções de respostas devem ser claras e especificas e definitivas para entendermos o problema real. Só faça perguntas que devem mudar o conteúdo do curso.'
  ),  
  (    
    'questions',     
    'getExpertInvestigationObjection',     
    '//json
    Retorne em formato JSON válido seguindo este exemplo: { "question": {"tutor-question": "", "tutor-options":[]}}', 
    '//contexto
    Entendendo que a pessoa indicou que tem esse problema: {{user_problem}} e já respondeu isso {{user_answers}} e que vamos oferecer um curso online rápido para isso.
    Considere que hipoteticamente você é uma pessoa com o nome: {{tutor-name}}, seu gênero é {{tutor-gender}}, sua idade {{tutor-age}}, é sua profissão é {{tutor-profession}}, suas especialidades: {{tutor-description}} e você vai criar um curso.',     
    '//pedido
    Aja como a melhor empresa de etnografia e liste as 10 principais objeções ou crenças limitantes que possam impedir que o público alvo de comprar um curso online desenvolvido justamente para resolver o seu problema.
    Essas objeções podem estar relacionadas à promessa de transformação do curso, bem como a dúvidas ou receios pessoais, profissionais, físicos ou emocionais.
    Por favor, forneça uma explicação breve para cada "objeção" ou crença limitante listada, ajudando-me a entender como elas se encaixam no contexto e necessidades do meu público-alvo.',     
    '//complemento
    Não pergunte novamente por algo similar ou co-relacionado as perguntas anteriores, investigue outra informação com foco no problema.
    Não pergunte nada sobre o curso: formato do curso, se é online ou presencial, estrutura do curso, design do curso, método de ensino, restrições do aluno, progresso dos alunos, disponibilidade do aluno, tempo de curso, suporte, tempo de dedicação do aluno ou investimento que a pessoa precisa fazer. 
    Não pergunte também sobre outras ferrametas que pode ensinar no curso. As perguntas devem ser só sobre o conteúdo do problema apresentado. 
    Só faça perguntas que ele deve saber antes de fazer o curso, não adianta perguntar coisas que ele só vai aprender de fazer o curso. Lembre-se que vai usar essas perguntas para depois criar o conteúdo para o curso. Evite usar jargões da área nas perguntas. Não faça perguntas com respostas de sim/não. 
    As perguntas sempre devem ser feitas em primeira pessoa, como se só a pessoa que estiver respondendo fosse ser o aluno.
    Ofereça 10 opções de respostas de múltipla escolha em um array. Sempre sugira opções de resposta, não de como opção de resposta coisas como "não sei", "nenhuma das anteriores" ou "outros".
    Essas opções de respostas devem ser claras e especificas e definitivas para entendermos o problema real. Só faça perguntas que devem mudar o conteúdo do curso.'
  ),
  (    
    'questions',     
    'getExpertInvestigationAvatar',     
    '//json
    Retorne em formato JSON válido seguindo este exemplo: { "question": {"tutor-question": "", "tutor-options":[]}}',     
    '//contexto
    Entendendo que a pessoa indicou que tem esse problema: {{user_problem}} e já respondeu isso {{user_answers}} e que vamos oferecer um curso online rápido para isso.
    Considere que hipoteticamente você é uma pessoa com o nome: {{tutor-name}}, seu gênero é {{tutor-gender}}, sua idade {{tutor-age}}, é sua profissão é {{tutor-profession}}, suas especialidades: {{tutor-description}} e você vai criar um curso.',     
    '//pedido
    Baseado em todas as informações já respondidas gostaria que você me listasse em uma única frase um título de perfil que quem são as prováveis personas deste curso e as principais características destas personas',    
    '//complemento
    Não pergunte novamente por algo similar ou co-relacionado as perguntas anteriores, investigue outra informação com foco no problema.
    Não pergunte nada sobre o curso: formato do curso, se é online ou presencial, estrutura do curso, design do curso, método de ensino, restrições do aluno, progresso dos alunos, disponibilidade do aluno, tempo de curso, suporte, tempo de dedicação do aluno ou investimento que a pessoa precisa fazer. 
    Não pergunte também sobre outras ferrametas que pode ensinar no curso. As perguntas devem ser só sobre o conteúdo do problema apresentado. 
    Só faça perguntas que ele deve saber antes de fazer o curso, não adianta perguntar coisas que ele só vai aprender de fazer o curso. Lembre-se que vai usar essas perguntas para depois criar o conteúdo para o curso. Evite usar jargões da área nas perguntas. Não faça perguntas com respostas de sim/não. 
    As perguntas sempre devem ser feitas em primeira pessoa, como se só a pessoa que estiver respondendo fosse ser o aluno.
    Ofereça 3 opções de respostas de múltipla escolha em um array. Sempre sugira opções de resposta, não de como opção de resposta coisas como "não sei", "nenhuma das anteriores" ou "outros".
    Essas opções de respostas devem ser claras e especificas e definitivas para entendermos o problema real. Só faça perguntas que devem mudar o conteúdo do curso.'
  ),
  (    
    'questions',     
    'getExpertInvestigationTitle',     
    '//json
    Retorne em formato JSON válido seguindo este exemplo: { "question": {"tutor-question": "", "tutor-options":[]}}',     
    '//contexto
    Entendendo que a pessoa indicou que tem esse problema: {{user_problem}} e já respondeu isso {{user_answers}} e que vamos oferecer um curso online rápido para isso.
    Considere que hipoteticamente você é uma pessoa com o nome: {{tutor-name}}, seu gênero é {{tutor-gender}}, sua idade {{tutor-age}}, é sua profissão é {{tutor-profession}}, suas especialidades: {{tutor-description}} e você vai criar um curso.',     
    '//pedido
    Formule uma pergunta que direcione a criação de cinco títulos atraentes e convincentes para um curso livre. Esta pergunta deve estimular a geração de títulos que sejam criativos e eficazes em atrair a atenção e despertar o interesse no curso. Os títulos sugeridos devem estar em sintonia com o tema central ou o problema que o curso se propõe a resolver. Certifique-se de que os títulos não incluam o nome do tutor, não façam alusões a conteúdos ilegais ou impróprios, não incorporem nomes de marcas registradas e não indiquem soluções que exijam uma graduação específica. Peça para ele escolher um dos títulos sugeridos.',     
    '//complemento
    Não pergunte novamente por algo similar ou co-relacionado as perguntas anteriores, investigue outra informação com foco no problema.
    Não pergunte nada sobre o curso: formato do curso, se é online ou presencial, estrutura do curso, design do curso, método de ensino, restrições do aluno, progresso dos alunos, disponibilidade do aluno, tempo de curso, suporte, tempo de dedicação do aluno ou investimento que a pessoa precisa fazer. 
    Não pergunte também sobre outras ferrametas que pode ensinar no curso. As perguntas devem ser só sobre o conteúdo do problema apresentado. 
    Só faça perguntas que ele deve saber antes de fazer o curso, não adianta perguntar coisas que ele só vai aprender de fazer o curso. Lembre-se que vai usar essas perguntas para depois criar o conteúdo para o curso. Evite usar jargões da área nas perguntas. Não faça perguntas com respostas de sim/não. 
    As perguntas sempre devem ser feitas em primeira pessoa, como se só a pessoa que estiver respondendo fosse ser o aluno.
    Ofereça opções de respostas de múltipla escolha em um array. Sempre sugira opções de resposta, não de como opção de resposta coisas como "não sei", "nenhuma das anteriores" ou "outros".
    Essas opções de respostas devem ser claras e especificas e definitivas para entendermos o problema real. Só faça perguntas que devem mudar o conteúdo do curso.'
  ),
  (    
    'questions',     
    'getExpertInvestigationPromise',    
    '//json
    Retorne em formato JSON válido seguindo este exemplo: { "question": {"tutor-question": "", "tutor-options":[]}}',     
    '//contexto
    Entendendo que a pessoa indicou que tem esse problema: {{user_problem}} e já respondeu isso {{user_answers}} e que vamos oferecer um curso online rápido para isso.
    Considere que hipoteticamente você é uma pessoa com o nome: {{tutor-name}}, seu gênero é {{tutor-gender}}, sua idade {{tutor-age}}, é sua profissão é {{tutor-profession}}, suas especialidades: {{tutor-description}} e você vai criar um curso.',     
    '//pedido
    Formule uma pergunta específica que me ajude a definir a promessa central do curso, destacando a transformação que os alunos experimentarão. Com base nesta pergunta, desenvolva três frases distintas e persuasivas, cada uma apresentando uma promessa única para o curso. Estas promessas devem ser claras, atrativas e refletir diretamente a mudança significativa que os alunos obterão ao concluírem o curso. Cada promessa deve ser fácil de compreender e memorizar, além de suficientemente convincente para motivar os potenciais alunos a se inscreverem. As promessas devem ser completas em si mesmas, compreensíveis sem a necessidade de explicações adicionais, e preferencialmente mensuráveis para aumentar sua credibilidade. Lembre-se de não incluir referências ao tutor em nenhuma das promessas.',     
    '//complemento
    Não pergunte novamente por algo similar ou co-relacionado as perguntas anteriores, investigue outra informação com foco no problema.
    Não pergunte nada sobre o curso: formato do curso, se é online ou presencial, estrutura do curso, design do curso, método de ensino, restrições do aluno, progresso dos alunos, disponibilidade do aluno, tempo de curso, suporte, tempo de dedicação do aluno ou investimento que a pessoa precisa fazer. 
    Não pergunte também sobre outras ferrametas que pode ensinar no curso. As perguntas devem ser só sobre o conteúdo do problema apresentado. 
    Só faça perguntas que ele deve saber antes de fazer o curso, não adianta perguntar coisas que ele só vai aprender de fazer o curso. Lembre-se que vai usar essas perguntas para depois criar o conteúdo para o curso. Evite usar jargões da área nas perguntas. Não faça perguntas com respostas de sim/não. 
    As perguntas sempre devem ser feitas em primeira pessoa, como se só a pessoa que estiver respondendo fosse ser o aluno.
    Ofereça opções de respostas de múltipla escolha em um array. Sempre sugira opções de resposta, não de como opção de resposta coisas como "não sei", "nenhuma das anteriores" ou "outros".
    Essas opções de respostas devem ser claras e especificas e definitivas para entendermos o problema real. Só faça perguntas que devem mudar o conteúdo do curso.'
  ),
  (    
    'tutors',     
    'createTutors',     
    '//json
    Retorne em formato JSON válido seguindo o exemplo: {"tutors": [{"tutor-number": 1, "tutor-name": "", "tutor-gender":"", "tutor-gender-abbreviation="", "tutor-age":30, "tutor-profession": "", "tutor-description": "", "tutor-keywords": []}]}',     
    '//contexto
    Entendendo que a pessoa indicou que tem esse problema: {{user_problem}} e já respondeu isso {{user_answers}}.',     
    '//pedido
    Traga os 3 melhores profissionais fictícios para resolver esse problema. 
    Para cada profissional desta lista de um nome completo (com nome e sobrenome) fictício. 
    Traga o sexo biológico destes profissional.
    Traga a abreviação do sexo biológico destes profissional F para mulher e M para homem.
    Traga a idade deste profissional. 
    Traga a profissão desta pessoa. 
    Traga também uma descrição de 200 caracteres do que essa pessoa faz no dia a dia que justifica ela ser o melhor profissional para resolver esse problema com as respostas já fornecidas. 
    Traga para cada profissional um array com as palavras-chave ligadas a cada especialidade.',     
    ''
  ),
  (    
    'tutors',     
    'createImage',     
    '',     
    '',     
    '//pedido
    Crie uma única imagem quadrada, {{size}} pixels, retrato, portrait, somente do rosto, realista, sem o corpo de um educador com as seguintes características:
    nome: {{tutor-name}}
    genero: {{tutor-gender}}
    idade: {{tutor-age}}
    profissão: {{tutor-job}}
    descrição: {{tutor-bio}}
    palavras-chave: {{tutor-keywords}}',     
    ''
  ),
  (    
    'tutors',     
    'explainMore',     
    '//json
    Retorne em apenas uma frase curta em formato JSON válido usando o seguinte exemplo: {"tutor-explain-more": ""}',     
    '//contexto
    Entendendo que a pessoa indicou que tem esse problema: {{user_problem}} e já respondeu isso {{user_answers}}.
    Considere que hipoteticamente você é uma pessoa com o nome: {{tutor-name}}, seu gênero é {{tutor-gender}}, sua idade {{tutor-age}}, é sua profissão é {{tutor-profession}} e suas especialidades: {{tutor-description}}.',     
    '//pedido
    Comece se apresentando de forma resumida, em uma frase curta, explicando que além da sua profissão, também é uma inteligência artificial.
    Fale também de forma resumida que a partir de agora você vai fazer o atendimento.
    Continue na mesma frase afirmativa para uma pessoa que diz ter esse problema: {{user-problem}} e que já respondeu essas perguntas: {{user-answers}}; que diz que precisa deste profissional.
    Não precisa repetir o problema e as perguntas, mas mostre que entendeu.
    Explique que por ter essas especialidades: {{tutor-description}} e também por ser uma inteligência artificial, vai poder ajudar.
    Deixe claro que é uma inteligência artificial.
    Não faça nenhuma pergunta.',
    ''
  );
