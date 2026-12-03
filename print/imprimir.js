(() => {
  const frame = window.frameElement;
  const embutida = frame?.hasAttribute('data-vereda-ficha');
  const imprimir = document.querySelector('#imprimir');
  imprimir.addEventListener('click', () => {
    if (embutida) window.parent.print();
    else window.print();
  });

  if (embutida) return;
  const voltar = document.querySelector('[data-voltar]');
  // No acesso direto, o link já oferece o portal correspondente à ficha.
  if (!voltar || !document.referrer) return;
  const origem = new URL(document.referrer);
  const entrada = new URL('../index.html', location.href);
  const mesmoDiretorio = new URL('./', entrada).href;
  if (origem.origin === entrada.origin && (origem.pathname === entrada.pathname || origem.href.split(/[?#]/)[0] === mesmoDiretorio)) {
    voltar.addEventListener('click', evento => {
      if (history.length > 1 && !evento.ctrlKey && !evento.metaKey && !evento.shiftKey && !evento.altKey) {
        evento.preventDefault();
        history.back();
      }
    });
  }
})();
