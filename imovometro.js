/* =========================================================================
   IMOVÔMETRO — mostra o que cabe no bolso do cliente, cruzando entrada,
   parcelas, FGTS e renda com o fluxo de pagamento de cada empreendimento.
   Mesma lógica do Guia de Imóveis na Barra da JBI (tabela em imovometro-data.js).
   ========================================================================= */
(function () {
  "use strict";
  const DB = window.IMO_DB;
  if (!DB) return;

  // id da tabela -> página do empreendimento neste site
  const PAGINA = {
    "orygem": "orygem", "concept": "concept", "latitud": "latitud", "we-barra": "we-barra-living",
    "majestic": "majestic", "coupe": "coupe-tower", "in-the-park": "in-the-park", "endless": "endless",
    "wave": "wave-by-yoo", "woods": "woods", "ox": "ox-park", "on-resort": "on-resort",
    "lpj-jasmim": "living-parque-jardim-lirio", "lpj-orquidea": "living-parque-jardim-lirio", "lpj-lirio": "living-parque-jardim-lirio", "lvp": "living-vista-parque", "like": "rjz-cyrela-like", "pura": "pura", "oro": "oro", "oro-alianza": "oro", "elos": "elos", "saint-michel": "saint-michel", "millenio": "millenio", "viure": "viure", "astra": "astra", "astra-f1": "astra", "cyano": "cyano", "kronos": "kronos", "riio": "riio", "gq-f1": "grand-quartier", "gq-f2": "grand-quartier", "icon": "icon", "epic": "epic", "arte-wood": "arte-wood", "arte-wave": "arte-wave", "arte-design": "arte-design", "arte-botanica": "arte-botanica", "murano-b1": "murano", "murano-b3": "murano", "oceana": "oceana", "atlantico": "atlantico", "gaea": "gaea", "claris": "claris", "claris-violeta": "claris", "gran-thai": "gran-thai", "singular": "singular", "niemeyer-360": "niemeyer-360", "green-view": "green-view"
  };
  const ST = { pronto: "Pronto", obras: "Em obras", lancamento: "Lançamento" };
  const KIND = { apto: "Apartamento", garden: "Garden", cob: "Cobertura", studio: "Studio", double: "Double suíte", townhouse: "Townhouse" };
  const CFG = { tx: 11.49, pz: 420, co: 30, ct: 80 };

  const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const brl = (n) => "R$ " + Math.round(n).toLocaleString("pt-BR");
  const fa = (n) => n.toLocaleString("pt-BR", { maximumFractionDigits: 2 });

  const P = {};
  DB.P.forEach((p) => { P[p.id] = p; p.units = []; });
  DB.U.forEach((u) => {
    const p = P[u[0]]; if (!p) return;
    const o = { p, tw: u[1], un: u[2], a: u[3], q: u[4], k: u[5], tab: u[6] };
    o.pr = Math.round(o.tab * (1 - (p.disc || 0) / 100));
    p.units.push(o);
  });
  const ALL = DB.P.filter((p) => p.units.length);
  const pronto = (p) => p.entKey === 0;

  const html = `
  <section class="imo" id="imovometro">
    <div class="wrap imo-in">
      <div class="imo-head">
        <span class="eyebrow">Imovômetro</span>
        <h2>Descubra o que cabe no seu bolso</h2>
        <p class="lede-dark">Conte quanto tem de entrada, quanto pode pagar por mês e qual é a sua renda. Nos imóveis prontos, calculamos o financiamento que a sua renda alcança, com entrada mínima de 20%. Nos imóveis na planta, seguimos o fluxo de pagamento da tabela de cada empreendimento até as chaves.</p>
      </div>
      <form class="imo-form" id="fImo" novalidate>
        <div class="imo-grid">
          <div class="field field-wide"><label>Você procura imóvel</label><div class="toggle" id="tTipo"><button type="button" aria-pressed="false" data-v="planta">Na planta</button><button type="button" aria-pressed="false" data-v="pronto">Pronto</button><button type="button" aria-pressed="true" data-v="ambos">Os dois</button></div></div>
          <div class="field"><label for="iEnt">Quanto você tem para dar de entrada</label><div class="money"><span>R$</span><input id="iEnt" inputmode="numeric" placeholder="Digite o valor" autocomplete="off"></div></div>
          <div class="field"><label for="iMen">Quanto pode pagar por mês até as chaves</label><div class="money"><span>R$</span><input id="iMen" inputmode="numeric" placeholder="Digite o valor" autocomplete="off"></div><small>Vale para imóveis na planta.</small></div>
          <div class="field"><label for="iSem">Reforço semestral (opcional)</label><div class="money"><span>R$</span><input id="iSem" inputmode="numeric" placeholder="Digite o valor" autocomplete="off"></div><small>Vale para imóveis na planta.</small></div>
          <div class="field"><label>Tem FGTS para usar?</label><div class="toggle" id="tFg"><button type="button" aria-pressed="false" data-v="1">Sim</button><button type="button" aria-pressed="true" data-v="0">Não</button></div></div>
          <div class="field" id="fgBox" hidden><label for="iFg">Saldo de FGTS</label><div class="money"><span>R$</span><input id="iFg" inputmode="numeric" placeholder="Digite o valor" autocomplete="off"></div><small>Imóvel pronto: abate a entrada, mantendo ao menos 7% de recursos próprios. Imóvel na planta: abate o saldo do financiamento.</small></div>
          <div class="field"><label for="iRen">Renda bruta mensal</label><div class="money"><span>R$</span><input id="iRen" inputmode="numeric" placeholder="Digite a renda" autocomplete="off"></div></div>
          <div class="field"><label for="iRen2">Renda do cônjuge (opcional)</label><div class="money"><span>R$</span><input id="iRen2" inputmode="numeric" placeholder="Digite a renda" autocomplete="off"></div></div>
          <div class="field"><label for="iIda">Idade do comprador mais velho</label><input class="num" id="iIda" inputmode="numeric" placeholder="Digite a idade" maxlength="2" autocomplete="off"><small>O banco limita a soma da idade com o prazo.</small></div>
        </div>
        <details class="adj"><summary>Ajustes da simulação</summary>
          <div class="imo-grid">
            <div class="field"><label for="aTx">Taxa ao ano (% + TR)</label><input class="num" id="aTx" inputmode="decimal"></div>
            <div class="field"><label for="aPz">Prazo máximo (meses)</label><input class="num" id="aPz" inputmode="numeric"></div>
            <div class="field"><label for="aCo">Comprometimento da renda (%)</label><input class="num" id="aCo" inputmode="numeric"></div>
            <div class="field"><label for="aCt">Financiamento máximo (% do imóvel)</label><input class="num" id="aCt" inputmode="numeric"></div>
          </div>
        </details>
        <button class="btn imo-btn" type="submit">Ver o que cabe no meu bolso</button>
      </form>
      <div id="imoOut" hidden>
        <div class="power" id="power"></div>
        <p class="imo-note" id="powerNote"></p>
        <div class="imo-tabs" id="imoTabs" role="group" aria-label="Filtrar resultados"></div>
        <div class="imo-res" id="imoRes"></div>
      </div>
      <p class="imo-legal">Valores das tabelas de vendas mais recentes de cada empreendimento (data em cada resultado), sujeitos a alteração e disponibilidade, sem valor de oferta. Onde há condição especial vigente, o valor já considera o desconto. Simulações de financiamento são estimativas e dependem da análise de crédito, da taxa na contratação, de seguros e tarifas.</p>
    </div>
  </section>`;

  const $ = (id) => document.getElementById(id);
  const val = (id) => { const v = $(id).value.replace(/\D/g, ""); return v ? +v : 0; };
  let FG = false, TIPO = "ambos", items = [], tab = "todos", ctxResumo = "";

  function areaRange(us) { const a = us.map((u) => u.a); const lo = Math.min(...a), hi = Math.max(...a); return lo === hi ? fa(lo) + " m²" : fa(lo) + " a " + fa(hi) + " m²"; }
  const qLbl = (u) => u.q + (u.p.suites ? (u.q === 1 ? " suíte" : " suítes") : (u.q === 1 ? " quarto" : " quartos"));
  function typos(us) { return [...new Set(us.map((u) => u.k === "apto" ? (u.q ? qLbl(u) : "Apartamento") : (KIND[u.k] + (u.q && u.k !== "studio" && u.k !== "double" ? " " + u.q + "Q" : ""))))]; }

  function card(it, idx) {
    const p = it.p, us = it.us, m = us.reduce((x, y) => y.pr < x.pr ? y : x), pg = PAGINA[p.id];
    return `<article class="imo-card">
      <div class="imo-card-h"><div><b>${esc(p.n)}</b><small>${esc(p.polo)} · ${esc(p.ent)}</small></div><span class="st ${p.st}">${ST[p.st]}</span></div>
      ${it.badge}
      <dl class="kv">
        <div><dt>A partir de</dt><dd>${p.disc ? `<s>${brl(m.tab)}</s>` : ""}${brl(m.pr)}</dd></div>
        <div><dt>Área</dt><dd>${areaRange(us)}</dd></div>
        <div><dt>Unidades que atendem</dt><dd>${us.length}</dd></div>
        ${it.rows}
      </dl>
      <div class="tags">${typos(us).map((t) => `<span>${esc(t)}</span>`).join("")}${p.dep ? `<span>Dependência${p.dep === "algumas" ? " em algumas plantas" : ""}</span>` : ""}${p.vagas ? `<span>${p.vagas}+ vagas</span>` : ""}</div>
      ${p.note ? `<p class="imo-note">${esc(p.note)}</p>` : ""}
      <div class="acts">${pg ? `<a class="btn btn-ghost" href="#${pg}">Ver página</a>` : `<span></span>`}<button class="btn btn-wa" type="button" data-imo="${idx}">Quero esta</button></div>
      <p class="imo-note">Tabela de ${esc(p.tab || "—")}${p.disc ? " · condição especial aplicada" : ""}</p>
    </article>`;
  }

  function calc() {
    const soPronto = TIPO === "pronto";
    const E = val("iEnt"), M = soPronto ? 0 : val("iMen"), Sm = soPronto ? 0 : val("iSem"), F = FG ? val("iFg") : 0, R = val("iRen") + val("iRen2"), age = +$("iIda").value || 0;
    CFG.tx = parseFloat($("aTx").value.replace(",", ".")) || CFG.tx; CFG.pz = +$("aPz").value || CFG.pz; CFG.co = +$("aCo").value || CFG.co; CFG.ct = +$("aCt").value || CFG.ct;
    const i = Math.pow(1 + CFG.tx / 100, 1 / 12) - 1;
    const n = Math.max(0, Math.min(CFG.pz, age ? Math.floor((80.5 - age) * 12) : CFG.pz));
    const pmt = R * CFG.co / 100;
    const fac = n > 0 ? (1 - Math.pow(1 + i, -n)) / i : 0;
    const PV = pmt * fac;
    $("power").innerHTML = `<div><span>A sua renda financia</span><b>até ${brl(PV)}</b></div><div><span>Parcela máxima</span><b>${brl(pmt)}</b></div><div><span>Prazo</span><b>${n} meses</b></div>`;
    $("powerNote").textContent = `Tabela Price, taxa de balcão de ${String(CFG.tx).replace(".", ",")}% ao ano + TR e ${CFG.co}% da renda bruta${R ? " de " + brl(R) : ""}. Imóveis prontos: entrada mínima de 20% do valor; financiamento de 90% só com aprovação do banco; FGTS abate a entrada, com no mínimo 7% de recursos próprios. Imóveis na planta: fluxo da tabela de cada empreendimento, com o FGTS abatido do saldo a financiar. Estimativa sem seguros e tarifas, sujeita à análise de crédito.`;
    ctxResumo = `Imovômetro: entrada ${brl(E)}${M ? ", mensal " + brl(M) : ""}${R ? ", renda " + brl(R) : ""}${F ? ", FGTS " + brl(F) : ""}`;
    // avalia uma unidade com um teto de financiamento (80% ou 90% do valor)
    const avalia = (u, teto) => {
      const V = u.pr, pronto = u.p.entKey === 0;
      const fin = Math.min(PV, V * teto);
      const ent = V - fin;                                   // entrada necessária
      const fg = pronto ? Math.max(0, Math.min(F, ent - V * 0.07)) : 0;   // FGTS abate até sobrar 7% próprios
      const prop = ent - fg;                                  // recursos próprios necessários
      return { fin, ent, fg, prop, gap: Math.max(0, prop - E), pmt: n > 0 && fin > 0 ? fin / fac : 0 };
    };
    items = [];
    // Imóveis na planta: fluxo da tabela (sinal, parcelas até as chaves e financiamento); FGTS abate o saldo a financiar
    const planta = (p) => {
      const f = p.flow; if (!f) return;
      const ok = [], near = [];
      p.units.forEach((u) => {
        const V = u.pr, sinal = V * f.s, obra = V * f.o, m = f.m || 0;
        const fgUse = f.direto ? 0 : Math.min(F, V * f.f);
        const finNeed = Math.max(0, V * f.f - fgUse);
        const finCap = f.direto ? 0 : Math.min(PV, V * CFG.ct / 100);
        const cap = (E - sinal) + M * m + Sm * Math.floor(m / 6);
        const gap = Math.max(0, sinal - E) + Math.max(0, obra - cap) + Math.max(0, finNeed - finCap);
        u._c = { fin: finNeed, fg: fgUse, pmt: n > 0 && finNeed > 0 ? finNeed / fac : 0, gap };
        if (gap <= 0) ok.push(u); else if (gap <= V * 0.08) near.push(u);
      });
      const fits = ok.length ? ok : near; if (!fits.length) return;
      const best = fits.reduce((x, y) => y.pr > x.pr ? y : x), cheap = fits.reduce((x, y) => y.pr < x.pr ? y : x), c = cheap._c;
      const badge = ok.length ? `<span class="fit ${f.est ? "est" : "ok"}">${f.est ? "Cabe (fluxo estimado)" : "Cabe no seu bolso"}</span>` : `<span class="fit near">Quase lá: faltam ${brl(c.gap)}</span>`;
      const rows = `<div><dt>Até</dt><dd>${brl(best.pr)}</dd></div>` +
        `<div><dt>Sinal no ato</dt><dd>${brl(cheap.pr * f.s)}</dd></div>` +
        (f.direto ? `<div><dt>Pagamento</dt><dd>Direto com a construtora</dd></div>` :
          (c.fg ? `<div><dt>FGTS abatido do financiamento</dt><dd>${brl(c.fg)}</dd></div>` : "") +
          `<div><dt>Saldo a financiar</dt><dd>${brl(c.fin)}${c.pmt ? " · " + brl(c.pmt) + "/mês" : ""}</dd></div>`) +
        `<div><dt>Fluxo da tabela</dt><dd class="flow">${esc(f.lbl)}</dd></div>`;
      items.push({ p, us: fits, ok: !!ok.length, badge, rows, cheap, score: ok.length ? 3 : 1 });
    };
    ALL.forEach((p) => {
      if (p.entKey !== 0) return planta(p);                  // na planta: regra de tabela
      const ok = [], ok90 = [], near = [];
      p.units.forEach((u) => {
        const a80 = avalia(u, CFG.ct / 100);
        if (a80.gap <= 0) { u._c = a80; u._modo = "80"; ok.push(u); return; }
        if (PV >= u.pr * 0.9) {
          const a90 = avalia(u, 0.9);
          if (a90.gap <= 0) { u._c = a90; u._modo = "90"; ok90.push(u); return; }
        }
        if (a80.gap <= u.pr * 0.08) { u._c = a80; u._modo = "near"; near.push(u); }
      });
      const fits = ok.length ? ok : ok90.length ? ok90 : near;
      if (!fits.length) return;
      const tipo = ok.length ? "ok" : ok90.length ? "banco" : "near";
      const best = fits.reduce((x, y) => y.pr > x.pr ? y : x), cheap = fits.reduce((x, y) => y.pr < x.pr ? y : x), c = cheap._c;
      const badge = { ok: `<span class="fit ok">Cabe no seu bolso</span>`, banco: `<span class="fit est">Sujeito a aprovação do banco (90% financiado)</span>`, near: `<span class="fit near">Quase lá: falta ${brl(c.gap)} de entrada</span>` }[tipo];
      const rows = `<div><dt>Até</dt><dd>${brl(best.pr)}</dd></div>` +
        `<div><dt>Entrada necessária</dt><dd>${brl(c.ent)}</dd></div>` +
        (c.fg ? `<div><dt>FGTS usado na entrada</dt><dd>${brl(c.fg)}</dd></div><div><dt>Recursos próprios</dt><dd>${brl(c.prop)}</dd></div>` : "") +
        `<div><dt>Financiamento</dt><dd>${brl(c.fin)}${c.pmt ? " · " + brl(c.pmt) + "/mês" : ""}</dd></div>` +
        `<div><dt>Condição</dt><dd class="flow">${tipo === "banco" ? "90% financiado e 10% de entrada, sujeito a aprovação junto ao banco" : Math.round(c.fin / cheap.pr * 100) + "% financiado e " + Math.round(c.ent / cheap.pr * 100) + "% de entrada"}</dd></div>`;
      items.push({ p, us: fits, ok: tipo !== "near", badge, rows, cheap, score: tipo === "ok" ? 3 : tipo === "banco" ? 2 : 1 });
    });
    items.sort((a, b) => b.score - a.score || Math.max(...b.us.map((u) => u.pr)) - Math.max(...a.us.map((u) => u.pr)));
    const cabem = items.filter((x) => x.ok);
    registrar({ tipo: TIPO, ent: E, men: M, sem: Sm, fgts: F, renda: R, idade: age, conjuge: val("iRen2") > 0, nRes: items.length, nOk: cabem.length,
      okPronto: cabem.filter((x) => pronto(x.p)).length, okPlanta: cabem.filter((x) => !pronto(x.p)).length,
      top: cabem.filter((x) => TIPO === "ambos" || (TIPO === "pronto") === pronto(x.p)).slice(0, 8).map((x) => x.p.id) });
    tab = TIPO === "ambos" ? "todos" : TIPO; drawTabs(); draw();
    $("imoOut").hidden = false;
    $("imoOut").scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
  }

  function drawTabs() {
    const c = { todos: items.length, pronto: items.filter((x) => pronto(x.p)).length, planta: items.filter((x) => !pronto(x.p)).length };
    $("imoTabs").innerHTML = [["todos", "Todos"], ["pronto", "Prontos para morar"], ["planta", "Na planta e em obras"]]
      .map(([k, l]) => `<button type="button" data-k="${k}" aria-pressed="${tab === k}">${l} <b>${c[k]}</b></button>`).join("");
  }
  let shown = 6;
  function draw() {
    const list = items.map((it, idx) => ({ it, idx })).filter(({ it }) => tab === "todos" || (tab === "pronto" ? pronto(it.p) : !pronto(it.p)));
    const box = $("imoRes");
    if (!list.length) { box.innerHTML = `<div class="imo-empty">Nenhum empreendimento atende a esses valores ainda. Fale com a JBI: montamos uma condição sob medida.<br><button class="btn btn-wa" type="button" data-imo="-1" style="margin-top:12px">Falar com um consultor</button></div>`; return; }
    box.innerHTML = list.slice(0, shown).map(({ it, idx }) => card(it, idx)).join("") +
      (list.length > shown ? `<button type="button" class="btn btn-ghost imo-more">Ver mais ${list.length - shown}</button>` : "");
    const more = box.querySelector(".imo-more"); if (more) more.onclick = () => { shown += 6; draw(); };
  }

  let node = null;
  function build() {
    const t = document.createElement("div"); t.innerHTML = html.trim(); node = t.firstChild;
    const q = (sel) => node.querySelector(sel);
    q("#aTx").value = String(CFG.tx).replace(".", ","); q("#aPz").value = CFG.pz; q("#aCo").value = CFG.co; q("#aCt").value = CFG.ct;
    node.querySelectorAll(".money input").forEach((i) => i.addEventListener("input", () => { const d = i.value.replace(/\D/g, ""); i.value = d ? (+d).toLocaleString("pt-BR") : ""; }));
    q("#tTipo").addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b) return; TIPO = b.dataset.v; [...b.parentNode.children].forEach((x) => x.setAttribute("aria-pressed", x === b));
      ["#iMen", "#iSem"].forEach((s) => { q(s).closest(".field").hidden = TIPO === "pronto"; }); });
    q("#tFg").addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b) return; FG = b.dataset.v === "1"; [...b.parentNode.children].forEach((x) => x.setAttribute("aria-pressed", x === b)); q("#fgBox").hidden = !FG; });
    q("#imoTabs").addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b) return; tab = b.dataset.k; shown = 6; drawTabs(); draw(); });
    q("#imoRes").addEventListener("click", (e) => {
      const b = e.target.closest("[data-imo]"); if (!b || !window.openLead) return;
      const k = +b.dataset.imo;
      if (k < 0) { enviar("/api/acesso", { eventos: [{ t: "imo_contato" }] }); return window.openLead("geral", "", { busca: ctxResumo }); }
      const it = items[k], u = it.cheap, pg = PAGINA[it.p.id];
      const tipo = (u.k === "apto" ? (u.q ? qLbl(u) : "Apartamento") : KIND[u.k]) + " · " + fa(u.a) + " m²";
      enviar("/api/acesso", { eventos: [{ t: "imo_contato", slug: pg || "" }] });
      window.openLead(pg || "imo", tipo, { nome: it.p.n, slug: pg || "imo-" + it.p.id, busca: `${ctxResumo} · ${u.tw}, unidade ${u.un} (${brl(u.pr)})` });
    });
    q("#fImo").addEventListener("submit", (e) => { e.preventDefault(); calc(); });
  }
  /* relatório do Imovômetro no CRM: só números da simulação, sem nome, telefone ou e-mail */
  let ultimaSim = "", visto = false;
  function enviar(url, dados) {
    try {
      if (/^(localhost|127\.)/.test(location.hostname) || navigator.webdriver) return;
      const body = JSON.stringify(dados);
      if (!(navigator.sendBeacon && navigator.sendBeacon(url, new Blob([body], { type: "application/json" }))))
        fetch(url, { method: "POST", headers: { "content-type": "application/json" }, body, keepalive: true }).catch(() => {});
    } catch (_) {}
  }
  function sessao() {
    try { let s = sessionStorage.getItem("imo_sessao"); if (!s) { s = Math.random().toString(36).slice(2, 12); sessionStorage.setItem("imo_sessao", s); } return s; } catch (_) { return ""; }
  }
  function registrar(sim) {
    const chave = JSON.stringify(sim); if (chave === ultimaSim) return; ultimaSim = chave;
    enviar("/api/imovometro", Object.assign({ sessao: sessao() }, sim));
  }
  function observarVisita() {
    if (visto || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver((es) => { if (!visto && es.some((x) => x.isIntersecting)) { visto = true; io.disconnect(); enviar("/api/acesso", { eventos: [{ t: "imovometro" }] }); } }, { threshold: 0.25 });
    io.observe(node);
  }

  function mount() {
    const anchor = document.getElementById("lista");
    if (!anchor) return;
    if (!node) build();
    if (anchor.nextElementSibling !== node) anchor.insertAdjacentElement("afterend", node);
    observarVisita();
  }

  // a home é redesenhada a cada filtro; remonta o imovômetro quando precisar
  const start = () => { mount(); new MutationObserver(mount).observe(document.getElementById("app"), { childList: true }); };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
