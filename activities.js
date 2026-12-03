/* Vereda dos Rins • sequências locais com quadros legíveis sem movimento. */
(() => {
  "use strict";
  const pictures = "media/atividades/";
  const resolveAsset = path => window.portable?.asset(path) ?? path;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  const active = new Set();
  const lessons = [
    { id: "dor", name: "Dor e automedicação", x: 15, y: 70 },
    { id: "sacola", name: "Minha sacola de remédios", x: 33, y: 52 },
    { id: "receitas", name: "Duas receitas na mesa", x: 58, y: 67 },
    { id: "doenca", name: "Dias de doença e suspeita de reação", x: 76, y: 52 },
    { id: "rins", name: "Rins e remédios", x: 62, y: 37 },
    { id: "cuidador", name: "Quem cuida comigo", x: 23, y: 27 }
  ];
  const anatomy = {
    prefix: "anatomia",
    title: "Para que servem meus rins?",
    frames: [
      ["Onde ficam meus rins?", "Os rins ficam perto das costas, logo abaixo das costelas. Há um de cada lado da coluna.", "Uma pessoa adulta, de costas, aponta para a região abaixo das costelas."],
      ["Os rins filtram o sangue", "O sangue passa pelos rins. Eles retiram resíduos e ajudam a ajustar a quantidade de água que fica no corpo. Parte da água e dos resíduos sai na urina.", "No esquema, o nome Rins está destacado e ligado aos dois órgãos com formato de feijão."],
      ["A urina desce pelos ureteres", "De cada rim sai um tubo fino, chamado ureter. A urina passa por esses dois tubos até chegar à bexiga.", "Duas setas descem ao lado dos tubos que ligam cada rim à bexiga. O nome Ureteres está destacado."],
      ["A bexiga guarda a urina", "A bexiga guarda a urina até a hora de fazer xixi. Como você explicaria para alguém da sua família o que seus rins fazem?", "Uma seta aponta para a bexiga, abaixo dos rins. O nome Bexiga está destacado."]
    ],
    description: "A figura mostra uma pessoa adulta apontando uma região das costas abaixo das costelas. Ao lado, o desenho mostra dois rins, um de cada lado da coluna. Um tubo fino sai de cada rim e desce até a bexiga. Os tubos se chamam ureteres. As setas mostram por onde passa a urina. A bexiga fica mais abaixo, na bacia.",
    destination: "#licao/dor", action: "Ir para a história de Dona Ana"
  };
  const journey = {
    prefix: "consulta",
    title: "O caminho para a consulta",
    frames: [
      ["Separe sua lista", "Dona Ana anota os nomes dos remédios, as quantidades e os horários que usa de verdade. Ela inclui os chás e as vitaminas. Se faltar um nome, leva a embalagem.", "Dona Ana leva uma sacola e para ao lado do desenho de uma lista."],
      ["Separe os exames disponíveis", "Dona Ana reúne os resultados de exames que já tem e as receitas que recebeu. Coloca tudo junto para levar à consulta.", "Dona Ana chega à segunda parada. Uma pasta representa os exames e as receitas."],
      ["Escolha sua pergunta", "Dona Ana decide o que quer perguntar primeiro. E você, que dúvida gostaria de tirar na consulta? Pode escrevê-la na ficha em papel.", "Dona Ana está perto da unidade de saúde e de um balão com uma pergunta."]
    ],
    description: "Uma estrada de barro passa por três paradas. A primeira tem o desenho de uma lista. A segunda mostra uma pasta para exames e receitas. A terceira tem um balão de fala com um ponto de interrogação. Dona Ana percorre o caminho com sua sacola até a unidade de saúde.",
    destination: "print/medicamentos.html", action: "Abrir minha ficha de remédios"
  };

  function add(tag, parent, txt, cls) {
    const el = document.createElement(tag);
    if (cls) el.className = cls;
    if (txt) el.textContent = txt;
    if (parent) parent.append(el);
    return el;
  }
  function button(parent, text, cls, callback) {
    const b = add("button", parent, text, cls);
    b.type = "button";
    b.addEventListener("click", callback);
    return b;
  }
  function link(parent, title, href, cls) {
    const a = add("a", parent, title, cls);
    a.href = resolveAsset(href);
    return a;
  }
  function ensureMotion() {
    return !reduce.matches && document.documentElement.dataset.motion !== "off";
  }
  function prepare(root) {
    for (const instance of [...active]) {
      if (root === instance.root || !instance.root.isConnected) instance.end();
    }
    root.replaceChildren();
    return add("section", root, "", "vr-activity");
  }

  function renderSequence(root, model) {
    const panel = prepare(root);
    panel.setAttribute("aria-label", model.title);
    const figure = add("figure", panel, "", "vr-activity__figure");
    const img = add("img", figure);
    img.width = 720;
    img.height = 350;
    const caption = add("figcaption", figure);
    caption.setAttribute("aria-live", "polite");
    caption.setAttribute("aria-atomic", "true");
    const progress = add("p", caption, "", "vr-activity__progress");
    const title = add("h2", caption);
    const words = add("p", caption);
    const controls = add("div", panel, "", "vr-activity__controls");
    const main = add("div", controls, "", "vr-activity__row");
    const tools = add("div", controls, "", "vr-activity__row vr-activity__secondary");
    const desc = add("details", panel, "", "vr-activity__details");
    add("summary", desc, "Ler a descrição do desenho");
    add("p", desc, model.description);
    if (model === anatomy) {
      link(desc, "Fonte sobre o sistema urinário (NIDDK)", "https://www.niddk.nih.gov/health-information/urologic-diseases/urinary-tract-how-it-works");
    }
    const gallery = add("details", panel, "", "vr-activity__details");
    add("summary", gallery, "Ler todos os quadros");
    const galleryBody = add("ol", gallery, "", "vr-activity__gallery");
    gallery.addEventListener("toggle", () => {
      if (gallery.open) {
        pause();
        if (!galleryBody.children.length) {
          model.frames.forEach(([label, body, alt], index) => {
            const li = add("li", galleryBody);
            const pic = add("img", li);
            pic.src = resolveAsset(pictures + model.prefix + "-" + (index + 1) + ".svg");
            pic.width = 720;
            pic.height = 350;
            pic.alt = alt;
            add("h3", li, label);
            add("p", li, body);
          });
        }
      }
    });
    const endLink = link(panel, model.action, model.destination, "vr-activity__link");
    let index = 0;
    let timer = 0;
    const count = model.frames.length;
    const previous = button(main, "Voltar um quadro", "vr-activity__btn", () => go(index - 1));
    const next = button(main, "Avançar", "vr-activity__btn vr-activity__btn-primary", () => go(index + 1));
    const play = button(tools, "Reproduzir sequência", "vr-activity__btn", () => {
      if (timer) return pause();
      if (!ensureMotion()) return;
      if (index === count - 1) index = 0;
      timer = window.setInterval(() => {
        if (!ensureMotion() || !root.isConnected || document.hidden) return pause();
        index++;
        if (index >= count - 1) pause();
        update();
      }, 6500);
      update();
    });
    const restart = button(tools, "Repetir", "vr-activity__btn", () => go(0));
    const skip = button(tools, "Pular para o fim", "vr-activity__btn", () => {
      go(count - 1);
      endLink.focus();
    });
    function pause() {
      clearInterval(timer);
      timer = 0;
      play.textContent = "Reproduzir sequência";
      play.setAttribute("aria-pressed", "false");
    }
    function go(pos) {
      pause();
      index = Math.min(count - 1, Math.max(0, pos));
      update();
    }
    function update() {
      const [label, body, alt] = model.frames[index];
      const src = pictures + model.prefix + "-" + (index + 1) + ".svg";
      const oldSrc = img.getAttribute("src");
      if (oldSrc !== src) {
        img.src = resolveAsset(src);
        img.alt = alt;
        if (oldSrc && ensureMotion() && typeof img.animate === "function") {
          img.getAnimations().forEach(animation => animation.cancel());
          img.animate([{ opacity: 0.8 }, { opacity: 1 }], { duration: 220 });
        }
      }
      progress.textContent = "Quadro " + (index + 1) + " de " + count;
      title.textContent = label;
      words.textContent = body;
      // Keep focus on manually operated step buttons, even at the endpoints.
      previous.setAttribute("aria-disabled", String(index === 0));
      next.setAttribute("aria-disabled", String(index === count - 1));
      skip.hidden = index === count - 1;
      restart.hidden = index === 0;
      play.hidden = !ensureMotion();
      play.textContent = timer ? "Pausar" : "Reproduzir sequência";
      play.setAttribute("aria-pressed", String(Boolean(timer)));
      endLink.hidden = index !== count - 1;
    }
    const reducedChanged = () => {
      if (!ensureMotion()) {
        pause();
        img.getAnimations?.().forEach(animation => animation.cancel());
      }
      update();
    };
    const observer = new MutationObserver(reducedChanged);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-motion"] });
    reduce.addEventListener("change", reducedChanged);
    const onHide = () => { if (document.hidden) pause(); };
    document.addEventListener("visibilitychange", onHide);
    const instance = {
      root,
      end() {
        pause();
        reduce.removeEventListener("change", reducedChanged);
        observer.disconnect();
        document.removeEventListener("visibilitychange", onHide);
        active.delete(instance);
      }
    };
    active.add(instance);
    update();
  }

  function renderMap(root) {
    const scope = prepare(root);
    scope.setAttribute("aria-label", "Mapa das trilhas");
    add("p", scope, "Escolha um ponto no mapa ou toque no nome do assunto na lista.");
    const plot = add("div", scope, "", "vr-map");
    const picture = add("img", plot);
    picture.src = resolveAsset(pictures + "mapa.svg");
    picture.width = 700;
    picture.height = 420;
    picture.alt = "";
    const list = add("ol", scope, "", "vr-map__list");
    lessons.forEach((lesson, index) => {
      const dest = "#licao/" + lesson.id;
      const pin = link(plot, String(index + 1), dest, "vr-map__pin");
      pin.style.left = lesson.x + "%";
      pin.style.top = lesson.y + "%";
      pin.title = lesson.name;
      pin.setAttribute("aria-label", "Parada " + (index + 1) + ". " + lesson.name);
      const row = add("li", list);
      const item = link(row, "", dest, "vr-map__item");
      const num = add("span", item, String(index + 1), "vr-map__number");
      num.setAttribute("aria-hidden", "true");
      add("span", item, lesson.name);
    });
  }
  window.activities = Object.freeze({
    renderAnatomy: root => renderSequence(root, anatomy),
    renderJourney: root => renderSequence(root, journey),
    renderMap,
    cleanup: () => [...active].forEach(instance => instance.end())
  });
})();
