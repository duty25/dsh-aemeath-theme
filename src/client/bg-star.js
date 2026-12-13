"use strict";
// Procedural starlight night sky (background mode 'starlight').
// Layers, back to front: sky gradient, two gradient nebulae (no filter blur),
// orbit arcs of the simulated dome, neon moon, stars, a meteor, the horizon
// glow, a halftone dot band, small pixel hearts and a two-layer pixel city
// skyline generated as inline SVG for the current viewport width.
// Every colour reads the --ae-* palette variables, so the sky follows the
// colour presets and the light scheme. Animation only touches transform and
// opacity, and pauses while the page is hidden or the settings dialog is open.

const B = '#aemeath-bg';
const SL = B + '[data-mode="starlight"]';
const LIGHT = 'html[style*="color-scheme: light"] ' + SL;

function gauss(rgbVar, a) {
  const s = (k) => (a * k).toFixed(3);
  return 'radial-gradient(closest-side,rgba(var(' + rgbVar + '),' + s(1) + ') 0%,rgba(var(' + rgbVar + '),' + s(0.62) + ') 22%,rgba(var(' + rgbVar + '),' + s(0.24) + ') 48%,rgba(var(' + rgbVar + '),' + s(0.06) + ') 72%,transparent 100%)';
}

function buildCss() {
  return `
/* ---------- starlight procedural sky ---------- */
${B}{--ae-hz:170px;--ae-city-h:144px}
${B} .ae-sl{position:absolute;inset:0;display:none;contain:strict;overflow:hidden}
${SL} .ae-sl{display:block}
${SL} .ae-bg-img,${SL} .ae-bg-stars{display:none}
${B} .ae-sl-paint{left:0;top:0;width:100%;height:100%;display:block;image-rendering:pixelated}
${SL} .ae-bg-veil{background:rgba(var(--ae-plum-rgb),max(0,calc(var(--ae-bg-dim) - .45)))}
${SL} .ae-bg-scan{background:repeating-linear-gradient(0deg,rgba(255,255,255,.025) 0 1px,transparent 1px 4px);mix-blend-mode:normal;opacity:1;-webkit-mask-image:linear-gradient(180deg,#000,transparent 18%,transparent 82%,#000);mask-image:linear-gradient(180deg,#000,transparent 18%,transparent 82%,#000)}
${B} .ae-sl > *{position:absolute;pointer-events:none}
${B} .ae-sl-sky{inset:0;background:linear-gradient(180deg,color-mix(in srgb,var(--ae-plum2) 74%,var(--ae-violet)) 0%,color-mix(in srgb,var(--ae-violet) 52%,var(--ae-plum3)) 34%,color-mix(in srgb,var(--ae-pink) 46%,var(--ae-violet)) 68%,color-mix(in srgb,var(--ae-pink) 72%,var(--ae-gold)) calc(100% - 110px),color-mix(in srgb,var(--ae-gold) 76%,var(--ae-pink-soft)) 100%)}
${B} .ae-sl-bright{inset:0;opacity:calc(1.35 - var(--ae-bg-dim,.45));transition:opacity .6s}
${B} .ae-sl-bright > *{position:absolute}
${B} .ae-neb{width:360px;height:260px;transition:opacity 1.2s ease}
${B} .ae-neb.n1{left:calc(76% - 180px);top:calc(22% - 130px);background:${gauss('--ae-cyan-rgb', 0.16)};transform:scale(2.5)}
${B} .ae-neb.n2{left:calc(24% - 180px);top:calc(72% - 130px);background:${gauss('--ae-violet-rgb', 0.18)};transform:scale(2.7)}
${B} .ae-neb.n3{left:calc(60% - 180px);top:calc(58% - 130px);background:${gauss('--ae-pink-rgb', 0.1)};transform:scale(2.2,1.5)}
${B} .ae-sl-orbit{left:0;top:0;width:100%;height:58%;opacity:.07;color:var(--ae-pink-soft);overflow:visible}
${B} .ae-sl-moon{right:max(26px,10vw);top:max(96px,11vh);width:clamp(40px,4.4vw,62px);aspect-ratio:1;border-radius:50%;corner-shape:round;background:linear-gradient(180deg,var(--ae-gold) 0%,var(--ae-pink-soft) 42%,var(--ae-pink) 100%);-webkit-mask-image:linear-gradient(180deg,#000 0 54%,transparent 54% 60%,#000 60% 70%,transparent 70% 76%,#000 76% 84%,transparent 84% 91%,#000 91%);mask-image:linear-gradient(180deg,#000 0 54%,transparent 54% 60%,#000 60% 70%,transparent 70% 76%,#000 76% 84%,transparent 84% 91%,#000 91%);opacity:.82;transition:opacity 1.2s ease}
${B} .ae-sl-moonglow{right:calc(max(26px,10vw) - 60px);top:calc(max(96px,11vh) - 60px);width:calc(clamp(40px,4.4vw,62px) + 120px);aspect-ratio:1;background:${gauss('--ae-pink-rgb', 0.42)};transition:opacity 1.2s ease}
${B} .ae-sl-stars{inset:0}
${B} .ae-sl .ae-star{animation:none;opacity:var(--o,.6)}
${B} .ae-sl .ae-star:not(.ae-star-big){background:var(--c,#fff);box-shadow:0 0 4px var(--c,#fff)}
${B} .ae-sl .ae-star.ae-tw{animation:ae-twinkle var(--d,3s) steps(3) infinite;animation-delay:var(--dl,0s)}
${B} .ae-sl-meteor{left:62%;top:9%;width:130px;height:1px;background:linear-gradient(90deg,transparent,rgba(255,255,255,.12) 40%,#fff);border-radius:1px;opacity:0;transform-origin:100% 50%;animation:ae-sl-meteor 13s linear 4s infinite}
${B} .ae-sl-meteor::after{content:"";position:absolute;right:-1px;top:-1px;width:3px;height:3px;background:#fff;box-shadow:0 0 6px 1px rgba(var(--ae-cyan-rgb),.9)}
@keyframes ae-sl-meteor{0%,93%{opacity:0;transform:translate3d(0,0,0) rotate(160deg)}94.2%{opacity:1}100%{opacity:0;transform:translate3d(-300px,109px,0) rotate(160deg)}}
${B} .ae-sl-hz{left:0;right:0;bottom:0;height:calc(var(--ae-hz) + 120px);background:radial-gradient(ellipse 72% 100% at 58% 100%,rgba(var(--ae-pink-rgb),.32),rgba(var(--ae-pink-rgb),.12) 38%,transparent 70%),linear-gradient(0deg,rgba(var(--ae-pink-rgb),.1),transparent 70%);transition:opacity 1.2s ease}
${B} .ae-sl-dots{left:0;right:0;bottom:0;height:calc(var(--ae-hz) - 50px);background:radial-gradient(circle,rgba(var(--ae-pink-rgb),.2) .9px,transparent 1.3px) 0 0/4px 4px;-webkit-mask-image:linear-gradient(0deg,#000 18%,rgba(0,0,0,.35) 55%,transparent);mask-image:linear-gradient(0deg,#000 18%,rgba(0,0,0,.35) 55%,transparent);transition:opacity 1.2s ease}
${B} .ae-sl-hearts{left:0;right:0;bottom:0;height:calc(var(--ae-hz) + 90px);transition:opacity 1.2s ease}
${B} .ae-sl-heart{position:absolute;width:14px;height:12px;color:rgba(var(--ae-pink-rgb),.78);filter:drop-shadow(0 0 4px rgba(var(--ae-pink-rgb),.5));shape-rendering:crispEdges}
${B} .ae-sl-heart.cy{color:rgba(var(--ae-cyan-rgb),.8);filter:drop-shadow(0 0 4px rgba(var(--ae-cyan-rgb),.5))}
${B} .ae-sl-city{left:0;right:0;bottom:0;height:var(--ae-city-h);transition:opacity 1.2s ease}
${B}[data-stage="chat"] .ae-sl-city{opacity:.9}
${B} .ae-sl-city svg{position:absolute;left:0;bottom:0;display:block;shape-rendering:crispEdges}
${B} .ae-sl-city .far{opacity:.92;-webkit-mask-image:linear-gradient(180deg,#000 30%,rgba(0,0,0,.55));mask-image:linear-gradient(180deg,#000 30%,rgba(0,0,0,.55))}
${B} .ae-sl-city .far rect,${B} .ae-sl-city .far path{fill:color-mix(in srgb,color-mix(in srgb,var(--ae-violet) 60%,var(--ae-pink)) 52%,var(--ae-plum2))}
${B} .ae-sl-city .far .rim{fill:color-mix(in srgb,var(--ae-pink-soft) 62%,transparent)}
${B} .ae-sl-city .bd{fill:color-mix(in srgb,var(--ae-plum2) 84%,var(--ae-violet))}
${B} .ae-sl-dusk{inset:0;opacity:0;background:linear-gradient(180deg,rgba(var(--ae-plum-rgb),.3),rgba(var(--ae-plum-rgb),.36) 42%,rgba(var(--ae-plum-rgb),.22) 78%,rgba(var(--ae-plum-rgb),.06));transition:opacity 1.2s ease}
${B}[data-stage="chat"] .ae-sl-dusk{opacity:0}
/* let the painted sky through the app frame: the shell layer goes clear, the hero pane too; the chat pane keeps its glass tint */
html[data-ae-starlight][data-ae-skin] [class*="pI_x6G_frame"]{background-color:transparent !important}
/* phone layout: the centre column repeats the same .34 plum layer over the sky */
html[data-ae-starlight][data-ae-skin] [class*="pI_x6G_centerCol"]{background-color:transparent !important}
html[data-ae-starlight][data-ae-skin] [class*="wSkVaW_root"][data-phase="hero"]{background-color:transparent !important}
${B} .ae-sl-city .eg{fill:rgba(var(--ae-pink-rgb),.78)}
${B} .ae-sl-city .eg.c{fill:rgba(var(--ae-cyan-rgb),.66)}
${B} .ae-sl-city .rib{fill:none;stroke:rgba(var(--ae-cyan-rgb),.45);stroke-width:1;shape-rendering:geometricPrecision}
${B} .ae-sl-city .wn{fill:var(--ae-gold);opacity:.92}
${B} .ae-sl-city .wn.p{fill:var(--ae-pink-soft)}
${B} .ae-sl-city .wn.c{fill:var(--ae-cyan)}
${B} .ae-sl-city .tip{fill:var(--ae-pink);animation:ae-sl-blink 2.4s steps(2) infinite}
${B} .ae-sl-city .wf1{animation:ae-sl-win 7s steps(2) infinite}
${B} .ae-sl-city .wf2{animation:ae-sl-win 11s steps(2) -3s infinite}
${B} .ae-sl-city .wf3{animation:ae-sl-win 17s steps(2) -8s infinite}
@keyframes ae-sl-win{0%,100%{opacity:.92}50%{opacity:.12}}
@keyframes ae-sl-blink{0%,100%{opacity:1}50%{opacity:.25}}
/* full motion: drifting nebulae and floating hearts */
${B}[data-motion="full"] .ae-neb.n1{will-change:transform;animation:ae-sl-drift1 84s ease-in-out infinite alternate}
${B}[data-motion="full"] .ae-neb.n2{will-change:transform;animation:ae-sl-drift2 96s ease-in-out infinite alternate}
${B}[data-motion="full"] .ae-sl-heart{animation:ae-sl-float 7s ease-in-out infinite alternate;animation-delay:var(--dl,0s)}
@keyframes ae-sl-drift1{from{transform:translate3d(0,0,0) scale(2.5)}to{transform:translate3d(-70px,36px,0) scale(2.8)}}
@keyframes ae-sl-drift2{from{transform:translate3d(0,0,0) scale(2.7)}to{transform:translate3d(80px,-30px,0) scale(2.4)}}
@keyframes ae-sl-float{from{transform:translate3d(0,0,0)}to{transform:translate3d(0,-14px,0)}}
${B}[data-motion="static"] .ae-sl *,${B}[data-motion="static"] .ae-sl *::after{animation:none !important}
${B}[data-motion="static"] .ae-sl-meteor{display:none}
${B}[data-paused] .ae-sl *,${B}[data-paused] .ae-sl *::after{animation-play-state:paused !important}
@media (prefers-reduced-motion:reduce){${B} .ae-sl *,${B} .ae-sl *::after{animation:none !important}${B} .ae-sl-meteor{display:none}}
/* conversation stage: calmer sky behind the reading column */
${B}[data-stage="chat"] .ae-neb{opacity:.55}
${B}[data-stage="chat"] .ae-sl-hz,${B}[data-stage="chat"] .ae-sl-dots{opacity:.6}
${B}[data-stage="chat"] .ae-sl-hearts{opacity:0}
${B}[data-stage="chat"] .ae-sl-moon{opacity:.38}
${B}[data-stage="chat"] .ae-sl-moonglow{opacity:.3}
@media (max-width:760px){${B}[data-stage="chat"] .ae-sl-moon,${B}[data-stage="chat"] .ae-sl-moonglow{opacity:.14}}
@media (max-width:760px){${B}{--ae-hz:200px;--ae-city-h:104px}${B} .ae-neb.n2{left:calc(10% - 180px);top:calc(58% - 130px)}${B} .ae-sl-meteor{width:96px}${B} .ae-sl-city .wf1,${B} .ae-sl-city .wf2,${B} .ae-sl-city .wf3,${B} .ae-sl-city .tip{animation:none !important}}
/* light scheme: dawn */
${LIGHT} .ae-sl-sky{background:linear-gradient(180deg,#e7e4fb 0%,#f7eef9 48%,color-mix(in srgb,var(--ae-pink-soft) 45%,#fff) calc(100% - 90px),#ffe7d1 100%)}
${LIGHT} .ae-sl-stars,${LIGHT} .ae-sl-meteor{display:none}
${LIGHT} .ae-neb.n1{background:${gauss('--ae-cyan-rgb', 0.2)}}
${LIGHT} .ae-neb.n2{background:${gauss('--ae-pink-rgb', 0.16)}}
${LIGHT} .ae-sl-orbit{color:var(--ae-violet);opacity:.1}
${LIGHT} .ae-sl-moon{opacity:.55}
${LIGHT} .ae-sl-hz{background:radial-gradient(ellipse 72% 100% at 58% 100%,rgba(255,196,150,.38),rgba(var(--ae-pink-rgb),.12) 45%,transparent 74%)}
${LIGHT} .ae-sl-dots{background:radial-gradient(circle,rgba(var(--ae-pink-rgb),.22) .9px,transparent 1.3px) 0 0/4px 4px}
${LIGHT} .ae-sl-city .far rect,${LIGHT} .ae-sl-city .far path{fill:#d4c8eb}
${LIGHT} .ae-sl-city .far{opacity:.55}
${LIGHT} .ae-sl-city .bd{fill:#b9a7db}
${LIGHT} .ae-sl-city .eg,${LIGHT} .ae-sl-city .eg.c{fill:rgba(255,255,255,.78)}
${LIGHT} .ae-sl-city .wn{opacity:.5}
${LIGHT} .ae-sl-dusk{background:linear-gradient(180deg,rgba(255,248,252,.32),rgba(255,248,252,.38) 45%,rgba(255,248,252,.18))}
${LIGHT} .ae-bg-veil{background:rgba(255,244,250,max(0,calc(var(--ae-bg-dim) - .45)))}
` + chromeCss();
}

/* Starlight chrome: the conversation header, composer and sidebar become sky glass
   that lets the painted sky through, so pages and the drawer share one continuous tone. */
function chromeCss() {
  const S = 'html[data-ae-starlight][data-aemeath][data-ae-skin][data-ae-chrome]:not([style*="color-scheme: light"])';
  const X = ':not(#ae-x)';
  const HD = S + ':not([data-ae-header-style="classic"]) [data-phase] header';
  const ICON = ':is([data-mobile-nav="toggle"],[data-mobile-nav="files"],button[aria-label="更多操作"],button[class*="_moreButton"],button[data-sidebar-right-expand])';
  const CHIP = ':is(.dsh-ling-btn,[class*="SVAs4q_label"])';
  const CYCHIP = ':is(button[class*="QsffPG_trigger"],button[class*="ZKlsPq_trigger"])';
  const CARD = S + ' [data-composer-card]';
  const DOCK = S + ' [data-composer-card] ~ [class$="_dock"]';
  const SB = 'html[data-ae-starlight][data-aemeath][data-ae-skin][data-ae-sb="starlight"]:not([style*="color-scheme: light"]) [class*="hHd-Xa_root"]:not([class*="hHd-Xa_collapsed"]):not(#ae-sb)';
  const PANE = 'html[data-ae-starlight][data-ae-skin]:not([style*="color-scheme: light"]) [class*="wSkVaW_root"]:not([data-phase="hero"])';
  return `
/* conversation pane: a light dusk tint, a little deeper behind the reading column */
${PANE}{background:linear-gradient(180deg,rgba(var(--ae-plum-rgb),.14),rgba(var(--ae-plum-rgb),.3) 20%,rgba(var(--ae-plum-rgb),.3) 70%,rgba(var(--ae-plum-rgb),.1)) !important}
/* header: tinted sky glass that fades out at the bottom instead of a hard dark band */
${HD}${X}{isolation:isolate !important;background:none !important;-webkit-backdrop-filter:none !important;backdrop-filter:none !important;box-shadow:none !important}
${HD}${X}::before{content:"";position:absolute;left:0;right:0;top:0;bottom:-20px;z-index:-1;pointer-events:none;
  background:radial-gradient(60% 120% at 10% -30%,rgba(var(--ae-pink-rgb),.22),transparent 66%),radial-gradient(55% 110% at 92% -25%,rgba(var(--ae-cyan-rgb),.16),transparent 64%),linear-gradient(180deg,rgba(var(--ae-plum-rgb),.62) 0%,rgba(var(--ae-plum2-rgb),.42) 68%,rgba(var(--ae-plum2-rgb),0) 100%);
  -webkit-backdrop-filter:blur(14px) saturate(1.2);backdrop-filter:blur(14px) saturate(1.2);
  -webkit-mask-image:linear-gradient(180deg,#000 68%,transparent);mask-image:linear-gradient(180deg,#000 68%,transparent)}
${HD}${X}::after{opacity:.5}
${HD} ${ICON}${X}{color:#fff3fa !important;
  background:linear-gradient(180deg,rgba(255,255,255,.17),rgba(255,255,255,.05) 55%,rgba(var(--ae-violet-rgb),.14)) !important;
  box-shadow:inset 0 0 0 1px rgba(255,255,255,.2),inset 0 1px 0 rgba(255,255,255,.32),0 6px 16px -8px rgba(var(--ae-plum-rgb),.9) !important}
${HD} ${CHIP}${X}{color:#fff4fb !important;
  background:linear-gradient(135deg,rgba(var(--ae-pink-rgb),.28),rgba(255,255,255,.07) 55%,rgba(var(--ae-violet-rgb),.18)) !important;
  box-shadow:inset 0 0 0 1px rgba(255,255,255,.2),inset 0 1px 0 rgba(255,255,255,.28),0 6px 16px -8px rgba(var(--ae-pink-rgb),.55) !important}
${HD} ${CYCHIP}${X}{
  background:linear-gradient(135deg,rgba(var(--ae-cyan-rgb),.22),rgba(255,255,255,.07) 55%,rgba(var(--ae-violet-rgb),.16)) !important;
  box-shadow:inset 0 0 0 1px rgba(var(--ae-cyan-rgb),.36),inset 0 1px 0 rgba(255,255,255,.26),0 6px 16px -8px rgba(var(--ae-cyan-rgb),.45) !important}
${HD} [class*="_viewTabs"]${X}{background:rgba(255,255,255,.08) !important;box-shadow:inset 0 0 0 1px rgba(255,255,255,.17),inset 0 1px 0 rgba(255,255,255,.2) !important}
${HD} [class*="_viewTabs"] button:not([class*="tabActive"])${X}{color:rgba(255,240,250,.78) !important}
${HD} button[aria-label="更多会话视图"]${X}{background:rgba(255,255,255,.08) !important;box-shadow:inset 0 0 0 1px rgba(255,255,255,.17) !important}
/* composer: dusk scrim instead of a near-black band, lighter glass card and dock */
${S} [data-phase]:not([data-phase="hero"]) [data-composer-seat]${X}{
  background:linear-gradient(180deg,rgba(var(--ae-plum2-rgb),0) 0,rgba(var(--ae-plum2-rgb),.34) 28px,rgba(var(--ae-plum-rgb),.56) 100%) !important;
  -webkit-backdrop-filter:none !important;backdrop-filter:none !important}
${CARD}${X}{
  -webkit-backdrop-filter:blur(18px) saturate(1.02) !important;backdrop-filter:blur(18px) saturate(1.02) !important;
  background:radial-gradient(110% 80% at 6% 0%,rgba(var(--ae-pink-rgb),.22),transparent 58%),radial-gradient(90% 70% at 98% 100%,rgba(var(--ae-cyan-rgb),.13),transparent 60%),linear-gradient(180deg,rgba(var(--ae-violet-rgb),.22) 0%,rgba(var(--ae-plum2-rgb),.64) 46%,rgba(var(--ae-plum-rgb),.74) 100%) !important;
  box-shadow:inset 0 0 0 1px rgba(255,255,255,.12),inset 0 1px 0 rgba(255,255,255,.3),0 0 0 1px rgba(var(--ae-pink-rgb),.36),0 16px 36px -18px rgba(var(--ae-pink-rgb),.55),0 22px 44px -26px rgba(0,0,0,.7) !important}
${DOCK}${X}{
  background:linear-gradient(180deg,rgba(255,255,255,.09),rgba(var(--ae-plum2-rgb),.48)) !important;
  box-shadow:inset 0 0 0 1px rgba(255,255,255,.14),inset 0 1px 0 rgba(255,255,255,.2),0 10px 24px -16px rgba(0,0,0,.6) !important}
${DOCK} :is(button[class*="_pill"],.dsh-subscription-usage-pill)${X}:not(:hover):not([aria-expanded="true"]){background:transparent !important;box-shadow:none !important}
${DOCK} button[class*="JObwrW_trigger"]:not([data-ae-level])${X}{background:linear-gradient(90deg,rgba(var(--ae-pink-rgb),.26),rgba(var(--ae-violet-rgb),.18)) !important;box-shadow:inset 0 0 0 1px rgba(var(--ae-pink-rgb),.44) !important}
${S} [data-mobile-nav="composer-toggle"]${X}{
  background:linear-gradient(180deg,rgba(255,255,255,.13),rgba(var(--ae-plum2-rgb),.46)) !important;
  box-shadow:inset 0 0 0 1px rgba(255,255,255,.17),inset 0 1px 0 rgba(255,255,255,.22),0 6px 16px -10px rgba(0,0,0,.6) !important}
/* the mobile pager's horizontal scrollbar showed as a magenta strip along the bottom edge */
html[data-aemeath][data-ae-skin] [data-mobile-nav="frame"]{scrollbar-width:none !important}
html[data-aemeath][data-ae-skin] [data-mobile-nav="frame"]::-webkit-scrollbar{display:none !important;height:0 !important}
/* sidebar: same glass density as the conversation pane, calmer saturation, soft edge */
${SB}{background:radial-gradient(120% 30% at 0% 0%,rgba(var(--ae-pink-rgb),.14),transparent 64%),radial-gradient(110% 26% at 100% 100%,rgba(var(--ae-cyan-rgb),.08),transparent 62%),linear-gradient(180deg,rgba(var(--ae-plum2-rgb),.4),rgba(var(--ae-plum-rgb),.34)) !important;
  box-shadow:inset -1px 0 0 rgba(255,255,255,.1),inset 1px 0 0 rgba(255,255,255,.03),10px 0 28px -16px rgba(var(--ae-plum-rgb),.75) !important}
${SB}::before{-webkit-backdrop-filter:blur(16px) saturate(1.2) !important;backdrop-filter:blur(16px) saturate(1.2) !important}
`;
}

const HEART = '<svg viewBox="0 0 7 6" aria-hidden="true"><path fill="currentColor" d="M1 0h2v1H1zM4 0h2v1H4zM0 1h7v2H0zM1 3h5v1H1zM2 4h3v1H2zM3 5h1v1H3z"/></svg>';
const ORBIT = '<svg viewBox="0 0 1000 600" preserveAspectRatio="none" aria-hidden="true"><path d="M-80 520 Q 500 -140 1080 360" fill="none" stroke="currentColor" stroke-width="1" vector-effect="non-scaling-stroke"/><path d="M-60 300 Q 420 40 1060 170" fill="none" stroke="currentColor" stroke-width="1" stroke-dasharray="2 7" vector-effect="non-scaling-stroke"/></svg>';

function rng(seed) {
  let s = seed % 2147483647; if (s <= 0) s += 2147483646;
  return () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
}
const r4 = (v) => Math.max(4, Math.round(v / 4) * 4);
const smooth = (u) => { const t = Math.max(0, Math.min(1, u)); return t * t * (3 - 2 * t); };

/** Two-layer skyline SVG markup for width W, deep valley around cx. */
function cityMarkup(W, H, cx, mobile) {
  const rnd = rng(20251204 + (mobile ? 7 : 0));
  const half = Math.max(160, Math.max(cx, W - cx));
  const shape = (x) => smooth(Math.abs(x - cx) / half);
  const k = mobile ? 0.78 : 1;
  const R = Math.round;
  const rect = (cls, x, y, w, h) => '<rect' + (cls ? ' class="' + cls + '"' : '') + ' x="' + R(x) + '" y="' + R(y) + '" width="' + R(w) + '" height="' + R(h) + '"/>';
  // landmarks first, so ordinary blocks can leave room for them
  const tx = R((mobile ? cx + (W - cx) * 0.72 : cx - half * 0.56) / 4) * 4;
  const th = R((mobile ? 84 : 124) * (H / 144));
  const dr = mobile ? 18 : 32;
  let dx = R((mobile ? Math.min(cx * 0.32, 70) : cx + half * 0.5) / 4) * 4;
  dx = Math.max(dr + 12, Math.min(W - dr - 12, dx));
  const keepOut = (x0, x1) => (x1 > tx - 10 && x0 < tx + 10) || (x1 > dx - dr - 6 && x0 < dx + dr + 6);
  let far = '';
  for (let x = 0; x < W;) {
    const w = r4(16 + rnd() * 40);
    const h = r4((40 + shape(x + w / 2) * 66 + rnd() * 20) * k);
    far += rect('', x, H - h, w, h) + rect('rim', x, H - h, w, 1);
    if (rnd() < 0.18) far += rect('', x + Math.floor(w / 8) * 4, H - h - 8, 2, 8);
    x += w + (rnd() < 0.3 ? 4 : 0);
  }
  let near = '', edges = '', wins = '';
  let n = 0;
  for (let x = -4; x < W;) {
    const w = r4(12 + rnd() * 24);
    const spike = ++n % 5 === 0 && rnd() < 0.8;
    let h = r4((24 + shape(x + w / 2) * 60 + rnd() * 18 + (spike ? 20 + rnd() * 12 : 0)) * k);
    const gap = rnd() < 0.2 ? (rnd() < 0.5 ? 4 : 8) : 0;
    if (keepOut(x, x + w)) h = Math.min(h, r4(26 * k));
    const y = H - h;
    near += rect('bd', x, y, w, h);
    edges += rect('eg' + (rnd() < 0.3 ? ' c' : ''), x, y, w, 2);
    if (h >= 48 && rnd() < 0.35) {
      const left = rnd() < 0.5;
      edges += rect('eg' + (rnd() < 0.5 ? ' c' : ''), left ? x : x + w - 1, y + 2, 1, 14 + R(rnd() * 12));
    }
    if (h >= 32 && rnd() < 0.7) {
      let lit = 0;
      const cap = 2 + Math.floor(rnd() * 3);
      for (let wy = y + 7; wy < H - 6 && lit < cap; wy += 7) {
        for (let wx = x + 4; wx < x + w - 4 && lit < cap; wx += 6) {
          if (rnd() > 0.075) continue;
          const tone = rnd();
          const flick = rnd() < 0.3 ? ' wf' + (1 + Math.floor(rnd() * 3)) : '';
          wins += rect('wn' + (tone < 0.18 ? ' p' : tone < 0.3 ? ' c' : '') + flick, wx, wy, 2, 3);
          lit++;
        }
      }
    }
    x += w + gap;
  }
  // observation tower (Startorch spire)
  let tower = '';
  if (tx > 8 && tx < W - 8) {
    const a = R(th * 0.42), b = R(th * 0.78);
    tower += rect('bd', tx - 6, H - a, 12, a) + rect('bd', tx - 4, H - b, 8, b - a + 1) + rect('bd', tx - 2, H - th, 4, th - b + 1);
    tower += rect('eg c', tx - 4, H - b, 8, 2) + rect('eg', tx - 6, H - a, 12, 2) + rect('eg c', tx + 3, H - b + 2, 1, 18);
    tower += rect('bd', tx, H - th - 10, 1, 10) + rect('tip', tx - 1, H - th - 13, 3, 3);
  }
  // dome skeleton
  let dome = '';
  const by = H - (mobile ? 24 : 40);
  dome += rect('bd', dx - dr - 4, by, 2 * dr + 8, H - by);
  dome += '<path class="bd" d="M' + (dx - dr) + ' ' + by + 'A' + dr + ' ' + dr + ' 0 0 1 ' + (dx + dr) + ' ' + by + 'Z"/>';
  dome += '<path class="rib" d="M' + (dx - dr) + ' ' + by + 'A' + dr + ' ' + dr + ' 0 0 1 ' + (dx + dr) + ' ' + by + 'M' + dx + ' ' + (by - dr) + 'V' + by + 'M' + (dx - dr * 0.55) + ' ' + by + 'A' + (dr * 0.55) + ' ' + dr + ' 0 0 1 ' + (dx + dr * 0.55) + ' ' + by + 'M' + (dx - dr * 0.92) + ' ' + (by - dr * 0.4) + 'H' + (dx + dr * 0.92) + '"/>';
  dome += rect('eg c', dx - dr - 4, by, 2 * dr + 8, 2);
  const svg = (cls, body) => '<svg class="' + cls + '" width="' + W + '" height="' + H + '" viewBox="0 0 ' + W + ' ' + H + '" aria-hidden="true">' + body + '</svg>';
  return svg('far', far) + svg('near', near + edges + wins + tower + dome);
}

function starMarkup(W, H) {
  const rnd = rng(7);
  const n = Math.max(26, Math.min(64, Math.round((W * H) / 21000)));
  const palette = (t) => t < 0.6 ? '#f5f2ff' : t < 0.8 ? 'var(--ae-pink-soft)' : t < 0.95 ? 'var(--ae-cyan)' : 'var(--ae-gold)';
  let out = '';
  for (let i = 0; i < n; i++) {
    const band = rnd();
    const top = band < 0.7 ? rnd() * 48 : band < 0.95 ? 48 + rnd() * 24 : 72 + rnd() * 6;
    const big = i % 7 === 3;
    const tw = big || rnd() < 0.42;
    const c = palette(rnd());
    out += '<i class="ae-star' + (big ? ' ae-star-big' : '') + (tw ? ' ae-tw' : '') + '" style="left:' + (rnd() * 100).toFixed(2) + '%;top:' + top.toFixed(2) + '%;--c:' + c + ';--o:' + (0.25 + rnd() * 0.5).toFixed(2) + ';--d:' + (2.5 + rnd() * 4).toFixed(1) + 's;--dl:' + (-rnd() * 6).toFixed(1) + 's"></i>';
  }
  return out;
}

function heartMarkup(W, cx, mobile) {
  const spots = mobile
    ? [[0.07, 70, 0], [0.9, 110, 1]]
    : [[0.04, 64, 0], [0.13, 118, 0], [0.86, 86, 1], [0.95, 140, 0], [0.22, 34, 0]];
  return spots.map(([fx, b, cy], i) => {
    const x = Math.round(fx * W);
    if (!mobile && Math.abs(x - cx) < W * 0.22) return '';
    return '<span class="ae-sl-heart' + (cy ? ' cy' : '') + '" style="left:' + x + 'px;bottom:calc(var(--ae-city-h) + ' + (b - 40) + 'px);--dl:' + (-i * 1.7).toFixed(1) + 's">' + HEART + '</span>';
  }).join('');
}

/* ---------- painted sky (one static pixel canvas, redrawn only on resize / palette / scheme change) ---------- */
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
function hex2rgb(v) {
  let h = String(v || '').trim();
  if (h[0] !== '#') return null;
  h = h.slice(1);
  if (h.length === 3) h = h.split('').map((c) => c + c).join('');
  const n = parseInt(h.slice(0, 6), 16);
  return Number.isFinite(n) ? [(n >> 16) & 255, (n >> 8) & 255, n & 255] : null;
}
const mixc = (a, b, t) => [0, 1, 2].map((i) => Math.round(a[i] + (b[i] - a[i]) * t));
const mul = (a, k) => a.map((v) => Math.max(0, Math.min(255, Math.round(v * k))));
const rgbaStr = (c, a) => 'rgba(' + c[0] + ',' + c[1] + ',' + c[2] + ',' + a + ')';
const WHITE = [255, 255, 255];

function readPalette() {
  const root = document.documentElement;
  const cs = getComputedStyle(root);
  const g = (k, d) => hex2rgb(root.style.getPropertyValue(k)) || hex2rgb(cs.getPropertyValue(k)) || hex2rgb(d);
  return {
    pink: g('--ae-pink', '#ff69b7'), soft: g('--ae-pink-soft', '#ffb3da'), cyan: g('--ae-cyan', '#77e8ff'),
    violet: g('--ae-violet', '#8e72ff'), gold: g('--ae-gold', '#ffd76a'),
    plum: g('--ae-plum', '#0d091b'), plum2: g('--ae-plum2', '#1a1934'), plum3: g('--ae-plum3', '#28234a'),
  };
}
const isLight = () => /color-scheme:\s*light/.test(document.documentElement.getAttribute('style') || '');

function paintSky(cv, W, H, cityH, mobile) {
  const S = 2;
  const w = Math.ceil(W / S), h = Math.ceil(H / S);
  if (!cv || w < 8 || h < 8) return false;
  // Paint on a CPU-backed scratch canvas (the pixel pass reads it back), then hand
  // the finished frame to the visible canvas in one draw.
  const work = document.createElement('canvas');
  work.width = w; work.height = h;
  const ctx = work.getContext('2d', { willReadFrequently: true });
  if (!ctx) return false;
  const P = readPalette();
  const light = isLight();
  const rnd = rng(9173 + w * 31 + h);
  const gauss = () => (rnd() + rnd() + rnd() - 1.5) / 1.5;
  const cityTop = h - Math.round(cityH / S);

  // 1. sky: stops are placed relative to the skyline, so the afterglow sits just above the city
  const g = ctx.createLinearGradient(0, 0, 0, h);
  const at = (px) => Math.max(0, Math.min(1, px / h));
  const glowH = Math.round((mobile ? 170 : 220) / S);
  if (light) {
    g.addColorStop(0, rgbaStr(mixc(P.violet, WHITE, 0.72), 1));
    g.addColorStop(at(cityTop * 0.45), rgbaStr(mixc(P.soft, WHITE, 0.6), 1));
    g.addColorStop(at(cityTop - glowH), rgbaStr(mixc(P.pink, WHITE, 0.56), 1));
    g.addColorStop(at(cityTop), rgbaStr(mixc(P.gold, WHITE, 0.4), 1));
    g.addColorStop(1, rgbaStr(mixc(P.gold, WHITE, 0.6), 1));
  } else {
    g.addColorStop(0, rgbaStr(mul(mixc(mixc(P.plum2, P.violet, 0.28), P.cyan, 0.1), 0.88), 1));
    g.addColorStop(at(Math.min(cityTop * 0.18, cityTop - glowH - 170)), rgbaStr(mul(mixc(mixc(P.plum3, P.violet, 0.5), P.cyan, 0.13), 0.86), 1));
    g.addColorStop(at(Math.min(cityTop * 0.4, cityTop - glowH - 120)), rgbaStr(mul(mixc(P.violet, P.plum3, 0.35), 0.8), 1));
    g.addColorStop(at(Math.min(cityTop * 0.7, cityTop - glowH - 50)), rgbaStr(mul(mixc(P.violet, P.pink, 0.5), 0.8), 1));
    g.addColorStop(at(cityTop - glowH), rgbaStr(mul(mixc(P.pink, P.violet, 0.12), 0.97), 1));
    g.addColorStop(at(cityTop - glowH * 0.35), rgbaStr(mixc(P.pink, P.gold, 0.3), 1));
    g.addColorStop(at(cityTop), rgbaStr(mixc(P.gold, P.soft, 0.3), 1));
    g.addColorStop(1, rgbaStr(mixc(P.gold, P.soft, 0.3), 1));
  }
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);

  // 2. milky way: a diagonal band of light, dust lanes and star dust
  const y0 = h * (mobile ? 0.5 : 0.64), y1 = h * 0.03;
  const ang = Math.atan2(y1 - y0, w);
  const L = Math.hypot(w, y0 - y1);
  const nx = -Math.sin(ang), ny = Math.cos(ang);
  const along = (t) => [t * w, y0 + (y1 - y0) * t];
  const blob = (x, y, rx, ry, c, a) => {
    ctx.save();
    ctx.translate(x, y); ctx.rotate(ang); ctx.scale(1, ry / rx);
    const gr = ctx.createRadialGradient(0, 0, 0, 0, 0, rx);
    gr.addColorStop(0, rgbaStr(c, a)); gr.addColorStop(0.42, rgbaStr(c, a * 0.45)); gr.addColorStop(1, rgbaStr(c, 0));
    ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(0, 0, rx, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  };
  const mid = along(0.5);
  if (!light) {
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    blob(mid[0], mid[1], L * 0.62, L * 0.1, P.violet, 0.2);
    blob(mid[0], mid[1], L * 0.5, L * 0.045, P.soft, 0.16);
    const tones = [P.pink, P.cyan, P.violet, P.soft, P.cyan, P.gold];
    for (let i = 0; i < 14; i++) {
      const t = 0.08 + rnd() * 0.84, p = along(t), o = gauss() * L * 0.025;
      blob(p[0] + nx * o, p[1] + ny * o, L * (0.06 + rnd() * 0.09), L * (0.018 + rnd() * 0.022), tones[i % 6], (i % 6 === 5 ? 0.05 : 0.07) + rnd() * 0.07);
    }
    ctx.restore();
    const lane = mul(mixc(P.plum, P.plum3, 0.5), 1);
    for (let i = 0; i < 3; i++) {
      const t = 0.18 + i * 0.28 + rnd() * 0.1, p = along(t), o = (rnd() < 0.5 ? -1 : 1) * L * 0.012;
      blob(p[0] + nx * o, p[1] + ny * o, L * (0.1 + rnd() * 0.08), L * 0.012, lane, 0.2);
    }
    // star dust
    const area = w * h;
    const starTone = () => { const t = rnd(); return t < 0.58 ? [248, 246, 255] : t < 0.74 ? P.soft : t < 0.9 ? P.cyan : P.gold; };
    const dot = (x, y, a, c) => { ctx.fillStyle = rgbaStr(c, a.toFixed(2)); ctx.fillRect(Math.round(x), Math.round(y), 1, 1); };
    const limit = cityTop - 10;
    for (let i = 0, n = Math.round(area / 230); i < n; i++) {
      const p = along(rnd()), o = gauss() * L * 0.06;
      const x = p[0] + nx * o, y = p[1] + ny * o;
      if (y < 0 || y > limit || x < 0 || x > w) continue;
      dot(x, y, 0.18 + Math.pow(rnd(), 2) * 0.72, starTone());
    }
    for (let i = 0, n = Math.round(area / 950); i < n; i++) {
      const y = Math.pow(rnd(), 1.5) * limit * 0.92;
      dot(rnd() * w, y, 0.2 + Math.pow(rnd(), 2.5) * 0.75, starTone());
    }
    for (let i = 0, n = Math.max(5, Math.round(area / 9000)); i < n; i++) {
      const x = Math.round(rnd() * w), y = Math.round(Math.pow(rnd(), 1.3) * limit * 0.8), c = starTone();
      ctx.save(); ctx.globalCompositeOperation = 'lighter'; const hg = ctx.createRadialGradient(x + 0.5, y + 0.5, 0, x + 0.5, y + 0.5, 5); hg.addColorStop(0, rgbaStr(c, 0.32)); hg.addColorStop(1, rgbaStr(c, 0)); ctx.fillStyle = hg; ctx.fillRect(x - 5, y - 5, 11, 11); ctx.restore();
      dot(x, y, 1, c); dot(x - 1, y, 0.45, c); dot(x + 1, y, 0.45, c); dot(x, y - 1, 0.45, c); dot(x, y + 1, 0.45, c);
    }
  }

  // 3. pixel clouds: backlit streaks on the horizon, sunlit puffs higher up
  const img = ctx.getImageData(0, 0, w, h);
  const d = img.data;

  // aurora: a faint two-ribbon curtain across the upper sky (dark scheme only)
  if (!light) {
    const ribbons = mobile
      ? [[0.1, 0.7, 0.14, 8, 0.12]]
      : [[0.0, 0.62, 0.19, 16, 0.12], [0.3, 0.7, 0.27, 11, 0.07]];
    const cA = P.cyan, cB = mixc(P.cyan, P.violet, 0.55), cC = mixc(P.violet, P.pink, 0.5);
    for (const [fx0, fx1, fy, amp, peak] of ribbons) {
      const xa = Math.round(fx0 * w), xb = Math.round(fx1 * w), span = Math.max(1, xb - xa);
      const ph = rnd() * 6.28, ph2 = rnd() * 6.28;
      for (let x = Math.max(0, xa); x < Math.min(w, xb); x++) {
        const u = (x - xa) / span;
        const env = Math.pow(Math.sin(Math.PI * u), 1.6);
        const yb = Math.round(fy * h + amp * Math.sin(u * 5.2 + ph) + amp * 0.45 * Math.sin(u * 13 + ph2));
        const ray = Math.max(0, 0.5 + 0.5 * Math.sin(x * 0.9 + ph2) * Math.sin(x * 0.23 + ph) + 0.25 * Math.sin(x * 0.07 + ph));
        const len = Math.round((mobile ? 12 : 16) + (mobile ? 18 : 30) * ray);
        for (let k = -3; k < len; k++) {
          const py = yb - k;
          if (py < 0 || py >= h) continue;
          const t = Math.max(0, k) / len;
          const c = t < 0.35 ? mixc(cA, cB, t / 0.35) : mixc(cB, cC, (t - 0.35) / 0.65);
          let a = peak * env * (0.3 + 0.7 * ray) * (k < 0 ? 0.35 * (1 + k / 3) : k < 2 ? 0.9 : Math.pow(1 - t, 1.8));
          if (BAYER[(py & 3) * 4 + (x & 3)] > 13 * (1 - t) + 2) a *= 0.55;
          const o = (py * w + x) * 4;
          d[o] = Math.min(255, d[o] + c[0] * a); d[o + 1] = Math.min(255, d[o + 1] + c[1] * a); d[o + 2] = Math.min(255, d[o + 2] + c[2] * a);
        }
      }
    }
  }
  const TONES = light ? {
    back: { rim: mixc(P.gold, WHITE, 0.3), warm: mixc(P.soft, P.gold, 0.4), rose: mixc(P.soft, WHITE, 0.3), ramp: [mixc(P.soft, WHITE, 0.5), mixc(P.violet, WHITE, 0.7), mixc(P.violet, WHITE, 0.6)], top: WHITE },
    lit: { rim: mixc(P.gold, WHITE, 0.3), warm: mixc(P.soft, P.gold, 0.4), rose: mixc(P.soft, WHITE, 0.4), ramp: [mixc(P.soft, WHITE, 0.6), [255, 250, 253], mixc(P.violet, WHITE, 0.82)], top: WHITE },
  } : {
    back: { rim: mixc(P.gold, [255, 244, 226], 0.35), warm: mixc(P.pink, P.gold, 0.5), rose: mul(mixc(P.pink, P.violet, 0.35), 0.92), ramp: [mul(mixc(P.violet, P.pink, 0.4), 0.7), mul(mixc(P.violet, P.pink, 0.3), 0.58), mul(mixc(P.violet, P.plum3, 0.4), 0.52)], top: mul(mixc(mixc(P.violet, P.soft, 0.4), P.cyan, 0.22), 0.88) },
    lit: { rim: mixc(P.gold, [255, 244, 226], 0.4), warm: mixc(P.soft, P.gold, 0.45), rose: mixc(P.pink, P.soft, 0.35), ramp: [mul(mixc(P.pink, P.violet, 0.4), 0.95), mul(mixc(P.violet, P.pink, 0.5), 0.86), mul(mixc(mixc(P.violet, P.soft, 0.2), P.cyan, 0.12), 0.76)], top: mixc(mixc(P.soft, WHITE, 0.3), P.cyan, 0.28) },
  };
  function cloud(cx, cy, cw, chh, op, T, flat) {
    const blobs = [[cx, cy, cw / 2, chh * 0.36]];
    const k = (flat ? 2 : 3) + Math.floor(rnd() * 3) + Math.round(cw / (flat ? 90 : 60));
    for (let i = 0; i < k; i++) {
      const bx = cx - cw * 0.38 + cw * 0.76 * (i + 0.5) / k + (rnd() - 0.5) * cw * 0.06;
      const r = chh * (flat ? 0.28 + rnd() * 0.3 : 0.38 + rnd() * 0.5) * Math.max(0.3, 1 - Math.pow(Math.abs(bx - cx) / (cw * 0.55), 1.6));
      blobs.push([bx, cy - r * (flat ? 0.3 : 0.5), r * (flat ? 2.4 : 1.25), r]);
    }
    const cut = cy + chh * 0.16;
    const x0 = Math.max(0, Math.floor(cx - cw / 2 - 1)), x1 = Math.min(w - 1, Math.ceil(cx + cw / 2 + 1));
    const ya = Math.max(0, Math.floor(cy - chh * 1.5)), yb = Math.min(h - 1, Math.ceil(cut));
    for (let x = x0; x <= x1; x++) {
      const col = [];
      for (let y = ya; y <= yb; y++) {
        let inside = false;
        if (y <= cut) for (const [bx, by, rx, ry] of blobs) { const u = (x - bx) / rx, v = (y - by) / ry; if (u * u + v * v <= 1) { inside = true; break; } }
        col.push(inside);
      }
      let y = 0;
      while (y < col.length) {
        if (!col[y]) { y++; continue; }
        let e = y; while (e + 1 < col.length && col[e + 1]) e++;
        const len = e - y + 1;
        for (let yy = y; yy <= e; yy++) {
          const db = e - yy, dt = yy - y, py = ya + yy;
          const bay = BAYER[(py & 3) * 4 + (x & 3)];
          let c;
          if (db === 0) c = T.rim;
          else if (db === 1) c = T.warm;
          else if (db <= 3) c = bay < 8 ? T.warm : T.rose;
          else if (dt === 0 && len > 5) c = T.top;
          else {
            const v = Math.min(1.999, ((db - 3) / Math.max(4, len * 0.75)) * 2);
            const i = Math.floor(v);
            c = (v - i) * 16 > bay ? T.ramp[i + 1] : T.ramp[i];
          }
          const a = op * (dt === 0 ? 0.85 : 1);
          const o = (py * w + x) * 4;
          d[o] = d[o] * (1 - a) + c[0] * a; d[o + 1] = d[o + 1] * (1 - a) + c[1] * a; d[o + 2] = d[o + 2] * (1 - a) + c[2] * a;
        }
        y = e + 1;
      }
    }
  }
  // horizon streaks, partly hidden behind the far skyline
  const streakY = cityTop - (mobile ? 4 : 8);
  for (let x = -24; x < w + 24;) {
    const cw = (mobile ? 46 : 80) + rnd() * (mobile ? 50 : 110);
    cloud(x + cw / 2, streakY + (rnd() - 0.5) * 8, cw, (mobile ? 8 : 10) + rnd() * 5, 0.72, TONES.back, true);
    x += cw * (0.62 + rnd() * 0.45);
  }
  // sunlit puffs on both sides of the reading column
  const half = w / 2;
  const puffs = mobile
    ? [[-0.02, 0.62, 74, 24], [0.98, 0.54, 70, 22]]
    : [[0.3, 0.66, 120, 34], [0.43, 0.76, 80, 22], [0.84, 0.6, 130, 36], [0.97, 0.7, 90, 26]];
  for (const [fx, fy, cw, chh] of puffs) cloud(fx * w + (rnd() - 0.5) * 16, Math.min(fy * h, streakY - 30), cw * (0.9 + rnd() * 0.2), chh, light ? 0.9 : 0.9, TONES.lit);
  void half;
  ctx.putImageData(img, 0, 0);
  cv.width = w; cv.height = h;
  const out = cv.getContext('2d');
  if (!out) return false;
  out.drawImage(work, 0, 0);
  return true;
}

/** Mounts the layer into #aemeath-bg; returns { update(prefs), dispose() }. */
function mount(bg) {
  const host = document.createElement('div');
  host.className = 'ae-sl';
  host.setAttribute('aria-hidden', 'true');
  host.innerHTML = '<div class="ae-sl-sky"></div><canvas class="ae-sl-paint"></canvas><div class="ae-sl-bright"><div class="ae-neb n1"></div><div class="ae-neb n2"></div><div class="ae-neb n3"></div><div class="ae-sl-hz"></div><div class="ae-sl-dots"></div></div>'
    + '<div class="ae-sl-orbit">' + ORBIT + '</div><div class="ae-sl-moonglow"></div><div class="ae-sl-moon"></div><div class="ae-sl-stars"></div><div class="ae-sl-meteor"></div><div class="ae-sl-hearts"></div><div class="ae-sl-dusk"></div><div class="ae-sl-city"></div>';
  const img = bg.querySelector('.ae-bg-img');
  if (img && img.nextSibling) bg.insertBefore(host, img.nextSibling); else bg.appendChild(host);
  const $ = (s) => host.querySelector(s);
  let active = false;
  let geo = '';
  let painted = '';
  let timer = 0;
  let resizeT = 0;
  let wasHidden = document.hidden;
  let probeTicks = 0;
  let lastResumeAt = 0;
  let startedAt = 0;

  function center(W) {
    const el = document.querySelector('[data-phase]');
    if (el) {
      const r = el.getBoundingClientRect();
      if (r.width > 280 && r.left >= -4 && r.right <= W + 4) return Math.round(r.left + r.width / 2);
    }
    return Math.round(W / 2);
  }

  function isCanvasBlank(cv) {
    if (!cv || cv.width < 16 || cv.height < 16) return true;
    try {
      const ctx = cv.getContext('2d');
      if (!ctx) return true;
      const d = ctx.getImageData(cv.width >> 1, cv.height >> 1, 1, 1).data;
      return d[3] < 200;
    } catch {
      return false;
    }
  }

  function layout(force) {
    const W = Math.max(320, Math.round(innerWidth));
    const Hh = Math.max(480, Math.round(innerHeight));
    const mobile = W <= 760;
    const cx = center(W);
    const ch = mobile ? 104 : 144;
    const cv = $('.ae-sl-paint');
    const pk = W + 'x' + Math.round(Hh / 40) + '|' + isLight() + '|' + ['--ae-pink', '--ae-violet', '--ae-gold', '--ae-plum2'].map((k) => document.documentElement.style.getPropertyValue(k)).join(',');
    const missing = !cv || cv.width < 16 || cv.height < 16;
    if (force || missing || pk !== painted) {
      try {
        if (paintSky(cv, W, Hh, ch, mobile)) painted = pk;
      } catch (e) {
        painted = '';
        console.warn('[aemeath-theme] sky paint failed', e);
      }
    }
    const key = W + 'x' + Math.round(Hh / 80) + '@' + Math.round(cx / 48);
    if (!force && key === geo) return;
    const starsKey = geo.split('@')[0];
    geo = key;
    $('.ae-sl-city').innerHTML = cityMarkup(W, ch, cx, mobile);
    $('.ae-sl-hearts').innerHTML = heartMarkup(W, cx, mobile);
    if (force || starsKey !== key.split('@')[0]) $('.ae-sl-stars').innerHTML = starMarkup(W, Hh);
  }

  function repaintSoon() {
    if (!active || document.hidden) return;
    painted = '';
    layout(true);
    requestAnimationFrame(() => {
      if (active && !document.hidden && isCanvasBlank($('.ae-sl-paint'))) {
        painted = '';
        layout(true);
      }
    });
  }

  function tick() {
    const phase = document.querySelector('[data-phase]')?.getAttribute('data-phase');
    const stage = !phase || phase === 'hero' ? 'hero' : 'chat';
    if (bg.dataset.stage !== stage) bg.dataset.stage = stage;
    const hidden = document.hidden;
    const paused = hidden || document.body.hasAttribute('data-ae-settings-open');
    bg.toggleAttribute('data-paused', paused);
    if (hidden) {
      wasHidden = true;
      return;
    }
    if (wasHidden) {
      wasHidden = false;
      lastResumeAt = Date.now();
      repaintSoon();
      return;
    }
    if (!paused) {
      // A readback stalls the GPU pipeline, so probe every 4 s only for the first
      // 30 s after start/resume (when eviction happens) and every 60 s afterwards.
      const every = Date.now() - Math.max(lastResumeAt, startedAt) < 30000 ? 4 : 60;
      probeTicks = (probeTicks + 1) % every;
      if (probeTicks === 0 && isCanvasBlank($('.ae-sl-paint'))) {
        painted = '';
        layout(true);
      } else {
        layout(false);
      }
    }
  }

  const onResize = () => { clearTimeout(resizeT); resizeT = setTimeout(() => active && layout(false), 220); };
  const onVis = () => { if (active) tick(); };
  const onPageShow = () => { if (active && !document.hidden) repaintSoon(); };
  const onFocus = () => {
    if (!active || document.hidden) return;
    const now = Date.now();
    if (now - lastResumeAt > 3000) {
      lastResumeAt = now;
      if (isCanvasBlank($('.ae-sl-paint'))) repaintSoon();
    }
  };
  const onCtxRestored = () => { if (active && !document.hidden) repaintSoon(); };

  function start() {
    if (active) return;
    active = true;
    wasHidden = document.hidden;
    probeTicks = 0;
    startedAt = Date.now();
    layout(true);
    tick();
    timer = setInterval(tick, 1000);
    addEventListener('resize', onResize);
    addEventListener('pageshow', onPageShow);
    addEventListener('focus', onFocus);
    document.addEventListener('visibilitychange', onVis);
    const cv = $('.ae-sl-paint');
    if (cv) cv.addEventListener('contextrestored', onCtxRestored);
  }
  function stop() {
    if (!active) return;
    active = false;
    clearInterval(timer); clearTimeout(resizeT);
    const cv = $('.ae-sl-paint');
    if (cv) {
      cv.removeEventListener('contextrestored', onCtxRestored);
      cv.width = 1; cv.height = 1;
    }
    painted = '';
    removeEventListener('resize', onResize);
    removeEventListener('pageshow', onPageShow);
    removeEventListener('focus', onFocus);
    document.removeEventListener('visibilitychange', onVis);
  }

  return {
    update(p) {
      const on = p.background === 'starlight';
      bg.dataset.mode = on ? 'starlight' : 'image';
      document.documentElement.toggleAttribute('data-ae-starlight', on && !bg.hidden);
      bg.dataset.motion = ['static', 'soft', 'full'].includes(p.bgMotion) ? p.bgMotion : 'soft';
      $('.ae-sl-stars').hidden = !p.stars;
      $('.ae-sl-meteor').hidden = !p.stars;
      if (on && !bg.hidden) start(); else stop();
    },
    dispose() { stop(); host.remove(); document.documentElement.removeAttribute('data-ae-starlight'); delete bg.dataset.mode; delete bg.dataset.motion; delete bg.dataset.stage; bg.removeAttribute('data-paused'); },
  };
}

module.exports = { buildCss, mount };
