'use strict';
window.pages = (() => {
  const {e,icon,link,listen,crumb,tag}=ui;
  const tile = ([url,ic,title,desc,color]) => `<a class="tile ${e(color)}" href="${e(url)}"><span class="tile-top"><span class="tile-icon">${icon(ic,27)}</span></span><h3>${e(title)}</h3><p>${e(desc)}</p></a>`;
  const top = (label,ic,title,sub='',back='Início',href='#inicio') => crumb(back,href)+tag(label,ic)+'<h1>'+e(title)+'</h1>'+(sub?'<p class="lede">'+e(sub)+'</p>':'');
  const homeCards = [
    ['#caixa','pill','Ler a caixa do remédio','Encontre o nome na embalagem.','gold'],
    ['#perguntas','chat','Escolher minha pergunta','Mostre à equipe o que você quer saber.','blue'],
    ['#cuidador','people','Sou cuidador','Veja como ajudar quem você cuida.','clay'],
    ['#ajuda','life','Quando procurar ajuda','Veja com quem falar.','sage']
  ];
  function home() {
    return `<div class="hero-band"><div class="wrap hero"><div class="hero-copy">
      ${tag('Uma história da Paraíba','pin')}<h1>Meus rins,<br> <span>meus remédios.</span></h1>
      <p>Um vizinho oferece um remédio para a dor. O que Dona Ana pode fazer?</p>
      <div class="home-primary">${link('#licao/dor','Começar com Dona Ana','primary','book')}
      ${link('#consulta','Preparar minha consulta','secondary','list')}</div>
      <div class="home-assist">${listen('gd-inicio','Ouvir as opções')}${link('#guia','Me ajude a escolher','quiet','compass')}</div>
      </div><figure class="postcard"><div class="postcard-img"><img src="media/capa.webp" srcset="media/capa-menor.webp 640w, media/capa.webp 1160w" sizes="(max-width: 660px) 94vw, (max-width: 1200px) 48vw, 620px" fetchpriority="high" alt="Dona Ana e sua filha caminham entre mandacarus e casas da Paraíba." width="1160" height="773"></div><figcaption>${icon('pin',16)}Dona Ana a caminho da consulta<span class="postmark" aria-hidden="true">${icon('sun',21)}</span></figcaption></figure></div></div>
      <section class="wrap choose"><div class="section-heading"><h2>No posto ou em casa</h2>${link('#trilhas','Ver todas as histórias','quiet','book')}</div><div class="tile-grid">${homeCards.map(tile).join('')}</div></section>
      <section class="wrap team-entry"><div><h2>Para a equipe do ambulatório</h2><p>Conduza uma conversa curta com uma pessoa ou com o grupo na sala de espera.</p></div>${link('#ambulatorio','Abrir roteiro da equipe','secondary','people')}</section>`;
  }
  function guide() {
    const choices = [
      ['#licao/dor','book','Quero ouvir a história','Acompanhe o que aconteceu com Dona Ana.','clay'],
      ['#consulta','list','Vou à consulta','Separe o que levar e escolha sua pergunta.','gold'],
      ['#cuidador','people','Estou ajudando alguém','Preparem juntos a conversa com a equipe.','sage']
    ];
    return top('Guia','compass','O que você quer fazer agora?','Escolha uma opção. Você pode ouvir antes de tocar.')+
      listen('gd-menu','Ouvir o guia')+'<div class="guide-list">'+choices.map(tile).join('')+'</div>';
  }
  const headings={dor:'Dor e automedicação',rins:'Rins e remédios',sacola:'Minha sacola de remédios',receitas:'Duas receitas na mesa',doenca:'Dias de doença',cuidador:'Quem cuida comigo'};
  const lesson = (l,step,choice) => {
    const root='#licao/'+l.id;
    const lead=crumb('Todas as trilhas','#trilhas')+tag(headings[l.id],'book')+'<p class="clinical-note">Protótipo acadêmico pendente de revisão docente.</p>';
    if(step==='pergunta'||(step==='conversa'&&!l.options[choice])) {
      const options=l.options.map((opt,i)=>`<div class="spoken-choice">
        <button class="choice" type="button" data-choice="${i}" data-lesson="${e(l.id)}">${e(opt.text)}</button>
        ${listen('lr-'+l.id+'-'+i,'Ouvir a opção '+(i+1))}</div>`).join('');
      return lead+`<div class="read-panel"><h1>${e(l.question)}</h1><p class="lede">Toque na resposta que você daria.</p>
        ${listen(l.id+'-pergunta','Ouvir a pergunta')}<div class="choices">${options}</div>${link(root+'/3','Voltar à história','quiet','back')}</div>`;

    }
    if(step==='conversa'){
      const opt=l.options[choice];
      return lead+'<div class="read-panel feedback"><div class="eyeline">'+icon(opt.safe?'check':'chat',18)+'Sua resposta</div><blockquote>'+e(opt.text)+'</blockquote><h1>'+(opt.safe?'Um cuidado importante':'Vamos pensar juntos?')+'</h1><p class="lede">'+e(opt.feedback)+'</p>'+listen(l.id+'-retorno-'+choice)+'<div class="practice"><h2>'+e(l.teachback)+'</h2><p>Responda em voz alta, com suas palavras.</p>'+(l.example?'<details class="example"><summary>Ver uma forma de começar</summary><p>“'+e(l.example)+'”</p>'+listen('lr-'+l.id+'-exemplo','Ouvir o exemplo')+'</details>':'')+'</div><div class="actions">'+link('print/'+(l.id==='cuidador'?'cuidador':'medicamentos')+'.html',l.id==='cuidador'?'Abrir ficha do cuidador':'Abrir ficha de medicamentos','primary','print')+link(root+'/pergunta','Tentar outra resposta','secondary')+'</div><div class="footlinks">'+link('#perguntas','Escolher minha pergunta','quiet','chat')+link(root,'Rever os quadros','quiet','back')+link(l.id==='dor'||l.id==='rins'?'#anatomia':'#caminho',l.id==='dor'||l.id==='rins'?'Entender por quê':'Ver o caminho da consulta','quiet','compass')+'</div></div>';
    }
    const index=['1','2','3'].includes(step)?Number(step)-1:0;
    const f=l.frames[index];
    return lead+'<article class="story"><div class="story-art"><img src="media/'+l.id+'-'+(index+1)+'.webp" width="640" height="500" alt="'+e(f.alt)+'"><span class="frame-tag">'+icon('book',15)+' História ilustrada</span></div><div class="story-copy"><div class="progress-steps" aria-label="Quadro '+(index+1)+' de 3">'+[0,1,2].map(i=>'<i class="'+(i<=index?'filled':'')+'"></i>').join('')+'<span>Quadro '+(index+1)+' de 3</span></div><h1>'+e(f.title)+'</h1><p class="lede">'+e(f.text)+'</p>'+listen(l.id+'-'+(index+1))+(index===2?'<div class="summary"><b>Para lembrar</b><br>'+e(l.summary)+'</div>':'')+'<div class="actions">'+link(index===2?root+'/pergunta':root+'/'+(index+2),index===2?'Escolher minha resposta':'Próximo quadro','primary')+(index>0?link(index===1?root:root+'/2','Voltar','secondary'):'')+'</div>'+(index<2?link(root+'/pergunta',l.id==='dor'&&index===1?'Escolher minha resposta agora':'Ir direto à pergunta','quiet'):'')+'</div></article>';
  };
  const trails=() => top('Explorar a vereda','map','Todas as trilhas','Escolha qualquer história para começar.')+'<div class="actions">'+link('#mapa','Explorar pelo mapa','secondary','map')+'</div><div class="trail-grid">'+VEREDA.lessons.map(l=>'<a class="trail" href="#licao/'+l.id+'"><img width="480" height="290" loading="lazy" src="media/'+l.id+'-1.webp" alt=""><div><span class="eyeline">'+e(l.theme)+'</span><h2>'+e(l.title)+'</h2><span class="trail-meta">'+icon('book',15)+'3 quadros e uma escolha</span></div></a>').join('')+'</div><div class="actions">'+link('#duvidas','Dúvidas comuns','secondary','chat')+link('#mitos','Mitos e verdades','secondary','book')+'</div>';
  const preparation = [
    ['Lista ou embalagens', 'Separe o que você usa, inclusive chás e vitaminas.'],
    ['Receitas e exames', 'Junte as receitas e os resultados que tiver em casa.'],
    ['Minha pergunta', 'Escolha o que mais gostaria de esclarecer na consulta.']
  ];
  function checklist() {
    return '<fieldset class="packing"><legend>Marque o que já separou</legend>'+
      preparation.map(([heading,note])=>'<label><input type="checkbox" class="packing-item"><span><strong>'+e(heading)+'</strong><small>'+e(note)+'</small></span></label>').join('')+
      '</fieldset><p id="packing-status" class="packing-status" role="status">0 de 3 preparados</p>';
  }
  const portal=(care=false)=>{
    const id=care?'cuidador':'consulta';
    const guidance=care?'<ol class="numbered"><li>Peça licença para acompanhar a conversa.</li><li>Pergunte: “O que você gostaria de perguntar?”</li><li>Deixe a pessoa falar primeiro. Depois, confiram juntos o que mudou.</li></ol>':checklist();
    return top(care?'Espaço do cuidador':'Preparar minha consulta',care?'people':'list',care?'Para quem cuida comigo':'O que levar à consulta?',care?'Combine com a pessoa como ela gostaria de receber ajuda.':'Separe em casa o que você gostaria de mostrar à equipe.')+
      '<div class="portal-grid"><div class="read-panel"><h2>'+(care?'Uma conversa a dois':'Antes de sair')+'</h2>'+listen('gd-'+id,'Ouvir como preparar')+guidance+
      '<div class="actions">'+link('print/'+(care?'cuidador':'medicamentos')+'.html',care?'Abrir ficha do cuidador':'Abrir ficha de medicamentos','primary','print')+'</div></div>'+
      '<div class="portal-card"><img src="media/'+(care?'cuidador-1':'sacola-1')+'.webp" alt="" width="520" height="300"><div><h2>'+(care?'Quem cuida comigo':'Minha sacola de remédios')+'</h2>'+
      link('#licao/'+(care?'cuidador':'sacola'),'Acompanhar a história','secondary','book')+'</div></div></div><section class="prep-tools"><h2>Para conversar com a equipe</h2><div class="guide-list">'+homeCards.slice(0,2).reverse().map(tile).join('')+'</div></section><div class="actions">'+link('#caminho','Percorrer o caminho da consulta','quiet','map')+link('#video/consulta','Ver vídeo sobre a consulta','quiet','play')+'</div>';
  };
  const faqs=()=>top('Para conversar','chat','Dúvidas comuns','Toque em uma pergunta para abrir a resposta.')+'<div class="read-panel accordion">'+VEREDA.faq.map((f,i)=>'<details><summary>'+e(f.q)+'</summary><p>'+e(f.a)+'</p>'+listen('duvida-'+i)+'</details>').join('')+'</div>'+link('#mitos','Experimentar mitos e verdades','quiet','book');
  const myths=()=>top('Para conversar','book','Mitos e verdades','O que você acha de cada frase? Escolha e leia a explicação.')+'<div class="myths">'+VEREDA.myths.map((m,i)=>'<section class="read-panel"><h2>'+e(m.q)+'</h2><div class="actions"><button class="secondary" data-myth="'+i+'" data-truth="false">Mito</button><button class="secondary" data-myth="'+i+'" data-truth="true">Verdade</button></div><div class="myth-result" aria-live="polite"></div></section>').join('')+'</div>';
  const help=()=>top('Orientações','life','Quando procurar ajuda','Escolha a situação que se parece com a sua.')+'<div class="info-list">'+VEREDA.help.map((h,i)=>'<section class="read-panel"><h2>'+e(h.title)+'</h2><p>'+e(h.text)+'</p>'+(h.sources.includes('samu')?link('tel:192','Ligar para o SAMU 192','secondary'):h.sources.includes('vigimed')?link(VEREDA.sources.vigimed.url,'Conhecer o VigiMed na Anvisa','quiet'):'')+listen('ajuda-'+i)+'</section>').join('')+'</div>';
  const items=[['#video/dor','play','Antes de tomar um remédio para dor','Vídeo com narração e legendas.','clay'],['#video/consulta','play','Antes de sair para a consulta','Vídeo com narração e legendas.','sage'],['print/medicamentos.html','print','Ficha de medicamentos','Para imprimir e preencher à mão.','gold'],['print/cuidador.html','people','Ficha do cuidador','Três perguntas para fazer em conjunto.','blue'],['#duvidas','chat','Dúvidas comuns','Respostas para seis perguntas.','sage'],['#mitos','book','Mitos e verdades','Quatro frases para pensar.','clay'],['#anatomia','drop','Para que servem meus rins?','Veja o caminho da urina.','blue'],['#caminho','map','O caminho da consulta','Separe lista, exames e pergunta.','gold']];
  const groups = [
    {id:'papel',title:'Imprimir', icon:'print', cards:[items[2],items[3],
      ['print/minhas-perguntas.pdf','chat','Cartão de perguntas','Leve suas dúvidas por escrito.','blue'],
      ['print/ler-caixa.pdf','pill','Como ler a caixa','Uma folha para usar com a equipe.','sage'],
      ['print/guia-equipe.pdf','people','Guia da equipe','Um roteiro para conduzir a conversa.','clay']]},
    {id:'videos',title:'Ver vídeos',icon:'play',cards:items.slice(0,2)},
    {id:'pratica',title:'Praticar',icon:'book',cards:[...homeCards.slice(0,2),...items.slice(4)]}
  ];
  function materials(category) {
    const selected = groups.find(group=>group.id===category);
    const navigation = groups.map(group=>`<a class="secondary" href="#materiais/${group.id}" ${selected===group?'aria-current="page"':''}>${icon(group.icon)}${group.title}</a>`).join('');
    const cards = selected ? `<section class="material-results"><h2>${e(selected.title)}</h2><div class="tile-grid material-grid">${selected.cards.map(tile).join('')}</div></section>` : '';
    return top('Para levar com você','book','Materiais','O que você gostaria de fazer?')+
      listen('gd-materiais','Ouvir as opções')+`<nav class="material-nav" aria-label="Tipo de material">${navigation}</nav>`+cards+
      '<p>'+link('#sobre','Cartão com QR e referências','quiet','compass')+'</p>';
  }
  const video = (id) => {const isPain=id==='dor'; const name=isPain?'Antes de tomar um remédio para dor':'Antes de sair para a consulta';return top('Vídeo com legendas','play',name,'Use os controles do vídeo para iniciar, pausar ou voltar.','Materiais','#materiais')+'<div class="video-col"><button type="button" class="secondary video-fala" data-video="'+e(id)+'" data-audio="video-'+e(id)+'" aria-label="Ouvir a história ilustrada" aria-pressed="false">Ouvir a história ilustrada</button><video preload="none" playsinline controls poster="media/'+id+'-capa.webp" aria-label="'+e(name)+'"><source src="media/'+id+'.mp4" type="video/mp4"><track kind="captions" label="Português brasileiro" srclang="pt-BR" src="media/'+id+'.vtt" default></video><p class="media-error" role="status"></p><details class="transcript"><summary>Ler a transcrição</summary><div id="video-text"></div></details><div class="actions">'+link('#licao/'+(isPain?'dor':'sacola'),'Abrir a história em quadros','secondary','book')+link('print/medicamentos.html','Abrir a ficha','secondary','print')+'</div></div>';};
  const about=()=>top('Sobre o projeto','compass','Autoria e referências','Vereda dos Rins é um recurso acadêmico de Nefrologia da UFPB, semestre 2026.2, para pacientes adultos e cuidadores.')+'<div class="read-panel"><h2>Edição 1.2.1 · novembro de 2026</h2><p>Protótipo acadêmico pendente de revisão docente. Atualizado em 30/11/2026. Revisão clínica pelo docente e pelo farmacêutico pendente. O grupo e o serviço definirão a autoria nominal, o contato e a publicação assistencial.</p><p>As respostas e os dados de saúde não são enviados pelo recurso. As fichas são preenchidas em papel. As preferências de leitura ficam neste aparelho e podem ser apagadas em Acessibilidade.</p><h2>Cartão da demonstração</h2><div class="actions">'+link('print/cartao.pdf','Cartão frente e verso','secondary','download')+link('print/cartoes-a4.pdf','Cartões em folha A4','secondary','print')+'</div><h2>Fontes consultadas</h2><ul class="sources">'+Object.values(VEREDA.sources).map(s=>'<li><a href="'+e(s.url)+'" rel="noreferrer">'+e(s.title)+'</a><p>'+e(s.section)+'</p></li>').join('')+'</ul></div>';
  return {home,guide,lesson,trails,portal,faqs,myths,help,materials,video,about,top};
})();
