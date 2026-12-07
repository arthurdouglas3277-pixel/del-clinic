# Site Del Clinic — Estética e Saúde

Site oficial da Del Clinic (fundadora: Dra. Tássia DelCarezzato), cliente da Assessoria Health.
Projeto separado do painel: não usa o banco nem o código do `painel-assessoria-health`.

## Como é feito
- HTML, CSS e JS puros, sem build e sem Node. Abre direto no navegador e sobe em qualquer hospedagem estática.
- `assets/css/style.css`: todo o visual. As cores ficam em `:root` (café, terracota, nude, creme, dourado).
- `assets/js/main.js`: cabeçalho, menu, rodapé e botão de WhatsApp são **injetados por JS** em todas as páginas. Para mudar o menu, o rodapé, o telefone ou o Instagram, edite só esse arquivo.
- Todo link com `data-zap` vira link de WhatsApp. O texto do atributo é a mensagem pronta.
- O formulário de contato (`data-form-zap`) monta a mensagem e abre o WhatsApp. Não existe servidor nem banco.
- Fontes: Cormorant Garamond (títulos) e Jost (texto), do Google Fonts.

## Páginas
index.html (home com as seções 01–14 do briefing), profissionais.html, cuidados-com-a-pele.html, instituto.html, blog.html, privacidade.html.

## Espaços reservados (trocar quando a cliente enviar os materiais)
- Fotos: cada `<div class="foto" data-legenda="...">` é um espaço reservado. Para colocar a foto real, insira `<img src="assets/img/arquivo.jpg" alt="...">` dentro do div e apague o `data-legenda`.
- Logo: hoje é a palavra "DEL CLINIC" em texto (`.logo` em main.js). Trocar pelo arquivo oficial.
- Profissionais: nomes, biografias, registros (COREN/CRP/CRM/CRN/CRO) e fotos.
- Registro COREN da Dra. Tássia.
- Produtos: fotos e descrições reais da linha de skincare.
- Depoimentos: só textos reais e autorizados. Nunca inventar.
- Blog: os artigos são só títulos de exemplo ("Em breve").
- Prévia no GitHub Pages com noindex (meta robots em cada página e robots.txt). Ao ir para o domínio oficial, remover o noindex.
- Domínio: quando existir, colocar `<link rel="canonical">`, `og:url` e criar o sitemap.xml.
- Confirmar com a cliente os serviços disponíveis antes de publicar.

## Dados de contato (do briefing)
Rua Melo Alves, 89, Jardins, São Paulo. Estacionamento cortesia. WhatsApp (11) 91474-3397.
Instagram: @delclinicsp e @dratassiadelcarezzato.
