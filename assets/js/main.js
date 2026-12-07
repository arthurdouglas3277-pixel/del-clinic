/* DEL CLINIC — cabeçalho, menu, rodapé e interações compartilhadas por todas as páginas */
(function () {
  const ZAP = "5511914743397";
  const MSG = "Olá! Vim pelo site da Del Clinic e gostaria de agendar uma avaliação.";
  const zapLink = (t) => "https://wa.me/" + ZAP + "?text=" + encodeURIComponent(t || MSG);
  window.DEL = { zapLink };

  const pagina = document.body.dataset.pagina || "inicio";
  const MENU = [
    ["inicio", "Início", "index.html"],
    ["sobre", "Sobre nós", "index.html#sobre"],
    ["especialidades", "Especialidades", "index.html#especialidades"],
    ["tecnologias", "Tecnologias", "index.html#tecnologias"],
    ["bem-estar", "Saúde e bem-estar", "index.html#bem-estar"],
    ["profissionais", "Profissionais da Del Clinic", "profissionais.html"],
    ["pele", "Del Clinic Cuidados com a Pele", "cuidados-com-a-pele.html"],
    ["instituto", "Del Clinic Instituto", "instituto.html"],
    ["blog", "Blog", "blog.html"],
    ["contato", "Contato", "index.html#contato"],
  ];
  const CURTO = ["sobre", "especialidades", "profissionais", "instituto", "contato"];

  const ic = {
    zap: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.04 2a9.9 9.9 0 0 0-8.5 15l-1.4 5.1 5.24-1.37A9.9 9.9 0 1 0 12.04 2Zm0 18.1a8.2 8.2 0 0 1-4.18-1.15l-.3-.18-3.1.82.82-3.03-.2-.31a8.22 8.22 0 1 1 6.96 3.85Zm4.5-6.15c-.25-.12-1.46-.72-1.69-.8-.22-.09-.39-.13-.55.12-.17.24-.64.8-.78.96-.14.17-.29.19-.53.06a6.7 6.7 0 0 1-3.37-2.94c-.25-.44.25-.4.72-1.34.08-.16.04-.3-.02-.43l-.76-1.82c-.2-.48-.4-.41-.55-.42h-.47a.9.9 0 0 0-.65.3 2.74 2.74 0 0 0-.85 2.03c0 1.2.87 2.36 1 2.52.12.17 1.71 2.62 4.15 3.67 1.54.67 2.15.72 2.92.6.47-.07 1.46-.6 1.66-1.17.2-.58.2-1.07.15-1.17-.06-.11-.22-.17-.47-.3Z"/></svg>',
    insta: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".8" fill="currentColor"/></svg>',
    mapa: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M12 21s-7-6.1-7-11.5a7 7 0 1 1 14 0C19 14.9 12 21 12 21Z"/><circle cx="12" cy="9.5" r="2.5"/></svg>',
  };

  // ----- Cabeçalho -----
  const header = document.createElement("header");
  header.className = "header";
  header.innerHTML = `
    <div class="container">
      <a class="logo" href="index.html" aria-label="Del Clinic, página inicial"><b>DEL CLINIC</b><small>Estética e Saúde</small></a>
      <nav class="nav" aria-label="Principal">
        ${MENU.filter((m) => CURTO.includes(m[0])).map((m) => `<a href="${m[2]}" class="${m[0] === pagina ? "ativo" : ""}">${m[0] === "profissionais" ? "Profissionais" : m[0] === "instituto" ? "Instituto" : m[1]}</a>`).join("")}
      </nav>
      <div class="header-acoes">
        <a class="btn" href="${zapLink()}" target="_blank" rel="noopener">Agendar <span class="seta">→</span></a>
        <button class="menu-btn" type="button" aria-expanded="false" aria-controls="menu"><span class="linhas"></span>Menu</button>
      </div>
    </div>`;
  document.body.prepend(header);

  // ----- Menu completo -----
  const menu = document.createElement("div");
  menu.className = "menu";
  menu.id = "menu";
  menu.setAttribute("role", "dialog");
  menu.setAttribute("aria-label", "Menu");
  menu.innerHTML = `
    <button class="menu-fechar" type="button" aria-label="Fechar menu">×</button>
    <div class="menu-lista"><ol>${MENU.map((m) => `<li><a href="${m[2]}">${m[1]}</a></li>`).join("")}</ol></div>
    <aside class="menu-lado">
      <p class="frase">Se priorizar é um ato de amor.</p>
      <div><p class="rotulo">Endereço</p><p>Rua Melo Alves, 89 — Jardins, São Paulo<br>Estacionamento cortesia</p></div>
      <div><p class="rotulo">WhatsApp</p><p><a href="${zapLink()}" target="_blank" rel="noopener">(11) 91474-3397</a></p></div>
      <div><p class="rotulo">Instagram</p><p><a href="https://www.instagram.com/delclinicsp/" target="_blank" rel="noopener">@delclinicsp</a> · <a href="https://www.instagram.com/dratassiadelcarezzato/" target="_blank" rel="noopener">@dratassiadelcarezzato</a></p></div>
    </aside>`;
  document.body.appendChild(menu);

  const btnMenu = header.querySelector(".menu-btn");
  const abrir = (sim) => {
    menu.classList.toggle("aberto", sim);
    btnMenu.setAttribute("aria-expanded", String(sim));
    document.body.style.overflow = sim ? "hidden" : "";
    if (sim) menu.querySelector(".menu-fechar").focus();
  };
  btnMenu.addEventListener("click", () => abrir(true));
  menu.querySelector(".menu-fechar").addEventListener("click", () => abrir(false));
  menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => abrir(false)));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") abrir(false); });

  const aoRolar = () => header.classList.toggle("is-solid", window.scrollY > 40);
  aoRolar();
  window.addEventListener("scroll", aoRolar, { passive: true });

  // ----- Rodapé -----
  const rodape = document.createElement("footer");
  rodape.className = "rodape";
  rodape.innerHTML = `
    <div class="container">
      <div class="rodape-topo">
        <div>
          <a class="logo" href="index.html"><b>DEL CLINIC</b><small>Estética e Saúde</small></a>
          <p class="frase">Um lugar onde a pessoa encontra tudo o que precisa para cuidar de si.</p>
          <div class="redes">
            <a href="https://www.instagram.com/delclinicsp/" target="_blank" rel="noopener" aria-label="Instagram da Del Clinic">${ic.insta}</a>
            <a href="${zapLink()}" target="_blank" rel="noopener" aria-label="WhatsApp">${ic.zap}</a>
            <a href="https://maps.google.com/?q=Rua+Melo+Alves,+89,+Jardins,+São+Paulo" target="_blank" rel="noopener" aria-label="Ver no mapa">${ic.mapa}</a>
          </div>
        </div>
        <div><h5>Clínica</h5><ul>
          <li><a href="index.html#sobre">Sobre nós</a></li>
          <li><a href="index.html#especialidades">Especialidades</a></li>
          <li><a href="index.html#tecnologias">Tecnologias</a></li>
          <li><a href="index.html#bem-estar">Saúde e bem-estar</a></li>
          <li><a href="profissionais.html">Profissionais</a></li>
        </ul></div>
        <div><h5>Universo</h5><ul>
          <li><a href="cuidados-com-a-pele.html">Cuidados com a Pele</a></li>
          <li><a href="instituto.html">Del Clinic Instituto</a></li>
          <li><a href="blog.html">Blog</a></li>
          <li><a href="privacidade.html">Política de privacidade</a></li>
        </ul></div>
        <div><h5>Visite</h5><ul>
          <li>Rua Melo Alves, 89<br>Jardins, São Paulo</li>
          <li>Estacionamento cortesia</li>
          <li><a href="${zapLink()}" target="_blank" rel="noopener">(11) 91474-3397</a></li>
          <li><a href="https://www.instagram.com/dratassiadelcarezzato/" target="_blank" rel="noopener">@dratassiadelcarezzato</a></li>
        </ul></div>
      </div>
      <div class="rodape-base">
        <span>© ${new Date().getFullYear()} Del Clinic — Estética e Saúde. Todos os direitos reservados.</span>
        <a href="privacidade.html">Privacidade</a>
      </div>
    </div>`;
  document.body.appendChild(rodape);

  // ----- WhatsApp flutuante -----
  const zap = document.createElement("a");
  zap.className = "zap";
  zap.href = zapLink();
  zap.target = "_blank";
  zap.rel = "noopener";
  zap.setAttribute("aria-label", "Agendar pelo WhatsApp");
  zap.innerHTML = ic.zap + "<span>Agende pelo WhatsApp</span>";
  document.body.appendChild(zap);

  // Todos os botões marcados com data-zap abrem o WhatsApp
  document.querySelectorAll("[data-zap]").forEach((a) => {
    a.href = zapLink(a.dataset.zap || MSG);
    a.target = "_blank";
    a.rel = "noopener";
  });

  // ----- Animações de entrada -----
  const alvos = document.querySelectorAll(".revelar, .revelar-foto");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((itens) => {
      itens.forEach((i) => { if (i.isIntersecting) { i.target.classList.add("visivel"); io.unobserve(i.target); } });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    alvos.forEach((el) => io.observe(el));
  } else {
    alvos.forEach((el) => el.classList.add("visivel"));
  }

  // ----- Formulário → WhatsApp (o site não precisa de servidor) -----
  document.querySelectorAll("form[data-form-zap]").forEach((f) => {
    f.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!f.reportValidity()) return;
      const d = new FormData(f);
      const linhas = [
        "Olá! Vim pelo site da Del Clinic.",
        "",
        "Nome: " + d.get("nome"),
        "WhatsApp: " + d.get("telefone"),
        d.get("interesse") ? "Interesse: " + d.get("interesse") : "",
        d.get("mensagem") ? "Mensagem: " + d.get("mensagem") : "",
      ].filter((l, i) => l || i === 1);
      window.open(zapLink(linhas.join("\n")), "_blank", "noopener");
    });
  });

  // ----- Filtro de profissionais -----
  const filtros = document.querySelectorAll(".filtro");
  filtros.forEach((b) => b.addEventListener("click", () => {
    filtros.forEach((x) => x.classList.toggle("ativo", x === b));
    const area = b.dataset.area;
    document.querySelectorAll(".prof").forEach((p) => {
      p.classList.toggle("oculto", area !== "todas" && p.dataset.area !== area);
    });
  }));
})();
