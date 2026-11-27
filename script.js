const DADOS = {

    nome: "Jamile F. Candido",
    papel: ["desenvolvedora de sistemas", "estudante & builder", "curiosa por tecnologia"],
    status: "disponível para projetos",

    bio: " Olá, eu sou a Jamile Fernanda, tenho 16 anos, estudo no Colégio Estadual José Pioli,  e estou no 2°Ano do Ensino Médio-TDS (Tecnico em Desenvolvimento de Sistemas).Gosto de construir tabelas e sites.",

    sobre: {
        paragrafo1: "Minha jornada no desenvolvimento de sistemas começou cedo, aos 15 anos, quando tive meu primeiro contato prático com a área através de um curso técnico oferecido pelo meu colégio. O que começou como uma curiosidade de estudante logo se transformou em um interesse real e consistente, à medida que eu descobria o poder de transformar linhas de código em soluções funcionais.",
        paragrafo2: "No momento, o meu objetivo é mais mostrar os projetos que já construí até aqui, mas claro que uma oportunidade de estágio seria bem interessante para o meu desenvolvimento.",
        timeline: [
            {data: "2025", texto: "Início do curso de <strong>Desenvolvimento de Sistemas</strong>."},
            {data: "2026", texto: "Primeiro projeto em equipe: <strong>Alerta Vendaval RMC</strong>"},
            {data: "2026", texto: "Primeiro projeto individual: <strong>Alura Plus</strong>"},
            {data: "2026", texto: "Segundo projeto individual: <strong>Tabela interativa</strong> e <strong>Tabela fixa</strong>"},
            {data: "2026", texto: "Aprofundamento em <strong>Back-end</strong> e <strong>Front-end</strong>"},
        ]
    },

    curriculoUrl: "Curriculo_jamile.pdf.pdf",

    email: "jamilefernandes2462@gmail.com",

    redes: [
        {nome: "GitHub", url:"https://github.com/candidojamile-wq"},
        {nome: "LinkedIn", url: ""},
        {nome: "Instagram", url: "https://www.instagram.com/jamile_cnd?xtok=cTI4ejU5ZThkMDIw&utm_source=qr"}
    ],

    projetos: [
        {
            versao: "v1.0",
            titulo: "Alura Plus",
            data: "Mar 2026",
            descricao: "Desenvolvi a página Alura Plus para praticar a criação de interfaces modernas, organizando planos de assinatura, benefícios e dispositivos compatíveis de forma clara e atrativa para o usuário. Construído com HTML e CSS, o projeto foca na estruturação semântica e no uso de Grid e Flexbox para alinhar elementos visuais e botões de ação com fidelidade a um layout comercial.",
            tags: ["HTML", "CSS", "JavaScript"],
            imagem: "screensshotaluraplus.png",
            linkDemo: "https://alura-plus-tan-phi.vercel.app/",
            linkRepo: "https://github.com/candidojamile-wq/Alura-Plus"
        },
        {
            versao: "v1.1",
            titulo: "Tabela Interativa",
            data: "Set 2026",
            descricao: "Criei o Sistema de Tabela Inteligente para facilitar o controle de estoque e evitar surpresas na hora da venda. Feito com HTML, CSS e JavaScript puro, ele cadastra produtos, formata valores em reais e destaca visualmente quando um item está acabando ou esgotado, tudo em tempo real",
            tags: ["HTML", "CSS", "JavaScript"],
            imagem: "screensshot.tabela.png",
            linkDemo: "https://tabelainterativa-opal.vercel.app/",
            linkRepo: "https://github.com/candidojamile-wq/tabela-interativa"
        },
        {
          versao: "v1.2",
          titulo: "Tabela Fixa",
          data: "Set 2026",
          descricao: "Esse projeto é uma página web criada para organizar e facilitar o controle de empréstimos de livros de uma biblioteca, permitindo bater o olho na lista e saber na hora quais títulos estão disponíveis. Ele foi construído usando HTML, para montar toda a estrutura da tabela com os dados das obras, e CSS, para deixar o visual mais agradável e intuitivo. Para isso, a tabela foi centralizada na tela dentro de um quadro de cantos arredondados, ganhando linhas alternadas em tons diferentes e um efeito de destaque quando passamos o mouse por cima, o que deixa a leitura bem mais leve. Além disso, foram criadas etiquetas coloridas que sinalizam de forma rápida se o livro está em estoque (verde), acabando (amarelo) ou esgotado (vermelho).",
          tags: ["HTML", "CSS"],
          imagem: "escreensshot tr.tabela.jpeg",
          linkDemo: "https://trabalhotabela.vercel.app/",
          linkRepo: "https://github.com/candidojamile-wq/Trabalho-Tabela"
      },
    ],

    skills: [
      { categoria: "Front-End", itens: ["HTML", "CSS", "JavaScript"] },
      { categoria: "Back-End", itens: ["JAVA", "Python", "C++"] },
      { categoria: "Dados", itens: ["MySQL", "SQL Server"] },
      { categoria: "Ferramentas", itens: ["Git", "GitHub", "VS Code", "Vercel", "Canva"] }
    ]
  };
  
  document.addEventListener("DOMContentLoaded", () => {
    renderConteudo();
    iniciarTema();
    iniciarMenuMobile();
    iniciarTypingEfeito();
    iniciarFiltrosDeProjetos();
    iniciarCopiarEmail();
    iniciarBotaoTopo();
    iniciarLogAnimado();
  });
  
  function renderConteudo() {
    setText("nav-nome", DADOS.nome);
    setText("destaque-nome", DADOS.nome);
    setText("texto-status", DADOS.status);
    setText("destaque-bio", DADOS.bio);
    setText("rodape-nome", DADOS.nome);
    setText("rodape-ano", new Date().getFullYear());
    document.title = `${DADOS.nome} - Portfólio`;
  
    setText("sobre-paragrafo-1", DADOS.sobre.paragrafo1);
    setText("sobre-paragrafo-2", DADOS.sobre.paragrafo2);
  
    const cv = document.getElementById("contato-curriculo");
    if (cv) cv.href = DADOS.curriculoUrl;
  
    const tl = document.getElementById("sobre-linha-tempo");
    if (tl) {
      tl.innerHTML = DADOS.sobre.timeline.map(item => `
        <li>
          <span class="linha-data">${item.data}</span>
          <span class="linha-texto">${item.texto}</span>
        </li>
      `).join("");
    }
  
    const socialsHtml = DADOS.redes.map(r => `
      <li>
        <a href="${r.url}" target="_blank" rel="noopener">${r.nome}</a>
      </li>
    `).join("");
  
    const destaqueRedes = document.getElementById("destaque-redes");
    const contatoRedes = document.getElementById("contato-redes");
    if (destaqueRedes) destaqueRedes.innerHTML = socialsHtml;
    if (contatoRedes) contatoRedes.innerHTML = socialsHtml;
  
    const timeline = document.getElementById("projetos-linha-tempo");
    if (timeline) {
      timeline.innerHTML = DADOS.projetos.map(p => `
        <article class="projeto" data-tags="${p.tags.join(",").toLowerCase()}">
          <div class="projeto__versao">${p.versao}</div>
          <div class="projeto__info">
            <h3 class="projeto__titulo">${p.titulo}</h3>
            <p class="projeto__meta">${p.data}</p>
            <p class="projeto__descricao">${p.descricao}</p>
            <div class="projeto__tags">
              ${p.tags.map(t => `<span class="etiqueta">${t}</span>`).join("")}
            </div>
            <div class="projeto__links">
              ${p.linkDemo ? `<a href="${p.linkDemo}" target="_blank" rel="noopener">Ver demo -></a>` : ""}
              ${p.linkRepo ? `<a href="${p.linkRepo}" target="_blank" rel="noopener">Código -></a>` : ""}
            </div>
          </div>
          <div class="projeto__miniatura">
            ${p.imagem ? `<img src="${p.imagem}" alt="Captura de tela de ${p.titulo}">` : `<span>screenshot do projeto</span>`}
          </div>
        </article>
      `).join("");
    }
  
    const tags = new Set();
    DADOS.projetos.forEach(p => p.tags.forEach(t => tags.add(t)));
  
    // Atenção: confira no seu HTML se o ID abaixo é "projetos-projetos" ou "projetos-filtros"
    const filters = document.getElementById("projetos-projetos");
    if (filters) {
      filters.innerHTML = `<button class="filtro-botao esta-ativo" data-filter="todos">todos</button>` +
        [...tags].map(t => `<button class="filtro-botao" data-filter="${t.toLowerCase()}">${t}</button>`).join("");
    }
  
    const skillsWrap = document.getElementById("habilidades-grupos");
    if (skillsWrap) {
      skillsWrap.innerHTML = DADOS.skills.map(g => `
        <div class="habilidades-grupo">
          <h3>${g.categoria}</h3>
          <div class="habilidades-grupo__tags">
            ${g.itens.map(i => `<span class="habilidade-etiqueta">${i}</span>`).join("")}
          </div>
        </div>
      `).join("");
    }
  }
  
  function setText(id, value) {
    const el = document.getElementById(id);
    if (el) el.textContent = value;
  }
  
  function iniciarTema() {
    const btn = document.getElementById("alternar-tema");
    const salvo = localStorage.getItem("portifolio-theme");
    if (salvo) document.documentElement.setAttribute("data-theme", salvo);
    if (!btn) return;
  
    btn.addEventListener("click", () => {
      const atual = document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark";
      const novo = atual === "light" ? "dark" : "light";
      if (novo === "dark") {
        document.documentElement.removeAttribute("data-theme");
      } else {
        document.documentElement.setAttribute("data-theme", "light");
      }
      localStorage.setItem("portifolio-theme", novo);
    });
  }
  
  function iniciarMenuMobile() {
    const burger = document.getElementById("menu-hamburguer");
    const links = document.getElementById("menu-links");
    if (!burger || !links) return;
  
    burger.addEventListener("click", () => {
      const aberto = burger.getAttribute("aria-expanded") === "true";
      burger.setAttribute("aria-expanded", String(!aberto));
      links.classList.toggle("esta-aberto");
    });
  
    links.querySelectorAll("a").forEach(a => {
      a.addEventListener("click", () => {
        burger.setAttribute("aria-expanded", "false");
        links.classList.remove("esta-aberto");
      });
    });
  }
  
  function iniciarTypingEfeito() {
    const el = document.getElementById("texto-cargo");
    if (!el) return;
    const frases = DADOS.papel;
    let fraseIdx = 0, charIdx = 0, apagando = false;
  
    function tick() {
      const frase = frases[fraseIdx];
      if (!apagando) {
        el.textContent = frase.slice(0, charIdx + 1);
        charIdx++;
        if (charIdx === frase.length) {
          apagando = true;
          setTimeout(tick, 1500);
          return;
        }
      } else {
        el.textContent = frase.slice(0, charIdx - 1);
        charIdx--;
        if (charIdx === 0) {
          apagando = false;
          fraseIdx = (fraseIdx + 1) % frases.length;
        }
      }
      setTimeout(tick, apagando ? 35 : 65);
    }
    tick();
  }
  
  function iniciarFiltrosDeProjetos() {
    const chips = document.querySelectorAll(".filtro-botao");
    const projetos = document.querySelectorAll(".projeto");
  
    chips.forEach(chip => {
      chip.addEventListener("click", () => {
        chips.forEach(c => c.classList.remove("esta-ativo"));
        chip.classList.add("esta-ativo");
        const filtro = chip.dataset.filter;
  
        projetos.forEach(p => {
          const tags = p.dataset.tags || "";
          const mostra = filtro === "todos" || tags.includes(filtro);
          p.classList.toggle("esta-oculto", !mostra);
        });
      });
    });
  }
  
  function iniciarCopiarEmail() {
    const btn = document.getElementById("copiar-email");
    const label = document.getElementById("copiar-email-texto");
    if (!btn || !label) return;
  
    btn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(DADOS.email);
        label.textContent = "E-mail copiado!";
      } catch (e) {
        label.textContent = DADOS.email;
      }
      setTimeout(() => (label.textContent = "Copiar e-mail"), 2200);
    });
  }
  
  function iniciarBotaoTopo() {
    const btn = document.getElementById("voltar-topo");
    if (!btn) return;
  
    btn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
  
  function iniciarLogAnimado() {
    const linhas = DADOS.projetos.slice(-3).map(
      p => `deploy ${p.titulo.toLowerCase().replace(/\s+/g, "-")} ${p.versao} ok`
    );
    const ids = ["linha-log-1", "linha-log-2", "linha-log-3"];
  
    ids.forEach((id, i) => {
      const el = document.getElementById(id);
      if (!el || !linhas[i]) return;
      setTimeout(() => {
        el.textContent = linhas[i];
      }, 900 + i * 450);
    });
  }
