'use strict';
window.ambulatorio = (() => {
  const { crumb, e, icon, link, listen } = window.ui;
  const temas = {
    dor: {
      nome: 'Um vizinho oferece um remédio', titulo: 'Antes de tomar, pergunte',
      imagem: 'dor-2', alt: 'O vizinho oferece uma caixa de remédio a Dona Ana.',
      pergunta: 'O que você faria antes de tomar?',
      apoio: 'Imagine que chegamos à farmácia com a caixa. O que você diria sobre seus rins?',
      sugestao: 'Qual remédio para dor posso usar?', recurso: '#licao/dor', acao: 'Ver a história de Dona Ana'
    },
    sacola: {
      nome: 'Arrumar a sacola da consulta', titulo: 'Junte as caixas e as receitas',
      imagem: 'sacola-1', alt: 'Dona Ana reúne as embalagens sobre a mesa.',
      pergunta: 'O que você levaria à consulta?',
      apoio: 'Pode apontar para as coisas na mesa. O que ajudaria a equipe a saber o que você usa em casa?',
      sugestao: 'Podemos conferir juntos o que eu uso?', recurso: '#consulta', acao: 'Preparar minha consulta'
    },
    receitas: {
      nome: 'Duas receitas diferentes', titulo: 'Mostre as duas receitas à equipe',
      imagem: 'receitas-1', alt: 'Em casa, Dona Ana olha as receitas que trouxe do hospital.',
      pergunta: 'Como você pediria ajuda?',
      apoio: 'Imagine que você vai falar com a equipe. Que papéis e caixas pode mostrar?',
      sugestao: 'Qual destas receitas devo seguir?', recurso: '#caixa', acao: 'Olhar a caixa de um remédio'
    }
  };
  const etapas = ['mostrar', 'conversar', 'levar'];
  const caminho = (tema, etapa) => '#ambulatorio/' + tema + '-' + etapa;
  const prototipo = '<p class="amb-nota">Protótipo acadêmico pendente de revisão docente.</p>';

  function materiais() {
    return '<section class="amb-materiais" aria-labelledby="amb-materiais"><div><h2 id="amb-materiais">Para imprimir</h2><p>Deixe cópias à mão antes da conversa.</p></div><div class="amb-lista-papel">'
      + link('print/guia-equipe.pdf','Guia da equipe em A4','secondary','book')
      + link('print/minhas-perguntas.pdf','Folha para minha pergunta','secondary','chat')
      + link('print/medicamentos.html','Ficha dos meus remédios','secondary','list')
      + link('print/cuidador.html','Ficha de quem cuida','secondary','people')
      + '</div><details><summary>Cartões com QR da demonstração privada</summary><p>O QR abre a demonstração para quem tem acesso autorizado. Para levar para casa, ofereça as fichas em papel.</p><div class="amb-botoes">'
      + link('print/cartao.pdf','Cartão frente e verso','secondary','download')
      + link('print/cartoes-a4.pdf','Vários cartões em A4','secondary','print')
      + '</div></details></section>';
  }

  function inicio() {
    const escolhas = Object.entries(temas).map(([id, tema]) =>
      '<a class="amb-tema" href="' + caminho(id,'mostrar') + '"><img src="media/' + tema.imagem + '.webp" alt="">'
      + '<span>' + e(tema.nome) + '</span>' + icon('next') + '</a>'
    ).join('');
    return crumb('Voltar ao início') + '<section class="amb-area"><header class="amb-cabeca"><p class="amb-meta">'
      + icon('people') + ' Para a equipe e a sala de espera</p><h1>Uma conversa com Dona Ana</h1>'
      + '<p class="amb-intro">Convide a pessoa a escolher uma situação. Em 3 a 5 minutos, vocês podem ver a cena, conversar e escolher uma folha para levar.</p></header>'
      + '<section aria-labelledby="amb-escolha"><h2 id="amb-escolha">Sobre o que vamos conversar?</h2><div class="amb-temas">' + escolhas + '</div></section>'
      + '<details class="amb-dica"><summary>Como usar um tablet com várias pessoas</summary><p>Use a história de Dona Ana como exemplo. Se surgir uma dúvida sobre um tratamento pessoal, ofereça uma conversa reservada com a equipe.</p><p>A pessoa pode falar, apontar ou só escutar. Ao terminar, toque em <strong>Encerrar conversa</strong> antes de passar o aparelho. Os campos das fichas são preenchidos no papel.</p></details>'
      + materiais() + prototipo + '</section>';
  }

  function render(step='') {
    const [id, etapa, resto] = String(step || '').split('-');
    if (!Object.hasOwn(temas,id) || !etapas.includes(etapa) || resto !== undefined) return inicio();
    const tema = temas[id];
    const audioId = 'amb-' + id + '-' + etapa;
    const indice = etapas.indexOf(etapa);
    const etapaTitulo = [tema.titulo, tema.pergunta, 'Uma folha para levar'][indice];
    let conteudo = '';
    if (etapa === 'mostrar') {
      conteudo = link(caminho(id,'conversar'),'Conversar sobre a cena','primary','chat');
    } else if (etapa === 'conversar') {
      conteudo = '<details class="amb-dica"><summary>Ajuda para quem conduz</summary><p>Diga: “Quero saber se expliquei bem”. Escute até o fim. Se algo ficou confuso, explique de outro jeito e convide a pessoa a tentar novamente.</p><p>Outra forma de perguntar: “'
        + e(tema.apoio) + '”</p></details>' + link(caminho(id,'levar'),'Escolher o que levar','primary','list');
    } else {
      conteudo = '<div class="amb-folhas">'
        + link('print/medicamentos.html','Abrir ficha dos remédios','secondary','list')
        + link('print/cuidador.html','Abrir ficha de quem cuida','secondary','people')
        + link('#perguntas','Preparar minha pergunta','secondary','chat') + '</div>'
        + '<p class="amb-exemplo"><strong>Uma pergunta para a consulta</strong> “' + e(tema.sugestao) + '”</p>'
        + '<button type="button" class="primary" data-amb-encerrar>' + icon('check') + ' Encerrar conversa</button>';
    }
    return crumb('Escolher outra situação','#ambulatorio') + '<section class="amb-area"><div class="amb-passo">'
      + '<figure class="amb-ilustracao"><img class="amb-arte" src="media/' + tema.imagem + '.webp" alt="' + e(tema.alt) + '"><figcaption>' + e(tema.nome) + '</figcaption></figure>'
      + '<div class="amb-leitura"><p class="amb-meta">' + icon(['book','chat','list'][indice])
      + ' Passo ' + (indice+1) + ' de 3 · ' + ['Olhar a cena','Contar com suas palavras','Levar à consulta'][indice] + '</p>'
      + '<h1>' + e(etapaTitulo) + '</h1><p class="amb-fala">' + e(window.vozAmbulatorio[audioId]) + '</p>'
      + listen(audioId,'Ouvir em voz alta') + '<div class="amb-interacao">' + conteudo + '</div></div></div>'
      + '<div class="amb-rodape">' + (indice ? link(caminho(id, etapas[indice-1]),'Voltar um passo','back','back') : '')
      + (indice === 2 ? link(tema.recurso,tema.acao,'quiet','book') : '<button type="button" data-amb-encerrar class="back">' + icon('close') + ' Encerrar conversa</button>')
      + '</div></section>';
  }

  function mount(main) {
    const encerrar = main.querySelector('[data-amb-encerrar]');
    if (encerrar) encerrar.onclick = () => {
      window.dispatchEvent(new Event('vereda-novo-encontro'));
      location.replace('#ambulatorio');
    };
  }

  return { render, mount };
})();
