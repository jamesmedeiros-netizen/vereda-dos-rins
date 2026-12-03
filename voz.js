'use strict';
window.leitor = (() => {
  const synth = window.speechSynthesis;
  const select = document.getElementById('voz');
  const speed = document.getElementById('ritmo');
  const status = document.getElementById('descricao-voz');
  let preference = {};
  try { preference = JSON.parse(localStorage.getItem('vereda-voz') || '{}') || {}; } catch {}
  speed.value = ['0.8','0.95','1.05'].includes(preference.rate) ? preference.rate : '0.95';
  function voices() {
    function rank(v) {
      const id=v.name+' '+v.voiceURI;
      if(/eloquence|grandma|grandpa|eddy|rocko|shelley|\bflo\b|\breed\b|\bsandy\b/i.test(id))return -10;
      return (/natural|premium|aprimorada|enhanced|neural/i.test(id)?10:0)+
        (/luciana|google|microsoft/i.test(id)?4:0)+(v.localService?2:0)+(v.default?1:0);
    }
    return (synth?.getVoices() || []).filter(v => /^pt[-_]BR$/i.test(v.lang))
      .sort((a,b) => rank(b)-rank(a));
  }
  function refresh() {
    const list=voices();
    select.replaceChildren(new Option('Automática em português do Brasil','auto'));
    for(const v of list)select.add(new Option(v.name,v.voiceURI));
    select.add(new Option('Gravação do site','mp3'));
    select.value = [...select.options].some(o=>o.value===preference.voice) ? preference.voice : 'auto';
    const chosen=selected();
    status.textContent=chosen?'Voz escolhida: '+chosen.name+'.':'A leitura usa a gravação do site neste aparelho.';
  }
  function selected() {
    if(select.value==='mp3')return null;
    const list=voices().filter(v=>navigator.onLine!==false||v.localService);
    return list.find(v=>v.voiceURI===select.value)||list[0]||null;
  }
  function save() {
    preference={voice:select.value,rate:speed.value};
    try {localStorage.setItem('vereda-voz',JSON.stringify(preference));}catch{}
    refresh();
  }
  select.onchange=speed.onchange=save;
  synth?.addEventListener('voiceschanged',refresh);
  window.addEventListener('online',refresh);window.addEventListener('offline',refresh);
  refresh();
  function speak(text,{done,failed}) {
    const voice=selected();
    if(!voice||!window.SpeechSynthesisUtterance)return null;
    const phrases=text.match(/[^.!?;]+[.!?;]*\s*/gu)?.map(p=>p.trim()).filter(Boolean)||[text];
    let index=0, stopped=false, timer, current;
    function cancel(){
      if(stopped)return;stopped=true;clearTimeout(timer);
      if(current){current.onend=current.onerror=current.onstart=null;}
      synth.cancel();
    }
    function fail(){if(stopped)return;cancel();failed();}
    function next(){
      if(stopped)return;
      if(index===phrases.length){done();return;}
      current=new SpeechSynthesisUtterance(phrases[index++]);current.voice=voice;current.lang='pt-BR';
      current.rate=Number(speed.value);
      current.onstart=()=>clearTimeout(timer);
      current.onerror=fail;
      current.onend=()=>{clearTimeout(timer);next();};
      timer=setTimeout(fail,4500);
      try{synth.speak(current);}catch{queueMicrotask(fail);}
    }
    next();
    return {pause:cancel};
  }
  return {refresh,selected,speak,rate:()=>Number(speed.value),reset(){
    preference={};try{localStorage.removeItem('vereda-voz');}catch{}
    speed.value='0.95';refresh();
  }};
})();
