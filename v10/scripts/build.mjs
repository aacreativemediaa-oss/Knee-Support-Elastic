// v10: the finished edit from Drive, untouched (picture + its own audio at 100 %),
// with only a headline hook, feature pills and synthesised sound effects on top.
// Run: node scripts/build.mjs
import fs from "node:fs";

const W = 1080, H = 1920, FPS = 60;
const DURATION = 37.36;           // source length 37.366 s

// Pills (35px), each timed to the line of the voice-over it names. [id, start, end, text, style, icon]
// style: "w" white, "y" yellow (offer), "g" green; icon: check | spring | stairs | leaf | bag | none
export const pills = [
  ["p01", 7.16, 8.70, "Bukan setakat compression", "w", "check"],
  ["p02", 10.38, 11.34, "Ada spring sokongan", "g", "spring"],
  ["p03", 11.72, 12.62, "Kiri & kanan", "g", "spring"],
  ["p04", 13.52, 14.60, "Besi flexible je", "w", "check"],
  ["p05", 16.02, 17.70, "Pantul semula ke bentuk asal", "w", "check"],
  ["p06", 18.58, 21.90, "Boost pergerakan", "g", "check"],
  ["p07", 20.52, 20.96, "Naik tangga ✓", "w", "stairs"],
  ["p08", 21.98, 23.20, "Sejuk & breathable", "g", "leaf"],
  ["p09", 24.20, 26.50, "Selesa pagi sampai petang", "w", "check"],
  ["p10", 28.66, 29.40, "Ikut size chart", "w", "check"],
  ["p11", 30.20, 33.30, "Komen berat badan", "w", "none"],
  ["p12", 31.56, 33.30, "Kami bantu recommend size", "g", "check"],
  ["p13", 34.34, DURATION, "Harga tengah murah!", "y", "none"],
  ["p14", 35.00, DURATION, "Grab cepat di beg kuning ↓", "y", "bag"],
];

// Sound effects (synthesised, ../scripts/synth_sfx.py), kept under the voice.
const W_A = "whoosh-a", W_B = "whoosh-b";
// Kept softer than v9 (about 40 % lower) as asked.
const sfx = [
  ["impact", 0.02, 0.11], ["zap", 5.06, 0.07],
  // whooshes on the source's own cuts (scene detection: 8.93 10.03 12.39 17.69 18.67 20.80 22.25 32.62 35.58)
  [W_A, 8.73, 0.065], [W_B, 9.83, 0.065], [W_A, 12.19, 0.065], [W_B, 17.49, 0.065], [W_A, 20.60, 0.065], [W_B, 22.05, 0.065], [W_A, 32.42, 0.065],
  ["ding", 13.80, 0.055], ["ding", 17.12, 0.055], ["cha-ching", 34.50, 0.09], ["impact", 35.70, 0.085],
];
const sfxLen = { "whoosh-a": 0.42, "whoosh-b": 0.36, pop: 0.12, ding: 1.1, impact: 0.7, "cha-ching": 1.0, riser: 1.2, zap: 0.22 };
// each pill holds at least 1.4 s (reading time), but leaves before the next pill in its slot arrives
const PAIR = new Set(["p07", "p12", "p14"]);
const main = pills.filter((p) => !PAIR.has(p[0]));
for (let i = 0; i < main.length; i++) {
  const nx = main[i + 1];
  const want = Math.max(main[i][2], main[i][1] + 1.4);
  main[i][2] = nx ? Math.min(want, nx[1] - 0.08) : main[i][2];
}
for (const p of pills) if (PAIR.has(p[0])) { const lead = pills[pills.indexOf(p) - 1]; p[2] = lead[2]; }
// a soft pop as each pill lands (skipped where another effect already hits within 0.15 s)
for (const p of pills) if (!sfx.some(([, t]) => Math.abs(t - p[1]) < 0.15)) sfx.push(["pop", p[1], 0.085]);
sfx.sort((a, b) => a[1] - b[1]);

const r = (n) => +n.toFixed(3);
const sfxLanes = []; const laneEnd = [];
for (const [name, t] of sfx) {
  let lane = laneEnd.findIndex((e) => e <= t);
  if (lane < 0) { lane = laneEnd.length; laneEnd.push(0); }
  laneEnd[lane] = t + sfxLen[name]; sfxLanes.push(lane);
}
const sfxTags = sfx.map(([name, t, v], i) => `      <audio id="sfx${String(i + 1).padStart(2, "0")}" class="clip" src="assets/sfx/${name}.wav"
        data-start="${r(t)}" data-duration="${sfxLen[name]}" data-track-index="${6 + sfxLanes[i]}" data-volume="${v}"></audio>`).join("\n");

const index = `<!doctype html>
<html lang="ms">
  <head>
    <meta charset="utf-8" />
    <title>Knee Support Elastic — v10 (hook + pills + SFX)</title>
    <script src="assets/vendor/gsap.min.js"></script>
    <style>
      html, body { margin: 0; background: #000; }
      #root { position: relative; width: ${W}px; height: ${H}px; overflow: hidden; background: #000; }
      #src { position: absolute; left: 0; top: 0; width: ${W}px; height: ${H}px; object-fit: cover; z-index: 1; }
      #g-hook, #g-pills { z-index: 50; }
    </style>
  </head>
  <body>
    <div id="root" data-composition-id="main" data-start="0" data-duration="${DURATION}"
      data-width="${W}" data-height="${H}" data-fps="${FPS}">
      <!-- The finished edit, untouched: picture and its own audio (voice-over) at 100 % -->
      <video id="src" class="clip" src="assets/footage/source.mov" data-start="0" data-duration="${DURATION}" data-media-start="0"
        data-track-index="0" data-has-audio="true" data-volume="1" playsinline></video>

      <!-- Headline hook (75px) + sub hook (40px) -->
      <div id="g-hook" data-composition-id="g-hook" data-composition-src="compositions/g-hook.html"
        data-start="0" data-duration="6.9" data-track-index="2" data-track-kind="graphics" data-width="${W}" data-height="${H}"></div>

      <!-- Pills (35px) -->
      <div id="g-pills" data-composition-id="g-pills" data-composition-src="compositions/g-pills.html"
        data-start="0" data-duration="${DURATION}" data-track-index="3" data-track-kind="graphics" data-width="${W}" data-height="${H}"></div>

      <!-- Sound effects (synthesised) -->
${sfxTags}
    </div>
    <script>
      window.__timelines["main"] = gsap.timeline({ paused: true });
    </script>
  </body>
</html>
`;
fs.writeFileSync("index.html", index);

// ── pills composition
const ICON = {
  check: '<svg viewBox="0 0 76 76"><circle cx="38" cy="38" r="35" fill="#39ff14" stroke="#000" stroke-width="4"/><path d="M20 39 L33 52 L57 26" fill="none" stroke="#000" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  spring: '<svg viewBox="0 0 76 76"><path d="M14 10 Q62 18 14 26 Q62 34 14 42 Q62 50 14 58 Q62 66 38 70" fill="none" stroke="#111" stroke-width="7" stroke-linecap="round"/></svg>',
  stairs: '<svg viewBox="0 0 76 76"><path d="M6 70 H24 V52 H40 V34 H56 V16 H72" fill="none" stroke="#111" stroke-width="8" stroke-linejoin="round" stroke-linecap="round"/></svg>',
  leaf: '<svg viewBox="0 0 76 76"><g fill="none" stroke="#111" stroke-width="7" stroke-linecap="round"><path d="M8 24 C22 12 34 36 48 24 S68 12 72 20"/><path d="M8 44 C22 32 34 56 48 44 S68 32 72 40"/><path d="M8 64 C22 52 34 76 48 64 S68 52 72 60"/></g></svg>',
  bag: '<svg viewBox="0 0 76 76"><path d="M24 26 V20 Q24 8 38 8 Q52 8 52 20 V26" fill="none" stroke="#111" stroke-width="6" stroke-linecap="round"/><path d="M10 26 H66 L70 70 H6 Z" fill="#ffc400" stroke="#111" stroke-width="5" stroke-linejoin="round"/></svg>',
  none: "",
};
// row placement: pairs that share a moment sit side by side or stack
// pills sit on the same level as the hook line (hook headline centre ≈ y 359), inside the TikTok safe zone
const ROW = { p06: { top: 320 }, p07: { top: 410 }, p11: { top: 320 }, p12: { top: 410 }, p13: { top: 320 }, p14: { top: 410 } };
const pillHtml = pills.map(([id, s, e, text, style, icon]) => {
  const pos = ROW[id] || { top: 320 };
  const st = `top:${pos.top}px;${pos.dx ? `transform:translateX(${pos.dx}px);` : ""}`;
  return `    <div id="${id}" class="pw clip" data-start="${r(s)}" data-duration="${r(e - s)}" style="${st}"><span id="${id}i" class="pill ${style}">${ICON[icon] ? `<i>${ICON[icon]}</i>` : ""}<b>${text}</b></span></div>`;
}).join("\n");
const pillJs = pills.map(([id, s, e]) => {
  const out = e < DURATION - 0.01 ? `\n    tl.fromTo("#${id}i", { opacity: 1 }, { opacity: 0, y: -14, duration: 0.14, ease: "power2.in", immediateRender: false }, ${r(e - s - 0.16 + s)});` : "";
  return `    tl.fromTo("#${id}i", { opacity: 0, scale: 0.5, y: 24 }, { opacity: 1, scale: 1, y: 0, duration: 0.32, ease: "back.out(2.2)" }, ${r(s)});${out}`;
}).join("\n");
const pillsComp = `<template>
  <style>
    #root { position: absolute; inset: 0; pointer-events: none; }
    /* pills: Montserrat 800, 35px */
    .pw { position: absolute; left: 0; width: ${W}px; text-align: center; }
    .pill { display: inline-flex; align-items: center; gap: 12px; font-family: "Montserrat", sans-serif; font-weight: 800; font-size: 35px;
      line-height: 1.15; letter-spacing: .01em; padding: 12px 30px 14px; border-radius: 999px; border: 4px solid #000;
      box-shadow: 0 7px 0 rgba(0,0,0,.45); white-space: nowrap; }
    .pill i { display: inline-block; width: 44px; height: 44px; }
    .pill i svg { width: 44px; height: 44px; display: block; }
    .pill.w { background: #fff; color: #111; }
    .pill.y { background: #ffe600; color: #111; }
    .pill.g { background: #39ff14; color: #000; }
  </style>
  <div id="root" data-composition-id="g-pills" data-width="${W}" data-height="${H}">
${pillHtml}
  </div>
  <script>
    const tl = gsap.timeline({ paused: true });
${pillJs}
    window.__timelines["g-pills"] = tl;
  </script>
</template>
`;
fs.mkdirSync("compositions", { recursive: true });
fs.writeFileSync("compositions/g-pills.html", pillsComp);
console.log(`index.html: ${pills.length} pills, ${sfx.length} sfx`);
