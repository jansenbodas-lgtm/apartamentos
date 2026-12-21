/**
 * CRM unificado — API dos leads (Cloudflare Worker + D1)
 *
 *  POST   /api/leads        público: o pop-up do site grava o lead
 *  POST   /api/login        confere a senha do /admin
 *  GET    /api/leads        protegido: lista todos os leads
 *  PATCH  /api/leads/:id    protegido: muda etapa do funil / anotações
 *  DELETE /api/leads/:id    protegido: apaga um lead
 *  POST   /api/acesso       público: o site conta visitas, páginas e imóveis vistos
 *  GET    /api/acessos      protegido: números de acesso e ranking (tela /acessos)
 *  POST   /api/imovometro   público: números de cada simulação do Imovômetro (sem dados pessoais)
 *
 * Os leads novos vão para o CRM unificado (crm.lancamentobarra.com.br), cada um
 * no empreendimento de onde veio. Se ele estiver fora do ar, ficam aqui (reserva).
 * /admin abre o CRM unificado; o CRM antigo segue em /admin?local=1.
 *
 * Senha: variável ADMIN_PASSWORD (defina como "Secret" no painel da
 * Cloudflare: Worker > Settings > Variables and Secrets). Sem ela, a
 * senha padrão é "admin".
 */

const ETAPAS = ["Novo", "Em atendimento", "Visita agendada", "Proposta", "Vendido", "Perdido"];

const json = (data, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" }
  });

const txt = (v, max = 300) => String(v ?? "").trim().slice(0, max);

function senhaOk(request, env) {
  const enviada = request.headers.get("x-admin-password") || "";
  const certa = env.ADMIN_PASSWORD || "admin";
  if (enviada.length !== certa.length) return false;
  let diff = 0;
  for (let i = 0; i < certa.length; i++) diff |= enviada.charCodeAt(i) ^ certa.charCodeAt(i);
  return diff === 0;
}

const linha = (r) => ({
  id: r.id, criadoEm: r.criado_em, atualizadoEm: r.atualizado_em, nome: r.nome, telefone: r.telefone,
  email: r.email, empreendimento: r.empreendimento, empreendimentoSlug: r.empreendimento_slug,
  tipologia: r.tipologia, busca: r.busca, origem: r.origem, utm: safeJSON(r.utm), aceiteContato: !!r.aceite,
  status: r.status, notas: r.notas || ""
});
function safeJSON(s) { try { return JSON.parse(s || "{}"); } catch (_) { return {}; } }

/* ---------- CRM unificado ---------- */
// código do empreendimento no portal -> código no CRM unificado (os demais usam o mesmo código)
const SLUG_CRM = { "coupe-tower": "coupe", endless: "peninsula", geral: "apartamentos" };
async function enviarAoCrm(l, request, env) {
  if (!env.CRM_URL) return false;
  const u = l.utm && typeof l.utm === "object" ? l.utm : {};
  const slugPortal = txt(l.empreendimentoSlug, 80) || "geral";
  const cf = request.cf || {};
  const busca = txt(l.busca, 160);
  const payload = {
    empreendimento: SLUG_CRM[slugPortal] || slugPortal,
    empreendimento_nome: slugPortal === "geral" ? "Portal Imóveis na Barra" : txt(l.empreendimento, 80),
    nome: txt(l.nome, 120), telefone: txt(l.telefone, 40), email: txt(l.email, 160),
    interesse: txt(l.tipologia, 80),
    origem: "Portal apartamentos · " + (txt(l.origem, 120) || "Site"),
    // qualificação: "quando pretende comprar" vai junto no CTA do lead
    cta: [busca || "Pop-up WhatsApp", txt(l.prazo, 40) && "Compra: " + txt(l.prazo, 40).toLowerCase()].filter(Boolean).join(" · "),
    utm_source: u.utm_source, utm_medium: u.utm_medium, utm_campaign: u.utm_campaign,
    utm_term: u.utm_term, utm_content: u.utm_content, gclid: u.gclid, fbclid: u.fbclid,
    pagina: txt(l.pagina, 400), referrer: txt(l.referrer, 300),
    // Meta: mesmo event_id do Pixel (o CRM envia o Lead pelo servidor e a Meta conta uma vez)
    event_id: txt(l.event_id, 80), fbp: txt(l.fbp, 200), fbc: txt(l.fbc, 300),
    // pixel usado quando o empreendimento ainda não existe no CRM (criado neste lead)
    empreendimento_pixel: env.META_PIXEL_ID || "",
    client_ip: request.headers.get("cf-connecting-ip") || undefined,
    client_user_agent: request.headers.get("user-agent") || undefined,
    cidade: [cf.city, cf.region].filter(Boolean).join(" / ") || undefined
  };
  try {
    const r = await fetch(env.CRM_URL.replace(/\/$/, "") + "/api/leads", {
      method: "POST", headers: { "content-type": "application/json" },
      body: JSON.stringify(payload), signal: AbortSignal.timeout(8000)
    });
    return r.ok;
  } catch (e) {
    console.error("CRM unificado indisponível, gravando localmente:", e.message);
    return false;
  }
}
async function crmOnline(env) {
  try {
    const r = await fetch(env.CRM_URL.replace(/\/$/, "") + "/api/health", { signal: AbortSignal.timeout(2500) });
    return r.ok;
  } catch (_) { return false; }
}

/* ---------- Acessos (contadores por dia, sem dados pessoais) ---------- */
const TIPOS_ACESSO = ["visita", "pagina", "produto", "contato", "imovometro", "imo_contato", "form_prazo", "form_dados", "form_erro"];
// "lead" (formulário enviado) é contado pelo servidor, em POST /api/leads
async function contarLead(env, slug) {
  try {
    await tabelaAcessos(env);
    slug = txt(slug, 60).toLowerCase(); if (slug && !/^[a-z0-9-]+$/.test(slug)) slug = "";
    await env.DB.prepare(`INSERT INTO acessos (dia, tipo, slug, n) VALUES (?,'lead',?,1) ON CONFLICT (dia, tipo, slug) DO UPDATE SET n = n + 1`).bind(diaBR(), slug).run();
  } catch (e) { console.error("contarLead", e.message); }
}
const BOT = /bot|crawl|spider|slurp|preview|headless|lighthouse|facebookexternalhit|whatsapp|monitor|curl|wget|python|node-fetch/i;
let tabelaOk = false;
async function tabelaAcessos(env) {
  if (tabelaOk) return;
  await env.DB.prepare(`CREATE TABLE IF NOT EXISTS acessos (dia TEXT NOT NULL, tipo TEXT NOT NULL, slug TEXT NOT NULL DEFAULT '',
    n INTEGER NOT NULL DEFAULT 0, PRIMARY KEY (dia, tipo, slug))`).run();
  tabelaOk = true;
}
// dia no fuso de Brasília (UTC-3)
const diaBR = (d = new Date()) => new Date(d.getTime() - 3 * 3600e3).toISOString().slice(0, 10);

async function registrarAcesso(request, env) {
  const b = await request.json().catch(() => ({}));
  const ua = request.headers.get("user-agent") || "";
  if (!ua || BOT.test(ua)) return json({ ok: true });
  const lista = (Array.isArray(b.eventos) ? b.eventos : [b]).slice(0, 4);
  const dia = diaBR();
  await tabelaAcessos(env);
  const stmts = [];
  for (const ev of lista) {
    const tipo = txt(ev && ev.t, 20), slug = txt(ev && ev.slug, 60).toLowerCase();
    if (!TIPOS_ACESSO.includes(tipo) || (slug && !/^[a-z0-9-]+$/.test(slug))) continue;
    stmts.push(env.DB.prepare(`INSERT INTO acessos (dia, tipo, slug, n) VALUES (?,?,?,1)
      ON CONFLICT (dia, tipo, slug) DO UPDATE SET n = n + 1`).bind(dia, tipo, ["visita", "pagina", "imovometro"].includes(tipo) ? "" : slug));
  }
  if (stmts.length) await env.DB.batch(stmts);
  return json({ ok: true });
}

/* Imovômetro: uma linha por simulação, só com os números digitados (sem dados pessoais) */
let tabelaSimOk = false;
async function tabelaSim(env) {
  if (tabelaSimOk) return;
  await env.DB.prepare(`CREATE TABLE IF NOT EXISTS imo_sim (id INTEGER PRIMARY KEY AUTOINCREMENT, criado_em TEXT NOT NULL, dia TEXT NOT NULL,
    sessao TEXT, ent REAL, men REAL, sem REAL, fgts REAL, renda REAL, idade INTEGER, conjuge INTEGER, n_res INTEGER, n_ok INTEGER, top TEXT)`).run();
  await env.DB.prepare("CREATE INDEX IF NOT EXISTS imo_sim_dia ON imo_sim (dia)").run();
  // colunas novas: o que a pessoa procura (planta, pronto ou os dois) e quantos couberam de cada
  const { results: cols } = await env.DB.prepare("PRAGMA table_info(imo_sim)").all();
  const tem = new Set(cols.map((c) => c.name));
  for (const [c, t] of [["tipo", "TEXT"], ["ok_pronto", "INTEGER"], ["ok_planta", "INTEGER"]])
    if (!tem.has(c)) await env.DB.prepare(`ALTER TABLE imo_sim ADD COLUMN ${c} ${t}`).run();
  tabelaSimOk = true;
}
async function registrarSimulacao(request, env) {
  const ua = request.headers.get("user-agent") || "";
  if (!ua || BOT.test(ua)) return json({ ok: true });
  const b = await request.json().catch(() => ({}));
  const num = (v, max) => { const n = Number(v); return Number.isFinite(n) && n >= 0 ? Math.min(Math.round(n), max) : 0; };
  const top = (Array.isArray(b.top) ? b.top : []).slice(0, 8).map((x) => txt(x, 40)).filter((x) => /^[a-z0-9-]+$/i.test(x));
  const sim = { ent: num(b.ent, 1e8), men: num(b.men, 1e7), sem: num(b.sem, 1e7), fgts: num(b.fgts, 1e8), renda: num(b.renda, 1e7), idade: num(b.idade, 99) };
  if (!sim.ent && !sim.men && !sim.renda) return json({ ok: true });
  await tabelaSim(env);
  const tipo = ["planta", "pronto", "ambos"].includes(b.tipo) ? b.tipo : null;
  await env.DB.prepare(`INSERT INTO imo_sim (criado_em, dia, sessao, ent, men, sem, fgts, renda, idade, conjuge, n_res, n_ok, top, tipo, ok_pronto, ok_planta)
    VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`).bind(new Date().toISOString(), diaBR(), txt(b.sessao, 20), sim.ent, sim.men, sim.sem, sim.fgts, sim.renda,
    sim.idade, b.conjuge ? 1 : 0, num(b.nRes, 999), num(b.nOk, 999), JSON.stringify(top), tipo, num(b.okPronto, 999), num(b.okPlanta, 999)).run();
  return json({ ok: true });
}

async function relatorioAcessos(env, url) {
  await tabelaAcessos(env);
  const dias = Math.min(Math.max(parseInt(url.searchParams.get("dias"), 10) || 30, 1), 730);
  const de = diaBR(new Date(Date.now() - (dias - 1) * 864e5)), ate = diaBR();
  const { results } = await env.DB.prepare("SELECT dia, tipo, slug, n FROM acessos WHERE dia >= ? AND dia <= ?").bind(de, ate).all();
  const tot = { visita: 0, pagina: 0, produto: 0, contato: 0 }, porDia = {}, rank = {};
  for (const r of results) {
    tot[r.tipo] = (tot[r.tipo] || 0) + r.n;
    const d = porDia[r.dia] || (porDia[r.dia] = { dia: r.dia, visita: 0, pagina: 0, produto: 0, contato: 0 });
    d[r.tipo] = (d[r.tipo] || 0) + r.n;
    if (r.slug && (r.tipo === "produto" || r.tipo === "contato")) {
      const k = rank[r.slug] || (rank[r.slug] = { slug: r.slug, produto: 0, contato: 0 });
      k[r.tipo] += r.n;
    }
  }
  const serie = [];
  for (let i = dias - 1; i >= 0; i--) { const d = diaBR(new Date(Date.now() - i * 864e5)); serie.push(porDia[d] || { dia: d, visita: 0, pagina: 0, produto: 0, contato: 0 }); }
  return json({ de, ate, dias, totais: tot, serie, ranking: Object.values(rank).sort((a, b) => b.produto - a.produto || b.contato - a.contato) });
}

async function api(request, env, url) {
  if (!env.DB) return json({ error: "Banco de dados não configurado (binding DB)." }, 500);
  const path = url.pathname.replace(/\/+$/, "");
  const m = request.method;

  // Novo lead (público)
  if (path === "/api/leads" && m === "POST") {
    let b;
    try { b = await request.json(); } catch (_) { return json({ error: "JSON inválido" }, 400); }
    const l = b.lead || b;
    if (txt(l.site_url)) return json({ ok: true }); // honeypot anti-robô
    const nome = txt(l.nome, 120), telefone = txt(l.telefone, 40);
    if (nome.length < 2 || telefone.replace(/\D/g, "").length < 10) return json({ error: "Nome e telefone são obrigatórios." }, 400);
    const id = txt(l.id, 40) || crypto.randomUUID();
    await contarLead(env, l.empreendimentoSlug);
    // vai para o CRM unificado; se ele não responder, fica gravado aqui como reserva
    if (await enviarAoCrm(l, request, env)) return json({ ok: true, id, crm: "unificado" }, 201);
    const agora = new Date().toISOString();
    await env.DB.prepare(
      `INSERT OR IGNORE INTO leads (id, criado_em, atualizado_em, nome, telefone, email, empreendimento, empreendimento_slug,
        tipologia, busca, origem, utm, aceite, status, notas) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,'Novo','')`
    ).bind(id, agora, agora, nome, telefone, txt(l.email, 160), txt(l.empreendimento, 120), txt(l.empreendimentoSlug, 80),
      txt(l.tipologia, 120), txt(l.busca, 160), txt(l.origem, 160), JSON.stringify(l.utm || {}).slice(0, 1000), l.aceiteContato === false ? 0 : 1
    ).run();
    return json({ ok: true, id }, 201);
  }

  if (path === "/api/acesso" && m === "POST") return registrarAcesso(request, env);
  if (path === "/api/imovometro" && m === "POST") return registrarSimulacao(request, env);

  if (path === "/api/login" && m === "POST") {
    return senhaOk(request, env) ? json({ ok: true }) : json({ error: "Senha incorreta" }, 401);
  }

  // Daqui para baixo, só com senha
  if (!senhaOk(request, env)) return json({ error: "Senha incorreta" }, 401);

  if (path === "/api/acessos" && m === "GET") return relatorioAcessos(env, url);

  if (path === "/api/leads" && m === "GET") {
    const { results } = await env.DB.prepare("SELECT * FROM leads ORDER BY criado_em DESC LIMIT 5000").all();
    return json({ leads: results.map(linha), etapas: ETAPAS });
  }

  const mm = path.match(/^\/api\/leads\/([\w-]{1,60})$/);
  if (mm && m === "PATCH") {
    const b = await request.json().catch(() => ({}));
    const sets = [], vals = [];
    if (b.status !== undefined) {
      if (!ETAPAS.includes(b.status)) return json({ error: "Etapa inválida" }, 400);
      sets.push("status = ?"); vals.push(b.status);
    }
    if (b.notas !== undefined) { sets.push("notas = ?"); vals.push(txt(b.notas, 5000)); }
    if (!sets.length) return json({ error: "Nada para atualizar" }, 400);
    sets.push("atualizado_em = ?"); vals.push(new Date().toISOString());
    await env.DB.prepare(`UPDATE leads SET ${sets.join(", ")} WHERE id = ?`).bind(...vals, mm[1]).run();
    return json({ ok: true });
  }
  if (mm && m === "DELETE") {
    await env.DB.prepare("DELETE FROM leads WHERE id = ?").bind(mm[1]).run();
    return json({ ok: true });
  }
  return json({ error: "Rota não encontrada" }, 404);
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    // /admin abre o CRM unificado (filtrado no portal); o antigo segue em /admin?local=1
    if ((url.pathname === "/admin" || url.pathname === "/admin.html") && url.searchParams.get("local") !== "1" && env.CRM_URL && await crmOnline(env)) {
      return Response.redirect(env.CRM_URL.replace(/\/$/, "") + "/", 302);
    }
    if (url.pathname.startsWith("/api/")) {
      try { return await api(request, env, url); }
      catch (e) { return json({ error: "Erro no servidor", detalhe: String(e && e.message || e) }, 500); }
    }
    const pag = await paginaLimpa(request, env, url);
    if (pag) return pag;
    return env.ASSETS.fetch(request);
  }
};

// /green-view, /niemeyer-360…: endereço limpo de cada empreendimento (usado nos anúncios).
// Serve o index.html com título, descrição e canonical do produto; o app.js abre a página dele.
async function paginaLimpa(request, env, url) {
  if (request.method !== "GET" && request.method !== "HEAD") return null;
  const m = url.pathname.match(/^\/([a-z0-9-]+)\/?$/);
  if (!m) return null;
  const base = new URL("/", url);
  let titulo, desc;
  if (m[1] === "imovometro") {
    titulo = "Imovômetro: descubra o imóvel que cabe no seu bolso | JBI Imóveis";
    desc = "Simule entrada, parcelas, renda e FGTS e veja os lançamentos da Barra da Tijuca que cabem no seu orçamento.";
  } else {
    let lista = [];
    try { const r = await env.ASSETS.fetch(new Request(new URL("/produtos.json", url))); lista = (await r.json()).empreendimentos || []; } catch (_) { return null; }
    const e = lista.find((x) => x.slug === m[1]);
    if (!e) return null;
    const preco = e.precoAPartirDe ? ` a partir de R$ ${Number(e.precoAPartirDe).toLocaleString("pt-BR")}` : "";
    titulo = `${e.nome}${e.assinatura ? " " + e.assinatura : ""}: ${e.status}${preco} | JBI Imóveis`;
    desc = `${e.nome} (${e.bairro}). ${e.status}${e.entrega ? ", entrega " + e.entrega : ""}. Plantas, tabela de dezembro de 2026, fotos e simulação de pagamento.`;
  }
  const res = await env.ASSETS.fetch(new Request(base));
  if (!res.ok) return null;
  const canon = "https://apartamentos.lancamentobarra.com.br/" + m[1];
  return new HTMLRewriter()
    .on("title", { element(el) { el.setInnerContent(titulo); } })
    .on('meta[name="description"]', { element(el) { el.setAttribute("content", desc); } })
    .on('meta[property="og:title"]', { element(el) { el.setAttribute("content", titulo); } })
    .on('meta[property="og:description"]', { element(el) { el.setAttribute("content", desc); } })
    .on('meta[property="og:url"]', { element(el) { el.setAttribute("content", canon); } })
    .on('link[rel="canonical"]', { element(el) { el.setAttribute("href", canon); } })
    .transform(new Response(res.body, { status: 200, headers: res.headers }));
}
