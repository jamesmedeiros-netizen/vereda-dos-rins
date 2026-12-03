// Cada gravação individual lê exatamente o texto apresentado no botão correspondente.
(() => {
  const vozLeitura = {};
  for (const licao of window.VEREDA.lessons) {
    licao.options.forEach((opcao, indice) => {
      vozLeitura['lr-' + licao.id + '-' + indice] = opcao.text;
    });
    vozLeitura['lr-' + licao.id + '-exemplo'] = licao.example;
  }
  window.vozLeitura = vozLeitura;
})();
