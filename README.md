# Imóveis na Barra: funil de leads

Site estático (HTML + JS, sem build) com três etapas:

1. **Busca** (`#inicio`): o lead escolhe **por tipologia** (Studio, 2, 3, 4 quartos, Garden, Cobertura) ou **por preço** (até R$ 600 mil · R$ 600 mil a 1 mi · R$ 1 a 2 mi · acima de R$ 2 mi) e vê os empreendimentos que combinam com a escolha.
2. **Página do empreendimento** (`#in-the-park`, `#we-barra-living`, `#ox-park`): faixa de preço por planta, lazer, galeria, localização e botões de WhatsApp.
3. **Pop-up de WhatsApp**: pede nome, telefone e e-mail, grava o lead no CRM **com o empreendimento de origem** e abre o WhatsApp com a mensagem já preenchida.

A tela **CRM** (`#crm`, link "Área do corretor" no rodapé) mostra os leads de todos os empreendimentos juntos, com total por empreendimento, busca, filtro, status do atendimento e exportação em CSV.

## Links prontos para anúncios

| Link | Abre |
|---|---|
| `index.html#preco-ate-600` | busca já filtrada até R$ 600 mil |
| `index.html#preco-600-1m` / `#preco-1m-2m` / `#preco-acima-2m` | demais faixas |
| `index.html#tipo-2q` / `#tipo-3q` / `#tipo-cobertura` … | busca por tipologia |
| `index.html?utm_source=instagram&utm_campaign=x#ox-park` | página do OX, com origem registrada no lead |

Os parâmetros `utm_*` ficam salvos e aparecem na coluna **Origem** do CRM.

## Onde editar

- **`data.js`**: número do WhatsApp, faixas, tipologias e empreendimentos (textos, plantas, preços, lazer, proximidades, imagens). Para um empreendimento novo, copie um bloco e coloque as imagens em `img/`.
- Os **preços são valores de referência para teste**: os books não trazem preço. Substitua pela tabela de vendas.

## CRM unificado: onde os leads ficam

O site escolhe sozinho, nesta ordem:

1. **Google Planilhas** quando `CONFIG.crmEndpoint` está preenchido. É o modo de produção: qualquer visitante pode enviar lead. Veja `crm/google-apps-script.gs` (passo a passo no topo do arquivo, uns 5 minutos).
2. **Banco do Artifact** quando a página roda no claude.ai. Bom para testes internos: só quem está logado na sua organização consegue gravar.
3. **Navegador** (localStorage) em qualquer outro caso. Serve só para teste no próprio computador.

## Publicar

Qualquer hospedagem estática serve (GitHub Pages, Netlify, Vercel, Hostinger…): envie a pasta inteira.
