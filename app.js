import { initBookStage } from "./scene3d.js?v=3";
import { SKILL_FILES } from "./skill-files.js";

const ZIP_SHA256 = "74adbbc7cb3c65376a890b04dab76a3f3b8c3e6509a4af6aa30b76a535c267ca";

const CHAPTERS = [
  { p: 0.0, label: "COVER", note: "Cover — web-os Monograph" },
  {
    p: 0.28, label: "01", note: "Spread 01 — Four Tracks", dark: false,
    title: "Four tracks matched to task size",
    desc: "One 73-line router reads the scope first and loads only the workflow needed — never triple planning.",
    items: [
      ["A · Fast", "Small edits, bugfixes & quick scripts"],
      ["B · Audit", "Client URL + budget → Bengali report"],
      ["C · Studio", "Landing pages, portfolios & 3D sites"],
      ["D · Full OS", "Multi-phase apps, SaaS & complex builds"],
    ],
    ctaLabel: "Open Track Details", ctaTab: "tracks",
  },
  {
    p: 0.45, label: "02", note: "Spread 02 — Ownership Matrix", dark: true,
    title: "One owner per engineering job",
    desc: "Upstream skills stay separate and untouched. Safety gates fire before any destructive or production action.",
    items: [
      ["Protocol v3.0", "DEMO/PROD gate, legal, IP & OWASP"],
      ["GSD", "Project state & .planning/ phases"],
      ["Superpowers", "Brainstorming, TDD & debugging"],
      ["Gravitas", "Read-first safety, scope & lints"],
    ],
    ctaLabel: "View Full Matrix", ctaTab: "ownership",
  },
  {
    p: 0.62, label: "03", note: "Spread 03 — Stack & Compute", dark: false,
    title: "Connected MCPs, fonts & GPU routing",
    desc: "No tokens live inside the Markdown files — the host CLI connects MCPs, local assets, and off-phone compute.",
    items: [
      ["motionsites · 21st", "28 design tools + 8 UI component tools"],
      ["threejs · aas-core", "17 3D guides + 442+ remote web skills"],
      ["Local Pack", "54 OFL fonts · 2 GLB · 50 CC0 SFX"],
      ["Compute", "Phone first → Colab T4 → Codespaces"],
    ],
    ctaLabel: "Browse Full Stack", ctaTab: "stack",
  },
  {
    p: 0.79, label: "04", note: "Spread 04 — Archive & CLIs", dark: true,
    title: "Download web-os-skill.zip (11.5 KB)",
    desc: "Sanitized MIT archive shared across agy, claude, opencode, and dsh. Zero secrets, private paths, or trackers.",
    items: [
      ["SKILL.md", "7,001 B · master thin router"],
      ["mode-playbooks.md", "5,903 B · tracks A–D + deploy"],
      ["asset-registry.md", "6,126 B · tools & assets"],
      ["README + LICENSE", "2,914 B · setup guide & MIT"],
    ],
    download: true, ctaLabel: "Read Source Files", ctaTab: "files",
  },
];

const TRACKS = {
  fast: {
    name: "Track A · Fast",
    desc: "Small edits, bug fixes, UI tweaks, or small CLI scripts. Minimal overhead with a real verification check at the end.",
    chips: ["Protocol v3.0 (if web/app)", "Gravitas", "gsd-fast"],
    steps: [
      "Check DEMO vs PRODUCTION if touching any website or app.",
      "Read target file, callers, and existing tests before mutating.",
      "For bugs, reproduce first and trace root cause rather than guessing.",
      "Run a real check and state anything left untested.",
    ],
  },
  audit: {
    name: "Track B · Audit",
    desc: "Pre-sales review for a client website URL + budget. Outputs a grounded Bengali AUDIT-REPORT.md before any build starts.",
    chips: ["site-audit.js (dsh)", "Public GET only", "No PII scraping"],
    steps: [
      "Read public pages only — no scraping personal data or fake metrics.",
      "Assess UX, technical health, conversion flow, 2D vs 3D fit & budget.",
      "Flag any logos, photos, or copy needing written permission to reuse.",
      "Stop after the report; start building only after an explicit 'Yes'.",
    ],
  },
  studio: {
    name: "Track C · Studio",
    desc: "Landing pages, personal portfolios, brand redesigns, and 3D showcases — discovery to QA and optional Pages preview.",
    chips: ["ui-ux-pro-max", "motionsites · 21st · threejs", "website-team.js", "ASSET_REGISTER.md"],
    steps: [
      "Classify DEMO vs PRODUCTION and lock direction before writing code.",
      "Gather design references, MCP components, local fonts & asset licenses.",
      "Build with a single writer (dsh primary, OpenCode backup, Colab GPU for heavy 3D).",
      "Inspect actual built files: layout, WCAG basics, secrets & asset register.",
    ],
  },
  fullos: {
    name: "Track D · Full OS",
    desc: "Multi-page apps, SaaS, full-stack builds, and larger software projects tracked across sessions with .planning/.",
    chips: ["GSD (.planning/)", "Gravitas + highstakes", "Superpowers TDD", "Section 11 handover"],
    steps: [
      "Bootstrap with gsd-map-codebase or gsd-new-project + Protocol v3.0 intake.",
      "Run phased loop: discuss → ui-phase → plan → execute (no duplicate plans).",
      "Verify each phase with verify-work, code-review, ui-review & secure-phase.",
      "Deliver fresh command logs, test output & scoped handover report.",
    ],
  },
};

const STACK = [
  { cat: "MCPs", name: "motionsites", desc: "Templates, sections, backgrounds, video references, DESIGN.md & page planning.", stat: "28 tools" },
  { cat: "MCPs", name: "21st", desc: "UI component references, real landing page sections & saved taste patterns.", stat: "8 tools" },
  { cat: "MCPs", name: "threejs-resources", desc: "Three.js guides, shader patterns, GLSL-to-TSL converter & showcase refs.", stat: "17 tools" },
  { cat: "MCPs", name: "aas-core", desc: "On-demand catalog pulled only when a niche skill is missing locally.", stat: "442+ web skills" },
  { cat: "MCPs", name: "claude-bridge / gemini-api", desc: "Delegation bridges with tier-aware model fallback.", stat: "8 tools" },
  { cat: "MCPs", name: "shadcn (CLI fallback)", desc: "Used via pnpm dlx shadcn when the local MCP server is offline.", stat: "CLI ready" },
  { cat: "Skills", name: "ui-ux-pro-max", desc: "Local database of styles, palettes, typography, charts, UX rules & stacks.", stat: "80 styles · 23 stacks" },
  { cat: "Skills", name: "design / system / brand", desc: "Design tokens, Tailwind sync, logo/banner guides & HTML slides.", stat: "6 modules" },
  { cat: "Skills", name: "Superpowers · GSD · Gravitas", desc: "Kept as separate libraries, routed by one owner per concern.", stat: "Unmodified" },
  { cat: "Assets", name: "Local OFL font pack", desc: "Outfit, Instrument Sans, JetBrains Mono & 25+ extra families with licenses.", stat: "54 local fonts" },
  { cat: "Assets", name: "GLB models & CC0 SFX", desc: "Two sample GLB models, six covers & 50 CC0 WAV sound effects.", stat: "Local disk" },
  { cat: "Infra", name: "Colab T4 → Codespaces & GH", desc: "dsh primary swarm, Colab GPU heavy offload, per-deploy GitHub confirm.", stat: "4 CLIs shared" },
];

// Toast + clipboard
const toastEl = document.getElementById("toast");
let toastTimer;
function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove("show"), 1900);
}
async function copyText(text, label) {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const ta = document.createElement("textarea");
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    ta.remove();
  }
  showToast(label);
}

// Init 3D Book Scene (wait briefly for bundled local fonts so CanvasTextures render razor sharp!)
let book = { setProgress: () => {}, setReducedMotion: () => {} };
function startBook() {
  book = initBookStage(
    document.getElementById("book-canvas"),
    document.getElementById("desk-fallback")
  );
  updateHUD();
}
if (document.fonts?.ready) {
  let started = false;
  const go = () => { if (!started) { started = true; startBook(); } };
  document.fonts.ready.then(go);
  setTimeout(go, 450);
} else {
  startBook();
}

const heroCopy = document.getElementById("hero-copy");
const chapterChip = document.getElementById("chapter-chip");
const spreadCard = document.getElementById("spread-card");
const pgStatus = document.getElementById("pg-status");
const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let renderedIdx = -1;

function renderSpreadCard(idx) {
  if (idx === renderedIdx) return;
  renderedIdx = idx;
  if (idx === 0) {
    spreadCard.classList.remove("visible", "dark-theme");
    return;
  }
  const ch = CHAPTERS[idx];
  spreadCard.classList.toggle("dark-theme", Boolean(ch.dark));
  spreadCard.innerHTML = `
    <div class="sc-head">
      <span>${ch.note}</span>
      <span>0${idx} / 04</span>
    </div>
    <h2 class="sc-title">${ch.title}</h2>
    <p class="sc-desc">${ch.desc}</p>
    <div class="sc-grid">
      ${ch.items.map(([k, v]) => `<div class="sc-item"><strong>${k}</strong><span>${v}</span></div>`).join("")}
    </div>
    <div class="sc-actions">
      ${ch.download ? `<a class="solid-pill" href="./downloads/web-os-skill.zip" download="web-os-skill.zip" data-sc-dl>Download ZIP (11.5 KB)</a>` : ""}
      <button type="button" class="ghost-pill" data-sc-tab="${ch.ctaTab}">${ch.ctaLabel}</button>
    </div>
  `;
  spreadCard.querySelector("[data-sc-tab]")?.addEventListener("click", (e) => {
    openDrawer(e.currentTarget.dataset.scTab);
  });
  spreadCard.querySelector("[data-sc-dl]")?.addEventListener("click", () => {
    showToast("Downloading web-os-skill.zip");
  });
  spreadCard.classList.add("visible");
}

function getScrollY() {
  return window.scrollY || window.pageYOffset || document.documentElement.scrollTop || document.body.scrollTop || 0;
}
function maxScroll() {
  const el = document.scrollingElement || document.documentElement;
  return Math.max(1, el.scrollHeight - window.innerHeight);
}
let manualFrac = null;
function setProgressValue(s) {
  const clamped = Math.max(0, Math.min(1, s));
  book.setProgress(clamped);

  const heroOp = Math.max(0, 1 - clamped / 0.14);
  heroCopy.style.opacity = heroOp.toFixed(3);
  heroCopy.style.transform = window.innerWidth <= 768
    ? `translate3d(0, ${(1 - heroOp) * -28}px, 0)`
    : `translate3d(0, calc(-50% + ${(1 - heroOp) * -36}px), 0)`;
  heroCopy.style.pointerEvents = heroOp > 0.25 ? "auto" : "none";

  let idx = 0;
  for (let i = 0; i < CHAPTERS.length; i++) {
    if (clamped >= CHAPTERS[i].p - 0.06) idx = i;
  }
  currentChapterIdx = idx;
  pgStatus.textContent = idx === 0 ? "COVER" : `0${idx} / 04`;
  chapterChip.textContent = CHAPTERS[idx].note;
  chapterChip.classList.toggle("visible", clamped > 0.18);
  renderSpreadCard(idx);
}

function scrollToFrac(p) {
  const clamped = Math.max(0, Math.min(1, p));
  manualFrac = clamped;
  setProgressValue(clamped);
  const y = clamped * maxScroll();
  window.scrollTo({ top: y, behavior: reduced ? "auto" : "smooth" });
  document.documentElement.scrollTop = y;
  document.body.scrollTop = y;
  setTimeout(() => { manualFrac = null; }, 550);
}

let currentChapterIdx = 0;
function updateHUD() {
  if (manualFrac !== null) return;
  const s = Math.max(0, Math.min(1, getScrollY() / maxScroll()));
  setProgressValue(s);
}

window.addEventListener("scroll", updateHUD, { passive: true });
document.addEventListener("scroll", updateHUD, { passive: true });
window.addEventListener("resize", updateHUD);
updateHUD();

// Mobile swipe fallback (works even inside sandboxed WebViews where vertical scroll is clamped)
let touchStartX = 0;
let touchStartY = 0;
let touchMoved = false;
window.addEventListener("touchstart", (e) => {
  if (drawer.classList.contains("open") || e.touches.length !== 1) return;
  touchStartX = e.touches[0].clientX;
  touchStartY = e.touches[0].clientY;
  touchMoved = false;
}, { passive: true });
window.addEventListener("touchmove", (e) => {
  if (drawer.classList.contains("open") || e.touches.length !== 1) return;
  const dx = e.touches[0].clientX - touchStartX;
  const dy = e.touches[0].clientY - touchStartY;
  if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.4 && !touchMoved) {
    touchMoved = true;
    const nextIdx = dx < 0
      ? Math.min(CHAPTERS.length - 1, currentChapterIdx + 1)
      : Math.max(0, currentChapterIdx - 1);
    scrollToFrac(CHAPTERS[nextIdx].p);
  }
}, { passive: true });

document.getElementById("open-book-btn").addEventListener("click", () => scrollToFrac(0.29));
document.getElementById("home-btn").addEventListener("click", () => scrollToFrac(0));
document.getElementById("prev-pg").addEventListener("click", () => {
  scrollToFrac(CHAPTERS[Math.max(0, currentChapterIdx - 1)].p);
});
document.getElementById("next-pg").addEventListener("click", () => {
  scrollToFrac(CHAPTERS[Math.min(CHAPTERS.length - 1, currentChapterIdx + 1)].p);
});

// Drawer open/close
const drawer = document.getElementById("drawer");
const backdrop = document.getElementById("drawer-backdrop");
function openDrawer(tabId = "tracks") {
  switchTab(tabId);
  drawer.classList.add("open");
  backdrop.classList.add("open");
  drawer.setAttribute("aria-hidden", "false");
}
function closeDrawer() {
  drawer.classList.remove("open");
  backdrop.classList.remove("open");
  drawer.setAttribute("aria-hidden", "true");
}
document.querySelectorAll("[data-open-drawer]").forEach((el) => {
  el.addEventListener("click", () => openDrawer(el.dataset.openDrawer));
});
document.getElementById("close-drawer").addEventListener("click", closeDrawer);
backdrop.addEventListener("click", closeDrawer);
window.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeDrawer();
});

// Drawer tabs
function switchTab(id) {
  document.querySelectorAll(".d-tab").forEach((t) => {
    const on = t.dataset.tab === id;
    t.classList.toggle("active", on);
    t.setAttribute("aria-selected", String(on));
  });
  document.querySelectorAll(".panel").forEach((p) => {
    p.classList.toggle("active", p.id === `panel-${id}`);
  });
}
document.querySelectorAll(".d-tab").forEach((t) => {
  t.addEventListener("click", () => switchTab(t.dataset.tab));
});

// Track switcher
const trackView = document.getElementById("track-view");
function renderTrack(key) {
  const t = TRACKS[key];
  trackView.innerHTML = `
    <div class="card">
      <h3>${t.name}</h3>
      <p>${t.desc}</p>
      <div class="chip-row">${t.chips.map((c) => `<span class="chip">${c}</span>`).join("")}</div>
    </div>
    <div class="card">
      <h3>Workflow</h3>
      <ol class="steps">${t.steps.map((s, i) => `<li><span class="n">0${i + 1}</span><span>${s}</span></li>`).join("")}</ol>
    </div>
  `;
}
document.querySelectorAll("[data-track]").forEach((b) => {
  b.addEventListener("click", () => {
    document.querySelectorAll("[data-track]").forEach((x) => x.classList.remove("active"));
    b.classList.add("active");
    renderTrack(b.dataset.track);
  });
});
renderTrack("studio");

// Stack filter & search
const stackList = document.getElementById("stack-list");
const searchIn = document.getElementById("stack-search");
let activeCat = "All";
function renderStack() {
  const q = searchIn.value.trim().toLowerCase();
  const rows = STACK.filter((it) => {
    const cOk = activeCat === "All" || it.cat === activeCat;
    const qOk = !q || `${it.name} ${it.desc} ${it.cat} ${it.stat}`.toLowerCase().includes(q);
    return cOk && qOk;
  });
  stackList.innerHTML = rows.length
    ? rows.map((it) => `<div class="stack-row"><strong>${it.name}</strong><span>${it.desc}</span><em>${it.stat}</em></div>`).join("")
    : `<p style="color:var(--ink-muted);padding:14px 0;font-size:0.86rem;">No matches for "${q}".</p>`;
}
document.querySelectorAll("[data-cat]").forEach((b) => {
  b.addEventListener("click", () => {
    document.querySelectorAll("[data-cat]").forEach((x) => x.classList.remove("active"));
    b.classList.add("active");
    activeCat = b.dataset.cat;
    renderStack();
  });
});
searchIn.addEventListener("input", renderStack);
renderStack();

// File viewer
const codePane = document.getElementById("code-pane");
let activeFile = "SKILL.md";
function renderFile(f) {
  activeFile = f;
  codePane.textContent = SKILL_FILES[f] || "";
}
document.querySelectorAll("[data-file]").forEach((b) => {
  b.addEventListener("click", () => {
    document.querySelectorAll("[data-file]").forEach((x) => x.classList.remove("active"));
    b.classList.add("active");
    renderFile(b.dataset.file);
  });
});
document.getElementById("copy-file").addEventListener("click", () => copyText(SKILL_FILES[activeFile] || "", `Copied ${activeFile}`));
renderFile("SKILL.md");

// Utility copy buttons
document.getElementById("copy-hash").addEventListener("click", () => copyText(ZIP_SHA256, "SHA-256 copied"));
document.getElementById("copy-cmd").addEventListener("click", () => copyText(document.getElementById("cmd-pre").textContent, "Commands copied"));
document.querySelectorAll("[data-dl]").forEach((a) => a.addEventListener("click", () => showToast("Downloading web-os-skill.zip")));
