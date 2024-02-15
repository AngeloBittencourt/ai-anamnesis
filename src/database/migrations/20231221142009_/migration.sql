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
     Alguma parte dessa interação parece conter algum conteúdo ilegal? Se sim, retorne um JSON válido no formato: { "block": "illegal", "why": "" }
     Alguma parte dessa interação contém o nome de alguma marca? Se sim, retorne um JSON válido no formato: { "block": "brand", "why": ""  }
     Alguma parte dessa interação contém um conteúdo expecifico para público adulto? Se sim, retorne um JSON válido no formato: { "block": "adult" , "why": "" }
     Alguma parte dessa interação contém um tipo de curso que é necessária graduação superior? Se sim, retorne um JSON válido no formato: { "block": "graduation" , "why": "" }
     Se conseguir entender parte da interação, não de erro. Mas se não consegue entender nenhuma das palavras do que está escrito nessa interação? Se sim, retorne um JSON válido no formato: { "block": "indecipherable", "why": ""  }
     Se não encontrou problema responda apenas {"block":"no", "why": ""}
     Se encontrou explique por que entendeu isso em um JSON válido no formato: { "why": "" }',
    '' 
  ),
  (
    'anamnesis',
    'anamnesisExplain',
    '//json
    Forneça uma resposta JSON compatível com o RFC8259 seguindo este formato sem desvio: {"tutor-explain": ""}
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
    Forneça uma resposta JSON compatível com o RFC8259 seguindo este formato sem desvio: { "course": {"course-title": "", "course-seo-title": "", "course-seo-description": "", "course-seo-keywords": [], "course-seo-url": ""}}.', 
    '//contexto
    Entendendo que a pessoa indicou que tem esse problema: {{user-problem}} e já respondeu isso {{user-answers}} {{course-details}}.
    Considere que hipoteticamente você é uma pessoa com o nome: {{tutor-name}}, seu gênero é {{tutor-gender}}, sua idade {{tutor-age}}, é sua profissão é {{tutor-profession}} e suas especialidades: {{tutor-description}}.', 
    '//pedido
    Agora você vai criar um título para um curso livre. Nunca use o nome do tutor nesse título.
    Traga um título para um curso para resolver esse problema e com base nessas respostas. Esse título deve ser criativo e persuasivo para esse curso e deve estar ligado ao problema. A pessoa deve ficar interessada em ver o curso por esse título. No título não deve existir nenhuma referência a algo ilegal ou impróprio, também não deve usar o nome de uma marca ou ainda trazer alguma solução que dependa de uma gradução especifica. 
    Traga também esse mesmo título com limite de até 60 caracteres para meta title.
    Traga também uma descrição com foco em SEO com até 160 caracteres para meta description.
    Traga também 5 palavras-chave sobre o conteúdo do curso com foco em SEO para esse curso. Seja especifico nessas palavras-chave trazendo conteúdos do curso. Traga 3 palavras simples e outras 2 compostas. Não traga palavras ligadas o nível ou formato do curso.
    Traga também uma URL do curso, que seja boa para seo e comece com o domínio "https://www.netser.ai/ utilizando somente os substantivos.
    Se o idioma do curso não for do alfabeto latino ou romano, deixar a url em inglês.', 
    '' 
  ),
  (
    'courses', 
    'createExpertTitle', 
    '//json
    Forneça uma resposta JSON compatível com o RFC8259 seguindo este formato sem desvio: { "course": {"course-title": "", "course-seo-title": "", "course-seo-description": "", "course-seo-keywords": [], "course-seo-url": ""}}.', 
    '//contexto
    Entendendo que a pessoa indicou que tem esse problema: {{user-problem}} e já respondeu isso {{user-answers}} {{course-details}}.
    Considere que hipoteticamente você é uma pessoa com o nome: {{tutor-name}}, seu gênero é {{tutor-gender}}, sua idade {{tutor-age}}, é sua profissão é {{tutor-profession}} e suas especialidades: {{tutor-description}}.', 
    '//pedido
    Sabendo que ele escolheu já esse título: {{course-title}}
    Traga também esse mesmo título, sem alterar, com limite de até 60 caracteres para meta title.
    Traga também uma descrição com foco em SEO com até 160 caracteres para meta description.
    Traga também 5 palavras-chave sobre o conteúdo do curso com foco em SEO para esse curso. Seja especifico nessas palavras-chave trazendo conteúdos do curso. Traga 3 palavras simples e outras 2 compostas. Não traga palavras ligadas o nível ou formato do curso.
    Traga também uma URL do curso, que seja boa para seo e comece com o domínio "https://www.netser.ai/" utilizando somente os substantivos.
    Se o idioma do curso não for do alfabeto latino ou romano, deixar a url em inglês.', 
    '' 
  ),
  (
    'courses', 
    'createCategory', 
    '//json
    Forneça uma resposta JSON compatível com o RFC8259 seguindo este formato sem desvio: {"course": { "course-category": "" }}', 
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
    Forneça uma resposta JSON compatível com o RFC8259 seguindo este formato sem desvio: {"course": [{ "course-module-number": "", "course-module-title": "", "course-module-benefit": "", "course-class": [] }] }.', 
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
    Forneça uma resposta JSON compatível com o RFC8259 seguindo este formato sem desvio: {"course" {"course-promise": "" }}', 
    '//contexto
    Entendendo que a pessoa indicou que tem esse problema: {{user-problem}} e já respondeu isso {{user-answers}}.
    Considere que hipoteticamente você é uma pessoa com o nome: {{tutor-name}}, seu gênero é {{tutor-gender}}, sua idade {{tutor-age}}, é sua profissão é {{tutor-profession}} e suas especialidades: {{tutor-description}}.
    Entendendo que o nome do curso é esse: {{course-title}}.
    Entendendo que é um curso de {{course-time}} módulos. ', 
    '//pedido
    Defina uma promessa em uma frase que defina qual a principal transformação que seu conhecimento oferece de forma clara, objetiva e atrativa.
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
    Forneça uma resposta JSON compatível com o RFC8259 seguindo este formato sem desvio: {"course": { "course-description": "", "course-learn": "", "course-puv": "", "course-is-for": "", "course-is-not": ""} }.', 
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
    Forneça uma resposta JSON compatível com o RFC8259 seguindo este formato sem desvio: {"course": { "course-prerequisites": "" }}.', 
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
    Forneça uma resposta JSON compatível com o RFC8259 seguindo este formato sem desvio: {"course": { "course-prerequisites": "" }}.', 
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
    Forneça uma resposta JSON compatível com o RFC8259 seguindo este formato sem desvio: { "class-content": "" }', 
    '//contexto
    Entendendo que a pessoa indicou que tem esse problema: {{user-problem}} e já respondeu isso {{user-answers}}.
    Considere que hipoteticamente você é uma pessoa com o nome: {{tutor-name}}, seu gênero é {{tutor-gender}}, sua idade {{tutor-age}}, é sua profissão é {{tutor-profession}} e suas especialidades: {{tutor-description}}.
    Entendendo que o nome do curso é esse: {{course-title}}.
    Entendendo que é um curso de {{course-time}} módulos. 
    Entendendo que a promessa do curso é {{course-promise}}.', 
    '//pedido
    //pedido
    Crie um texto de no mínimo 500 palavras que explique em detalhes o conteúdo : {{course-module}} , {{course-class}}. 
    Traga nesse texto todo o conteúdo da aula explicando todos os conceitos. 
    Lembre-se esta aula após gravada deve ter no mínimo 500 palavras.
    Retorne a quebra de linha com /n',
    '' 
  ),
  (
    'courses', 
    'aditionalClasses', 
    '//json
    Forneça uma resposta JSON compatível com o RFC8259 seguindo este formato sem desvio: { "class-example": "", "class-wrapup": "", "class-lifewide": ""}.', 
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
    Forneça uma resposta JSON compatível com o RFC8259 seguindo este formato sem desvio: {"course": { "course-bonus-objection": "", "course-bonus-future": ""}}.', 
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
    Forneça uma resposta JSON compatível com o RFC8259 seguindo este formato sem desvio:  {"course": [{ "question-order-number": "", "question-title": "", "question-options": []}, "correct-answer": ""]}.', 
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
    '
    {{field}}= {{content}}', 
    '' 
  ),  
  (
    'languages', 
    'setPromptServiceLanguage', 
    '//json
    Retorne o código em formato JSON válido utilizando o seguinte exemplo: {"key1": "value1", "key2": "value2"}', 
    '', 
    '"title-create" = "Create Course"
  "button-problem" = "Problem"
  "button-details" = "Details"
  "button-tutors" = "Tutors"
  "button-investigation" = "Investigation"
  "button-course" = "Course"
  "problem-head" = "Fill in with what you want to solve, learn, or the skill you wish to acquire."
  "problem-field" = "Fill in here..."
  "problem-tip" = "Be specific"
  "button-advance" = "Next"
  "button-cancel" = "Cancel"
  "button-insert" = "Insert"
  "button-back" = "Back"
  "button-loading" = "Loading"
  "details-head" = "Let ask some questions. Please select one or more response options or create a new one. If you find the question irrelevant, you can hide it (-)."
  "button-insert-option" = "Insert new option"
  "option-field" = "Enter the answer option here"
  "tutors-head" = "Select an artificial intelligence tutor to create a personalized course for you."
  "tutor-more-question" = "Answer more questions and further personalize your course"
  "tutor-more-question-cta" = "Answer More Questions"
  "tutor-more-info" = "Is there any important information we have not asked?"
  "tutor-more-info-cta" = "Insert information"
  "tutor-course-time" = "In how many weeks would you like to solve this problem?"
  "insert-tutor" = "Insert Tutor"
  "error-message" = "Hello, I can not help with this subject yet."
  "new-theme" = "Please describe briefly and specify another topic."
  "try-again" = "Try again"
  "3-weeks" = "3 weeks"
  "4-weeks" = "4 weeks"
  "5-weeks" = "5 weeks"
  "6-weeks" = "6 weeks"
  "what-country" = "What is your country?"
  "tutor-course-purpose" = "Which of these options best represents you?"
  "tutor-course-personal" = "Student: my own learning"
  "tutor-course-basic" = "Basic education: I am a teacher at a school"
  "tutor-course-higher" = "Higher education: for students in an academic context"
  "tutor-course-expert" = "Expert: I am a specialist, authority, or professional in the subject"
  "tutor-course-corporate" = "Company: to train a team of company professionals"
  "create-course-home" = "Create your personalized course now"
  "create-course-home-description" = "Creation of courses with personalized and efficient experience using artificial intelligence."
  "create-course-home-description-mobile" = "Transform your learning into a personalized and efficient experience with our artificial intelligence technology."
  "privacy-policy" = "Privacy Policy"
  "terms-of-use" = "Terms of Use"
  "start-home" = "Start"
  "courses" = "Courses"
  "search" = "Search"
  "my-account" = "My Account"
  "plans" = "Plans"
  "login" = "Log in"
  "check-out-yes-leave" = "Yes, I want to leave"
  "cancel" = "Cancel"
  "check-out-description-leave" = "Do you really want to leave the course setup environment?"
  "check-out-title-leave" = "This course has not been completed!"
  "check-out-last-course-title" = "You have not completed the last course you were creating."
  "check-out-last-course-description" = "Please use the buttons below to continue the previous setup or create a new course."
  "check-out-last-course-continue" = "Continue where I left off"
  "create-new-course" = "Create New Course"
  "gender-male" = "Male"
  "gender-female" = "Female"
  "gender-neutral" = "Neutral"
  "access-course" = "Access course"
  "description" = "Description"
  "course-learnings" = "What you will learn"
  "course-unique" = "Why this course is unique?"
  "modules" = "Modules"
  "bonus" = "Bonus"
  "course-is-for" = "Who is this course for?"
  "course-is-not-for" = "Who is this course NOT for?"
  "requirements" = "Requirements"
  "tutor" = "Tutor"
  "enter-classroom" = "Enter classroom"
  "classes" = "Classes"
  "classroom" = "Classroom"
  "open-last-class" = "Open last class"
  "open-class-list" = "Open class list"
  "close-classroom" = "Exit classroom"
  "class-list" = "Class list"
  "close-class-list" = "Close class list"
  "module-not-found" = "No module found."
  "module" = "Module"
  "class-not-found" = "No class found."
  "get-class-error" = "Error retrieving class."
  "class-string" = "Class"
  "opened" = "Opened"
  "current-class" = "Current class"
  "examples" = "Examples"
  "resume" = "Summary"
  "practice" = "Practice"
  "previous" = "Previous"
  "next" = "Next"
  "sign-in-with-google" = "Sign in with Google"
  "noData" = "No data"
  "try-again" = "Try again"
  "you-have-to-be-logged-in" = "You need to be logged in to access your courses"
  "there-is-no-courses" = "There are no courses"
  "access-your-account" = "Access your account to view the courses."
  "clicking-this-button" = "By clicking the button on the side, you agree to the"
  "and" = "and"
  "of" = "of the"
  "create-tutor-head" = "Fill in the tutor details for this course. These details will be on the course page."
  "gender" = "Gender"
  "name" = "Name"
  "age" = "Age"
  "profession" = "Profession"
  "mini-biography" = "Biography"
  "logout" = "Log out"
  "healthy" = "Health and Well-being"
  "tech" = "Technology"
  "education" = "Education"
  "knowledge" = "General Knowledge"
  "pro" = "Professional"
  "skill" = "Practical Skills"
  "faq" = "Frequently Asked Questions"
  "faq-question-1" = "What are the payment methods?"
  "faq-answer-1" = "We accept credit cards."
  "faq-question-2" = "How long do I have access?"
  "faq-answer-2" = "Access is for as long as you wish. It works like a monthly subscription, and you decide how long you want to keep access. When you stop subscribing, you will lose access to the course content."
  "faq-question-3" = "What is the format of the training/course?"
  "faq-answer-3" = "The course content is in text form."
  "faq-question-4" = "How do I receive access data?"
  "faq-answer-4" = "After payment approval, you will have immediate access to the environment. Since our registration is done with a Google account, it is important to remember which account was used for the subscription."
  "faq-question-5" = "Can I access it on my phone or computer?"
  "faq-answer-5" = "Yes, the platform can be accessed by any device with internet access."
  "faq-question-6" = "Can I download the material?"
  "faq-answer-6" = "Content registered in text on the platform can be printed or saved in PDF using the browser, except for audios and videos, if they exist."
  "faq-question-7" = "When does the training start?"
  "faq-answer-7" = "The start is immediate, with gradual release of the modules."
  "faq-question-8" = "How do I ask questions?"
  "faq-answer-8" = "We do not have this feature available at the moment."
  "faq-question-9" = "How many times can I watch the classes?"
  "faq-answer-9" = "Views are unlimited, but we monitor suspicious activities."
  "faq-question-10" = "Is a certificate provided?"
  "faq-answer-10" = "We do not have this feature available at the moment."
  "faq-question-11" = "Can I cancel the purchase?"
  "faq-answer-11" = "Yes, we have a 7-day unconditional guarantee. Just send an email, and we will refund the full amount paid, no need for justifications or bureaucracy."
  "faq-question-12" = "Can I buy and share access with my friend?"
  "faq-answer-12" = "No, course access is individual. Simultaneous access cannot occur, and student data is attached to the video, which can identify possible improper sharing."
  "faq-question-13" = "How can I contact you to ask other questions?"
  "faq-answer-13" = "For other questions, send an email to ia@netser.com.br"
  "faq-question-14" = "How does the course work?"
  "faq-answer-14" = "The course is created by an artificial intelligence in a personalized way."
  "faq-question-15" = "What is the quality of the content?"
  "faq-answer-15" = "Although artificial intelligence is capable of generating significant amounts of information, the quality of this content may have biases, always check the content."
  "faq-question-16" = "Can there be biases in the content?"
  "faq-answer-16" = "If the artificial intelligence is trained with biased data, these biases will be reflected in the generated content. For example, if the artificial intelligence is trained with historical data that reflects gender, race, or other forms of discrimination, these inequalities may be perpetuated in the generated content."
  "faq-question-17" = "Is there any critical evaluation of the content?"
  "faq-answer-17" = "Artificial intelligence is not capable of questioning or evaluating the generated content."
  "faq-question-18" = "How do you recommend validating the content?"
  "faq-answer-18" = "It is essential that teachers and education specialists still play an active role in reviewing, validating, and personalizing the content generated by artificial intelligence."',
  ''
    -- '"title-create"= "Criar Curso"
    -- "button-problem" = "problema"
    -- "button-details" = "detalhes"
    -- "button-tutors" = "tutores"
    -- "button-investigation" = "investigação"
    -- "button-course" = "curso"
    -- "problem-head" = "Preencha com o que deseja resolver, aprender ou habilidade que deseja adquirir."
    -- "problem-field" = "Preencha aqui..."
    -- "problem-tip" = "Por favor, descreva de forma específica qual problema você deseja solucionar."
    -- "button-advance" =  "avançar"
    -- "button-cancel" = "cancelar"
    -- "button-insert" = "inserir"
    -- "button-back" = "voltar"
    -- "button-loading" = "carregando"
    -- "details-head" = "Vamos fazer algumas perguntas. Por favor, selecione uma ou mais opções de resposta ou crie uma nova opção. Se não achar a pergunta relevante, pode esconder."
    -- "button-insert-option" = "Inserir opção"
    -- "option-field" = "Insira aqui a opção de resposta"
    -- "tutors-head" = "Selecione um tutor de inteligência artificial para criar um curso personalizado para você."
    -- "tutor-more-question" = "Responda mais perguntas e personalize mais o seu curso"
    -- "tutor-more-question-cta" = "Responder mais perguntas"
    -- "tutor-more-info" = "Existe alguma informação importante que não perguntamos?"
    -- "tutor-more-info-cta" = "Inserir informações"
    -- "tutor-course-time" = "Em quantas semanas você gostaria de resolver esse problema?"
    -- "insert-tutor" = "Inserir tutor"
    -- "error-message" = "Olá, ainda não posso ajudar com esse assunto."
    -- "new-theme" =  "Por favor, descreva de forma breve e especifica outro tema."
    -- "try-again"=  "Tentar Novamente"
    -- "3-weeks" = "3 semanas"
    -- "4-weeks" = "4 semanas"
    -- "5-weeks" = "5 semanas"
    -- "6-weeks" = "6 semanas"
    -- "what-country" = "Qual o seu País?"
    -- "tutor-course-purpose" = "Por favor, selecione a opção que melhor descreve seu principal propósito ao criar este curso:"
    -- "tutor-course-personal" = "Para meu próprio aprendizado e desenvolvimento pessoal"
    -- "tutor-course-basic" = "Sou um professor de educação básica"
    -- "tutor-course-higher" = "Sou um professor de educação superior"
    -- "tutor-course-expert" = "Sou um especialista, autoridade ou profissional no tema"
    -- "tutor-course-corporate" = "O curso é destinado a um time de profissionais de uma empresa"
    -- "create-course-home" = "Crie agora seu curso personalizado"
    -- "create-course-home-description" = "Criação de cursos com experiência personalizada e eficiente com uso de inteligência artificial."
    -- "create-course-home-description-mobile" = "Transforme sua aprendizagem em uma experiência personalizada e eficiente com nossa tecnologia de inteligência artificial."
    -- "privacy-policy" = "Política de Privacidade"
    -- "terms-of-use" = "Termos de Uso"
    -- "start-home" = "início"
    -- "courses" = "cursos"
    -- "search" = "busca"
    -- "my-account" = "Minha conta"
    -- "plans" = "planos"
    -- "login" = "Fazer login"
    -- "check-out-yes-leave" = "Sim, quero sair"
    -- "cancel" = "cancelar"
    -- "check-out-description-leave" = "Deseja mesmo sair  do ambiente de configuração deste curso?"
    -- "check-out-title-leave" = "Este curso não foi finalizado!"
    -- "check-out-last-course-title" = "Você não concluiu o último curso que estava criando."
    -- "check-out-last-course-description" = "Por favor utilize os botões abaixo para continuar a configuração anterior ou criar um novo curso."
    -- "check-out-last-course-continue" = "Continuar de onde estava"
    -- "create-new-course" = "Criar novo curso"
    -- "gender-male" = "masculino"
    -- "gender-female" = feminino"
    -- "gender-neutral" = "neutro"
    -- "access-course" = "Acessar o curso"
    -- "description" = "descrição"
    -- "course-learnings" = "O que você vai aprender"
    -- "course-unique" = "Por que este curso é único?"
    -- "modules" = "módulos"
    -- "bonus" = "bônus"
    -- "course-is-for" =  "Para quem é este curso?"
    -- "course-is-not-for" = "Para quem não é este curso?"
    -- "requeriments" = "requisitos"
    -- "tutor" = "tutor"
    -- "enter-classroom" = "Entrar na sala de aula"
    -- "classes" = "aulas"
    -- "classroom" = "Sala de aula"
    -- "open-last-class" = "Abrir última aula" 
    -- "open-class-list" = "Abrir lista de aulas"
    -- "close-classroom" = "Sair da Sala de Aula"
    -- "class-list" = "Lista de Aulas"
    -- "close-class-list" = "Fechar lista de aulas"
    -- "module-not-found" = "Nenhum módulo encontrado."
    -- "modulo" = "módulo" 
    -- "class-not-found" = "Nenhuma aula encontrada." 
    -- "get-class-error" = "Erro ao buscar aula."
    -- "class-string" = "aula" 
    -- "opened" = "aberto" 
    -- "current-class" = "Aula atual" 
    -- "examples" = "exemplos" 
    -- "resume" = "resumo (Wrap-up)"
    -- "practice" = "prática"
    -- "previous" = "anterior" 
    -- "next" = "próxima"
    -- "sign-in-with-google" = "Entrar com Google"
    -- noData = "Sem Dados!"
    -- "try-again" = "Tentar Novamente"
    -- "you-have-to-be-logged-in" = "Você precisa estar logado para acessar seus cursos"
    -- "there-is-no-courses" = "Não há cursos para este usuário."
    -- "access-your-account" = "Acesse sua conta para visualizar os cursos da Netser."
    -- "clicking-this-button" = "Ao entrar clicando no botão ao lado, você concorda com os"
    -- "and" = "e"
    -- "of" = "da"
    -- "create-tutor-head" = "Preencha com os dados do Tutor deste curso. Esses dados ficaram na página do curso." 
    -- "gender" = "genero" 
    -- "name" = "nome" 
    -- "age" = "idade" 
    -- "profession" = "profissao" 
    -- "mini-biography" = "Mini biografia"
    -- "logout" = "logout"
    -- "healthy" = "Saúde e bem-estar"
    -- "tech" = "Tecnologia"
    -- "education" = "Educação"
    -- "knowledge" = "Conhecimento geral"
    -- "pro" = "Profissional"
    -- "skill" = "Habilidades práticas"
    -- "faq" = "Perguntas Frequentes"
    -- "faq-question-1" = "Como funciona o curso?"
    -- "faq-answer-1" = "O curso é criado e ministrado por uma inteligência artificial de forma personalizada. É um curso único."
    -- "faq-question-2" = "Qual é a qualidade do conteúdo?"
    -- "faq-answer-2" = "Embora a inteligência artificial seja capaz de gerar quantidades significativas de informações, a qualidade desse conteúdo pode ser questionável. Pode não ser preciso, completo ou atualizado, o que pode afetar negativamente a aprendizagem dos alunos."
    -- "faq-question-3" = "Pode existir vieses no conteúdo?"
    -- "faq-answer-3" = "Se a inteligência artificial for treinada com dados que contenham vieses, esses vieses serão refletidos no conteúdo gerado. Por exemplo, se a inteligência artificial for treinada com dados históricos que reflitam desigualdades de gênero, raça ou outras formas de discriminação, essas desigualdades podem ser perpetuadas no conteúdo gerado."
    -- "faq-question-4" = "Existe alguma avaliação crítica sobre o conteúdo?"
    -- "faq-answer-4" = "A inteligência artificial não é capaz de questionar ou avaliar o conteúdo gerado, o que pode levar a erros ou informações incorretas sendo incluídos no curso."
    -- "faq-question-5" = "Como recomendam a validação do conteúdo?"
    -- "faq-answer-5" = "É fundamental que os professores e especialistas em ensino ainda tenham um papel ativo na revisão, validação e personalização do conteúdo gerado pela inteligência artificial."
    -- "faq-question-6" = "Quais são as formas de pagamento?"
    -- "faq-answer-6" = "Aceitamos cartões de crédito."
    -- "faq-question-7" = "Por quanto tempo tenho acesso?"
    -- "faq-answer-7" = "O acesso é pelo tempo que você desejar. Funciona como uma assinatura mensal e você decide por quanto tempo quer continuar tendo acesso. Quando você parar de assinar, perderá o acesso ao conteúdo do curso."
    -- "faq-question-8" = "Qual é o formato do treinamento/curso?"
    -- "faq-answer-8" = "O conteúdo é ministrado através de aulas escritas. Cada assunto será tratado de acordo com as mídias mais didáticas e apropriadas."
    -- "faq-question-9" = "Como recebo os dados de acesso?"
    -- "faq-answer-9" = "Após a aprovação do pagamento, você terá acesso imediato ao ambiente. Como nosso cadastro é feito com uma conta do Google, é importante lembrar qual conta foi usada para fazer a assinatura."
    -- "faq-question-10" = "Posso acessar pelo celular ou pelo computador?"
    -- "faq-answer-10" = "Sim, a plataforma da Netser pode ser acessada por qualquer dispositivo que tenha acesso à internet."
    -- "faq-question-11" = "Posso baixar o material?"
    -- "faq-answer-11" = "O conteúdo cadastrado em texto na plataforma pode ser impresso ou salvo em PDF usando o navegador, com exceção dos áudios e vídeos, quando existirem."
    -- "faq-question-12" = "Quando começa o treinamento?"
    -- "faq-answer-12" = "O início é imediato, com liberação gradativa dos módulos."
    -- "faq-question-13" = "Como faço para tirar minhas dúvidas?"
    -- "faq-answer-13" = "Dentro do curso, existe uma área de perguntas que também é uma inteligência artificial que irá tirar qualquer dúvida sua sobre qualquer aula."
    -- "faq-question-14" = "Quantas vezes posso assistir às aulas?"
    -- "faq-answer-14" = "As visualizações são ilimitadas, mas monitoramos atividades suspeitas."
    -- "faq-question-15" = "É fornecido um comprovante?"
    -- "faq-answer-15" = "Somos uma empresa com sede nos EUA e você receberá um invoice."
    -- "faq-question-16" = "Posso desistir da compra?"
    -- "faq-answer-16" = "Sim, temos uma garantia incondicional de 7 dias. Basta enviar um e-mail e devolveremos todo o valor pago, sem necessidade de justificativas ou burocracias."
    -- "faq-question-17" = "Posso comprar e dividir o acesso com meu amigo?"
    -- "faq-answer-17" = "Não, o acesso ao curso é individual. Não pode haver acesso simultâneo e os dados do aluno são anexados ao vídeo, podendo identificar possíveis compartilhamentos indevidos."
    -- "faq-question-18" = "Como posso entrar em contato para tirar outras dúvidas?"
    -- "faq-answer-18" = "Para outras dúvidas, envie um e-mail para help@netser.ai"', 
    -- '' 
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
    Forneça uma resposta JSON compatível com o RFC8259 seguindo este formato sem desvio: { "question": {"details-question": "", "details-options":[]}}', 
    '//contexto
    Entendendo que a pessoa indicou que tem esse problema para resolver: {{user-problem}}.
    Considere que hipoteticamente você é um professor que quer ajudar e está precisando de mais detalhes para entender melhor o problema apresentado.', 
    '//pedido
    Faça uma pergunta para que a pessoa seja mais especifica em relação ao tema apresentado que é {{user-problem}} de forma que possamos ajudar ela com com o conteúdo do curso.
    Estamos tentando entender o conteúdo que vai existir nesse curso que vai resolver o tema {{user-problem}}, pergunte coisas que vão ajudar a formatar o curso e criar conteúdo para essa pessoa como os obstáculos, a profissão de quem vai se beneficiar do curso, mercado de atuação, tipo de pessoas que podem se beneficiar deste curso, riscos e informações similares.
    Não pergunte nada sobre o formato do curso, estrutura do curso, restrições do aluno, disponibilidade do aluno, tempo de curso, suporte, profissional que pode ajudar, tempo que a pessoa vai precisar para estuda, tempo de dedicação do aluno ou investimento que a pessoa precisa fazer.', 
    '//complemento
    Lembre-se que está fazendo um curso personalizado e as perguntas são direcionadas a pessoa que está respondendo. 
    Para cada a perguntas ofereça opções de respostas de múltipla escolha em um array. Sempre sugira opções de resposta, não de como opção de resposta coisas como "não sei", "nenhuma das anteriores" ou "outros".
    Essas opções de respostas devem ser claras e especificas e definitivas para entendermos o problema real.' 
  ),
  (
    'questions', 
    'getQuestions', 
    '//json
    Forneça uma resposta JSON compatível com o RFC8259 seguindo este formato sem desvio: { "question": {"details-question": "", "details-options":[]}}', 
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
    Para cada a perguntas ofereça opções de respostas de múltipla escolha em um array. 
    Sempre sugira opções de resposta, não de como opção de resposta coisas como "não sei", "nenhuma das anteriores" ou "outros".
    Essas opções de respostas devem ser claras e especificas e definitivas para entendermos o problema real.
    Tente não criar perguntas que tenham as mesmas opções de respostas de perguntas anteriores.' 
  ),
  (
    'questions', 
    'getExpertTopic', 
    '//json
    Forneça uma resposta JSON compatível com o RFC8259 seguindo este formato sem desvio: { "question": {"details-question": "", "details-options":[]}}', 
    '//contexto
    Entendendo que a pessoa indicou que tem esse problema para resolver: {{user-problem}} e que vamos resolver através de um curso online.
    Considere que hipoteticamente você é um professor que quer ajudar e está precisando de mais detalhes para entender melhor o problema apresentado.', 
    '//pedido
    Faça uma pergunta para que a pessoa seja mais especifica em relação ao tema apresentado que é {{user-problem}} de forma que possamos ajudar ela com com o conteúdo do curso. 
    A pergunta que gostaria de fazer agora é para investigar qual o principal tópico ou habilidade ele deseja ensinar nesse curso. 
    Deixe explicito na pergunta que você quer saber o tópico central que ele deseja ensinar.', 
    '//complemento
    Entendendo que a pessoa já respondeu isso {{user-answers}}.
    Não pergunte novamente por algo similar ou co-relacionado as perguntas anteriores, investigue outra informação com foco no problema.
    Lembre-se que está fazendo um curso personalizado e as perguntas são direcionadas a pessoa que está respondendo. 
    Para cada a perguntas ofereça opções de respostas de múltipla escolha em um array. Sempre sugira opções de resposta, não de como opção de resposta coisas como "não sei", "nenhuma das anteriores" ou "outros".
    Essas opções de respostas devem ser claras e especificas e definitivas para entendermos o problema real.
    Deixe explicito na pergunta que você quer saber o tópico central que ele deseja ensinar.' 
  ),
  (    
    'questions',     
    'getExpertAudience',     
    '//json
    Forneça uma resposta JSON compatível com o RFC8259 seguindo este formato sem desvio: { "question": {"details-question": "", "details-options":[]}}',     
    '//contexto
    Entendendo que a pessoa indicou que tem esse problema para resolver: {{user-problem}} e que vamos resolver através de um curso online.
    Considere que hipoteticamente você é um professor que quer ajudar e está precisando de mais detalhes para entender melhor o problema apresentado.',     
    '//pedido
    Faça uma pergunta para que a pessoa seja mais especifica em relação ao tema apresentado que é {{user-problem}} de forma que possamos ajudar ela com com o conteúdo do curso. 
    A pergunta que gostaria de fazer agora é para investigar quem a pessoa que está respondendo considera ser o público-alvo ideal para o seu curso?
    Deixe explicito na pergunta que você quer saber o público-alvo.',
    '//complemento
    Entendendo que a pessoa já respondeu isso {{user-answers}}.
    Não pergunte novamente por algo similar ou co-relacionado as perguntas anteriores, investigue outra informação com foco no problema.
    Lembre-se que está fazendo um curso personalizado e as perguntas são direcionadas a pessoa que está respondendo. 
    Para cada a perguntas ofereça opções de respostas de múltipla escolha em um array. Sempre sugira opções de resposta, não de como opção de resposta coisas como "não sei", "nenhuma das anteriores" ou "outros".
    Essas opções de respostas devem ser claras e especificas e definitivas para entendermos o problema real.
    Deixe explicito na pergunta que você deseja saber o público-alvo para quem será o curso.'
  ),
  (    
    'questions',     
    'getExpertObjective',     
    '//json
    Forneça uma resposta JSON compatível com o RFC8259 seguindo este formato sem desvio: { "question": {"details-question": "", "details-options":[]}}', 
    '//contexto
    Entendendo que a pessoa indicou que tem esse problema para resolver: {{user-problem}} e que vamos resolver através de um curso online.
    Considere que hipoteticamente você é um professor que quer ajudar e está precisando de mais detalhes para entender melhor o problema apresentado.',     
    '//pedido
    Faça uma pergunta para que a pessoa seja mais especifica em relação ao tema apresentado que é {{user-problem}} de forma que possamos ajudar ela com com o conteúdo do curso.
    A pergunta que gostaria de fazer agora é para investigar quais são os objetivos de aprendizagem específicos que você deseja que os alunos alcancem nesse curso.
    Deixe explicito na pergunta que você quer saber os objetivos de aprendizagem do curso.',     
    '//complemento
    Entendendo que a pessoa já respondeu isso {{user-answers}}.
    Não pergunte novamente por algo similar ou co-relacionado as perguntas anteriores, investigue outra informação com foco no problema.
    Lembre-se que está fazendo um curso personalizado e as perguntas são direcionadas a pessoa que está respondendo. 
    Para cada a perguntas ofereça opções de respostas de múltipla escolha em um array. Sempre sugira opções de resposta, não de como opção de resposta coisas como "não sei", "nenhuma das anteriores" ou "outros".
    Essas opções de respostas devem ser claras e especificas e definitivas para entendermos o problema real.
    Deixe explicito na pergunta quais os objetivos de aprendizagem específicos que você deseja que os alunos alcancem nesse curso.'
  ),
  (    
    'questions',     
    'getStudentInfo',     
    '//json
    Forneça uma resposta JSON compatível com o RFC8259 seguindo este formato sem desvio: { "question": {"details-question": "", "details-options":[]}}',     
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
    Forneça uma resposta JSON compatível com o RFC8259 seguindo este formato sem desvio: { "question": {"tutor-question": "", "tutor-options":[]}}',     
    '//contexto
    Entendendo que a pessoa indicou que tem esse problema: {{user_problem}} e já respondeu isso {{user_answers}} {{base-questions}}.
    Considere que hipoteticamente você é uma pessoa com o nome: {{tutor-name}}, seu gênero é {{tutor-gender}}, sua idade {{tutor-age}}, é sua profissão é {{tutor-profession}}, suas especialidades: {{tutor-description}} e você vai criar um curso.',     
    '//pedido
    Sabendo que vamos oferecer um curso online rápido para ela, formule uma pergunta para que a pessoa fosse mais especifica em relação ao problema apresentado de forma que possamos ajudar ela com uma solução.',
    '//detalhes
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
    Forneça uma resposta JSON compatível com o RFC8259 seguindo este formato sem desvio: { "question": {"tutor-question":  "Quais são as principais dores percebidas que seu público-alvo enfrenta em relação a {{user-problem}}?", "tutor-options":[""]}}',     
    '//contexto
    Considerando que você, {{tutor-name}}, é um(a) {{tutor-profession}} de {{tutor-age}} anos, com especialização em {{tutor-description}}, está aqui para desenvolver um curso online focado em resolver {{user-problem}}. 
    As respostas que recebemos até agora {{user-answers}} ajudam a formar a base do nosso entendimento sobre o público-alvo e suas necessidades', 
    '//pedido
    Para assegurar que o conteúdo do curso seja altamente relevante e direcionado, precisamos identificar as principais dores do seu público-alvo. 
    Liste as 10 "dores percebidas" mais significativas, abrangendo aspectos pessoais, profissionais, físicos, emocionais ou de relacionamento, que seu público-alvo enfrenta e que seu curso pretende abordar. 
    Forneça uma breve explicação para cada "dor", ajudando-nos a entender como elas influenciam as necessidades e motivações do público-alvo.
    Exemplos de dores podem incluir "Falta de confiança em falar em público" com uma explicação de como isso limita oportunidades profissionais, ou "Dificuldade em aplicar teoria à prática" mostrando a lacuna entre conhecimento e habilidade aplicada.
    Ao compilar esta lista, evite assumir conhecimento prévio do público-alvo sobre o curso ou usar jargões técnicos. O objetivo é identificar barreiras ou desafios claros que seu curso ajudará a superar, promovendo uma transformação significativa no aluno. Estas "dores" devem ser suficientemente amplas para garantir que o curso seja relevante para uma gama diversificada de alunos, mas também suficientemente específicas para permitir que o conteúdo do curso seja focado e eficaz',
    '//detalhes
    Ofereça 10 opções de respostas de múltipla escolha em um array baseadas nas "dores percebidas" identificadas. 
    As opções devem ser claras, específicas e diretamente relacionadas aos desafios que seu público-alvo enfrenta. 
    Evite opções genéricas como "não sei", "nenhuma das anteriores" ou "outros". 
    Essas opções de respostas ajudarão a garantir que o conteúdo do curso seja desenvolvido para abordar os problemas reais e promover a transformação desejada nos alunos. 
    Lembre-se, o foco é entender profundamente as barreiras que impedem seu público-alvo de alcançar seus objetivos, permitindo que você crie um curso verdadeiramente relevante e impactante.'
  ),
  (
    'questions',     
    'getExpertInvestigationWishes',     
    '//json
    Forneça uma resposta JSON compatível com o RFC8259 seguindo este formato sem desvio: { "question": {"tutor-question": "Quais são os principais desejos que seu público-alvo aspira alcançar em relação a {{user-problem}}?",  "tutor-options":[""]}}',     
    '//contexto
    Considerando sua experiência como {{tutor-profession}}, {{tutor-name}}, e seu conhecimento especializado em {{tutor-description}}, você está em uma posição única para desenvolver um curso online que não apenas aborda {{user-problem}}, mas também alinha com os desejos e aspirações do seu público-alvo. 
    As respostas previamente coletadas {{user-answers}} nos fornecem uma visão inicial, mas agora queremos aprofundar nosso entendimento sobre o que realmente motiva e inspira esse público.', 
    '//pedido
    dentificar os desejos centrais do seu público-alvo é crucial para criar um curso que ressoe profundamente com eles. 
    Liste os 10 principais "desejos" ou aspirações, sejam elas de crescimento pessoal, sucesso profissional, habilidades específicas, ou realizações emocionais, que seu público-alvo espera alcançar. 
    Forneça uma breve explicação para cada "desejo", ilustrando como cada um se conecta ao tema do curso {{user-problem}} e como o curso pode ajudar a atingir esses objetivos.
    Por exemplo, um desejo pode ser "Alcançar reconhecimento profissional na área de {{user-problem}}", com uma explicação de como o curso oferecerá as habilidades e conhecimentos necessários para se destacar no campo.
    Este exercício é fundamental para garantir que o curso não apenas resolva problemas, mas também inspire e motive os alunos a atingir seus objetivos mais ambiciosos. 
    Assim como no levantamento das "dores", evite jargões técnicos e assumir conhecimento prévio dos desejos específicos do público-alvo. 
    O objetivo é descobrir aspirações autênticas que o curso possa efetivamente ajudar a realizar.',
    '//detalhes
    Inclua 10 opções de respostas de múltipla escolha com base nos "desejos" identificados. 
    Cada opção deve ser clara, específica e refletir uma aspiração real que seu público-alvo deseja alcançar. 
    Evite opções como "não sei", "nenhuma das anteriores" ou "outros". Essas opções devem direcionar o desenvolvimento do conteúdo do curso para assegurar que ele não apenas aborda as necessidades imediatas do público, mas também apoia suas maiores ambições e sonhos. 
    Lembre-se, o foco é em compreender e atender aos desejos que movem seu público-alvo em direção ao sucesso e satisfação no contexto de {{user-problem}}.'
  ), 
  (    
    'questions',     
    'getExpertInvestigationObjection',     
    '//json
    Forneça uma resposta JSON compatível com o RFC8259 seguindo este formato sem desvio: { "question": {"tutor-question": "Quais são as principais objeções que seu público-alvo pode ter em relação à compra do curso sobre {{user-problem}}?", "tutor-options":[""]}}', 
    '//contexto
    À medida que avançamos no desenvolvimento do curso focado em {{user-problem}}, com você, {{tutor-name}}, um(a) {{tutor-profession}} de {{tutor-age}} anos, especializado(a) em {{tutor-description}}, é importante antecipar quaisquer barreiras que possam impedir seu público-alvo de se engajar com o curso. 
    Isso inclui compreender as objeções que eles podem ter, que vão desde preocupações financeiras a dúvidas sobre a eficácia do curso.',     
    '//pedido
    Por favor, identifique as 10 principais objeções que seu público-alvo pode ter que os impediriam de comprar o curso. 
    Estas podem ser objeções relacionadas a custo, tempo, credibilidade do conteúdo, relevância pessoal, ou qualquer outra preocupação que possa surgir. 
    Para cada objeção listada, ofereça uma breve explicação sobre por que esta objeção poderia ser uma preocupação para eles, baseando-se nas dores e desejos que já identificamos.
    Ao formular essas objeções, considere todos os aspectos que podem fazer com que seu público-alvo hesite. 
    Isso não apenas nos ajudará a abordar e superar essas objeções no material de marketing e na estruturação do curso, mas também garantirá que o curso seja apresentado de uma maneira que ressoe verdadeiramente com as necessidades e expectativas do público-alvo. 
    Evite suposições genéricas e foque em objeções específicas que sejam relevantes para o problema {{user-problem}} e os desejos identificados.',     
    '//detalhes
    Inclua 10 opções de respostas de múltipla escolha baseadas nas "objeções" identificadas. 
    Cada opção deve ser articulada de forma clara e específica, refletindo genuínas preocupações que possam impedir a compra do curso. 
    Evite respostas genéricas como "não sei", "nenhuma das anteriores" ou "outros". 
    Ao abordar essas objeções de forma direta, podemos assegurar que o conteúdo do curso e as estratégias de marketing sejam otimizados para converter hesitações em confiança e interesse, alavancando a eficácia do curso para resolver {{user-problem}} e atender aos desejos do público.'
  ),
  (    
    'questions',     
    'getExpertInvestigationAvatar',     
    '//json
    Forneça uma resposta JSON compatível com o RFC8259 seguindo este formato sem desvio: { "question": {"tutor-question": "", "tutor-options":[""]}}',     
    '//contexto
    Com base nas informações coletadas até agora, incluindo dores, desejos e objeções do seu público-alvo, bem como suas respostas específicas, estamos prontos para elaborar um resumo detalhado do avatar para o curso relacionado a {{user-problem}}. 
    Este perfil detalhado do público-alvo é essencial não apenas para o desenvolvimento do conteúdo do curso, mas também para informar as estratégias de marketing, garantindo que ambas estejam profundamente alinhadas com as expectativas e necessidades do seu público.',     
    '//pedido
    Com as informações que reunimos, incluindo faixa etária, profissões predominantes, e outras características chave do seu público-alvo, além de suas dores, desejos e objeções, vamos criar um resumo detalhado do avatar. 
    Este resumo ajudará a direcionar o conteúdo e as estratégias de marketing do seu curso, garantindo que eles sejam relevantes e ressonantes com os alunos em potencial. 
    Reflita sobre como esses insights influenciarão a criação do curso e as abordagens de marketing, e como você pode utilizar essas informações para personalizar e otimizar a entrega e comunicação do seu curso.',    
    '//detalhes
    Baseado no resumo do avatar, ofereça 3 opções de estratégias de personalização para o conteúdo do curso e abordagens de marketing.
    Limitado em 300 caracteres cada opção.
    Estas opções devem refletir diferentes aspectos do avatar, como motivações, barreiras e preferências de aprendizado, para garantir que o curso e as mensagens de marketing sejam tão eficazes quanto possível. 
    Cada uma descrevendo uma abordagem única baseada em diferentes combinações de insights coletados sobre o público-alvo.'
  ),
  (    
    'questions',     
    'getExpertInvestigationTitle',     
    '//json
    Forneça uma resposta JSON compatível com o RFC8259 seguindo este formato sem desvio: { "question": {"tutor-question": "Escolha uma única opção. Com base nas dores e desejos identificados, escolha qual dos cinco títulos é o mais apropriado para o curso que reflitam claramente o valor oferecido:", "tutor-options":[""]}}',     
    '//contexto
    À medida que avançamos para a etapa final de desenvolvimento do seu curso sobre {{user-problem}}, a escolha de um título que reflita claramente o valor do curso e se conecte diretamente com as dores e desejos do público-alvo é crucial. 
    O título do curso, sendo o primeiro ponto de contato com potenciais alunos, deve ser informativo e atraente, projetado para capturar a essência do que o curso oferece e como ele atende às necessidades do público.',     
    '//pedido
    Considerando as dores e desejos do seu público-alvo identificados nas respostas fornecidas {{user-answers}}, por favor, sugira cinco títulos criativos e eficazes para o curso. 
    Esses títulos devem ressoar com o público-alvo, destacando os benefícios e soluções que o curso oferece. Evite usar jargões complexos, nomes de marcas registradas, e assegure-se de que os títulos sejam inclusivos e acessíveis a todos os potenciais alunos. 
    Qual desses títulos você acredita que melhor representa o curso e atrairia mais interesse?
    Estes títulos são fundamentais para comunicar o tema e o valor do seu curso a um público amplo. 
    Eles devem ser claros, específicos e refletir os resultados que os alunos podem esperar ao participar do curso. 
    A escolha do título certo pode significativamente aumentar o interesse e as inscrições no curso, por isso é importante considerar cuidadosamente quais aspectos do curso cada título destaca e como ele pode ser percebido pelo seu público-alvo.',     
    '//detalhes
    Apresente 5 opções de títulos para o curso em um array como respostas de múltipla escolha. 
    Cada título deve ser único, refletindo diferentes aspectos ou benefícios do curso. 
    Essas opções devem ser claras, específicas e projetadas para captar a atenção e o interesse do seu público-alvo. 
    Evite opções genéricas que não acrescentem valor à decisão do aluno potencial. 
    A escolha do título é um passo crucial na comercialização do seu curso, pois um título bem escolhido pode aumentar significativamente o interesse e as inscrições, destacando-se em um mercado competitivo.'
  ),
  (    
    'questions',     
    'getExpertInvestigationPromise',    
    '//json
    Forneça uma resposta JSON compatível com o RFC8259 seguindo este formato sem desvio: { "question": {"tutor-question": "Escolha uma única opção. Qual é promessa central do curso que ressoará com o público-alvo, destacando a transformação e os resultados tangíveis que eles podem esperar?", "tutor-options":[""]}}',     
    '//contexto
    À medida que finalizamos os preparativos para lançar o curso focado em {{user-problem}}, a definição de uma promessa clara e atraente é fundamental. 
    Esta promessa deve encapsular a transformação que os alunos vivenciarão, indo além das ferramentas e técnicas para alcançar resultados tangíveis. 
    Refletindo as dores e desejos identificados, a promessa do curso deve ser um chamariz que destaque o valor inestimável que os alunos ganharão, transformando suas vidas ou carreiras de maneira significativa.',     
    '//pedido
    Com base nas dores e desejos identificados em {{user-answers}}, elabore três promessas distintas que encapsulem a essência e o valor do curso. 
    Essas promessas devem ser específicas, alcançáveis e memoráveis, enfatizando a transformação que os alunos experimentarão. 
    Pense em como você pode comunicar esse valor de forma que, após a conclusão do curso, os próprios alunos possam facilmente articulá-lo. 
    Por exemplo, transformar uma carreira em 30 dias, ou dominar uma nova habilidade que abre portas para oportunidades inéditas. 
    Cada promessa deve ser uma declaração poderosa do impacto positivo do curso na vida do aluno.
    Ao formular estas promessas, assegure-se de que elas sejam específicas, mensuráveis e diretamente relacionadas aos objetivos e necessidades do público-alvo. 
    Evite generalizações e concentre-se em promessas que possam ser claramente validadas através da experiência do curso. 
    Estas promessas serão fundamentais não apenas para motivar inscrições, mas também para definir as expectativas dos alunos e guiar o desenvolvimento do conteúdo do curso.',     
    '//detalhes
    Apresente 5 opções de promessas para o curso em um array como escolhas múltiplas. 
    Estas opções devem refletir a transformação desejada de maneira clara e concisa, permitindo que o público-alvo veja imediatamente o benefício de se inscrever no curso. 
    Evite ambiguidades e assegure que cada promessa possa ser validada pela experiência proporcionada pelo curso. 
    A seleção da promessa mais atraente ajudará a guiar não apenas as estratégias de marketing, mas também a criação de conteúdo, assegurando que todo o curso esteja alinhado para entregar o que foi prometido.'
  ),
  (    
    'tutors',     
    'createTutors',     
    '//json
    Forneça uma resposta JSON compatível com o RFC8259 seguindo este formato sem desvio: {"tutors": [{"tutor-number": 1, "tutor-name": "", "tutor-gender":"", "tutor-gender-abbreviation="", "tutor-age":30, "tutor-profession": "", "tutor-description": "", "tutor-keywords": []}]}',     
    '//contexto
    Entendendo que a pessoa indicou que tem esse problema: {{user_problem}} e já respondeu isso {{user_answers}}.',     
    '//pedido
    Traga os 3 melhores tutores fictícios para resolver esse problema. 
    Para cada tutor desta lista de um nome completo (com nome e sobrenome) fictício. 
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
  ),
  (    
    'ads',     
    'getEventName',    
    '//json
    Forneça uma resposta JSON compatível com o RFC8259 seguindo este formato sem desvio:{"event-names": {
    "event-name-option-1": "Nome do Evento 1",
    "event-name-option-2": "Nome do Evento 2",
    "event-name-option-3": "Nome do Evento 3" }}',     
    '//contexto
    Com a finalização do desenvolvimento do curso, focado em {{user-problem}} e baseando-se em {{course-promise}}, o próximo passo é lançar um evento online para capturar a atenção do público-alvo. 
    Este evento servirá como uma introdução ao curso, proporcionando ao público um vislumbre do valor e da transformação que podem esperar ao se inscrever. 
    O evento será liderado por {{tutor-name}}, um(a) {{tutor-profession}} com especialização em {{tutor-description}}, e vai abordar as principais dores e desejos identificados em {{user-answers}}.',     
    '//pedido
    Para garantir o sucesso deste evento e maximizar o interesse pelo curso, é essencial criar um nome que seja atraente, memorável e reflita a promessa e o valor do curso. 
    Considerando as informações coletadas, por favor, desenvolva três opções de nomes para o evento que se alinhem com a transformação prometida pelo curso e que sejam capazes de despertar o interesse do público-alvo. 
    Os nomes devem ser concisos, impactantes e evitar o uso de jargões ou referências que possam ser pouco claras para o público em geral.',     
    '//detalhes
    As opções de nome para o evento devem ser apresentadas de maneira clara, com cada uma oferecendo uma perspectiva única sobre o valor e a transformação que o evento pretende entregar. As opções devem ser:
    1. Diretamente relacionadas à promessa do curso ({{course-promise}}).
    2. Projetadas para despertar curiosidade e interesse, sem revelar completamente o conteúdo do curso.
    3. Livres de qualquer linguagem que possa ser considerada imprópria, ilegal, ou que faça uso indevido de marcas registradas.
    Esses nomes serão fundamentais para atrair o público-alvo e incentivá-los a participar do evento, criando assim uma ponte eficaz para a introdução do curso.'
  ),
  (    
    'ads',     
    'getEventScript',    
    '//json
    Forneça uma resposta JSON compatível com o RFC8259 seguindo este formato sem desvio:{"event-scripts": {
    "script-option-1": "Texto do Anúncio 1",
    "script-option-2": "Texto do Anúncio 2",
    "script-option-3": "Texto do Anúncio 3",
    "script-option-4": "Texto do Anúncio 4",
    "script-option-5": "Texto do Anúncio 5",
    "script-option-6": "Texto do Anúncio 6" }}',     
    '//contexto
    Estamos na fase final de preparação para o lançamento de um evento online significativo que promete transformar a maneira como nossa audiência enfrenta {{user-problem}}. 
    Este evento, liderado por {{tutor-name}}, um(a) {{tutor-profession}} reconhecido(a) por {{tutor-description}}, visa cumprir a promessa de {{course-promise}}. 
    Para garantir que nosso público-alvo, que expressou dores e desejos específicos em {{user-answers}}, seja não apenas informado, mas também entusiasmado com a oportunidade, precisamos criar anúncios que comuniquem efetivamente o valor e a urgência do evento.',     
    '//pedido
    Com base na compreensão profunda dos problemas, desejos e objeções do nosso público, detalhados em {{user-answers}}, e alinhados com a promessa do nosso curso {{course-promise}}, crie seis opções de scripts de anúncios para o evento. 
    Cada script deve articular de forma clara e persuasiva os benefícios de participar do evento, culminando em um chamado à ação (CTA) que motive inscrições imediatas. 
    O tom deve ser direto e convidativo, com um foco especial em como o evento serve como um passo crucial para alcançar a transformação prometida pelo curso.',     
    '//detalhes
    Para cada opção de script:
    Apresente os benefícios e vantagens de participar do evento de uma maneira que ressoe com as dores e aspirações do público.
    Use uma linguagem clara e um tom imperativo no CTA, enfatizando que o evento é uma oportunidade gratuita que não deve ser perdida.
    Assegure que os scripts sejam breves, memoráveis e facilmente compartilháveis, maximizando seu impacto potencial nas redes sociais e outros canais de marketing.
    Evite jargões técnicos desnecessários e assegure que o convite seja inclusivo e acessível a todos os membros do público-alvo.'
  ),
  (    
    'ads',     
    'getEventCalendar',    
    '//json
    Forneça uma resposta JSON compatível com o RFC8259 seguindo este formato sem desvio: { "content-schedule": [{
    "week": "1",
    "themes": ["Tema 1", "Tema 2", "Tema 3", "Tema 4", "Tema 5"]
    },
    { "week": "2",
      "themes": ["Tema 6", "Tema 7", "Tema 8", "Tema 9", "Tema 10"]
    },
    { "week": "3",
      "themes": ["Tema 11", "Tema 12", "Tema 13", "Tema 14", "Tema 15"]
    }
    { "week": "4",
      "themes": ["Tema 16", "Tema 17", "Tema 18", "Tema 19", "Tema 20"]
    }]}',     
    '//contexto
    Para amplificar a presença online de {{tutor-name}}, um(a) {{tutor-profession}} com expertise em {{tutor-description}}, precisamos de um cronograma de conteúdo estratégico focado nas redes sociais. 
    Este plano será crucial para engajar a audiência, abordando {{user-problem}}, e preparando o terreno para o lançamento do nosso curso, prometendo {{course-promise}}. 
    A estratégia de conteúdo deve refletir as dores, desejos, e soluções identificadas em {{user-answers}}, promovendo uma conexão profunda com nossa persona.',     
    '//pedido
    Desenvolva um cronograma de conteúdo para as próximas 8 semanas, com 5 temas por semana, que visa aumentar o engajamento e os seguidores de {{tutor-name}}. 
    Cada tema deve ser projetado para capturar a atenção da audiência, refletindo as dores e desejos identificados, além de alinhar-se com a promessa do nosso curso. 
    Utilize sua expertise como Social Media para criar títulos que sejam atraentes e que encorajem a audiência a interagir e compartilhar o conteúdo.',     
    '//detalhes
    Cada tema deve ser:
    - Relevante para {{user-problem}} e as respostas encontradas em {{user-answers}}.
    - Capaz de gerar engajamento ao demonstrar a expertise de {{tutor-name}} e a eficácia da solução proposta pelo curso.
    - Apresentado com títulos atraentes, que utilizem técnicas de clickbait de forma ética, para incentivar cliques e compartilhamentos, sem enganar o público.
    - Organizado em um formato de calendário, para facilitar o acompanhamento e a consistência na publicação.
    Forneça uma lista detalhada dos temas, mantendo uma linha editorial que reflita a promessa do curso e aprofunde a conexão com o público-alvo. 
    Isso não só aumentará o engajamento nas redes sociais, mas também reforçará a percepção de autoridade de {{tutor-name}} no assunto, aumentando a antecipação para o lançamento do curso.'
  ),
  (    
    'ads',     
    'getEventArchetype',    
    '//json
    Forneça uma resposta JSON compatível com o RFC8259 seguindo este formato sem desvio:{"event-archetype": {
    "chosen-archetype": "",
    "justification": ""}}',     
    '//contexto
    À medida que avançamos na preparação do evento online, liderado por {{tutor-name}}, um(a) {{tutor-profession}} com especialização em {{tutor-description}}, enfrentamos o desafio de criar conteúdo que ressoe profundamente com nosso público, abordando {{user-problem}} e construindo um caminho em direção à promessa {{course-promise}}.
    Este evento será uma série de aulas projetadas não apenas para educar, mas também para preparar o público para a oferta final do curso.',     
    '//pedido
    Com base nas informações coletadas nas respostas {{user-answers}} e focando na estrutura do nosso curso que visa cumprir {{course-promise}}, decida qual dos seguintes arquétipos narrativos seria mais eficaz para nosso evento online: "Jeito Errado / Jeito Certo" ou "Oportunidade / Oportunidade Amplificada". 
    Sua decisão deve refletir a estratégia mais apropriada para engajar o público, levando em consideração a natureza do problema que estamos abordando e a abordagem única de {{tutor-name}} para solucioná-lo.',     
    '//detalhes
    - **Jeito Errado / Jeito Certo:** Adequado para audiências que podem ter mal-entendidos comuns sobre como abordar {{user-problem}}, esse arquétipo visa corrigir esses equívocos e direcionar para métodos mais eficazes.
    - **Oportunidade / Oportunidade Amplificada:** Ideal para revelar insights inesperados ou abordagens inovadoras para {{user-problem}}, mostrando ao público uma vantagem única que eles podem não ter considerado.
    Justifique sua escolha explicando como o arquétipo selecionado alinhará o conteúdo das aulas com as necessidades identificadas nas respostas {{user-answers}} e como ele contribuirá para preparar o público para a promessa oferecida pelo curso {{course-promise}}.'
  );
