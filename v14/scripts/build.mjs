// v14 — "Format Editing VO" (Disember 2026): headline hook + infografik panels only.
// Source picture/audio untouched (audio is stream-copied in a separate mux step after render).
// Hook: Anton 74px, 2 lines, white + keyword #FFE600, thick black outline, 0 → end of opening line.
// Panels: chip 20px (black, white text) + title 34px (white, black outline, keyword in yellow highlight),
// pills ✓ 30px (yellow), tiles 30px (white = lama/neutral, yellow = baru), small labels 20px.
// One panel at a time; enters on the VO word; keyword pulses when said; fades out 0.22 s before the next panel.
// All text centred on the frame (x = 540); TikTok safe area top ≥ 160, bottom ≤ 1440, x 60–940.
// All panels sit at one level (top y = 1110), as in the v13 correction; only the hook is at the top.
// Run: node scripts/build.mjs
import fs from "node:fs";

const W = 1080, H = 1920, FPS = 60;
const DURATION = 54.62;          // source video stream 54.620 s
const CX = 540;                  // centred on the frame
const r = (n) => +(+n).toFixed(3);

// Shot cuts (scene detection): 3.300 · 8.250 letterbox split (30 fps) · 12.984 car · 16.351 legs · 19.318 · 21.218 ·
// 25.947 squat · 29.580 field · 31.913 close-up · 35.713 · 38.313 inner side · 40.245 spray · 46.570 pack · 47.770 hold · 52.737
// ── Hook ("Siapa yang rajin travel, korang memang wajib bawa knee compression ni.")
const HOOK = { end: 3.30, l1: ["Siapa rajin ", "travel", "?"], l2: ["", "Wajib bawa", " ni!"], p1: 0.60, p2: 1.68 };

// ── Panels. moves: [[time, top]]. title [pre, key, post] (key pulses at `pulse`), pills [text, at, colour], stack lama → baru
const panels = [
  { id: "p1", s: 3.90, e: 14.09, moves: [[3.90, 1110]],
    chip: "Biasa vs terbaru",
    stack: { old: "Biasa", oldSub: ["✗ Lembik", 7.07, "x"], nw: "Terbaru", nwAt: 10.52, nwSub: ["✓ Pantul balik", 12.34, "y"] } },
  { id: "p2", s: 14.16, e: 16.67, moves: [[14.16, 1110]],
    chip: "Tepi kiri & kanan", title: ["Ada ", "spring besi", ""], pulse: 14.16 },
  { id: "p3", s: 17.36, e: 21.04, moves: [[17.36, 1110]],
    chip: "Bukan sekadar",
    stack: { old: "Compression je", nw: "Boost pergerakan", nwAt: 19.30 } },
  { id: "p4", s: 21.58, e: 26.40, moves: [[21.58, 1110]],
    chip: "Bila korang", title: ["Naik turun ", "tangga", ""], pulse: 21.88,
    pills: [["Banyak berjalan", 23.18, "w"], ["✓ Besi elastic banyak membantu", 24.34, "y"]] },
  { id: "p5", s: 26.48, e: 31.62, moves: [[26.48, 1110]],
    chip: "Bila melompat", title: ["Rasa ", "ringan", " je"], pulse: 27.40, pills: [["✓ Kurang effort, jimat tenaga", 28.40, "y"]] },
  { id: "p6", s: 31.84, e: 36.07, moves: [[31.84, 1110]],
    chip: "Bahagian lutut", title: ["", "Silikon lembut", " bentuk bulat"], pulse: 31.84, pills: [["✓ Bagi cushion", 33.80, "y"], ["✓ Lock sendi lutut", 34.64, "y"]] },
  { id: "p7", s: 36.22, e: 38.79, moves: [[36.22, 1110]],
    chip: "Nak melutut kat lantai?", title: ["", "Tak sakit", " dah lepas ni"], pulse: 37.20 },
  { id: "p8", s: 38.96, e: 43.54, moves: [[38.96, 1110]],
    chip: "Kain dia",
    stack: { old: "Nampak tebal", nw: "Breathable", nwAt: 40.42 }, pills: [["✓ Pakai seharian pun selesa", 41.88, "y"]] },
  { id: "p9", s: 43.54, e: 46.42, moves: [[43.54, 1110]],
    chip: "Sesuai untuk", title: ["Yang kerap ", "travel", ""], pulse: 44.52, pills: [["✓ Kerja banyak berjalan", 45.20, "y"]] },
  { id: "p10", s: 47.02, e: 51.19, moves: [[47.02, 1110]],
    chip: "Tak sure size?", title: ["", "Komen", " berat badan"], pulse: 48.02, pills: [["✓ Aku recommend size yang cun", 49.64, "y"]] },
  { id: "p11", s: 51.50, e: DURATION, moves: [[51.50, 1110]],
    chip: "Sebelum habis!", title: ["Tekan ", "beg kuning", ""], pulse: 52.68, pills: [["✓ Check out sekarang", 53.34, "y"]] },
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
    // keep the visible part centred: the old tile sits on the centre line until the new tile arrives, then slides left
    js += `    tl.set("#${p.id}o", { x: () => sh("${p.id}") }, ${r(p.s)});\n`;
    js += `    tl.fromTo("#${p.id}o", { x: () => sh("${p.id}") }, { x: 0, duration: 0.3, ease: "power3.inOut", immediateRender: false }, ${r(st.nwAt - 0.12)});\n`;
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
    // half the width of the arrow + new tile (+ 2 × 14px gap): the old tile's offset while it is shown alone
    const sh = (id) => (document.getElementById(id + "a").offsetWidth + document.getElementById(id + "n").offsetWidth + 28) / 2;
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
    #hk-k2 { margin-right: 16px; } #hk-l2 { padding-left: 16px; }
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
    <title>Knee Support Elastic — v14 (Format Editing VO: hook + infografik)</title>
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
console.log(`v14: hook + ${panels.length} panels`);
