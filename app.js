{
const S = 'fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"';
const ICONS = {
  tiktok:   `<svg viewBox="0 0 24 24" ${S}><path d="M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5"/><path d="M14 3c.4 2.8 2.2 4.6 5 5"/></svg>`,
  twitch:   `<svg viewBox="0 0 24 24" ${S}><path d="M5 3h15v10l-4 4h-4l-3 3v-3H5z"/><path d="M11 8v4M15 8v4"/></svg>`,
  youtube:  `<svg viewBox="0 0 24 24" ${S}><rect x="2.5" y="5.5" width="19" height="13" rx="4"/><path d="M10 9.2v5.6l4.8-2.8z" fill="currentColor"/></svg>`,
  instagram:`<svg viewBox="0 0 24 24" ${S}><rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r=".6" fill="currentColor"/></svg>`,
  loja:     `<svg viewBox="0 0 24 24" ${S}><path d="M5 8h14l-1 12H6z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>`,
  discord:  `<svg viewBox="0 0 24 24" ${S}><path d="M7 6c3-1.3 7-1.3 10 0 2 3 3 6.5 2.6 10.5C18 18 16.5 18.8 15 19l-1-2c-1.4.4-2.6.4-4 0l-1 2c-1.5-.2-3-1-4.6-2.5C4 12.5 5 9 7 6z"/><circle cx="9.5" cy="12.5" r="1.1" fill="currentColor"/><circle cx="14.5" cy="12.5" r="1.1" fill="currentColor"/></svg>`,
  presente: `<svg viewBox="0 0 24 24" ${S}><rect x="4" y="9" width="16" height="11" rx="2"/><path d="M3 9h18M12 9v11M12 9c-2-4-6-4-6-1.5S10 9 12 9zM12 9c2-4 6-4 6-1.5S14 9 12 9z"/></svg>`,
  x:        `<svg viewBox="0 0 24 24" ${S}><path d="M4 4l16 16M20 4L4 20"/></svg>`,
  email:    `<svg viewBox="0 0 24 24" ${S}><rect x="3" y="5" width="18" height="14" rx="3"/><path d="M4 7l8 6 8-6"/></svg>`
};
const NOMES = {tiktok:"TikTok",twitch:"Twitch",youtube:"YouTube",instagram:"Instagram",loja:"Loja",discord:"Discord",presente:"Wishlist",x:"X (Twitter)",email:"E-mail"};
const ARR = `<svg class="arr" width="20" height="20" viewBox="0 0 24 24" ${S}><path d="M9 6l6 6-6 6"/></svg>`;
const NOVA = `<span class="sr"> (abre em nova aba)</span>`;
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
/* só aceita https: barra "#", "javascript:", "data:" e endereço digitado errado */
const ok = u => { try { return new URL(u).protocol === "https:"; } catch { return false; } };
const $ = id => document.getElementById(id);

/* bio */
$("nome").textContent = CONFIG.nome;
$("bio").innerHTML =
  `<p class="tags">${CONFIG.tags.map((t, i, a) => `<span class="t">${esc(t)}${i < a.length - 1 ? '&nbsp;<span class="dot" aria-hidden="true">°</span><span class="sr">,</span>' : ""}</span>`).join(" ")}</p>` +
  (CONFIG.email?.usuario ? `<p><span aria-hidden="true">✉️: </span><span class="sr">E-mail: </span><span class="mail">${esc(CONFIG.email.usuario + "@" + CONFIG.email.dominio)}</span></p>` : "") +
  `<p><span class="heart" aria-hidden="true">♡ </span>${esc(CONFIG.frase)}<span class="heart" aria-hidden="true"> ♡</span></p>`;
$("rodape").innerHTML = `<b>${esc(CONFIG.rodape)}</b>`;
if (CONFIG.aoVivo && ok(CONFIG.linkLive)) { $("live").classList.add("on"); $("live").href = CONFIG.linkLive; }

/* redes */
$("soc").innerHTML = CONFIG.sociais.filter(s => ok(s.url)).map(s =>
  `<li><a href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">${ICONS[s.icone] || ICONS.presente}<span class="sr">${NOMES[s.icone] || esc(s.icone)}${NOVA}</span></a></li>`).join("");

/* destaque */
const d = CONFIG.destaque;
if (d && ok(d.url)) {
  $("feat").href = d.url;
  $("feat").setAttribute("aria-label", `${d.titulo}${d.sub ? ", " + d.sub : ""} (abre em nova aba)`);
  if (d.descricaoImagem) { $("featDesc").textContent = "Imagem: " + d.descricaoImagem + (d.etiqueta ? ". " + d.etiqueta : ""); $("feat").setAttribute("aria-describedby", "featDesc"); }
  $("feat").innerHTML = `<span class="media"><img src="${esc(d.imagem)}" alt=""><span class="shine"></span></span>${d.etiqueta ? `<span class="tag"><span aria-hidden="true">✦ </span>${esc(d.etiqueta)}</span>` : ""}
    <span class="fx"><span class="ic">${ICONS[d.icone] || ICONS.twitch}</span><span><strong>${esc(d.titulo)}</strong>${d.sub ? `<small>${esc(d.sub)}</small>` : ""}${NOVA}</span>${ARR}</span>`;
} else $("feat").remove();

/* grupos */
let ri = 3;
$("grupos").innerHTML = CONFIG.grupos.map(g => {
  const ls = g.links.filter(l => ok(l.url));
  if (!ls.length) return "";
  return `<section class="grp" aria-labelledby="g-${esc(g.titulo).replace(/\W+/g, "")}"><h2 id="g-${esc(g.titulo).replace(/\W+/g, "")}"><span class="star" aria-hidden="true">✦</span>${esc(g.titulo)}</h2><ul>${
    ls.map(l => `<li class="rise" data-i="${++ri}"><a class="link" href="${esc(l.url)}" target="_blank" rel="noopener noreferrer">
      <span class="ic">${ICONS[l.icone] || ICONS.presente}</span>
      <span class="tx"><strong>${esc(l.titulo)}</strong>${l.sub ? `<small><span class="sr">, </span>${esc(l.sub)}</small>` : ""}${NOVA}</span>${ARR}</a></li>`).join("")
  }</ul></section>`;
}).join("");

/* a CSP bloqueia style="" no HTML, então a ordem da animação entra por aqui */
document.querySelectorAll("[data-i]").forEach(el => el.style.setProperty("--i", el.dataset.i));

/* tema claro / escuro */
const root = document.documentElement;
const escuro = () => { const t = root.dataset.tema || root.dataset.theme; return t ? t === "dark" : matchMedia("(prefers-color-scheme: dark)").matches; };
const syncTema = () => { const e = escuro(); root.classList.toggle("escuro", e); $("tema").setAttribute("aria-pressed", String(e)); $("temaTxt").textContent = "Tema escuro"; };
$("tema").addEventListener("click", () => {
  const novo = escuro() ? "light" : "dark";
  root.dataset.tema = novo;
  try { localStorage.setItem("tema", novo); } catch (e) {}
  syncTema();
  toast(novo === "dark" ? "Tema escuro ativado" : "Tema claro ativado");
});
matchMedia("(prefers-color-scheme: dark)").addEventListener?.("change", syncTema);
syncTema();

/* brilho que segue o cursor */
document.addEventListener("pointermove", e => {
  const el = e.target.closest?.(".link,.feat"); if (!el) return;
  const r = el.getBoundingClientRect();
  el.style.setProperty("--mx", (e.clientX - r.left) + "px"); el.style.setProperty("--my", (e.clientY - r.top) + "px");
}, {passive: true});

/* estrelinhas nas laterais */
const pos = [[6,18,14],[12,62,10],[4,84,12],[94,24,12],[88,70,16],[96,48,10],[18,36,8],[82,12,9]];
pos.forEach(([x, y, sz], i) => {
  const s = document.createElement("span");
  s.className = "tw"; s.textContent = "✦";
  s.style.left = x + "vw"; s.style.top = y + "vh";
  s.style.setProperty("--s", sz + "px"); s.style.setProperty("--d", (i * 0.7).toFixed(1) + "s");
  $("stars").append(s);
});

/* compartilhar */
let tt;
function toast(m) { const t = $("toast"); t.textContent = m; t.classList.add("show"); clearTimeout(tt); tt = setTimeout(() => t.classList.remove("show"), 1800); }
$("share").addEventListener("click", async () => {
  try { if (navigator.share) { await navigator.share({title: CONFIG.nome, url: location.href}); return; } } catch (e) { if (e.name === "AbortError") return; }
  try { await navigator.clipboard.writeText(location.href); toast("Link copiado"); } catch { toast("Não deu pra copiar o link"); }
});
}
