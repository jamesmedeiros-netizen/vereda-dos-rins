/* Só guarda o material educativo público quando a pessoa prepara a cópia. */
(() => {
  'use strict';
  let current = {phase:'checking', online:navigator.onLine, reason:''};
  let registration, started, pending;
  function publish(phase, reason='') {
    current = {phase, reason, online:navigator.onLine};
    window.dispatchEvent(new CustomEvent('vereda-offline', {detail:{...current}}));
    return {...current};
  }
  function request(worker, type, cover) {
    return new Promise((resolve, reject) => {
      const message = new MessageChannel();
      const fail = () => {message.port1.close(); reject(new Error('Sem resposta do preparo.'));};
      const timer = window.setTimeout(fail, type === 'vereda:status' ? 5500 : 180000);
      message.port1.onmessage = event => {
        clearTimeout(timer);
        message.port1.close();
        resolve(event.data);
      };
      message.port1.onmessageerror = () => {clearTimeout(timer); fail();};
      try { worker.postMessage({type, cover}, [message.port2]); }
      catch { clearTimeout(timer); fail(); }
    });
  }
  async function check() {
    if (!registration || pending) return {...current};
    const worker = registration.active;
    if (!worker) return publish('available');
    try {
      const result = await request(worker, 'vereda:status');
      return pending ? {...current} : publish(result.phase, result.reason);
    } catch {
      return pending ? {...current} : publish('error', 'registro');
    }
  }
  function activate(reg) {
    if (reg.active) return Promise.resolve();
    return new Promise((resolve, reject) => {
      let observed;
      const timer = window.setTimeout(fail, 30000);
      const cleanup = () => {
        clearTimeout(timer);
        reg.removeEventListener('updatefound', watch);
        observed?.removeEventListener('statechange', watch);
      };
      function fail() {cleanup();reject(new Error('Registro indisponível.'));}
      function watch() {
        if (reg.active || observed?.state === 'activated') {cleanup();resolve();return;}
        if (observed?.state === 'redundant') {fail();return;}
        const worker = reg.installing || reg.waiting;
        if (worker && observed !== worker) {
          observed?.removeEventListener('statechange', watch);
          observed = worker;
          worker.addEventListener('statechange', watch);
        }
      }
      reg.addEventListener('updatefound', watch);
      watch();
    });
  }
  async function init() {
    if (window.portable) return publish('portable');
    if (location.protocol === 'file:') return publish('unsupported', 'local');
    if (!window.isSecureContext || !('serviceWorker' in navigator)) return publish('unsupported', 'contexto');
    try {
      const existing = await navigator.serviceWorker.getRegistration(new URL('./', location.href));
      if (!navigator.onLine && existing?.active) {
        registration = existing;
      } else {
        try {registration = await navigator.serviceWorker.register('./sw.js');}
        catch (error) {
          if (!existing?.active) throw error;
          registration = existing;
        }
      }
      await activate(registration);
      return await check();
    } catch {
      registration = undefined;
      return publish('error', 'registro');
    }
  }
  function start() {
    if (!started || (!registration && current.phase === 'error')) started = init();
    return started;
  }
  async function build() {
    if (!registration) await start();
    if (!registration?.active) return {...current};
    publish('preparing');
    const sel = document.querySelector('.postcard-img img')?.currentSrc;
    let cover;
    if (sel?.startsWith(registration.scope)) cover = sel.slice(registration.scope.length);
    try {
      const answer = await request(registration.active, 'vereda:preparar', cover);
      return publish(answer.phase, answer.reason);
    } catch {
      return publish('error', 'preparo');
    }
  }
  function prepare() {
    if (!pending) pending = build().finally(() => {pending = undefined;});
    return pending;
  }
  const updateConnection = () => {
    publish(current.phase, current.reason);
    if (registration && !pending) check();
  };
  window.addEventListener('online', updateConnection);
  window.addEventListener('offline', updateConnection);
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.addEventListener('controllerchange', () => {if (!pending) check();});
  }
  window.veredaOffline = Object.freeze({start, prepare, state:() => ({...current})});
})();
