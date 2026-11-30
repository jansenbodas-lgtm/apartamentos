(function () {
  "use strict";

  const C = window.CONFIG, EMPS = window.EMPREENDIMENTOS, FAIXAS = window.FAIXAS, TIPOS = window.TIPOLOGIAS;
  const $ = (s, el = document) => el.querySelector(s);
  const app = $("#app");

  /* ---------- utilidades ---------- */
  const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const brl = (n) => n >= 1000000
    ? "R$ " + (n / 1000000).toLocaleString("pt-BR", { maximumFractionDigits: 2 }) + " mi"
    : "R$ " + Math.round(n / 1000).toLocaleString("pt-BR") + " mil";
  const tipoLabel = (id) => (TIPOS.find((t) => t.id === id) || {}).label || id;
  const faixaDe = (preco) => FAIXAS.find((f) => preco >= f.min && preco < f.max);
  const minPreco = (e) => Math.min(...e.unidades.map((u) => u.preco));
  const maxPreco = (e) => Math.max(...e.unidades.map((u) => u.preco));
  const empBySlug = (s) => EMPS.find((e) => e.slug === s);
  const ls = {
    get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (_) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (_) {} }
  };
  const ICON = {
    bed: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 18V7M3 14h18v4M21 14v-2a3 3 0 0 0-3-3h-7v5"/><circle cx="7" cy="11" r="1.6"/></svg>',
    tag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8.5" r="1.4"/></svg>',
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>',
    wa: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a9.9 9.9 0 0 0-8.5 15l-1.4 5 5.1-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.4.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 11.9 11.9 0 0 0 4.6 4c1.7.7 2.3.8 3.2.7.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3z"/></svg>'
  };

  /* ---------- origem do lead (UTM) ---------- */
  const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gclid", "fbclid"];
  const utm = (() => {
    let saved = {};
    try { saved = JSON.parse(sessionStorage.getItem("utm") || "{}"); } catch (_) {}
    try {
      const q = new URLSearchParams(location.search);
      UTM_KEYS.forEach((k) => { if (q.get(k)) saved[k] = q.get(k); });
      sessionStorage.setItem("utm", JSON.stringify(saved));
    } catch (_) {}
    return saved;
  })();
  let ultimaBusca = ""; // ex.: "Busca por preço: Até R$ 600 mil"

  /* =====================================================================
     CRM UNIFICADO — um único lugar para os leads de todos os empreendimentos
     Ordem: 1) Google Apps Script (CONFIG.crmEndpoint)  2) banco do Artifact
     (claude.ai)  3) navegador (modo teste)
     ===================================================================== */
  const Store = {
    mode: "local", db: null, ready: null, listeners: new Set(), cache: [],
    init() {
      if (this.ready) return this.ready;
      this.ready = (async () => {
        if (C.crmEndpoint) { this.mode = "webhook"; return; }
        if (window.claude && typeof window.claude.use === "function") {
          try {
            const db = await Promise.race([window.claude.use("db"), new Promise((r) => setTimeout(() => r(null), 10000))]);
            if (db) { this.db = db; this.mode = "claude"; return; }
          } catch (_) {}
        }
        this.mode = "local";
      })();
      return this.ready;
    },
    async add(lead) {
      await this.init();
      if (this.mode === "webhook") {
        await fetch(C.crmEndpoint, { method: "POST", mode: "no-cors", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify({ action: "add", lead }) });
        return;
      }
      if (this.mode === "claude") {
        try { await this.db.collection("leads").doc(lead.id).set(lead); return; }
        catch (e) { console.warn("db indisponível, salvando no navegador", e); }
      }
      const all = ls.get("leads", []); all.unshift(lead); ls.set("leads", all); this.emit(all);
    },
    async setStatus(id, status) {
      await this.init();
      if (this.mode === "webhook") {
        await fetch(C.crmEndpoint, { method: "POST", mode: "no-cors", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify({ action: "status", id, status, token: C.crmToken }) });
        this.emit(this.cache.map((l) => l.id === id ? { ...l, status } : l));
        return;
      }
      if (this.mode === "claude") { await this.db.collection("leads").doc(id).update({ status }); return; }
      const all = ls.get("leads", []).map((l) => l.id === id ? { ...l, status } : l); ls.set("leads", all); this.emit(all);
    },
    emit(list) { this.cache = list; this.listeners.forEach((fn) => fn(list, null)); },
    unsub: null,
    async watch(fn) {
      this.listeners.add(fn);
      await this.init();
      if (this.mode === "webhook") {
        try {
          const r = await fetch(C.crmEndpoint + "?token=" + encodeURIComponent(C.crmToken || ""));
          const j = await r.json();
          this.emit((j.leads || []).sort((a, b) => String(b.criadoEm).localeCompare(String(a.criadoEm))));
        } catch (e) { fn([], "Não foi possível ler a planilha. Confira a URL e o token em data.js."); }
      } else if (this.mode === "claude") {
        if (!this.unsub) {
          const timer = setTimeout(() => this.listeners.forEach((f) => f(this.cache, "Os leads ainda não carregaram. Verifique a conexão.")), 10000);
          this.unsub = this.db.collection("leads").orderBy("criadoEm", "desc").onSnapshot(
            (snap) => { clearTimeout(timer); this.emit(snap.docs.map((d) => ({ id: d.id, ...d.data() }))); },
            (err) => { clearTimeout(timer); this.listeners.forEach((f) => f(this.cache, "Sem acesso aos leads (" + err.code + ").")); }
          );
        } else fn(this.cache, null);
      } else {
        this.emit(ls.get("leads", []));
      }
      return () => this.listeners.delete(fn);
    }
  };
  Store.init();

  /* ---------- navegação ---------- */
  function navLinks() {
    $("#brandName").textContent = C.marca;
    $("#topNav").innerHTML = `<a href="#inicio">Lançamentos</a><button class="btn btn-wa nav-wa" type="button" id="navWa">${ICON.wa}<span class="hide-sm">Falar com consultor</span></button>`;
    $("#navWa").onclick = () => openLead("geral", "");
  }

  /* ---------- HOME ---------- */
  const state = { aba: "tipologia", sel: null };

  function parseHomeHash(h) {
    if (h.startsWith("tipo-")) { state.aba = "tipologia"; state.sel = h.slice(5); }
    else if (h.startsWith("preco-")) { state.aba = "preco"; state.sel = h.slice(6); }
  }

  function filtrar() {
    return EMPS.map((e) => {
      const match = (u) => !state.sel ? true
        : state.aba === "tipologia" ? u.tipo === state.sel
        : (() => { const f = FAIXAS.find((x) => x.id === state.sel); return f && u.preco >= f.min && u.preco < f.max; })();
      return { e, hits: e.unidades.filter(match) };
    }).filter((r) => r.hits.length)
      .sort((a, b) => Math.min(...a.hits.map((u) => u.preco)) - Math.min(...b.hits.map((u) => u.preco)));
  }

  function renderHome(keepScroll) {
    document.title = "Imóveis na Barra";
    const qtd = (n) => n ? n + (n > 1 ? " empreendimentos" : " empreendimento") : "em breve";
    const opts = state.aba === "tipologia"
      ? TIPOS.map((t) => {
          const us = EMPS.flatMap((e) => e.unidades.filter((u) => u.tipo === t.id));
          const n = EMPS.filter((e) => e.unidades.some((u) => u.tipo === t.id)).length;
          return `<button class="chip" type="button" data-sel="${t.id}" aria-pressed="${state.sel === t.id}" ${n ? "" : "disabled"}><span class="big">${esc(t.label)}</span><small>${qtd(n)}${us.length ? " · desde " + brl(Math.min(...us.map((u) => u.preco))) : ""}</small></button>`;
        }).join("")
      : FAIXAS.map((f) => {
          const n = EMPS.filter((e) => e.unidades.some((u) => u.preco >= f.min && u.preco < f.max)).length;
          return `<button class="chip" type="button" data-sel="${f.id}" aria-pressed="${state.sel === f.id}" ${n ? "" : "disabled"}><span class="big">${esc(f.label)}</span><small>${qtd(n)}</small></button>`;
        }).join("");

    const res = filtrar();
    const titulo = !state.sel ? "Todos os empreendimentos"
      : state.aba === "tipologia" ? "Opções com " + tipoLabel(state.sel).toLowerCase()
      : "Opções " + (FAIXAS.find((f) => f.id === state.sel) || {}).label.replace(/^Até/, "até").replace(/^R\$/, "de R$").replace(/^Acima/, "acima");
    ultimaBusca = state.sel ? (state.aba === "tipologia" ? "Busca por tipologia: " + tipoLabel(state.sel) : "Busca por preço: " + (FAIXAS.find((f) => f.id === state.sel) || {}).label) : "";

    const all = EMPS.flatMap((e) => e.unidades.map((u) => u.preco));
    const bairros = [...new Set(EMPS.map((e) => e.bairro.split(" · ")[0]))];
    const slides = EMPS.filter((e) => e.hero).map((e) => ({ src: e.hero, cap: e.nome + " " + e.assinatura }));

    app.innerHTML = `
      <section class="hero">
        <div class="hero-slides" id="slides">${slides.map((s, i) => `<img src="${esc(s.src)}" alt="" class="${i === 0 ? "on" : ""}" ${i ? 'loading="lazy"' : 'fetchpriority="high"'}>`).join("")}</div>
        <div class="wrap">
          <span class="eyebrow">Barra da Tijuca · Lançamentos</span>
          <h1>Seu próximo endereço na <em>Barra</em> começa aqui.</h1>
          <p class="lede">Compare os lançamentos por tipologia ou faixa de preço e fale direto com um consultor de cada empreendimento.</p>
        </div>
        ${slides.length ? `<div class="hero-cap"><span id="slideCap">${esc(slides[0].cap)} · ilustração artística</span>
          <div class="dots">${slides.map((s, i) => `<button type="button" data-slide="${i}" class="${i === 0 ? "on" : ""}" aria-label="Foto ${i + 1}: ${esc(s.cap)}"></button>`).join("")}</div></div>` : ""}
      </section>

      <section class="wrap finder">
        <div class="search-panel">
          <div class="panel-head">
            <h2>Como você quer buscar?</h2>
            <div class="tabs" role="tablist" aria-label="Tipo de busca">
              <button class="tab" role="tab" type="button" data-aba="tipologia" aria-selected="${state.aba === "tipologia"}">${ICON.bed} Tipologia</button>
              <button class="tab" role="tab" type="button" data-aba="preco" aria-selected="${state.aba === "preco"}">${ICON.tag} Preço</button>
            </div>
          </div>
          <div class="chips" role="group" aria-label="${state.aba === "tipologia" ? "Tipologias" : "Faixas de preço"}">${opts}</div>
        </div>
        <div class="stats">
          <div class="stat"><b>${EMPS.length}</b><span>lançamentos selecionados</span></div>
          <div class="stat"><b>${brl(Math.min(...all))}</b><span>menor valor de entrada</span></div>
          <div class="stat"><b>${TIPOS.filter((t) => EMPS.some((e) => e.unidades.some((u) => u.tipo === t.id))).length} tipologias</b><span>de studio a cobertura</span></div>
          <div class="stat"><b>${bairros.length} ${bairros.length === 1 ? "região" : "regiões"}</b><span>${esc(bairros.join(", "))}</span></div>
        </div>
      </section>

      <section class="wrap results" aria-live="polite">
        <div class="results-head">
          <div style="display:grid;gap:6px">
            <span class="eyebrow">${res.length} ${res.length === 1 ? "empreendimento" : "empreendimentos"}</span>
            <h2>${esc(titulo)}</h2>
          </div>
          ${state.sel ? `<button class="linkish" type="button" id="limpar">Ver todos</button>` : ""}
        </div>
        ${res.length ? `<div class="grid">${res.map(cardHTML).join("")}</div>` : `
          <div class="empty">
            <h3>Nenhum empreendimento nesta opção agora</h3>
            <p class="muted">Fale com um consultor: novos lançamentos chegam toda semana.</p>
            <button class="btn btn-wa" type="button" data-lead="geral">${ICON.wa} Falar no WhatsApp</button>
          </div>`}
        <p class="note">Valores "a partir de" são referência e podem mudar sem aviso. Imagens ilustrativas.</p>
      </section>

      <section class="wrap">
        <div class="cta-band">
          <div>
            <h2>Não achou o que procura?</h2>
            <p>Conte o que você precisa e um consultor monta uma seleção de imóveis na Barra para você.</p>
          </div>
          <button class="btn btn-wa" type="button" data-lead="geral">${ICON.wa} Falar com um consultor</button>
        </div>
      </section>`;

    app.querySelectorAll("[data-aba]").forEach((b) => b.onclick = () => { state.aba = b.dataset.aba; state.sel = null; setHash("inicio"); renderHome(true); });
    app.querySelectorAll("[data-sel]").forEach((b) => b.onclick = () => {
      state.sel = state.sel === b.dataset.sel ? null : b.dataset.sel;
      setHash(state.sel ? (state.aba === "tipologia" ? "tipo-" : "preco-") + state.sel : "inicio");
      renderHome(true);
    });
    const l = $("#limpar"); if (l) l.onclick = () => { state.sel = null; setHash("inicio"); renderHome(true); };
    bindLeadButtons();
    startSlides(slides.length);
    if (keepScroll) { const r = $(".results"); if (r && window.scrollY < r.offsetTop - 200) r.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" }); }
  }

  let slideTimer = null;
  function startSlides(n) {
    clearInterval(slideTimer);
    if (n < 2) return;
    let i = 0;
    const go = (k) => {
      const imgs = document.querySelectorAll("#slides img"), dots = document.querySelectorAll("[data-slide]");
      if (!imgs.length) { clearInterval(slideTimer); return; }
      i = k % n;
      imgs.forEach((im, j) => im.classList.toggle("on", j === i));
      dots.forEach((d, j) => d.classList.toggle("on", j === i));
      const e = EMPS.filter((x) => x.hero)[i]; $("#slideCap").textContent = e.nome + " " + e.assinatura + " · ilustração artística";
    };
    document.querySelectorAll("[data-slide]").forEach((d) => d.onclick = () => { go(+d.dataset.slide); clearInterval(slideTimer); });
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) slideTimer = setInterval(() => go(i + 1), 6500);
  }

  function cardHTML({ e, hits }) {
    const hitSet = new Set(hits);
    const de = Math.min(...hits.map((u) => u.preco));
    return `
      <article class="card">
        <a class="card-media" href="#${e.slug}" tabindex="-1" aria-hidden="true">
          <img class="card-img" src="${esc(e.capa)}" alt="" loading="lazy">
          <span class="price-pill">${state.sel ? "Na sua busca, desde" : "A partir de"} <b>${brl(de)}</b></span>
          <div class="card-over"><h3>${esc(e.nome)}</h3><span>${esc(e.assinatura)}</span></div>
        </a>
        <div class="card-body">
          <div class="loc">${ICON.pin}<span>${esc(e.bairro)}</span></div>
          <p class="muted" style="font-size:.93rem">${esc(e.chamada)}</p>
          <ul class="units">
            ${e.unidades.map((u) => `<li class="${state.sel ? (hitSet.has(u) ? "hit" : "off") : ""}"><span>${esc(u.nome)} · ${esc(u.area)}</span><b>${brl(u.preco)}</b></li>`).join("")}
          </ul>
          <div class="card-foot">
            <a class="btn btn-primary btn-block" href="#${e.slug}">Conhecer o ${esc(e.nome)} →</a>
          </div>
        </div>
      </article>`;
  }

  /* ---------- PÁGINA DO EMPREENDIMENTO ---------- */
  function renderEmp(e) {
    document.title = e.nome + " " + e.assinatura;
    const faixas = [...new Set(e.unidades.map((u) => (faixaDe(u.preco) || {}).label))];
    const maps = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(e.endereco);
    app.innerHTML = `
      <section class="cover">
        <img src="${esc(e.capa)}" alt="${esc(e.nome + " " + e.assinatura)}">
        <div class="cover-txt"><div class="wrap">
          <span class="eyebrow">${esc(e.bairro)}</span>
          <h1>${esc(e.nome)} <span style="font-weight:500">${esc(e.assinatura)}</span></h1>
          <p>${esc(e.chamada)}</p>
        </div></div>
      </section>
      <div class="wrap crumbs"><a href="#inicio">← Voltar para a busca</a></div>
      <div class="wrap detail">
        <div class="detail-main">
          <section class="section">
            <div class="tags">${e.destaques.map((d) => `<span class="tag">${esc(d)}</span>`).join("")}</div>
            <p style="max-width:68ch">${esc(e.descricao)}</p>
            <div><button class="btn btn-wa" type="button" data-lead="${e.slug}">${ICON.wa} Quero saber mais pelo WhatsApp</button></div>
          </section>

          <section class="section" id="precos">
            <span class="eyebrow">Plantas e faixa de preço</span>
            <h2>De ${brl(minPreco(e))} a ${brl(maxPreco(e))}</h2>
            <div class="table-scroll"><table>
              <thead><tr><th>Tipologia</th><th>Área privativa</th><th>A partir de</th><th></th></tr></thead>
              <tbody>${e.unidades.map((u) => `
                <tr><td><b>${esc(u.nome)}</b></td><td>${esc(u.area)}</td><td class="num">${brl(u.preco)}</td>
                <td style="text-align:right"><button class="linkish" type="button" data-lead="${e.slug}" data-tipo="${esc(u.nome)}">Receber tabela</button></td></tr>`).join("")}
              </tbody></table></div>
            <p class="note">Faixas: ${faixas.map(esc).join(" · ")}. Valores de referência, sujeitos a disponibilidade e alteração.</p>
          </section>

          <section class="section">
            <span class="eyebrow">Lazer</span>
            <h2>${e.lazer.length} itens de lazer</h2>
            <ul class="lazer">${e.lazer.map((l) => `<li>${esc(l)}</li>`).join("")}</ul>
          </section>

          <section class="section">
            <span class="eyebrow">Galeria</span>
            <div class="gallery">${e.galeria.map((g) => `<figure><img src="${esc(g.src)}" alt="${esc(g.legenda)}" loading="lazy"><figcaption>${esc(g.legenda)}</figcaption></figure>`).join("")}</div>
          </section>

          <section class="section">
            <span class="eyebrow">Localização</span>
            <div class="where">
              <div style="display:grid;gap:10px;align-content:start">
                <h3>Endereço</h3>
                <p>${esc(e.endereco)}</p>
                <div><a class="btn btn-ghost" href="${maps}" target="_blank" rel="noopener">${ICON.pin} Abrir no Google Maps</a></div>
              </div>
              <div style="display:grid;gap:10px;align-content:start">
                <h3>Perto de tudo</h3>
                <ul>${e.proximidades.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>
              </div>
            </div>
          </section>
        </div>

        <aside class="side" aria-label="Contato">
          <span class="eyebrow">${esc(e.nome)} ${esc(e.assinatura)}</span>
          <div><div class="small">Unidades a partir de</div><div class="price-big">${brl(minPreco(e))}</div></div>
          <ul class="facts">
            <li><span class="muted">Tipologias</span><span>${esc([...new Set(e.unidades.map((u) => tipoLabel(u.tipo)))].join(", "))}</span></li>
            <li><span class="muted">Áreas</span><span>${esc(e.unidades[0].area.split(" a ")[0])} a ${esc(e.unidades[e.unidades.length - 1].area.split(" a ").pop())}</span></li>
            <li><span class="muted">Realização</span><span>${esc(e.incorporadora)}</span></li>
          </ul>
          <button class="btn btn-wa btn-block" type="button" data-lead="${e.slug}">${ICON.wa} Falar no WhatsApp</button>
          <button class="btn btn-ghost btn-block" type="button" data-lead="${e.slug}" data-tipo="Tabela de preços">Receber tabela de preços</button>
        </aside>
      </div>
      <div class="mobile-cta"><button class="btn btn-wa btn-block" type="button" data-lead="${e.slug}">${ICON.wa} Falar no WhatsApp</button></div>`;
    document.body.classList.add("has-mobile-cta");
    bindLeadButtons();
  }

  /* ---------- POP-UP DE LEAD ---------- */
  const modal = $("#leadModal"), form = $("#leadForm");
  let leadCtx = null;

  function bindLeadButtons() {
    app.querySelectorAll("[data-lead]").forEach((b) => b.onclick = () => openLead(b.dataset.lead, b.dataset.tipo || ""));
  }

  function openLead(slug, tipo) {
    const e = empBySlug(slug);
    leadCtx = { e, tipo };
    $("#leadEyebrow").textContent = e ? e.nome + " " + e.assinatura : "Atendimento";
    $("#leadTitle").textContent = tipo === "Tabela de preços" ? "Receber tabela de preços" : "Falar no WhatsApp";
    $("#leadIntro").textContent = e ? "Deixe seus dados e um consultor do " + e.nome + " responde no WhatsApp em instantes." : "Deixe seus dados e um consultor responde no WhatsApp.";
    const opts = e ? e.unidades.map((u) => u.nome) : TIPOS.map((t) => t.label);
    $("#f-tipo").innerHTML = `<option value="">Ainda não sei</option>` + opts.map((o) => `<option ${o === tipo ? "selected" : ""}>${esc(o)}</option>`).join("");
    $("#leadSubmit").innerHTML = ICON.wa + " Continuar para o WhatsApp";
    $("#leadSubmit").disabled = false;
    form.hidden = false; $("#leadOk").hidden = true;
    form.querySelectorAll(".err").forEach((x) => x.hidden = true);
    const saved = ls.get("leadDraft", {});
    ["nome", "telefone", "email"].forEach((k) => { if (saved[k] && !form[k].value) form[k].value = saved[k]; });
    modal.hidden = false;
    setTimeout(() => $("#f-nome").focus(), 30);
  }
  function closeLead() { modal.hidden = true; }
  $("#leadClose").onclick = closeLead;
  modal.addEventListener("click", (ev) => { if (ev.target === modal) closeLead(); });
  document.addEventListener("keydown", (ev) => { if (ev.key === "Escape" && !modal.hidden) closeLead(); });

  $("#f-tel").addEventListener("input", (ev) => {
    let d = ev.target.value.replace(/\D/g, "").slice(0, 11);
    ev.target.value = d.length > 6 ? `(${d.slice(0, 2)}) ${d.slice(2, d.length - 4)}-${d.slice(-4)}` : d.length > 2 ? `(${d.slice(0, 2)}) ${d.slice(2)}` : d;
  });

  form.addEventListener("submit", async (ev) => {
    ev.preventDefault();
    const nome = form.nome.value.trim(), tel = form.telefone.value.replace(/\D/g, ""), email = form.email.value.trim();
    const bad = { nome: nome.length < 2, telefone: tel.length < 10, email: !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) };
    ["nome", "telefone", "email"].forEach((k) => form[k].closest(".field").querySelector(".err").hidden = !bad[k]);
    if (bad.nome || bad.telefone || bad.email) return;

    const e = leadCtx.e;
    const lead = {
      id: Date.now().toString(36) + Math.random().toString(36).slice(2, 7),
      criadoEm: new Date().toISOString(),
      nome, telefone: form.telefone.value.trim(), email,
      empreendimento: e ? e.nome + " " + e.assinatura : "Busca geral",
      empreendimentoSlug: e ? e.slug : "geral",
      tipologia: form.tipologia.value || "",
      busca: ultimaBusca,
      origem: utm.utm_source ? [utm.utm_source, utm.utm_medium, utm.utm_campaign].filter(Boolean).join(" / ") : "Site",
      utm,
      aceiteContato: $("#f-ok").checked,
      status: "Novo"
    };
    ls.set("leadDraft", { nome, telefone: lead.telefone, email });
    const btn = $("#leadSubmit"); btn.disabled = true; btn.textContent = "Enviando…";
    try { await Store.add(lead); } catch (err) { console.warn(err); }

    const msg = `Olá! Sou ${nome} e tenho interesse no ${lead.empreendimento}${lead.tipologia ? " (" + lead.tipologia + ")" : ""}. Pode me enviar mais informações?`;
    const wa = `https://wa.me/${C.whatsapp}?text=${encodeURIComponent(msg)}`;
    form.hidden = true; $("#leadOk").hidden = false;
    $("#okText").textContent = "Um consultor do " + lead.empreendimento + " já foi avisado. Toque abaixo para iniciar a conversa.";
    const a = $("#okWa"); a.href = wa; a.innerHTML = ICON.wa + " Abrir conversa no WhatsApp";
    const n = C.whatsapp.replace(/^55/, ""); $("#okNumber").textContent = `+55 (${n.slice(0, 2)}) ${n.slice(2, n.length - 4)}-${n.slice(-4)}`;
    a.focus();
  });

  /* ---------- CRM ---------- */
  const STATUS = ["Novo", "Em atendimento", "Visita agendada", "Proposta", "Vendido", "Perdido"];
  const crm = { emp: "", q: "", list: [], err: null, stop: null };

  function renderCRM() {
    document.title = "CRM de Leads";
    const modeTxt = { webhook: "Google Planilhas", claude: "Banco do Artifact", local: "Modo teste · neste navegador" }[Store.mode] || "";
    app.innerHTML = `
      <section class="wrap crm">
        <div class="crm-head">
          <div style="display:grid;gap:6px">
            <span class="eyebrow">Área do corretor</span>
            <h1 style="font-size:clamp(1.8rem,3.4vw,2.4rem)">Leads de todos os empreendimentos</h1>
          </div>
          <span class="mode" id="crmMode">${esc(modeTxt)}</span>
        </div>
        <div class="kpis" id="kpis"></div>
        <div class="toolbar">
          <input id="crmQ" type="search" placeholder="Buscar por nome, telefone ou e-mail" value="${esc(crm.q)}">
          <select id="crmEmp" aria-label="Filtrar por empreendimento">
            <option value="">Todos os empreendimentos</option>
            ${EMPS.map((e) => `<option value="${e.slug}" ${crm.emp === e.slug ? "selected" : ""}>${esc(e.nome + " " + e.assinatura)}</option>`).join("")}
            <option value="geral" ${crm.emp === "geral" ? "selected" : ""}>Busca geral</option>
          </select>
          <button class="btn btn-ghost" type="button" id="crmCsv">Exportar CSV</button>
        </div>
        <div id="crmMsg" class="small" hidden></div>
        <div class="table-scroll" id="crmTable"></div>
      </section>`;
    $("#crmQ").oninput = (ev) => { crm.q = ev.target.value; drawCRM(); };
    $("#crmEmp").onchange = (ev) => { crm.emp = ev.target.value; drawCRM(); };
    $("#crmCsv").onclick = exportCSV;
    drawCRM();
    if (!crm.stop) Store.watch((list, err) => {
      crm.list = list; crm.err = err;
      if (currentRoute() === "crm") {
        const m = $("#crmMode"); if (m) m.textContent = { webhook: "Google Planilhas", claude: "Banco do Artifact", local: "Modo teste · neste navegador" }[Store.mode];
        drawCRM();
      }
    }).then((s) => crm.stop = s);
  }

  const empColor = (slug) => (empBySlug(slug) || {}).cor || "#7A8B8E";

  function drawCRM() {
    const box = $("#crmTable"); if (!box) return;
    const msg = $("#crmMsg"); msg.hidden = !crm.err; msg.textContent = crm.err || "";
    const counts = {}; crm.list.forEach((l) => counts[l.empreendimentoSlug] = (counts[l.empreendimentoSlug] || 0) + 1);
    const hoje = new Date().toISOString().slice(0, 10);
    $("#kpis").innerHTML =
      `<div class="kpi"><b>${crm.list.length}</b><span>Leads no total · ${crm.list.filter((l) => String(l.criadoEm).slice(0, 10) === hoje).length} hoje</span></div>` +
      EMPS.map((e) => `<div class="kpi" style="--c:${e.cor}"><b>${counts[e.slug] || 0}</b><span>${esc(e.nome + " " + e.assinatura)}</span></div>`).join("");

    const q = crm.q.toLowerCase().replace(/\D/g, "") || crm.q.toLowerCase();
    const rows = crm.list.filter((l) => (!crm.emp || l.empreendimentoSlug === crm.emp) &&
      (!crm.q || [l.nome, l.email, l.telefone, String(l.telefone).replace(/\D/g, "")].join(" ").toLowerCase().includes(q)));

    if (!crm.list.length) {
      box.innerHTML = `<div class="empty" style="border:0"><h3>Nenhum lead ainda</h3><p class="muted">Quando alguém preencher o pop-up do WhatsApp em qualquer empreendimento, o lead aparece aqui com a origem.</p><a class="btn btn-primary" href="#inicio">Abrir o site e fazer um teste</a></div>`;
      return;
    }
    const canEdit = Store.mode !== "webhook" || !!C.crmToken;
    box.innerHTML = `<table>
      <thead><tr><th>Data</th><th>Empreendimento</th><th>Nome</th><th>Telefone</th><th>E-mail</th><th>Interesse</th><th>Origem</th><th>Status</th></tr></thead>
      <tbody>${rows.map((l) => `
        <tr>
          <td style="white-space:nowrap;font-variant-numeric:tabular-nums">${esc(new Date(l.criadoEm).toLocaleString("pt-BR", { dateStyle: "short", timeStyle: "short" }))}</td>
          <td><span class="badge" style="--c:${empColor(l.empreendimentoSlug)}">${esc(l.empreendimento)}</span></td>
          <td><b>${esc(l.nome)}</b></td>
          <td style="white-space:nowrap"><a href="https://wa.me/55${esc(String(l.telefone).replace(/\D/g, ""))}" target="_blank" rel="noopener">${esc(l.telefone)}</a></td>
          <td>${esc(l.email)}</td>
          <td>${esc(l.tipologia || "—")}${l.busca ? `<div class="small">${esc(l.busca)}</div>` : ""}</td>
          <td>${esc(l.origem || "Site")}</td>
          <td>${canEdit ? `<select data-id="${esc(l.id)}" aria-label="Status de ${esc(l.nome)}">${STATUS.map((s) => `<option ${s === (l.status || "Novo") ? "selected" : ""}>${s}</option>`).join("")}</select>` : esc(l.status || "Novo")}</td>
        </tr>`).join("") || `<tr><td colspan="8" class="muted">Nenhum lead com esse filtro.</td></tr>`}
      </tbody></table>`;
    box.querySelectorAll("select[data-id]").forEach((s) => s.onchange = () => Store.setStatus(s.dataset.id, s.value).catch((e) => { crm.err = "Não foi possível salvar o status."; drawCRM(); }));
  }

  async function exportCSV() {
    const cols = ["criadoEm", "empreendimento", "nome", "telefone", "email", "tipologia", "busca", "origem", "status"];
    const csv = "﻿" + [cols.join(";")].concat(crm.list.map((l) => cols.map((c) => `"${String(l[c] ?? "").replace(/"/g, '""')}"`).join(";"))).join("\n");
    const filename = "leads-" + new Date().toISOString().slice(0, 10) + ".csv";
    try {
      const dl = window.claude && window.claude.use ? await window.claude.use("downloads") : null;
      if (dl) { await dl.save({ filename, data: csv }); return; }
    } catch (_) { return; }
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv" })); a.download = filename; a.click();
  }

  /* ---------- roteamento por #hash ---------- */
  function currentRoute() { return decodeURIComponent(location.hash.replace(/^#/, "")); }
  let silent = false;
  function setHash(h) { if (currentRoute() === h) return; silent = true; location.hash = h; }

  function route() {
    if (silent) { silent = false; return; }
    const h = currentRoute();
    document.body.classList.remove("has-mobile-cta");
    closeLead();
    const e = empBySlug(h);
    if (e) renderEmp(e);
    else if (h === "crm") renderCRM();
    else { parseHomeHash(h); renderHome(); }
    window.scrollTo(0, 0);
  }

  navLinks();
  window.addEventListener("hashchange", route);
  route();
})();
