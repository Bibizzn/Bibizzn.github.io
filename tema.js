/* aplica o tema salvo antes de desenhar a página, pra não piscar */
try { const t = localStorage.getItem("tema"); if (t) document.documentElement.dataset.tema = t; } catch (e) {}
{ const r = document.documentElement, t = r.dataset.tema || r.dataset.theme; r.classList.toggle("escuro", t ? t === "dark" : matchMedia("(prefers-color-scheme: dark)").matches); }
