// v13 — "Format Editing VO" (Disember 2026): headline hook + infografik panels only.
// Source picture/audio untouched (audio is stream-copied in a separate mux step after render).
// Hook: Anton 74px, 2 lines, white + keyword #FFE600, thick black outline, 0 → end of opening line.
// Panels: chip 20px (black, white text) + title 34px (white, black outline, keyword in yellow highlight),
// pills ✓ 30px (yellow), tiles 30px (white = lama/neutral, yellow = baru), small labels 20px.
// One panel at a time; enters on the VO word; keyword pulses when said; fades out 0.22 s before the next panel.
// TikTok safe area: top ≥ 160, bottom ≤ 1440, x 60–940 (panels centred on x = 500).
// Run: node scripts/build.mjs
import fs from "node:fs";

const W = 1080, H = 1920, FPS = 60;
const DURATION = 57.83;          // source video stream 57.834 s
const CX = 500;                  // centre of the safe area (60–940)
const r = (n) => +(+n).toFixed(3);

// Shot cuts (scene detection): 11.427 letterbox split · 14.998 car · 21.980 legs · 24.114 · 25.847 squat ·
// 29.997 field · 32.956 close-up · 36.856 · 39.456 inner side · 42.847 spray · 48.451 pack · 49.718 hold
// ── Hook
const HOOK = { end: 3.25, l1: ["Rajin pergi ", "travel", "?"], l2: ["", "Wajib bawa", " ni!"], p1: 0.74, p2: 1.76 };

// ── Panels. moves: [[time, top]] (first entry = start position). rows: elements of the panel.
// row kinds: chip (with the panel), title [pre, key, post] (key pulses at `pulse`), pill ✓ (at), tiles (stack lama → baru)
const panels = [
  { id: "p1", s: 3.94, e: 12.95, moves: [[3.94, 172], [11.427, 430]],
    chip: "Biasa vs terbaru",
    stack: { old: "Biasa", oldSub: ["✗ Lembik", 6.78, "x"], nw: "Terbaru", nwAt: 8.40, nwSub: ["✓ Pantul balik", 11.92, "y"] } },
  { id: "p2", s: 13.74, e: 17.50, moves: [[13.74, 426], [14.998, 250]],
    chip: "Tepi kiri & kanan", title: ["Ada ", "spring besi", " fleksibel"], pulse: 15.34 },
  { id: "p3", s: 17.50, e: 20.12, moves: [[17.50, 250]],
    chip: "Bila korang", title: ["Naik turun ", "tangga", ""], pulse: 17.80, pills: [["Banyak berjalan", 19.10, "w"]] },
  { id: "p4", s: 20.12, e: 25.93, moves: [[20.12, 250], [21.98, 166], [24.114, 172]],
    chip: "Besi elastik", title: ["Bantu ", "boost", " pergerakan"], pulse: 21.72, pills: [["✓ Lutut stable bila bergerak", 24.16, "y"]] },
  { id: "p5", s: 26.28, e: 31.66, moves: [[26.28, 260], [29.997, 330]],
    chip: "Bila melompat", title: ["Rasa ", "ringan", " & mudah"], pulse: 27.44, pills: [["✓ Kurang effort, jimat tenaga", 29.36, "y"]] },
  { id: "p6", s: 33.20, e: 37.78, moves: [[33.20, 250]],
    chip: "Bahagian lutut", title: ["", "Silikon lembut", " bentuk bulat"], pulse: 33.20, pills: [["✓ Bagi cushion", 35.44, "y"], ["✓ Lock sendi lutut", 36.33, "y"]] },
  { id: "p7", s: 38.10, e: 40.94, moves: [[38.10, 250], [39.456, 172]],
    chip: "Nak melutut kat lantai?", title: ["", "Tak sakit", " dah lepas ni"], pulse: 39.16 },
  { id: "p8", s: 41.48, e: 46.32, moves: [[41.48, 172], [42.847, 1110]],
    chip: "Kain ni",
    stack: { old: "Macam tebal", nw: "Breathable", nwAt: 43.30 }, pills: [["✓ Pakai seharian pun selesa", 44.70, "y"]] },
  { id: "p9", s: 46.72, e: 49.72, moves: [[46.72, 1110], [48.451, 172]],
    chip: "Sangat sesuai untuk", title: ["Yang kerap ", "travel", ""], pulse: 47.54, pills: [["✓ Kerja banyak bergerak", 48.40, "y"]] },
  { id: "p10", s: 50.42, e: 54.58, moves: [[50.42, 1262]],
    chip: "Tak sure size?", title: ["", "Komen", " berat badan"], pulse: 51.50, pills: [["✓ Aku recommend size yang cun", 53.00, "y"]] },
  { id: "p11", s: 55.20, e: DURATION, moves: [[55.20, 1262]],
    chip: "Sebelum size habis!", title: ["", "Check out", " kat link bawah ↓"], pulse: 56.20 },
];

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
let html = "", js = "";
for (const p of panels) {
  const dur = r(p.e - p.s);
  let rows = `<div class="row"><span class="chip">${esc(p.chip)}</span></div>`;
  if (p.title) rows += `\n        <div class="row"><span class="ttl">${esc(p.title[0])}<span id="${p.id}k" class="key">${esc(p.title[1])}</span>${esc(p.title[2])}</span></div>`;
  if (p.stack) {
    const st = p.stack;
    const sub = (x, id) => x ? `<span id="${id}" class="sub ${x[2]}">${esc(x[0])}</span>` : "";
    rows += `\n        <div class="row stack"><span id="${p.id}o" class="tcol"><span class="tile w">${esc(st.old)}</span>${sub(st.oldSub, p.id + "os")}</span>` +
      `<span id="${p.id}a" class="arr">→</span><span id="${p.id}n" class="tcol"><span class="tile y">${esc(st.nw)}</span>${sub(st.nwSub, p.id + "ns")}</span></div>`;
  }
  (p.pills || []).forEach(([t, , c], i) => { rows += `\n        <div class="row"><span id="${p.id}p${i}" class="pill ${c}">${esc(t)}</span></div>`; });
  html += `    <div id="${p.id}" class="clip pnl" data-start="${r(p.s)}" data-duration="${dur}">
      <div id="${p.id}w" class="pw">
        ${rows}
      </div>
    </div>\n`;
  // positions (wrapper y, set on cuts)
  p.moves.forEach(([t, top], i) => {
    js += i === 0 ? `    tl.set("#${p.id}w", { y: ${top} }, ${r(t)});\n` : `    tl.set("#${p.id}w", { y: ${top} }, ${r(t)});\n`;
  });
  // entry: pop-in of the whole panel
  js += `    tl.fromTo("#${p.id}w", { opacity: 0, scale: 0.7 }, { opacity: 1, scale: 1, duration: 0.26, ease: "back.out(2.2)" }, ${r(p.s)});\n`;
  if (p.title) js += `    tl.fromTo("#${p.id}k", { scale: 1 }, { keyframes: [{ scale: 1.16, duration: 0.1 }, { scale: 1, duration: 0.18 }], immediateRender: false }, ${r(p.pulse)});\n`;
  if (p.stack) {
    const st = p.stack;
    if (st.oldAt) js += `    tl.fromTo("#${p.id}o", { opacity: 0, x: -30 }, { opacity: 1, x: 0, duration: 0.24, ease: "power3.out" }, ${r(st.oldAt)});\n`;
    js += `    tl.fromTo("#${p.id}a", { opacity: 0, x: -20 }, { opacity: 1, x: 0, duration: 0.2, ease: "power3.out" }, ${r(st.nwAt - 0.08)});\n`;
    js += `    tl.fromTo("#${p.id}n", { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, duration: 0.26, ease: "back.out(2.2)" }, ${r(st.nwAt)});\n`;
    js += `    tl.fromTo("#${p.id}n", { scale: 1 }, { keyframes: [{ scale: 1.12, duration: 0.1 }, { scale: 1, duration: 0.18 }], immediateRender: false }, ${r(st.nwAt + 0.3)});\n`;
    if (st.oldSub) js += `    tl.fromTo("#${p.id}os", { opacity: 0, y: -10 }, { opacity: 1, y: 0, duration: 0.2, ease: "power3.out" }, ${r(st.oldSub[1])});\n`;
    if (st.nwSub) js += `    tl.fromTo("#${p.id}ns", { opacity: 0, y: -10 }, { opacity: 1, y: 0, duration: 0.2, ease: "power3.out" }, ${r(st.nwSub[1])});\n`;
  }
  (p.pills || []).forEach(([, at], i) => {
    js += `    tl.fromTo("#${p.id}p${i}", { opacity: 0, x: -40 }, { opacity: 1, x: 0, duration: 0.26, ease: "back.out(1.8)" }, ${r(at)});\n`;
  });
  if (p.e < DURATION - 0.01) js += `    tl.fromTo("#${p.id}w", { opacity: 1 }, { opacity: 0, duration: 0.2, ease: "power2.in", immediateRender: false }, ${r(p.e - 0.22)});\n`;
}

fs.mkdirSync("compositions", { recursive: true });
fs.writeFileSync("compositions/g-panels.html", `<template>
  <style>
    @font-face { font-family: "Anton"; src: url("assets/fonts/anton-latin.woff2") format("woff2"); font-weight: 400; }
    #root { position: absolute; inset: 0; pointer-events: none; }
    .pnl { position: absolute; left: 0; top: 0; width: ${W}px; height: ${H}px; }
    /* panel column centred on x = ${CX} (safe area 60–940); no dark backing behind the panel */
    .pw { position: absolute; left: ${CX - 440}px; top: 0; width: 880px; display: flex; flex-direction: column; align-items: center; gap: 8px; transform-origin: 50% 0; }
    .row { display: flex; justify-content: center; align-items: flex-start; }
    /* chip 20px: black, white text, uppercase */
    .chip { font-family: "Montserrat", sans-serif; font-weight: 900; font-size: 20px; line-height: 1.2; text-transform: uppercase; letter-spacing: .5px;
      color: #fff; background: #000; padding: 5px 14px 6px; border-radius: 6px; white-space: nowrap; }
    /* title 34px: white with black outline, keyword in a yellow highlight */
    .ttl { font-family: "Montserrat", sans-serif; font-weight: 900; font-size: 34px; line-height: 1.25; text-transform: uppercase; color: #fff;
      -webkit-text-stroke: 6px #000; paint-order: stroke fill; white-space: nowrap; word-spacing: 3px; }
    .key { display: inline-block; color: #000; -webkit-text-stroke: 0; background: #ffe600; border: 3px solid #000; border-radius: 6px; padding: 0 10px; margin: 0 2px; }
    /* pills ✓ 30px */
    .pill { font-family: "Montserrat", sans-serif; font-weight: 900; font-size: 30px; line-height: 1.2; color: #000; padding: 7px 22px 8px;
      border: 3px solid #000; border-radius: 999px; white-space: nowrap; box-shadow: 0 4px 0 rgba(0,0,0,.55); }
    .pill.y { background: #ffe600; } .pill.w { background: #fff; }
    /* stack lama → baru: tiles 30px, small labels 20px */
    .stack { gap: 14px; align-items: flex-start; }
    .tcol { display: flex; flex-direction: column; align-items: center; gap: 6px; }
    .tile { font-family: "Anton", sans-serif; font-size: 30px; line-height: 1.25; text-transform: uppercase; color: #000; padding: 4px 22px 5px;
      border: 3px solid #000; border-radius: 6px; white-space: nowrap; box-shadow: 0 4px 0 rgba(0,0,0,.55); }
    .tile.w { background: #fff; } .tile.y { background: #ffe600; }
    .arr { font-family: "Montserrat", sans-serif; font-weight: 900; font-size: 40px; line-height: 1.1; color: #fff; -webkit-text-stroke: 6px #000; paint-order: stroke fill; padding-top: 2px; }
    .sub { font-family: "Montserrat", sans-serif; font-weight: 900; font-size: 20px; line-height: 1.2; text-transform: uppercase; padding: 3px 10px 4px;
      border: 2px solid #000; border-radius: 5px; white-space: nowrap; }
    .sub.x { background: #fff; color: #e0161b; } .sub.y { background: #ffe600; color: #000; }
  </style>
  <div id="root" data-composition-id="g-panels" data-width="${W}" data-height="${H}">
${html}  </div>
  <script>
    const tl = gsap.timeline({ paused: true });
${js}    window.__timelines["g-panels"] = tl;
  </script>
</template>
`);

// ── Hook composition
const nb = (s) => esc(s).replace(/^ | $/g, "&nbsp;");
const hl = (l, id) => `${nb(l[0])}<span id="${id}" class="hk">${esc(l[1])}</span>${nb(l[2])}`;
fs.writeFileSync("compositions/g-hook.html", `<template>
  <style>
    @font-face { font-family: "Anton"; src: url("assets/fonts/anton-latin.woff2") format("woff2"); font-weight: 400; }
    #root { position: absolute; inset: 0; pointer-events: none; }
    /* headline hook: Anton 74px, uppercase, 2 lines, centred in the safe area, top ≥ 160 */
    #hk-t { position: absolute; left: ${CX - 440}px; width: 880px; top: 166px; text-align: center; }
    .hl { display: block; font-family: "Anton", sans-serif; font-size: 74px; line-height: 1.04; text-transform: uppercase; color: #fff;
      -webkit-text-stroke: 12px #000; paint-order: stroke fill; text-shadow: 0 5px 0 rgba(0,0,0,.6); white-space: nowrap; letter-spacing: 1px; word-spacing: 10px; }
    .hk { display: inline-block; color: #ffe600; }
    #hk-k2 { margin-right: 16px; }
  </style>
  <div id="root" data-composition-id="g-hook" data-width="${W}" data-height="${H}">
    <!-- Opening line: "Kalau korang rajin pergi travel, korang wajib bawa knee compression ni." -->
    <div id="hk" class="clip" data-start="0" data-duration="${HOOK.end}">
      <div id="hk-t"><span id="hk-l1" class="hl">${hl(HOOK.l1, "hk-k1")}</span><span id="hk-l2" class="hl">${hl(HOOK.l2, "hk-k2")}</span></div>
    </div>
  </div>
  <script>
    const tl = gsap.timeline({ paused: true });
    tl.fromTo("#hk-l1", { opacity: 0, scale: 1.15 }, { opacity: 1, scale: 1, duration: 0.3, ease: "expo.out" }, 0);
    tl.fromTo("#hk-l2", { opacity: 0, scale: 1.15 }, { opacity: 1, scale: 1, duration: 0.3, ease: "expo.out" }, 0.06);
    // keywords pulse when said: "travel" ${HOOK.p1}, "wajib bawa" ${HOOK.p2}
    tl.fromTo("#hk-k1", { scale: 1 }, { keyframes: [{ scale: 1.14, duration: 0.1 }, { scale: 1, duration: 0.2 }], immediateRender: false }, ${HOOK.p1});
    tl.fromTo("#hk-k2", { scale: 1 }, { keyframes: [{ scale: 1.14, duration: 0.1 }, { scale: 1, duration: 0.2 }], immediateRender: false }, ${HOOK.p2});
    tl.fromTo("#hk-t", { opacity: 1 }, { opacity: 0, duration: 0.2, ease: "power2.in", immediateRender: false }, ${r(HOOK.end - 0.22)});
    window.__timelines["g-hook"] = tl;
  </script>
</template>
`);

fs.writeFileSync("index.html", `<!doctype html>
<html lang="ms">
  <head>
    <meta charset="utf-8" />
    <title>Knee Support Elastic — v13 (Format Editing VO: hook + infografik)</title>
    <script src="assets/vendor/gsap.min.js"></script>
    <style>
      html, body { margin: 0; background: #000; }
      #root { position: relative; width: ${W}px; height: ${H}px; overflow: hidden; background: #000; }
      #src { position: absolute; left: 0; top: 0; width: ${W}px; height: ${H}px; object-fit: cover; z-index: 1; }
      #g-hook, #g-panels { z-index: 50; }
    </style>
  </head>
  <body>
    <div id="root" data-composition-id="main" data-start="0" data-duration="${DURATION}"
      data-width="${W}" data-height="${H}" data-fps="${FPS}">
      <!-- Source video untouched (its audio is replaced by a stream copy of the original after render) -->
      <video id="src" class="clip" src="assets/footage/source.mov" data-start="0" data-duration="${DURATION}" data-media-start="0"
        data-track-index="0" data-has-audio="true" data-volume="1" playsinline></video>
      <div id="g-hook" data-composition-id="g-hook" data-composition-src="compositions/g-hook.html"
        data-start="0" data-duration="${HOOK.end}" data-track-index="2" data-track-kind="graphics" data-width="${W}" data-height="${H}"></div>
      <div id="g-panels" data-composition-id="g-panels" data-composition-src="compositions/g-panels.html"
        data-start="0" data-duration="${DURATION}" data-track-index="3" data-track-kind="graphics" data-width="${W}" data-height="${H}"></div>
    </div>
    <script>
      window.__timelines["main"] = gsap.timeline({ paused: true });
    </script>
  </body>
</html>
`);
console.log(`v13: hook + ${panels.length} panels`);
