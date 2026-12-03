'use strict';
(() => {
 const main=document.querySelector('main'),dialog=document.querySelector('#settings'),root=document.documentElement,ann=document.querySelector('#announcer');
 const notice=text=>{ann.textContent=text;};
 let activeAudio=null,activeButton=null,last='';
 let originalLabel,originalHTML,encounter=0;
 const baseTitle='Vereda dos Rins';
 function endAudio(){
   if(activeAudio){const previous=activeAudio;activeAudio=null;previous.pause();}
   if(activeButton){activeButton.setAttribute('aria-pressed','false');activeButton.setAttribute('aria-label',originalLabel);activeButton.innerHTML=originalHTML; activeButton=null;}
 }
 function hear(button){
   const same=button===activeButton;endAudio();if(same)return;
   const key=button.dataset.audio;
   originalLabel=button.getAttribute('aria-label');originalHTML=button.innerHTML;activeButton=button;
   button.setAttribute('aria-pressed','true');button.setAttribute('aria-label','Parar leitura');button.innerHTML=ui.icon('stop')+'<span>Parar leitura</span>';
   const video=button.dataset.video ? main.querySelector('video') : null;
   function recording(){
     if(activeButton!==button)return;
     if(video){endAudio();video.play().catch(()=>notice('Use os controles do vídeo para continuar.'));return;}
     const file='media/voz/'+key+'.mp3';
     const audio=new Audio(window.portable?.asset(file)??file);activeAudio=audio;
     audio.playbackRate=leitor.rate();
     audio.onended=()=>{if(activeAudio===audio)endAudio();};
     audio.play().catch(()=>{if(activeAudio!==audio)return;endAudio();const msg='O áudio está indisponível. Você pode ler o texto nesta tela.';notice(msg);if(!button.parentElement.querySelector('.audio-error')){const p=document.createElement('p');p.className='audio-error';p.textContent=msg;button.after(p);}});
   }
   if(video)video.pause();
   const cues=video?window.LEGENDAS[button.dataset.video]:[[0,0,window.roteirosDeVoz[key]]];
   let i=0;
   function readNext(){
     if(activeButton!==button)return;
     if(i===cues.length){endAudio();return;}
     const [start,,text]=cues[i++];
     if(video)video.currentTime=start+0.05;
     const voice=text&&leitor.speak(text,{done:readNext,failed:recording});
     if(voice)activeAudio=voice;else recording();
   }
   readNext();
 }
 function prefs(change={}){
   let saved={};try{saved=JSON.parse(localStorage.getItem('vereda-leitura')||'{}')||{};}catch{}
   Object.assign(saved,change);root.dataset.motion=saved.motion?'off':'auto';root.dataset.large=String(!!saved.large);
   document.querySelector('#motion').checked=!!saved.motion;document.querySelector('#large').checked=!!saved.large;
   if(Object.keys(change).length)try{localStorage.setItem('vereda-leitura',JSON.stringify(saved));}catch{}
 }
 prefs();
 document.querySelectorAll('[data-icon]').forEach(el=>el.innerHTML=ui.icon(el.dataset.icon));
 document.querySelector('#prefs').onclick=()=>{endAudio();leitor.refresh();dialog.showModal();};
 dialog.addEventListener('close',endAudio);
 dialog.addEventListener('change',endAudio);
 document.querySelector('#testar-voz').onclick=event=>hear(event.currentTarget);
 dialog.querySelectorAll('[data-close]').forEach(el=>el.onclick=()=>dialog.close());
 document.querySelector('#motion').onchange=event=>prefs({motion:event.target.checked});
 document.querySelector('#large').onchange=event=>prefs({large:event.target.checked});
 document.querySelector('#reset-prefs').onclick=()=>{try{localStorage.removeItem('vereda-leitura')}catch{}prefs();leitor.reset();notice('Preferências apagadas.');};
 const connection=document.querySelector('#connection');
 const offlineButton=document.querySelector('#prepare-offline');
 function showConnection(state) {
   const captions={
     checking:'Verificando os arquivos', available:'Preparar a história para usar sem internet',
     preparing:'Salvando as atividades e fichas…', ready:'Atividades e fichas disponíveis sem internet',
     error:'Não foi possível salvar a história neste aparelho.', portable:'Demonstração completa disponível neste arquivo',
     unsupported:location.protocol==='file:'?'Arquivos locais':'Armazenamento offline indisponível neste navegador'
   };
   connection.textContent=(state.online===false?'Sem conexão · ':'')+(state.phase==='available'?'Versão de demonstração':captions[state.phase]||'Versão de demonstração');
   offlineButton.hidden=!['available','preparing','error'].includes(state.phase);
   offlineButton.disabled=state.phase==='preparing'||state.online===false;
   offlineButton.textContent=state.phase==='error'?'Tentar salvar novamente':state.phase==='preparing'?'Salvando…':'Preparar atividades sem internet';
 }
 addEventListener('vereda-offline',event=>showConnection(event.detail));
 offlineButton.onclick=()=>window.veredaOffline?.prepare();
 document.querySelector('.skip').onclick=ev=>{ev.preventDefault();main.focus();};
 const labels={anatomia:['Para que servem meus rins?','renderAnatomy'],caminho:['O caminho da consulta','renderJourney'],mapa:['Mapa das trilhas','renderMap']};
 function render(focus=true){
   const hash=location.hash.replace(/^#/,'')||'inicio';if(hash===last&&focus)return;if(last.split('/')[0]==='perguntas'&&hash.split('/')[0]!=='perguntas')window.perguntas.reset();
   last=hash;
   endAudio();window.activities?.cleanup();const [page,id,step='1']=hash.split('/');let content='',extra=null;
   const p=pages;
   switch(page){
     case 'papel':if(window.portable&&['medicamentos','cuidador'].includes(id)){
       content=window.portable.formMarkup(id);extra=()=>window.portable.mountForm(main,id);
     }break;
     case 'perguntas':case 'ambulatorio':case 'caixa':{
       const module=window[page];content=module.render(id);extra=()=>module.mount(main,id);break;}
     case 'guia':content=p.guide();break;
     case 'inicio':content=p.home();break;
     case 'licao':{const l=VEREDA.lessons.find(l=>l.id===id);if(l)content=p.lesson(l,step,(history.state?.encounter??0)===encounter?history.state?.option:undefined);break;}
     case 'consulta':content=p.portal();break;
     case 'cuidador':content=p.portal(true);break;
     case 'trilhas':content=p.trails();break;
     case 'materiais':content=p.materials(id);break;
     case 'duvidas':content=p.faqs();break;
     case 'mitos':content=p.myths();break;
     case 'ajuda':content=p.help();break;
     case 'sobre':content=p.about();break;
     case 'anatomia':case 'caminho':case 'mapa':{const [title,fn]=labels[page];content=p.top('Explorar a vereda','map',title)+'<div id="interactive"></div>';extra=()=>activities[fn](document.querySelector('#interactive'));break;}
     case 'video':if(['dor','consulta'].includes(id)){content=p.video(id);extra=()=>{
       const out=document.querySelector('#video-text');
       const lines=window.TRANSCRICOES?.[id]||[];
       lines.forEach(line=>{const para=document.createElement('p');para.textContent=line;out.append(para);});
       const v=main.querySelector('video');
       if((location.protocol==='file:'||window.portable)&&window.LEGENDAS?.[id]){v.querySelector('track')?.remove();const track=v.addTextTrack('captions','Português brasileiro','pt-BR');track.mode='showing';for(const [start,end,text] of LEGENDAS[id])track.addCue(new VTTCue(start,end,text));}
       v.addEventListener('play',()=>{if(activeButton?.dataset.video)endAudio();});
       v.querySelector('source').onerror=v.onerror=()=>{main.querySelector('.media-error').textContent='O vídeo está indisponível. Você pode ler a transcrição ou abrir a história em quadros.';};
     };}break;
   }
   if(!content)content=p.top('Navegação','compass','Caminho não encontrado','Escolha uma trilha para retomar a atividade.')+ui.link('#trilhas','Ver todas as trilhas','primary');
   if(window.portable)content=window.portable.mapHTML(content);
   main.innerHTML=(page==='inicio'||page==='papel')?content:'<div class="page wrap">'+content+'</div>';if(extra)extra();
   const group=page==='cuidador'||(page==='licao'&&id==='cuidador')?'cuidador':page==='inicio'?'inicio':['trilhas','licao','mapa','consulta','cuidador'].includes(page)?'trilhas':['materiais','video','mitos','duvidas','anatomia','caminho'].includes(page)?'materiais':'';
   document.querySelectorAll('.nav a').forEach(a=>a.hash==='#'+group?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
   document.title=(main.querySelector('h1')?.innerText?.replace(/\s+/g,' ')||'Início')+' · '+baseTitle;
   if(focus){main.focus({preventScroll:true});window.scrollTo(0,0);notice(step==='conversa'&&main.querySelector('.feedback .lede')?main.querySelector('.feedback .lede').textContent:document.title);}
 }
 main.addEventListener('change',event=>{
   if(!event.target.matches('.packing-item'))return;
   const count=main.querySelectorAll('.packing-item:checked').length;
   const status=document.querySelector('#packing-status');
   status.textContent=count===3?'Tudo separado. Leve sua ficha para a consulta.':count+' de 3 preparados';
 });
 main.addEventListener('click',event=>{
   const b=event.target.closest('button');if(!b)return;
   if(b.dataset.audio){hear(b);return;}
   if(b.hasAttribute('data-choice')){history.pushState({option:Number(b.dataset.choice),encounter},'', '#licao/'+b.dataset.lesson+'/conversa');render();return;}
   if(b.hasAttribute('data-myth')){const i=Number(b.dataset.myth),m=VEREDA.myths[i],correct=(b.dataset.truth==='true')===m.truth;const panel=b.closest('section');
     panel.querySelectorAll('[data-myth]').forEach(el=>el.setAttribute('aria-pressed',el===b?'true':'false'));panel.querySelector('.myth-result').innerHTML='<strong>'+ (correct?'Você identificou: ':'Vamos conferir: ')+(m.truth?'verdade.':'mito.')+'</strong><p>'+ui.e(m.a)+'</p>'+ui.listen('mito-'+i);endAudio();}
 });
 addEventListener('vereda-novo-encontro',()=>{encounter++;endAudio();window.perguntas.reset();});
 addEventListener('hashchange',()=>render());addEventListener('popstate',()=>render());addEventListener('pagehide',endAudio);render(false);
 if(window.veredaOffline)window.veredaOffline.start();
 else showConnection({phase:window.portable?'portable':'unsupported',online:navigator.onLine});
})();
