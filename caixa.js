'use strict';
window.caixa = (() => {
  const {crumb, e, icon, link, listen} = window.ui;
  const desenho = 'media/caixa-didatica.svg';
  const folha = 'print/ler-caixa.pdf';
  const recurso = caminho => window.portable?.asset(caminho) ?? caminho;
  const pistas = [
    {id:'nome', nome:'Nome', amostra:'Substância A', chamada:'Qual é a substância?',
      explicacao:'Procure o nome da substância que faz o remédio agir. Esse nome também é chamado de princípio ativo.',
      acao:'Se a letra estiver pequena, peça ao farmacêutico que mostre onde está o nome.'},
    {id:'concentracao', nome:'Concentração', amostra:'10 mg', chamada:'O que significa esse número?',
      explicacao:'Nesta caixa de exemplo, cada comprimido tem 10 miligramas da substância. A sigla mg quer dizer miligramas.',
      acao:'Para saber quantos comprimidos usar e em que horário, confira a receita com a equipe.'},
    {id:'validade', nome:'Validade', amostra:'VAL. 08/2030', chamada:'Onde está a data?',
      explicacao:'Procure “validade” ou “VAL.”. No exemplo, 08/2030 significa agosto de 2030. A data pode estar em outra face da caixa.',
      acao:'Se passou da validade, não use esse remédio. Se a data ficou apagada, peça ajuda ao farmacêutico.'}
  ];

  function linha(pista, indice) {
    const aberta = indice === 0;
    return '<div class="cx-linha"><h3><button type="button" class="cx-seletor" data-pista="'+pista.id+'" aria-controls="cx-'+pista.id+'" aria-expanded="'+aberta+'">'+
      '<span aria-hidden="true" class="cx-num">'+(indice+1)+'</span><span>'+e(pista.nome)+'</span>'+icon('next')+'</button></h3>'+
      '<div class="cx-painel" id="cx-'+pista.id+'"'+(aberta?'':' hidden')+'><p class="cx-amostra">Na caixa de exemplo <strong>'+e(pista.amostra)+'</strong></p>'+
      '<h4>'+e(pista.chamada)+'</h4><p>'+e(pista.explicacao)+'</p><p>'+e(pista.acao)+'</p>'+listen('cx-'+pista.id,'Ouvir sobre '+pista.nome.toLowerCase())+'</div></div>';
  }

  function render() {
    return '<section class="cx-guia">'+crumb('Preparar minha consulta','#consulta')+
      '<header class="cx-cab"><h1>Ler uma caixa de remédio</h1><p>Se estiver com uma caixa, pegue agora. Vamos procurar três informações juntos.</p>'+listen('cx-inicio','Ouvir como começar')+'</header>'+
      '<div class="cx-bancada"><figure class="cx-ilustracao"><img width="480" height="275" src="'+e(recurso(desenho))+'" alt="Caixa de exemplo. O número 1 marca o nome Substância A. O 2 marca 10 mg. O 3 marca a validade 08/2030.">'+
      '<figcaption>Caixa inventada para aprender. As informações podem mudar de lugar na sua caixa.</figcaption></figure>'+
      '<section class="cx-pistas" aria-labelledby="cx-procurar"><h2 id="cx-procurar">O que quer procurar?</h2>'+pistas.map(linha).join('')+'</section></div>'+
      '<section class="cx-pratica" aria-labelledby="cx-pratica-titulo"><h2 id="cx-pratica-titulo">Vamos praticar?</h2>'+
      '<p>Na caixa aparece <strong>10 mg</strong>. Onde você confere quantos comprimidos deve usar?</p>'+listen('cx-pratica','Ouvir a pergunta e as opções')+
      '<div class="cx-respostas" role="group" aria-label="Escolha uma resposta"><button type="button" class="secondary" data-cx-resposta="receita" aria-pressed="false">'+icon('list')+'Na receita, com a equipe</button>'+
      '<button type="button" class="secondary" data-cx-resposta="caixa" aria-pressed="false">'+icon('kit')+'Só no número da caixa</button></div>'+
      '<p class="cx-retorno" role="status" aria-live="polite"></p><div class="cx-voz-retorno"></div></section>'+
      '<section class="cx-levar" aria-labelledby="cx-levar"><h2 id="cx-levar">Leve a caixa à consulta</h2><p>Mostre a embalagem e a receita. Você pode pedir à equipe que explique o que está escrito.</p>'+
      '<div class="cx-acoes">'+link('#perguntas','Escolher uma pergunta','primary','chat')+link('#consulta','Preparar minha consulta','secondary','list')+
      '<a class="quiet" download="ler-caixa.pdf" href="'+e(recurso(folha))+'">'+icon('print')+'Baixar guia para imprimir (PDF)</a></div></section>'+
      '<p class="cx-aviso">Protótipo acadêmico pendente de revisão docente.</p></section>';
  }

  function mount(main) {
    const area = main.querySelector('.cx-guia');
    if (!area) return;
    const imagem = area.querySelector('.cx-ilustracao img');
    const botoes = [...area.querySelectorAll('[data-pista]')];
    function mostrarPista(id) {
      for (const botao of botoes) {
        const visivel = botao.dataset.pista === id;
        botao.setAttribute('aria-expanded', String(visivel));
        const painel = area.querySelector('#'+botao.getAttribute('aria-controls'));
        if (!visivel) painel.querySelector('[data-audio][aria-pressed="true"]')?.click();
        painel.hidden = !visivel;
      }
      imagem.src = recurso(desenho) + (id ? '#'+id : '');
    }
    mostrarPista('nome');
    area.addEventListener('click', event => {
      const botao = event.target.closest('button');
      if (!botao) return;
      if (botao.dataset.pista) {
        mostrarPista(botao.getAttribute('aria-expanded') === 'true' ? '' : botao.dataset.pista);
      }
      if (botao.dataset.cxResposta) {
        const id = 'cx-'+botao.dataset.cxResposta;
        area.querySelectorAll('[data-cx-resposta]').forEach(opcao => opcao.setAttribute('aria-pressed', String(opcao === botao)));
        area.querySelector('.cx-voz-retorno [aria-pressed="true"]')?.click();
        area.querySelector('.cx-retorno').textContent = window.vozCaixa[id];
        area.querySelector('.cx-voz-retorno').innerHTML = listen(id,'Ouvir a explicação');
      }
    });
  }
  return Object.freeze({render, mount});
})();
