# Imóveis na Barra: funil de leads + CRM

Site na Cloudflare (Workers + D1) com três etapas e um CRM único:

1. **Busca** (`/#inicio`): o lead escolhe **por tipologia** ou **por preço** (até R$ 600 mil · R$ 600 mil a 1 mi · R$ 1 a 2 mi · acima de R$ 2 mi).
2. **Página do empreendimento** (`/#ox-park`, `/#coupe-tower`…): preço por planta, lazer, galeria, localização e botões de WhatsApp.
3. **Pop-up de WhatsApp**: pede nome, telefone e e-mail, grava o lead no CRM com o empreendimento de origem e abre o WhatsApp.

## CRM: `/admin`

- Um único CRM para todos os empreendimentos, com banco de dados D1 `apartamentos-crm`.
- **Funil** em colunas: Novo → Em atendimento → Visita agendada → Proposta → Vendido / Perdido. Arraste o card para mudar de etapa (no celular, use o seletor do card).
- Cada lead mostra o **empreendimento de onde veio** (etiqueta colorida), a busca que fez, a origem (UTM do anúncio), anotações e botão de WhatsApp.
- Filtros por empreendimento, período e busca; visão em lista; exportação CSV.

**Endereço:** https://apartamentos.lancamentobarra.com.br/admin

**Senha:** padrão `admin`. Para trocar sem mexer no código: Cloudflare → Workers → `apartamentos` → Settings → Variables and Secrets → adicionar **Secret** `ADMIN_PASSWORD`.

## Acessos do site: `/acessos`

- Visitas, páginas vistas, imóveis vistos e cliques em contato (WhatsApp, tabela, plantas), por período (hoje, 7, 30, 90 dias, 12 meses).
- Gráfico de visitas por dia e **ranking dos imóveis mais clicados**, com a taxa de contato por acesso.
- Mesma senha do CRM (`ADMIN_PASSWORD`). Contagem própria, sem dados pessoais; robôs ficam de fora.
- Dados na tabela `acessos` do banco D1 (criada automaticamente na primeira visita).
- **Imovômetro:** cada simulação grava só os números digitados (entrada, mensal, semestral, FGTS, renda, idade) na tabela `imo_sim`. O relatório fica no CRM unificado, botão "Acessos do site" → aba Imovômetro.
- **Comparar pagamento (Imovômetro):** nos resultados, o cliente marca até 3 opções em "+ Comparar pagamento" e abre um quadro lado a lado com o fluxo da tabela de cada uma: valor, sinal no ato, parcelas até as chaves (e média por mês), total até as chaves, FGTS, financiamento e parcela estimada. Dá para trocar a unidade de cada coluna; o menor valor de cada linha fica destacado.

**Endereço:** https://apartamentos.lancamentobarra.com.br/acessos

## Arquivos

| Arquivo | O que é |
|---|---|
| `index.html`, `app.js` | site público |
| `data.js` | WhatsApp, faixas, tipologias e empreendimentos (preços são de referência) |
| `admin.html` | tela do CRM |
| `acessos.html` | números de acesso e ranking dos imóveis |
| `worker.js` | API dos leads (`/api/leads`) |
| `wrangler.jsonc` | configuração da Cloudflare (Worker + banco D1) |

## Links para anúncios

`/#preco-ate-600`, `/#tipo-3q`, `/?utm_source=instagram&utm_campaign=x#ox-park` etc. Os `utm_*` aparecem na origem do lead.

## Desempenho: quando o site crescer

Imagens em WebP (desde dez/2026). Quando passar de ~30–40 empreendimentos, pedir ao Claude:

> "Faça o ajuste de desempenho: miniaturas de 900 px para os cards da home, fotos do carrossel em 1.600 px e paginação/abas por região na lista."
