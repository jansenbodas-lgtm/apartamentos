/**
 * CRM unificado — API dos leads (Cloudflare Worker + D1)
 *
 *  POST   /api/leads        público: o pop-up do site grava o lead
 *  POST   /api/login        confere a senha do /admin
 *  GET    /api/leads        protegido: lista todos os leads
 *  PATCH  /api/leads/:id    protegido: muda etapa do funil / anotações
 *  DELETE /api/leads/:id    protegido: apaga um lead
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
    const agora = new Date().toISOString();
    const id = txt(l.id, 40) || crypto.randomUUID();
    await env.DB.prepare(
      `INSERT OR IGNORE INTO leads (id, criado_em, atualizado_em, nome, telefone, email, empreendimento, empreendimento_slug,
        tipologia, busca, origem, utm, aceite, status, notas) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,'Novo','')`
    ).bind(id, agora, agora, nome, telefone, txt(l.email, 160), txt(l.empreendimento, 120), txt(l.empreendimentoSlug, 80),
      txt(l.tipologia, 120), txt(l.busca, 160), txt(l.origem, 160), JSON.stringify(l.utm || {}).slice(0, 1000), l.aceiteContato === false ? 0 : 1
    ).run();
    return json({ ok: true, id }, 201);
  }

  if (path === "/api/login" && m === "POST") {
    return senhaOk(request, env) ? json({ ok: true }) : json({ error: "Senha incorreta" }, 401);
  }

  // Daqui para baixo, só com senha
  if (!senhaOk(request, env)) return json({ error: "Senha incorreta" }, 401);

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
    if (url.pathname.startsWith("/api/")) {
      try { return await api(request, env, url); }
      catch (e) { return json({ error: "Erro no servidor", detalhe: String(e && e.message || e) }, 500); }
    }
    return env.ASSETS.fetch(request);
  }
};
