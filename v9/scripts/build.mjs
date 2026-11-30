// v9: the finished edit from Drive, untouched (picture + its own audio at 100 %),
// with only a headline hook, feature pills and synthesised sound effects on top.
// Run: node scripts/build.mjs
import fs from "node:fs";

const W = 1080, H = 1920, FPS = 60;
const DURATION = 42.7;            // source length 42.701 s

// Pills (35px), each timed to the line of the voice-over it names. [id, start, end, text, style, icon]
// style: "w" white, "y" yellow (offer), "g" green; icon: check | spring | stairs | leaf | bag | none
export const pills = [
  ["p01", 5.95, 7.32, "Pakai knee support ni", "w", "check"],
  ["p02", 7.70, 9.22, "Bukan sekadar compression", "w", "check"],
  ["p03", 11.20, 12.32, "Spring sokongan kiri & kanan", "g", "spring"],
  ["p04", 12.96, 13.72, "Spring fleksibel", "g", "spring"],
  ["p05", 15.60, 16.58, "Kembali ke bentuk asal", "w", "check"],
  ["p06", 17.20, 18.58, "Bantu pergerakan lutut", "w", "check"],
  ["p07", 19.66, 20.40, "Naik tangga", "w", "stairs"],
  ["p08", 21.06, 22.00, "Lutut rasa lebih ringan", "g", "check"],
  ["p09", 22.94, 24.50, "Sejuk & breathable", "g", "leaf"],
  ["p10", 25.78, 27.02, "Selesa pagi sampai petang", "w", "check"],
  ["p11", 27.74, 29.36, "Kerja ✓", "w", "none"],
  ["p12", 28.70, 29.36, "Sukan ✓", "w", "none"],
  ["p13", 31.04, 31.94, "Ikut sizing chart", "w", "check"],
  ["p14", 33.88, 36.92, "Komen berat badan", "w", "none"],
  ["p15", 35.36, 36.92, "Kami cadangkan saiz", "g", "check"],
  ["p16", 37.62, 39.52, "Harga tengah murah!", "y", "none"],
  ["p17", 40.06, DURATION, "Tekan beg kuning ↓", "y", "bag"],
  ["p18", 40.62, DURATION, "Check out sekarang", "g", "none"],
];

// Sound effects (synthesised, ../scripts/synth_sfx.py), kept under the voice.
const W_A = "whoosh-a", W_B = "whoosh-b";
const sfx = [
  ["impact", 0.02, 0.18], ["zap", 4.50, 0.12],
  // whooshes on the source's own cuts (scene detection: 9.25 11.76 13.86 17.30 20.10 24.35 29.30 37.22)
  [W_A, 9.05, 0.11], [W_B, 11.56, 0.11], [W_A, 13.66, 0.11], [W_B, 17.10, 0.11], [W_A, 19.90, 0.11], [W_B, 24.15, 0.11], [W_A, 29.10, 0.11], [W_B, 37.02, 0.11],
  ["ding", 13.00, 0.09], ["ding", 15.64, 0.09], ["cha-ching", 37.66, 0.15], ["impact", 40.62, 0.14],
];
const sfxLen = { "whoosh-a": 0.42, "whoosh-b": 0.36, pop: 0.12, ding: 1.1, impact: 0.7, "cha-ching": 1.0, riser: 1.2, zap: 0.22 };
// each pill holds at least 1.4 s (reading time), but leaves before the next pill in its slot arrives
const PAIR = new Set(["p12", "p15", "p18"]);
const main = pills.filter((p) => !PAIR.has(p[0]));
for (let i = 0; i < main.length; i++) {
  const nx = main[i + 1];
  const want = Math.max(main[i][2], main[i][1] + 1.4);
  main[i][2] = nx ? Math.min(want, nx[1] - 0.08) : main[i][2];
}
for (const p of pills) if (PAIR.has(p[0])) { const lead = pills[pills.indexOf(p) - 1]; p[2] = lead[2]; }
// a soft pop as each pill lands (skipped where another effect already hits within 0.15 s)
for (const p of pills) if (!sfx.some(([, t]) => Math.abs(t - p[1]) < 0.15)) sfx.push(["pop", p[1], 0.14]);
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
    <title>Knee Support Elastic — v9 (hook + pills + SFX)</title>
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
        data-start="0" data-duration="5.3" data-track-index="2" data-track-kind="graphics" data-width="${W}" data-height="${H}"></div>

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
const ROW = { p11: { top: 320, dx: -150 }, p12: { top: 320, dx: 150 }, p14: { top: 320 }, p15: { top: 410 }, p17: { top: 320 }, p18: { top: 410 } };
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
