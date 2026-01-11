// app.js (M08 – STRATEGIEDESIGN)
(() => {
  const $ = (sel) => document.querySelector(sel);

  // Year
  const y = $("#year");
  if (y) y.textContent = String(new Date().getFullYear());

  // Theme toggle
  const toggle = $("#themeToggle");
  if (toggle) {
    toggle.addEventListener("click", () => {
      const root = document.documentElement;
      const isLight = root.getAttribute("data-theme") === "light";
      root.setAttribute("data-theme", isLight ? "dark" : "light");
      toggle.setAttribute("aria-pressed", String(!isLight));
      try { localStorage.setItem("m08_theme", isLight ? "dark" : "light"); } catch {}
    });

    try {
      const saved = localStorage.getItem("m08_theme");
      if (saved === "light") {
        document.documentElement.setAttribute("data-theme", "light");
        toggle.setAttribute("aria-pressed", "true");
      }
    } catch {}
  }

  const caseTitle = $("#caseTitle");
  const caseHook = $("#caseHook");
  const caseProof = $("#caseProof");
  const caseObjection = $("#caseObjection");
  const caseMetric = $("#caseMetric");
  const caseNotes = $("#caseNotes");

  const out = $("#out");
  const gen = $("#gen");
  const copy = $("#copy");

  const clean = (s) => (s || "").trim().replace(/\s+/g, " ");

  function escapeHtml(str){
    return String(str)
      .replaceAll("&","&amp;")
      .replaceAll("<","&lt;")
      .replaceAll(">","&gt;")
      .replaceAll('"',"&quot;")
      .replaceAll("'","&#039;");
  }

  function build(){
    const T = clean(caseTitle?.value) || "Case (kurz)";
    const H = clean(caseHook?.value) || "Hook (kurz)";
    const P = clean(caseProof?.value) || "Proof (kurz)";
    const O = clean(caseObjection?.value) || "Einwand/Angst";
    const M = clean(caseMetric?.value) || "Metrik/Signale";
    const N = clean(caseNotes?.value) || "—";

    // naive pattern inference (rule-based, damit es stabil bleibt)
    let pattern = "Kontrast + Proof";
    let why = "weil Vertrauen schneller entsteht und die Aufmerksamkeit nicht ins Leere läuft";

    const hookLower = H.toLowerCase();
    const proofLower = P.toLowerCase();

    if (hookLower.includes("frage") || hookLower.startsWith("was ") || hookLower.includes("?")) {
      pattern = "Frage öffnet Denken";
      why = "weil Fragen Widerstand senken und Menschen innerlich antworten lassen";
    } else if (hookLower.includes("fehler") || hookLower.includes("alle") || hookLower.includes("niemand")) {
      pattern = "Fehler/Normbruch";
      why = "weil du ein mentales Stopp-Signal setzt und Relevanz erzeugst";
    } else if (proofLower.includes("kein") && (proofLower.includes("abo") || proofLower.includes("login") || proofLower.includes("tracking"))) {
      pattern = "Reibungsabbau";
      why = "weil Unsicherheit sinkt und Entscheidungen leichter werden";
    }

    const principle = `Wenn wir "${pattern}" nutzen, dann verbessern sich ${M}, weil ${why}.`;

    const log = [
      `STRATEGIEDESIGN · M08`,
      ``,
      `CASE: ${T}`,
      `Hook: ${H}`,
      `Proof: ${P}`,
      `Einwand/Angst: ${O}`,
      `Metrik/Signale: ${M}`,
      `Notiz: ${N}`,
      ``,
      `MUSTER (Verdichtung): ${pattern}`,
      `PRINZIP (benutzbar): ${principle}`,
      ``,
      `NÄCHSTER TEST (1 Variable):`,
      `- Variable: __________________________`,
      `- Hypothese: __________________________`,
      `- Erfolg: __________________________`
    ].join("\n");

    return { pattern, principle, log };
  }

  function render(res){
    if (!out) return;
    out.innerHTML = `
      <div class="block">
        <div class="blockTitle">Muster</div>
        <div class="q">${escapeHtml(res.pattern)}</div>
      </div>
      <div class="block">
        <div class="blockTitle">Prinzip</div>
        <div class="q">${escapeHtml(res.principle)}</div>
      </div>
      <div class="block">
        <div class="blockTitle">Decision-Log (Copy-&-Paste)</div>
        <div class="q" style="white-space:pre-wrap">${escapeHtml(res.log)}</div>
      </div>
    `;
    out.dataset.copy = res.log;
  }

  if (gen) {
    gen.addEventListener("click", () => {
      render(build());
    });
  }

  if (copy) {
    copy.addEventListener("click", async () => {
      const txt = out?.dataset?.copy || "";
      if (!txt) return;

      try{
        await navigator.clipboard.writeText(txt);
        copy.textContent = "Kopiert ✔";
        setTimeout(() => (copy.textContent = "Ergebnis kopieren"), 1200);
      }catch{
        window.prompt("Kopieren (Strg+C) und bestätigen:", txt);
      }
    });
  }
})();
