// Texto da demonstração. Pareceres e identificação de revisores só podem ser incluídos pelo grupo autorizado.
(() => {
  const sources = {
    niddk: {
      title: 'NIDDK · Como proteger os rins ao usar remédios',
      url: 'https://www.niddk.nih.gov/health-information/kidney-disease/keeping-kidneys-safe',
      section: 'Seções sobre a farmácia, a consulta e o uso de produtos sem receita. A página identifica o ibuprofeno, explica o risco renal de anti-inflamatórios e orienta a conversar com a equipe antes de usá-los. A seção sobre dias de doença trata do plano individual. Revisão de junho de 2018.'
    },
    kdigo: {
      title: 'KDIGO · Diretriz de avaliação e manejo da doença renal crônica, 2024',
      url: 'https://kdigo.org/wp-content/uploads/2024/03/KDIGO-2024-CKD-Guideline.pdf',
      section: 'Diretriz final, capítulo 4. Os pontos 4.1.1 a 4.1.3 tratam de risco, monitoramento e produtos sem receita. O comentário ao ponto 4.1.3 aborda anti-inflamatórios nas páginas S246 e S247. Ver também 4.2.1 (dose e função renal), 4.3.1 e 4.3.2 (revisão e plano de retomada) e 4.3.1.1 (comunicar eventos adversos).'
    },
    anatomia: {
      title: 'NIDDK · Os rins e seu funcionamento',
      url: 'https://www.niddk.nih.gov/health-information/kidney-disease/kidneys-how-they-work',
      section: 'Introdução e seções sobre a importância e o funcionamento dos rins. A figura do trato urinário acompanha o trajeto da urina até a bexiga pelos ureteres. Revisão de junho de 2018.'
    },
    anvisa: {
      title: 'Anvisa · Medicamentos similares',
      url: 'https://www.gov.br/anvisa/pt-br/assuntos/medicamentos/similares',
      section: 'O primeiro parágrafo define medicamento similar e explica que um produto identificado por marca pode conter o mesmo princípio ativo do medicamento de referência. Atualização de 13/08/2024.'
    },
    vigimed: {
      title: 'Anvisa · VigiMed para cidadãos',
      url: 'https://www.gov.br/pt-br/servicos/notificar-eventos-adversos-de-medicamentos-e-vacinas-no-vigimed',
      section: 'As seções “O que é?” e “Quem pode utilizar este serviço?” explicam a notificação de suspeitas por cidadãos. O botão “Iniciar” abre o formulário de notificação do VigiMed. Atualização de 15/12/2025.'
    },
    alta: {
      title: 'AHRQ · Guia para a volta para casa após a alta',
      url: 'https://www.ahrq.gov/questions/resources/going-home/index.html',
      section: 'A parte sobre o uso do guia pela família e a ficha por horário de uso orientam a registrar o nome, a quantidade e a finalidade de cada remédio. A ficha inclui espaço para indicar a quem recorrer se houver dúvida. Revisão de novembro de 2020.'
    },
    conversa: {
      title: 'AHRQ · Confirmação da compreensão em palavras próprias',
      url: 'https://www.ahrq.gov/patient-safety/reports/engage/interventions/teachback-mod.html',
      section: 'O quadro 11 explica como pedir ao paciente que conte, com suas palavras, o que entendeu. O exercício ao final exemplifica perguntas abertas. Revisão de abril de 2017.'
    },
    samu: {
      title: 'Ministério da Saúde · SAMU 192',
      url: 'https://www.gov.br/saude/pt-br/composicao/saes/samu-192',
      section: 'A apresentação do serviço, logo antes de “Quando chamar”, informa o número 192, a gratuidade e o funcionamento 24 horas por dia.'
    },
    pcdt: {
      title: 'Ministério da Saúde · Estratégias para atenuar a progressão da doença renal crônica',
      url: 'https://www.gov.br/saude/pt-br/assuntos/pcdt/e/estrategias-para-atenuar-a-progressao-da-doenca-renal-cronica/view',
      section: 'Portaria Conjunta SAES/SECTICS nº 11, de 16/09/2024. No PDF, a página 4 trata da função renal e a página 8 inclui os anti-inflamatórios entre os produtos que podem prejudicar os rins. Anexo atualizado em 07/02/2025.'
    }
  };

  const drafts = [
    {
      id: 'dor', theme: 'Dor e automedicação', title: 'Um remédio para a dor',
      audience: 'Paciente adulto com doença renal crônica e cuidador',
      objective: 'Explicar por que consultar a equipe antes de tomar ibuprofeno por conta própria.',
      frames: [
        {title: 'O joelho de Dona Ana', text: 'O joelho de Dona Ana doeu. Um vizinho ofereceu ibuprofeno. Ela tem doença renal crônica. O que você faria no lugar dela?', alt: 'Dona Ana sente dor no joelho em frente de casa.'},
        {title: 'A oferta do vizinho', text: '“Esse remédio me ajudou”, diz o vizinho. Ele mostra a caixa a Ana. Ela ainda não tomou o remédio.', alt: 'O vizinho oferece uma caixa a Dona Ana.'},
        {title: 'Antes de tomar', text: 'Na farmácia, Ana mostra a caixa. “Tenho doença nos rins. Posso usar esse remédio?” Ela pode perguntar também à sua equipe de saúde.', alt: 'Dona Ana conversa com uma profissional de saúde sobre o remédio.'}
      ],
      summary: 'Antes de usar um remédio novo para dor, conte à equipe que você tem doença nos rins.',
      question: 'O que você faria no lugar de Dona Ana?',
      options: [
        {text: 'Perguntar ao farmacêutico e avisar que tenho doença nos rins', feedback: 'Com essa informação, o farmacêutico pode conferir se o remédio é adequado para você. Mostre a caixa e diga o que já toma.', safe: true},
        {text: 'Tomar porque meu vizinho já usou', feedback: 'O vizinho quis ajudar. O ibuprofeno é um anti-inflamatório e pode prejudicar os rins. Antes de tomar, mostre a caixa ao farmacêutico ou à sua equipe.', safe: false}
      ],
      teachback: 'O que você diria ao farmacêutico?', example: 'Tenho doença nos rins. Meu joelho dói. Posso usar este remédio?', action: 'Preparar minha ficha de remédios', sources: ['niddk', 'kdigo', 'pcdt']
    },
    {
      id: 'rins', theme: 'Rins e remédios', title: 'Meus rins e a dose dos remédios',
      audience: 'Paciente adulto com doença renal crônica e cuidador',
      objective: 'Reconhecer que a equipe pode rever a dose de alguns medicamentos conforme a função dos rins.',
      frames: [
        {title: 'O resultado do exame', text: 'Ana leva o exame de sangue à consulta. O resultado ajuda a equipe a ver como os rins estão trabalhando.', alt: 'Dona Ana leva um exame à consulta.'},
        {title: 'Por que olhar a receita?', text: 'Os rins ajudam a tirar alguns remédios do corpo. Quando os rins trabalham menos, a equipe pode mudar a quantidade ou o tempo entre as doses.', alt: 'Ana conversa com o médico, que segura um frasco de remédio.'},
        {title: 'Uma pergunta de Ana', text: 'Ana mostra a receita e o exame. “Continuo tomando meu remédio do mesmo jeito?”', alt: 'Ana faz uma pergunta com a mão erguida. O médico escuta.'}
      ],
      summary: 'A equipe pode conferir a dose com o seu exame e a sua receita.',
      question: 'Depois do exame, Ana ficou em dúvida sobre a dose. O que você faria?',
      options: [
        {text: 'Eu diminuo a dose por conta própria', feedback: 'O exame sozinho pode deixar dúvidas. Antes de mudar a quantidade que toma, leve a receita e o resultado à equipe.', safe: false},
        {text: 'Peço à equipe para conferir', feedback: 'A equipe confere o remédio e o exame juntos. Peça que explique quanto tomar de cada vez e em quais horários.', safe: true}
      ],
      teachback: 'Como você perguntaria sobre a sua dose?', example: 'Trouxe meu exame e minha receita. Quanto devo tomar de cada vez?', action: 'Preparar minha ficha de remédios', sources: ['kdigo', 'niddk', 'anatomia', 'pcdt']
    },
    {
      id: 'sacola', theme: 'Minha sacola de remédios', title: 'O que levar à consulta?',
      audience: 'Paciente adulto com doença renal crônica e cuidador',
      objective: 'Preparar uma lista em papel com os produtos que a pessoa realmente usa.',
      frames: [
        {title: 'Na mesa de casa', text: 'Ana nem sempre lembra o nome dos remédios. Antes da consulta, junta as caixas. Separa também os chás e as vitaminas que usa.', alt: 'Dona Ana reúne embalagens em uma mesa.'},
        {title: 'O que anotar', text: 'Ana copia o nome e a quantidade escrita na caixa, com as letras que vêm junto do número. Anota quanto toma, a que horas e para quê.', alt: 'Dona Ana prepara uma lista ao lado das embalagens.'},
        {title: 'Na hora de sair', text: 'Ana coloca na sacola sua lista, as receitas e os exames. Se um nome está difícil de ler, leva a embalagem.', alt: 'Ana se prepara para a consulta com seus papéis e sua sacola.'}
      ],
      summary: 'Leve sua lista ou as embalagens. Conte como você usa cada produto em casa.',
      question: 'O que pode ajudar Ana a lembrar os nomes na consulta?',
      options: [
        {text: 'Levar uma lista ou as embalagens', feedback: 'Com as caixas ou a lista, fica mais fácil conferir os nomes. Conte também o que toma sem receita ou só de vez em quando.', safe: true},
        {text: 'Tentar lembrar de tudo na hora', feedback: 'Na consulta, é fácil esquecer um nome. Você pode separar as caixas antes de sair ou pedir ajuda para fazer a lista.', safe: false}
      ],
      teachback: 'O que você quer colocar na sacola?', example: 'Aqui estão os remédios, os chás e as vitaminas que uso. Podemos conferir juntos?', action: 'Preparar minha ficha de remédios', sources: ['niddk', 'kdigo', 'alta']
    },
    {
      id: 'receitas', theme: 'Duas receitas na mesa', title: 'Duas caixas depois da alta',
      audience: 'Paciente após alta hospitalar, familiar ou cuidador',
      objective: 'Reconhecer uma possível repetição e pedir à equipe que confira o tratamento.',
      frames: [
        {title: 'De volta para casa', text: 'Ana voltou do hospital com uma receita nova. Em casa, encontrou a receita antiga e as caixas que já usava.', alt: 'Dona Ana lê os papéis da consulta na mesa de casa.'},
        {title: 'Os nomes são diferentes', text: 'As duas caixas têm nomes diferentes. Por dentro, podem ter a mesma substância que faz o remédio agir. Essa substância se chama princípio ativo.', alt: 'Duas embalagens diferentes estão diante de Dona Ana.'},
        {title: 'O que mudou?', text: 'Ana leva as duas receitas e as caixas para a equipe conferir. “Qual receita devo seguir agora?”', alt: 'Uma profissional confere as embalagens e as receitas com Ana.'}
      ],
      summary: 'Antes de usar os dois remédios juntos, peça à equipe para conferir as caixas e as receitas.',
      question: 'Ana tem duas receitas. O que ela pode fazer?',
      options: [
        {text: 'Usar as duas caixas juntas', feedback: 'Mesmo com nomes diferentes, os dois remédios podem ter a mesma substância. Se tomar os dois, você pode repetir a dose. Peça à equipe para conferir.', safe: false},
        {text: 'Mostrar as caixas e as receitas à equipe', feedback: 'A equipe pode ver se algum remédio se repete. Peça que escreva o que mudou e como usar cada remédio em casa.', safe: true}
      ],
      teachback: 'O que você perguntaria depois de voltar do hospital?', example: 'Trouxe a receita antiga e a do hospital. Qual devo seguir em casa?', action: 'Preparar minha ficha de remédios', sources: ['anvisa', 'kdigo', 'alta']
    },
    {
      id: 'doenca', theme: 'Dias de doença e suspeita de reação', title: 'Quando passo mal em casa',
      audience: 'Paciente adulto com doença renal crônica e cuidador',
      objective: 'Localizar o plano individual e buscar orientação sem decidir sozinho sobre os medicamentos.',
      frames: [
        {title: 'Um dia diferente', text: 'Ana vomitou e ficou em dúvida sobre seus remédios. Quando a pessoa vomita ou tem diarreia, pode perder água do corpo.', alt: 'Dona Ana está indisposta em casa.'},
        {title: 'O plano combinado', text: 'Na consulta, Ana combinou com a equipe o que fazer se passasse mal. Agora, ela lê o que a equipe escreveu no seu plano.', alt: 'Ana consulta as orientações em papel.'},
        {title: 'Na dúvida, peça orientação', text: 'Ana ainda tem dúvida. Ela liga para a equipe e conta o que aconteceu. Se você também tiver dúvidas ou não tiver um plano, peça orientação.', alt: 'Dona Ana telefona para pedir orientação, com o plano em papel nas mãos.'}
      ],
      summary: 'Se passar mal, siga o que combinou com a equipe. Se tiver dúvidas, peça orientação antes de mudar os remédios.',
      question: 'Ana vomitou e ficou em dúvida sobre os remédios. O que você faria?',
      options: [
        {text: 'Ver meu plano e falar com a equipe', feedback: 'O plano traz o que a equipe combinou com você. Se a equipe orientar uma pausa, pergunte quando e como voltar a usar o remédio.', safe: true},
        {text: 'Parar todos os remédios por minha conta', feedback: 'Parar tudo de uma vez pode fazer mal. Conte à equipe o que sentiu e quais remédios usou. Peça que explique o que fazer agora.', safe: false}
      ],
      teachback: 'O que você gostaria de combinar com a equipe?', example: 'Se eu vomitar e ficar em dúvida sobre os remédios, com quem posso falar?', action: 'Preparar minha ficha de remédios', sources: ['niddk', 'kdigo', 'vigimed']
    },
    {
      id: 'cuidador', theme: 'Quem cuida comigo', title: 'Uma consulta em companhia',
      audience: 'Cuidador, familiar e paciente adulto',
      objective: 'Pedir permissão para ajudar e convidar a pessoa a formular sua própria pergunta.',
      frames: [
        {title: 'Posso ajudar?', text: 'A filha de Ana pergunta se pode ir à consulta com ela. “Quero, sim”, diz Ana. “Me ajude a levar as caixas.”', alt: 'Dona Ana e a filha caminham juntas até a unidade de saúde.'},
        {title: 'A pergunta é de Ana', text: 'As duas conferem a lista. A filha pergunta: “Mãe, o que a senhora quer perguntar hoje?” Ela espera Ana responder.', alt: 'Dona Ana e a filha conferem juntas as embalagens e a lista.'},
        {title: 'Antes de voltar', text: 'Na consulta, Ana faz sua pergunta. Depois, conta com suas palavras como vai usar o remédio em casa. A filha escuta e ajuda quando Ana pede.', alt: 'Dona Ana fala com a profissional enquanto a filha escuta.'}
      ],
      summary: 'Pergunte como a pessoa quer sua ajuda. Dê tempo para ela falar.',
      question: 'Como a filha pode ajudar Ana na consulta?',
      options: [
        {text: 'Responder antes de Ana falar', feedback: 'Talvez Ana queira perguntar outra coisa. Dê tempo para Ana falar. Depois, pergunte se quer ajuda para lembrar ou anotar algo.', safe: false},
        {text: 'Ouvir o que Ana quer perguntar', feedback: 'Assim, Ana escolhe o que é importante para ela. Se ela quiser, você pode anotar a pergunta e a resposta da equipe.', safe: true}
      ],
      teachback: 'Como você perguntaria se a pessoa quer ajuda?', example: 'Quer fazer sua pergunta primeiro? Se quiser, eu anoto a resposta.', action: 'Preparar a ficha de quem cuida', sources: ['alta', 'conversa', 'kdigo']
    }
  ];

  const faq = [
    {q: 'Quem pode conferir um remédio novo para dor?', a: 'Mostre a caixa ao farmacêutico ou à sua equipe de saúde. Conte onde dói, que tem doença nos rins e o que já toma.', sources: ['niddk', 'kdigo']},
    {q: 'Preciso falar dos chás e vitaminas que uso?', a: 'Sim. Conte também se usa suplementos, como produtos em cápsulas ou em pó para complementar a alimentação. Alguns podem afetar os rins ou mudar o efeito de outros remédios.', sources: ['kdigo', 'niddk']},
    {q: 'Esqueci o nome de um remédio. O que levo?', a: 'Leve a caixa, o frasco ou a cartela. Leve a receita se tiver. Na consulta, diga como usa o remédio em casa.', sources: ['niddk', 'alta']},
    {q: 'A caixa mudou. É o mesmo remédio?', a: 'Leve as caixas e as receitas ao farmacêutico. Ele pode conferir o que há em cada caixa, a quantidade da substância e como usar.', sources: ['anvisa', 'kdigo']},
    {q: 'Acho que um remédio me fez mal. O que faço?', a: 'Se está passando mal, procure atendimento. Conte qual remédio usou, quando usou e o que sentiu. Depois, você também pode contar à Anvisa pelo VigiMed.', sources: ['vigimed', 'kdigo']},
    {q: 'Como a pessoa que me acompanha pode ajudar?', a: 'Diga em que quer ajuda. Você escolhe o que quer perguntar. A pessoa pode ler as orientações com você ou anotar a resposta da equipe.', sources: ['alta', 'conversa']}
  ];

  const myths = [
    {q: 'Todo remédio vendido sem receita é seguro para quem tem doença nos rins.', truth: false, a: 'Alguns podem prejudicar os rins. Antes de usar um remédio novo, mostre a caixa ao farmacêutico ou à sua equipe.', sources: ['kdigo', 'niddk']},
    {q: 'Posso levar as caixas se eu esquecer o nome dos remédios.', truth: true, a: 'Sim. A equipe pode ler os nomes com você. Diga também quanto toma de cada vez e a que horas.', sources: ['niddk', 'alta']},
    {q: 'Se as marcas são diferentes, o que tem dentro também é diferente.', truth: false, a: 'Duas marcas podem ter a mesma substância. Antes de tomar os dois remédios juntos, peça à equipe para conferir as caixas.', sources: ['anvisa', 'kdigo']},
    {q: 'Posso pedir que a equipe explique de novo.', truth: true, a: 'Sim. Peça um exemplo para o seu dia. Depois, conte como vai usar o remédio em casa. A equipe pode esclarecer o que ainda ficou em dúvida.', sources: ['conversa', 'alta']}
  ];

  const help = [
    {title: 'Preciso de socorro agora', text: 'Em uma emergência, ligue para o SAMU no 192. A ligação é de graça.', sources: ['samu']},
    {title: 'Tenho dúvida sobre um remédio', text: 'Mostre a caixa e sua lista ao farmacêutico ou à equipe que cuida de você. Conte que tem doença nos rins e faça sua pergunta.', sources: ['niddk', 'kdigo']},
    {title: 'Estou passando mal ou suspeito de uma reação', text: 'Se está passando mal, procure atendimento. Diga o que sentiu, quando começou e o que tomou. Leve seu plano para os dias de doença, se tiver.', sources: ['niddk', 'kdigo']},
    {title: 'Quero comunicar uma suspeita', text: 'Se já buscou o cuidado de que precisa, pode contar à Anvisa o que aconteceu. Use o VigiMed, o formulário para comunicar uma suspeita de reação a um remédio.', sources: ['vigimed']}
  ];

  const editorial = {status: 'em revisão', version: '1.2', reviewer: null};
  const lessons = drafts.map(lesson => ({
    ...lesson, ...editorial,
    transcript: lesson.frames.map(frame => frame.title + '. ' + frame.text).join(' ')
  }));
  const withStatus = items => items.map(item => ({...item, ...editorial}));
  window.VEREDA = {lessons, faq: withStatus(faq), myths: withStatus(myths), help: withStatus(help), sources};
})();
