'use strict';
window.perguntas = (() => {
  const {e, icon, link, crumb} = ui;
  const opcoes = [
    ['pg-paraque','pill'], ['pg-como','clock'], ['pg-dois','kit'],
    ['pg-dor','chat'], ['pg-mudou','list'], ['pg-duvida','people']
  ];
  const maximo = 3;
  const escolhidas = new Set();

  function reset() { escolhidas.clear(); }
  function texto(id) { return window.vozPerguntas[id]; }
  function numero() {
    const n = escolhidas.size;
    if (n === 0) return 'Nenhuma pergunta marcada.';
    if (n === 1) return '1 pergunta marcada.';
    if (n === maximo) return '3 perguntas marcadas. Para trocar, desmarque uma.';
    return n + ' perguntas marcadas.';
  }
  function som(id, nome, pergunta = false) {
    const rotulo = pergunta ? 'Ouvir a pergunta. ' + texto(id) : nome;
    return '<button type="button" class="listen pg-som" data-audio="' + id +
      '" aria-pressed="false" aria-label="' + e(rotulo) + '">' +
      icon('sound') + '<span>' + e(nome) + '</span></button>';
  }
  function opcoesHTML() {
    return opcoes.map(([id, simbolo]) => {
      const marcado = escolhidas.has(id);
      return '<div class="pg-opcao"><label><input type="checkbox" data-pg-escolha="' + id + '"' +
        (marcado ? ' checked' : '') + (!marcado && escolhidas.size === maximo ? ' disabled' : '') +
        '><span class="pg-simbolo">' + icon(simbolo) + '</span><span>' +
        e(texto(id)) + '</span></label>' + som(id,'Ouvir',true) + '</div>';
    }).join('');
  }
  function selecao() {
    return '<section class="pg-ferramenta">' + crumb('Preparar minha consulta','#consulta') +
      '<div class="pg-cab"><h1>Minha pergunta para a consulta</h1>' +
      '<p class="lede">Marque até 3 perguntas para levar à equipe.</p>' + som('pg-escolher','Ouvir como fazer') + '</div>' +
      '<fieldset class="pg-campo"><legend>O que você quer perguntar?</legend>' + opcoesHTML() + '</fieldset>' +
      '<p class="pg-contagem" role="status" aria-live="polite">' + e(numero()) + '</p>' +
      '<div class="pg-acoes"><button class="primary" data-pg-mostrar ' + (escolhidas.size ? '' : 'disabled') + '>' +
      icon('chat') + 'Mostrar meu cartão</button><button class="quiet" data-pg-limpar '+ (escolhidas.size ? '' : 'hidden') +'>Limpar e recomeçar</button></div>' +
      '<details class="pg-dupla"><summary>'+icon('people')+' Estou com alguém que me ajuda</summary><p>'+
      e(texto('pg-cuida'))+'</p>'+som('pg-cuida','Ouvir essa dica')+'</details>' +
      link('print/minhas-perguntas.pdf','Cartão em branco para imprimir','quiet','print') +
      '<p class="pg-aviso">As marcas se apagam ao sair deste cartão ou recarregar a página.</p></section>';
  }
  function cartao() {
    if (!escolhidas.size) {
      return '<section class="pg-ferramenta">'+crumb('Preparar minha consulta','#consulta')+
        '<h1>Minha pergunta para a consulta</h1><p class="lede">Seu cartão está em branco. Escolha uma pergunta para começar.</p>'+
        link('#perguntas','Escolher uma pergunta','primary','chat')+'</section>';
    }
    const itens = [...escolhidas].map(id => '<li class="pg-pergunta"><p>'+e(texto(id))+'</p>'+
      '<div class="pg-tela">'+som(id,'Ouvir esta pergunta',true)+'</div>'+
      '<div class="pg-papel pg-resposta"><span>O que a equipe me explicou</span><i></i><i></i><i></i></div></li>').join('');
    return '<section class="pg-ferramenta pg-mostrar">'+
      '<div class="pg-tela">'+crumb('Mudar minhas perguntas','#perguntas')+'</div>'+
      '<article class="pg-folha"><header><span class="pg-papel">Vereda dos Rins · Para levar à consulta</span>'+
      '<h1>Quero perguntar à equipe</h1><p class="pg-tela">Mostre esta tela ou toque em Ouvir.</p>'+
      '<p class="pg-papel">Data da consulta _____ / _____ / ________</p></header>'+
      '<ol class="pg-cartao-lista">'+itens+'</ol>'+
      '<footer class="pg-papel">Protótipo acadêmico pendente de revisão docente.</footer></article>'+
      '<div class="pg-tela"><div class="pg-acoes"><button type="button" class="primary" data-pg-imprimir>'+icon('print')+'Imprimir meu cartão</button>'+
      '<button class="secondary" data-pg-limpar>Limpar e recomeçar</button></div>'+
      link('print/medicamentos.html','Abrir minha ficha de remédios','quiet','list')+
      '<p class="pg-aviso">As perguntas se apagam ao sair do cartão. Para guardar, imprima antes.</p></div></section>';
  }
  function render(passo) { return passo === 'mostrar' ? cartao() : selecao(); }
  function atualizar(area) {
    area.querySelectorAll('[data-pg-escolha]').forEach(el => {
      el.checked = escolhidas.has(el.dataset.pgEscolha);
      el.disabled = !el.checked && escolhidas.size === maximo;
    });
    area.querySelector('[data-pg-mostrar]').disabled = !escolhidas.size;
    area.querySelector('[data-pg-limpar]').hidden = !escolhidas.size;
    area.querySelector('.pg-contagem').textContent = numero();
  }
  function mount(main, passo) {
    const area = main.querySelector('.pg-ferramenta');
    if (!area) return;
    area.addEventListener('change',event => {
      const el = event.target.closest('[data-pg-escolha]');
      if (!el) return;
      const id = el.dataset.pgEscolha;
      if (el.checked && escolhidas.size < maximo) escolhidas.add(id);
      if (!el.checked) escolhidas.delete(id);
      atualizar(area);
    });
    area.addEventListener('click',event => {
      const b = event.target.closest('button');
      if (!b) return;
      if (b.hasAttribute('data-pg-mostrar') && escolhidas.size) location.hash = '#perguntas/mostrar';
      if (b.hasAttribute('data-pg-imprimir')) window.print();
      if (b.hasAttribute('data-pg-limpar')) {
        reset();
        if (passo === 'mostrar') location.hash = '#perguntas';
        else {
          atualizar(area);
          area.querySelector('[data-pg-escolha]').focus();
        }
      }
    });
  }
  // Apaga também na navegação para uma ficha HTML em outro documento ou restauração pelo histórico.
  addEventListener('pagehide',reset);
  addEventListener('hashchange',() => {
    if (!/^#perguntas(?:\/|$)/.test(location.hash)) reset();
  });
  addEventListener('pageshow',event => {
    if (event.persisted && /^#perguntas(?:\/|$)/.test(location.hash)) location.reload();
  });
  return Object.freeze({render,mount,reset});
})();
