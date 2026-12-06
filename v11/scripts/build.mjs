// v11 (Format C — finished edit, overlay only): headline hook + infographics / pills.
// Picture and audio of the source are untouched. No SFX, no captions, no new cuts.
// Sizes: hook chip 30px, headline 75px (2 lines: neon green / white, 6px black stroke), sub-headline 40px
// on a slanted block, pills 30px Montserrat 900 at y = 480 (stacked 552 / 624). Colours: knee-support palette.
// Run: node scripts/build.mjs
import fs from "node:fs";

const W = 1080, H = 1920, FPS = 60;
const DURATION = 31.32;           // source length 31.322 s
const r = (n) => +n.toFixed(3);

// ── Pills (scenes without an infographic). [id, start, end, row(0/1/2), text, colour]
// A pill appears on the word it names and leaves when the next sentence starts.
// colour: g = benefit ✓, y = time / price / CTA, x = red ✗ / rugi, w = support
const pills = [
  ["p01", 7.64, 9.42, 0, "Lipat pun boleh", "w"],
  ["p02", 8.80, 9.42, 1, "✓ Fleksibel je", "g"],
  ["p03", 10.46, 13.46, 0, "✓ Boost pergerakan", "g"],
  ["p04", 12.10, 13.46, 1, "Naik turun tangga", "w"],
  ["p05", 14.24, 16.64, 0, "Bahagian lutut", "w"],
  ["p06", 15.46, 16.64, 1, "✓ Cushion silikon lembut", "g"],
  ["p07", 17.38, 19.82, 0, "Bila melutut", "w"],
  ["p08", 17.92, 19.82, 1, "✓ Kurang impak pada sendi", "g"],
  ["p09", 20.66, 22.94, 0, "✓ Untuk sukan", "g"],
  ["p10", 22.34, 22.94, 1, "✓ Untuk harian", "g"],
  ["p11", 28.40, DURATION, 0, "Check out di beg kuning", "y"],
];
const ROWY = [480, 552, 624];
// each pill stays at least 1.2 s when the sentence allows it (keeps the "leave when the next sentence starts" rule)
const pillHtml = pills.map(([id, s, e, row, text, c]) => `    <div id="${id}" class="pw clip" data-start="${r(s)}" data-duration="${r(e - s)}" style="top:${ROWY[row]}px"><span id="${id}i" class="pill ${c}">${text}</span></div>`).join("\n");
const pillJs = pills.map(([id, s, e]) => {
  const out = e < DURATION - 0.01 ? `\n    tl.fromTo("#${id}i", { opacity: 1 }, { opacity: 0, duration: 0.12, ease: "power2.in", immediateRender: false }, ${r(e - 0.13)});` : "";
  return `    tl.fromTo("#${id}i", { opacity: 0, scale: 0.6, y: 18 }, { opacity: 1, scale: 1, y: 0, duration: 0.28, ease: "back.out(2)" }, ${r(s)});${out}`;
}).join("\n");
fs.mkdirSync("compositions", { recursive: true });
fs.writeFileSync("compositions/g-pills.html", `<template>
  <style>
    #root { position: absolute; inset: 0; pointer-events: none; }
    .pw { position: absolute; left: 0; width: ${W}px; text-align: center; }
    /* pills: Montserrat 900, 30px */
    .pill { display: inline-block; font-family: "Montserrat", sans-serif; font-weight: 900; font-size: 30px; line-height: 1.2;
      padding: 10px 26px 12px; border-radius: 999px; border: 4px solid #000; box-shadow: 0 6px 0 rgba(0,0,0,.45); white-space: nowrap; }
    .pill.w { background: #fff; color: #111; }
    .pill.g { background: #39ff14; color: #000; }
    .pill.y { background: #ffe600; color: #111; }
    .pill.x { background: #ff3b30; color: #fff; }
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
`);

const index = `<!doctype html>
<html lang="ms">
  <head>
    <meta charset="utf-8" />
    <title>Knee Support Elastic — v11 (Format C: hook + infografik/pills)</title>
    <script src="assets/vendor/gsap.min.js"></script>
    <style>
      html, body { margin: 0; background: #000; }
      #root { position: relative; width: ${W}px; height: ${H}px; overflow: hidden; background: #000; }
      #src { position: absolute; left: 0; top: 0; width: ${W}px; height: ${H}px; object-fit: cover; z-index: 1; }
      #g-hook, #g-info, #g-pills { z-index: 50; }
    </style>
  </head>
  <body>
    <div id="root" data-composition-id="main" data-start="0" data-duration="${DURATION}"
      data-width="${W}" data-height="${H}" data-fps="${FPS}">
      <!-- The finished edit, untouched: picture and its own audio (voice-over) at 100 % -->
      <video id="src" class="clip" src="assets/footage/source.mov" data-start="0" data-duration="${DURATION}" data-media-start="0"
        data-track-index="0" data-has-audio="true" data-volume="1" playsinline></video>
      <!-- Hook: chip + 2-line headline + sub-headline, until the first cut (3.65 s) -->
      <div id="g-hook" data-composition-id="g-hook" data-composition-src="compositions/g-hook.html"
        data-start="0" data-duration="3.64" data-track-index="2" data-track-kind="graphics" data-width="${W}" data-height="${H}"></div>
      <!-- Infographics on their scenes (no pills meanwhile) -->
      <div id="g-info" data-composition-id="g-info" data-composition-src="compositions/g-info.html"
        data-start="0" data-duration="${DURATION}" data-track-index="3" data-track-kind="graphics" data-width="${W}" data-height="${H}"></div>
      <!-- Pills -->
      <div id="g-pills" data-composition-id="g-pills" data-composition-src="compositions/g-pills.html"
        data-start="0" data-duration="${DURATION}" data-track-index="4" data-track-kind="graphics" data-width="${W}" data-height="${H}"></div>
    </div>
    <script>
      window.__timelines["main"] = gsap.timeline({ paused: true });
    </script>
  </body>
</html>
`;
fs.writeFileSync("index.html", index);
console.log(`index.html: ${pills.length} pills`);
