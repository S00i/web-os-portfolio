// web-os — Studio Desk 3D Hardcover Monograph Book (Three.js 0.175.0 local ES module)
// Overhead daylight concrete desk, linen-cloth hardcover with brass foil,
// bending double-sided paper pages, matte ceramic cup, and drafting pen.
import * as THREE from "./vendor/three.module.min.js";

function makeConcreteTexture(size = 512) {
  const c = document.createElement("canvas");
  c.width = size;
  c.height = size;
  const ctx = c.getContext("2d");
  const grad = ctx.createRadialGradient(size * 0.48, size * 0.42, size * 0.08, size * 0.5, size * 0.5, size * 0.78);
  grad.addColorStop(0.0, "#dadad6");
  grad.addColorStop(0.55, "#b7b8b3");
  grad.addColorStop(1.0, "#858682");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  // Subtle horizontal brushed concrete / plaster streaks
  for (let i = 0; i < 650; i++) {
    const y = Math.random() * size;
    const w = 40 + Math.random() * 240;
    const x = Math.random() * size - 40;
    const alpha = 0.015 + Math.random() * 0.025;
    ctx.fillStyle = Math.random() > 0.5 ? `rgba(255,255,255,${alpha})` : `rgba(30,30,28,${alpha})`;
    ctx.fillRect(x, y, w, 1 + Math.random() * 2.5);
  }
  // Micro mineral grain
  const img = ctx.getImageData(0, 0, size, size);
  const d = img.data;
  for (let i = 0; i < d.length; i += 4) {
    const n = (Math.random() - 0.5) * 14;
    d[i] = Math.min(255, Math.max(0, d[i] + n));
    d[i + 1] = Math.min(255, Math.max(0, d[i + 1] + n));
    d[i + 2] = Math.min(255, Math.max(0, d[i + 2] + n));
  }
  ctx.putImageData(img, 0, 0);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

function makeLinenBump(size = 256) {
  const c = document.createElement("canvas");
  c.width = size;
  c.height = size;
  const ctx = c.getContext("2d");
  ctx.fillStyle = "#808080";
  ctx.fillRect(0, 0, size, size);
  for (let i = 0; i < size; i += 2) {
    ctx.fillStyle = i % 4 === 0 ? "rgba(255,255,255,0.09)" : "rgba(0,0,0,0.09)";
    ctx.fillRect(i, 0, 1, size);
    ctx.fillRect(0, i, size, 1);
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(3, 3);
  return t;
}

function makePageEdgesTexture() {
  const c = document.createElement("canvas");
  c.width = 64;
  c.height = 128;
  const ctx = c.getContext("2d");
  ctx.fillStyle = "#f1ede4";
  ctx.fillRect(0, 0, 64, 128);
  for (let y = 0; y < 128; y += 2) {
    ctx.fillStyle = y % 4 === 0 ? "rgba(120,110,95,0.14)" : "rgba(255,255,255,0.28)";
    ctx.fillRect(0, y, 64, 1);
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function makeCoverTexture() {
  const c = document.createElement("canvas");
  c.width = 1024;
  c.height = 768;
  const ctx = c.getContext("2d");
  ctx.fillStyle = "#171716";
  ctx.fillRect(0, 0, c.width, c.height);

  // Subtle cloth sheen gradient
  const g = ctx.createLinearGradient(0, 0, c.width, c.height);
  g.addColorStop(0, "rgba(255,255,255,0.06)");
  g.addColorStop(0.55, "rgba(255,255,255,0.01)");
  g.addColorStop(1, "rgba(0,0,0,0.22)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, c.width, c.height);

  // Subtle vertical spine crease indentation
  const crease = ctx.createLinearGradient(58, 0, 92, 0);
  crease.addColorStop(0, "rgba(0,0,0,0.42)");
  crease.addColorStop(0.5, "rgba(255,255,255,0.07)");
  crease.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = crease;
  ctx.fillRect(58, 0, 36, c.height);

  // Thin embossed brass hairline border
  ctx.strokeStyle = "rgba(196, 162, 101, 0.28)";
  ctx.lineWidth = 2;
  ctx.strokeRect(128, 76, c.width - 204, c.height - 152);

  // Top meta
  ctx.fillStyle = "rgba(244, 241, 234, 0.52)";
  ctx.font = '22px "JetBrains Mono", monospace';
  ctx.fillText("EDITION 01  ·  MIT", 168, 134);

  // Center main debossed title
  ctx.fillStyle = "#f4f1ea";
  ctx.font = 'bold 124px "Outfit", sans-serif';
  ctx.fillText("web-os", 166, 392);

  ctx.fillStyle = "#c4a265";
  ctx.fillRect(170, 426, 92, 4);

  ctx.fillStyle = "rgba(244, 241, 234, 0.72)";
  ctx.font = '30px "Instrument Sans", sans-serif';
  ctx.fillText("A routing skill for websites,", 168, 486);
  ctx.fillText("audits, and software builds.", 168, 526);

  // Bottom colophon
  ctx.fillStyle = "rgba(244, 241, 234, 0.44)";
  ctx.font = '20px "JetBrains Mono", monospace';
  ctx.fillText("SKILL.MD  ·  73 LINES  ·  4 CLIs", 168, 636);

  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

function makeInsidePageTexture({ pageNum, kicker, title, bodyLines, items, footerLeft, dark = false }) {
  const c = document.createElement("canvas");
  c.width = 900;
  c.height = 680;
  const ctx = c.getContext("2d");

  ctx.fillStyle = dark ? "#1d1d1b" : "#f7f4ee";
  ctx.fillRect(0, 0, c.width, c.height);

  // Gentle inner gutter shading on left edge
  const gutter = ctx.createLinearGradient(0, 0, 74, 0);
  gutter.addColorStop(0, dark ? "rgba(0,0,0,0.45)" : "rgba(60,52,40,0.16)");
  gutter.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = gutter;
  ctx.fillRect(0, 0, 74, c.height);

  const fg = dark ? "#f3f0e9" : "#151513";
  const fgSoft = dark ? "rgba(243,240,233,0.72)" : "#4c4a45";
  const rule = dark ? "rgba(243,240,233,0.16)" : "rgba(21,21,19,0.14)";
  const accent = "#b38c4e";

  // Kicker + page number
  ctx.fillStyle = accent;
  ctx.font = 'bold 18px "JetBrains Mono", monospace';
  ctx.fillText(kicker.toUpperCase(), 72, 74);

  ctx.fillStyle = fgSoft;
  ctx.font = '18px "JetBrains Mono", monospace';
  ctx.textAlign = "right";
  ctx.fillText(pageNum, c.width - 66, 74);
  ctx.textAlign = "left";

  ctx.fillStyle = rule;
  ctx.fillRect(72, 92, c.width - 138, 2);

  // Title
  ctx.fillStyle = fg;
  ctx.font = 'bold 58px "Outfit", sans-serif';
  title.forEach((line, i) => ctx.fillText(line, 70, 168 + i * 64));

  let y = 168 + title.length * 64 + 18;

  // Body lines
  if (bodyLines?.length) {
    ctx.fillStyle = fgSoft;
    ctx.font = '24px "Instrument Sans", sans-serif';
    bodyLines.forEach((line) => {
      ctx.fillText(line, 72, y);
      y += 35;
    });
    y += 18;
  }

  // Ruled list / key-value items
  if (items?.length) {
    items.forEach(([k, v]) => {
      ctx.fillStyle = rule;
      ctx.fillRect(72, y - 24, c.width - 138, 1.5);
      ctx.fillStyle = fg;
      ctx.font = 'bold 21px "JetBrains Mono", monospace';
      ctx.fillText(k, 72, y + 8);
      ctx.fillStyle = fgSoft;
      ctx.font = '21px "Instrument Sans", sans-serif';
      ctx.fillText(v, 310, y + 8);
      y += 56;
    });
    ctx.fillStyle = rule;
    ctx.fillRect(72, y - 24, c.width - 138, 1.5);
  }

  // Footer
  ctx.fillStyle = fgSoft;
  ctx.font = '16px "JetBrains Mono", monospace';
  ctx.fillText(footerLeft || "web-os  ·  MIT", 72, c.height - 46);
  ctx.textAlign = "right";
  ctx.fillText("2026", c.width - 66, c.height - 46);
  ctx.textAlign = "left";

  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

function makeFlexPage(w, h, frontTex, backTex) {
  const segX = 18;
  const geo = new THREE.PlaneGeometry(w, h, segX, 1);
  // Shift geometry so left edge sits cleanly on spine hinge x = 0
  geo.translate(w / 2, 0, 0);
  const basePos = geo.attributes.position.array.slice();

  const group = new THREE.Group();
  const frontMat = new THREE.MeshStandardMaterial({ map: frontTex, roughness: 0.88, metalness: 0.0 });
  const backMat = new THREE.MeshStandardMaterial({ map: backTex, roughness: 0.88, metalness: 0.0 });

  const front = new THREE.Mesh(geo, frontMat);
  front.position.z = 0.002;
  front.castShadow = true;
  front.receiveShadow = true;

  const backGeo = geo.clone();
  // Flip UV horizontally on back side so text reads left-to-right when turned open
  const uv = backGeo.attributes.uv;
  for (let i = 0; i < uv.count; i++) uv.setX(i, 1 - uv.getX(i));
  uv.needsUpdate = true;

  const back = new THREE.Mesh(backGeo, backMat);
  back.rotation.y = 0;
  back.material.side = THREE.BackSide;
  back.position.z = -0.002;
  back.receiveShadow = true;

  group.add(front, back);

  function setBend(amount) {
    const pos = geo.attributes.position;
    const bPos = backGeo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const bx = basePos[i * 3];
      const norm = bx / w;
      const arch = Math.sin(norm * Math.PI) * amount * 0.24;
      pos.setZ(i, arch);
      bPos.setZ(i, arch);
    }
    pos.needsUpdate = true;
    bPos.needsUpdate = true;
    geo.computeVertexNormals();
    backGeo.computeVertexNormals();
  }

  return { group, setBend };
}

export function initBookStage(canvas, fallbackEl) {
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: false,
      powerPreference: "high-performance",
    });
  } catch {
    fallbackEl?.classList.add("visible");
    return { setProgress: () => {}, setReducedMotion: () => {} };
  }

  const isMobile = window.matchMedia("(max-width: 768px)").matches;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 1.75));
  renderer.setSize(window.innerWidth, window.innerHeight, false);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x9c9d98);

  const initAspect = window.innerWidth / Math.max(1, window.innerHeight);
  const camera = new THREE.PerspectiveCamera(initAspect < 0.85 ? 48 : 34, initAspect, 0.1, 40);
  camera.position.set(-0.55, 6.2, 2.35);

  // Soft Overhead Architectural Studio Daylight
  const hemi = new THREE.HemisphereLight(0xfaf9f5, 0x6f706c, 1.05);
  scene.add(hemi);

  const sun = new THREE.DirectionalLight(0xfffaf0, 2.25);
  sun.position.set(4.5, 7.2, 3.2);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  const d = 5.6;
  sun.shadow.camera.left = -d;
  sun.shadow.camera.right = d;
  sun.shadow.camera.top = d;
  sun.shadow.camera.bottom = -d;
  sun.shadow.camera.near = 1.5;
  sun.shadow.camera.far = 20;
  sun.shadow.radius = 5;
  sun.shadow.bias = -0.0004;
  scene.add(sun);

  const rim = new THREE.DirectionalLight(0xe6ebf0, 0.55);
  rim.position.set(-5, 4, -4);
  scene.add(rim);

  // Brushed Concrete Studio Desk
  const deskTex = makeConcreteTexture(512);
  const desk = new THREE.Mesh(
    new THREE.PlaneGeometry(18, 13),
    new THREE.MeshStandardMaterial({
      map: deskTex,
      bumpMap: deskTex,
      bumpScale: 0.015,
      roughness: 0.92,
      metalness: 0.02,
    })
  );
  desk.rotation.x = -Math.PI / 2;
  desk.receiveShadow = true;
  scene.add(desk);

  // Matte Ceramic Espresso Cup (upper-right studio accent casting soft daylight shadow)
  const cupGroup = new THREE.Group();
  const ceramicMat = new THREE.MeshStandardMaterial({ color: 0xe6e3dc, roughness: 0.55, metalness: 0.02 });
  const cupOuter = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.56, 0.88, 36, 1, true), ceramicMat);
  cupOuter.castShadow = true;
  cupOuter.receiveShadow = true;
  cupOuter.position.y = 0.44;
  const cupRim = new THREE.Mesh(new THREE.TorusGeometry(0.65, 0.045, 16, 40), ceramicMat);
  cupRim.rotation.x = Math.PI / 2;
  cupRim.position.y = 0.86;
  const coffee = new THREE.Mesh(
    new THREE.CircleGeometry(0.6, 32),
    new THREE.MeshStandardMaterial({ color: 0x261a12, roughness: 0.18, metalness: 0.05 })
  );
  coffee.rotation.x = -Math.PI / 2;
  coffee.position.y = 0.72;
  cupGroup.add(cupOuter, cupRim, coffee);
  cupGroup.position.set(3.45, 0, -2.55);
  scene.add(cupGroup);

  // Minimal Anodized Drafting Pen resting beside the book
  const penGroup = new THREE.Group();
  const penBody = new THREE.Mesh(
    new THREE.CylinderGeometry(0.036, 0.036, 1.85, 20),
    new THREE.MeshStandardMaterial({ color: 0x1c1c1a, roughness: 0.34, metalness: 0.72 })
  );
  penBody.rotation.z = Math.PI / 2;
  penBody.castShadow = true;
  const penTip = new THREE.Mesh(
    new THREE.ConeGeometry(0.036, 0.18, 20),
    new THREE.MeshStandardMaterial({ color: 0xc4a265, roughness: 0.25, metalness: 0.88 })
  );
  penTip.rotation.z = -Math.PI / 2;
  penTip.position.x = 1.015;
  penTip.castShadow = true;
  penGroup.add(penBody, penTip);
  penGroup.position.set(2.55, 0.036, 0.65);
  penGroup.rotation.y = 0.58;
  scene.add(penGroup);

  // === HARDCOVER 3D BOOK ASSEMBLY ===
  const BW = 2.48; // cover width
  const BH = 1.88; // cover height
  const BT = 0.045; // board thickness
  const STACK_H = 0.16; // paper block height

  const linenBump = makeLinenBump();
  const linenMat = new THREE.MeshStandardMaterial({
    color: 0x171716,
    bumpMap: linenBump,
    bumpScale: 0.014,
    roughness: 0.78,
    metalness: 0.04,
  });
  const endpaperMat = new THREE.MeshStandardMaterial({ color: 0x262522, roughness: 0.88 });
  const edgesTex = makePageEdgesTexture();
  const paperEdgeMat = new THREE.MeshStandardMaterial({ map: edgesTex, roughness: 0.92 });
  const paperTopMat = new THREE.MeshStandardMaterial({ color: 0xf7f4ee, roughness: 0.9 });
  const brassMat = new THREE.MeshStandardMaterial({ color: 0xc4a265, metalness: 0.85, roughness: 0.28 });

  const bookRoot = new THREE.Group();
  bookRoot.rotation.y = 0.18; // subtle natural resting angle on desk
  bookRoot.position.set(isMobile ? 0 : 0.72, 0.005, isMobile ? 0.35 : -0.05);
  scene.add(bookRoot);

  // Back Hardcover Board
  const backBoard = new THREE.Mesh(new THREE.BoxGeometry(BW, BT, BH), linenMat);
  backBoard.position.set(BW / 2, BT / 2, 0);
  backBoard.castShadow = true;
  backBoard.receiveShadow = true;
  bookRoot.add(backBoard);

  // Spine Strip
  const spineH = STACK_H + BT * 2;
  const spine = new THREE.Mesh(new THREE.BoxGeometry(BT * 1.15, spineH, BH), linenMat);
  spine.position.set(-BT * 0.45, spineH / 2, 0);
  spine.castShadow = true;
  bookRoot.add(spine);

  // Subtle Brass Head/Tail Binding Bands
  [-BH / 2 + 0.06, BH / 2 - 0.06].forEach((z) => {
    const band = new THREE.Mesh(new THREE.BoxGeometry(BT * 1.25, STACK_H * 0.65, 0.04), brassMat);
    band.position.set(-BT * 0.45, BT + STACK_H / 2, z);
    bookRoot.add(band);
  });

  // Base Paper Stack Block (resting on back cover)
  const blockW = BW - 0.12;
  const blockD = BH - 0.12;
  const blockMats = [paperEdgeMat, paperEdgeMat, paperTopMat, paperTopMat, paperEdgeMat, paperEdgeMat];
  const paperBlock = new THREE.Mesh(new THREE.BoxGeometry(blockW, STACK_H, blockD), blockMats);
  paperBlock.position.set(blockW / 2 + 0.02, BT + STACK_H / 2, 0);
  paperBlock.castShadow = true;
  paperBlock.receiveShadow = true;
  bookRoot.add(paperBlock);

  // Hinged Front Hardcover Board
  const coverPivot = new THREE.Group();
  coverPivot.position.set(0, BT + STACK_H + BT / 2, 0);
  bookRoot.add(coverPivot);

  const coverFrontTex = makeCoverTexture();
  const coverMats = [
    linenMat,
    linenMat,
    new THREE.MeshStandardMaterial({ map: coverFrontTex, bumpMap: linenBump, bumpScale: 0.01, roughness: 0.72, metalness: 0.06 }),
    endpaperMat,
    linenMat,
    linenMat,
  ];
  const frontBoard = new THREE.Mesh(new THREE.BoxGeometry(BW, BT, BH), coverMats);
  frontBoard.position.set(BW / 2, 0, 0);
  frontBoard.castShadow = true;
  frontBoard.receiveShadow = true;
  coverPivot.add(frontBoard);

  // Printed Spreads (4 turning sheets -> real book reading experience!)
  const spreads = [
    {
      front: makeInsidePageTexture({
        pageNum: "01",
        kicker: "Chapter 01 · Routing",
        title: ["Four exact tracks,", "matched to scope."],
        bodyLines: [
          "One 73-line router reads the task size first and loads",
          "only the workflow needed — never triple planning.",
        ],
        items: [
          ["A · Fast", "Small edits, fixes & scripts"],
          ["B · Audit", "Client URL + budget (public GET)"],
          ["C · Studio", "Landing pages, portfolios & 3D"],
          ["D · Full OS", "Multi-phase apps & SaaS builds"],
        ],
        footerLeft: "SKILL.MD  ·  SIZE ROUTER",
      }),
      back: makeInsidePageTexture({
        pageNum: "02",
        kicker: "Inside · Notes",
        title: ["Why I kept the", "libraries separate."],
        bodyLines: [
          "Merging 100+ skills into a single giant prompt slows",
          "every session and makes rules collide.",
          "",
          "web-os leaves Superpowers, GSD, Gravitas, and all",
          "design skills untouched on disk and routes cleanly.",
        ],
        footerLeft: "ARCHITECTURE NOTE",
        dark: true,
      }),
    },
    {
      front: makeInsidePageTexture({
        pageNum: "03",
        kicker: "Chapter 02 · Ownership",
        title: ["One owner per", "engineering job."],
        items: [
          ["Protocol v3.0", "Legal, privacy, IP & OWASP"],
          ["GSD", "Project state & .planning/"],
          ["Superpowers", "Brainstorming, TDD & debug"],
          ["Gravitas", "Read-first safety & lints"],
          ["dsh → OpenCode", "Single-writer swarm routing"],
        ],
        footerLeft: "ZERO DUPLICATE CEREMONY",
      }),
      back: makeInsidePageTexture({
        pageNum: "04",
        kicker: "Hard Gates",
        title: ["Safety before", "shipping anything."],
        bodyLines: [
          "Every web or app task classifies DEMO vs PRODUCTION",
          "first. Destructive, auth, DB, and payment steps stop",
          "for a high-stakes checkpoint.",
          "",
          "Outreach tools (sellbird, contra) are excluded.",
        ],
        footerLeft: "PROTOCOL V3.0  ·  SECTION 0",
        dark: true,
      }),
    },
    {
      front: makeInsidePageTexture({
        pageNum: "05",
        kicker: "Chapter 03 · Stack",
        title: ["Connected MCPs", "& local assets."],
        items: [
          ["motionsites", "28 tools · layouts & media"],
          ["21st", "8 tools · UI components"],
          ["threejs-resources", "17 tools · shaders & guides"],
          ["aas-core", "442+ remote web skills"],
          ["Local pack", "54 OFL fonts · 50 CC0 SFX"],
        ],
        footerLeft: "ASSET-REGISTRY.MD",
      }),
      back: makeInsidePageTexture({
        pageNum: "06",
        kicker: "Compute Routing",
        title: ["Built for a", "low-RAM device."],
        bodyLines: [
          "Light planning and edits run locally on the phone.",
          "Heavy 3D, WebGL, and Playwright work offloads to",
          "Google Colab T4 GPU first, with Codespaces backup.",
          "",
          "Every deploy confirms repo, account & visibility.",
        ],
        footerLeft: "PHONE-FIRST WORKFLOW",
        dark: true,
      }),
    },
    {
      front: makeInsidePageTexture({
        pageNum: "07",
        kicker: "Chapter 04 · Archive",
        title: ["Portable package", "web-os-skill.zip"],
        bodyLines: [
          "Sanitized MIT release with personal paths, account",
          "names, and credentials replaced by placeholders.",
        ],
        items: [
          ["SKILL.md", "7,001 B · master router"],
          ["mode-playbooks.md", "5,903 B · tracks A–D"],
          ["asset-registry.md", "6,126 B · tools & assets"],
          ["README + LICENSE", "2,914 B · setup & MIT"],
        ],
        footerLeft: "11.5 KB  ·  SHA-256 VERIFIED",
      }),
      back: makeInsidePageTexture({
        pageNum: "08",
        kicker: "Colophon",
        title: ["Shared across", "four CLIs."],
        bodyLines: [
          "Antigravity (agy)  ·  reads shared skills dir",
          "Claude Code  ·  symlinked to skills root",
          "OpenCode  ·  symlinked · backup swarm",
          "DeepSeek Harness  ·  primary swarm (kebab-case)",
          "",
          "Open the index drawer below to copy or download.",
        ],
        footerLeft: "WEB-OS  ·  EDITION 01",
        dark: true,
      }),
    },
  ];

  const pw = blockW - 0.04;
  const pd = blockD - 0.04;
  const pages = spreads.map((sp, i) => {
    const pg = makeFlexPage(pw, pd, sp.front, sp.back);
    pg.group.rotation.x = -Math.PI / 2;
    pg.group.position.set(0.02, BT + STACK_H + 0.008 - i * 0.003, 0);
    bookRoot.add(pg.group);
    return pg;
  });

  // Interaction state
  let targetProgress = 0;
  let smoothProgress = 0;
  let reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let ptrX = 0, ptrY = 0, tPtrX = 0, tPtrY = 0;

  window.addEventListener("pointermove", (e) => {
    tPtrX = (e.clientX / window.innerWidth - 0.5) * 2;
    tPtrY = (e.clientY / window.innerHeight - 0.5) * 2;
  }, { passive: true });

  window.addEventListener("resize", () => {
    const w = window.innerWidth;
    const h = Math.max(1, window.innerHeight);
    const asp = w / h;
    camera.fov = asp < 0.85 ? 48 : 34;
    camera.aspect = asp;
    camera.updateProjectionMatrix();
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, w <= 768 ? 1.5 : 1.75));
    renderer.setSize(w, h, false);
  });

  function smoothstep(a, b, x) {
    const t = Math.max(0, Math.min(1, (x - a) / (b - a)));
    return t * t * (3 - 2 * t);
  }

  let prev = performance.now();
  function render(now) {
    requestAnimationFrame(render);
    const dt = Math.min(0.05, (now - prev) / 1000);
    prev = now;
    const damp = reducedMotion ? 1 : 1 - Math.exp(-7 * dt);
    smoothProgress += (targetProgress - smoothProgress) * damp;
    ptrX += (tPtrX - ptrX) * damp * 0.6;
    ptrY += (tPtrY - ptrY) * damp * 0.6;

    const s = smoothProgress;

    // 1. Open hardcover from 0 -> 170deg between scroll 0.08 -> 0.28
    const openAmt = smoothstep(0.08, 0.28, s);
    coverPivot.rotation.z = openAmt * Math.PI * 0.96;

    // 2. Flip each paper sheet sequentially across scroll 0.26 -> 0.86
    const flipWindows = [
      [0.28, 0.42],
      [0.44, 0.58],
      [0.60, 0.74],
      [0.76, 0.90],
    ];
    pages.forEach((pg, i) => {
      const [a, b] = flipWindows[i];
      const f = smoothstep(a, b, s);
      pg.group.rotation.y = -f * Math.PI * 0.955; // flips UP (+Y) over spine onto left cover
      pg.group.position.y = BT + STACK_H + 0.008 - i * 0.003 + Math.sin(f * Math.PI) * 0.04;
      pg.setBend(Math.sin(f * Math.PI));
    });

    // 3. Smooth Book Centering: portrait phone centers closed book BELOW hero & scales open spread to fit width!
    const asp = window.innerWidth / Math.max(1, window.innerHeight);
    const portrait = asp < 0.85;
    const targetBookX = portrait ? THREE.MathUtils.lerp(-0.92, 0.0, openAmt) : THREE.MathUtils.lerp(0.68, 0.0, openAmt);
    const targetBookZ = portrait ? THREE.MathUtils.lerp(1.05, 0.12, openAmt) : -0.05;
    const targetScale = portrait ? THREE.MathUtils.lerp(0.76, 0.52, openAmt) : 1.0;
    const targetBookRotY = THREE.MathUtils.lerp(portrait ? 0.1 : 0.18, 0.02, openAmt);
    bookRoot.position.x = THREE.MathUtils.lerp(bookRoot.position.x, targetBookX, damp);
    bookRoot.position.z = THREE.MathUtils.lerp(bookRoot.position.z, targetBookZ, damp);
    bookRoot.scale.setScalar(THREE.MathUtils.lerp(bookRoot.scale.x, targetScale, damp));
    bookRoot.rotation.y = THREE.MathUtils.lerp(bookRoot.rotation.y, targetBookRotY, damp);

    // 4. Camera Choreography (fits full open 2-page spread on narrow phones cleanly)
    const zoomIn = smoothstep(0.14, 0.36, s) * (1 - 0.18 * smoothstep(0.86, 1.0, s));
    const camY = portrait
      ? THREE.MathUtils.lerp(6.8, 6.2, zoomIn)
      : THREE.MathUtils.lerp(5.75, 4.55, zoomIn);
    const camZ = portrait
      ? THREE.MathUtils.lerp(2.75, 2.05, zoomIn)
      : THREE.MathUtils.lerp(2.35, 1.55, zoomIn);
    const camX = (portrait ? 0.0 : THREE.MathUtils.lerp(-0.52, 0.0, openAmt)) + ptrX * (reducedMotion ? 0 : 0.18);

    camera.position.set(camX, camY, camZ + ptrY * (reducedMotion ? 0 : 0.12));
    camera.lookAt(
      portrait ? 0.0 : THREE.MathUtils.lerp(0.45, 0.0, openAmt),
      0.06,
      portrait ? THREE.MathUtils.lerp(0.28, 0.05, openAmt) : THREE.MathUtils.lerp(0.08, -0.04, openAmt)
    );

    renderer.render(scene, camera);
  }
  requestAnimationFrame(render);

  return {
    setProgress(v) {
      targetProgress = Math.max(0, Math.min(1, v));
    },
    setReducedMotion(v) {
      reducedMotion = Boolean(v);
    },
  };
}
