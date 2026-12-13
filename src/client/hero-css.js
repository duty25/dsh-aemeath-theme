"use strict";
// Home (hero) page polish and the themed notification banner (toast).
// Hero rules are scoped by [data-phase="hero"] so the chat phase keeps its own
// composer scrim. The toast is the core primitive portalled to <body>
// (div[role="alert"] with CSS-module classes _toast_/_icon_/_text_/_action_);
// it is restyled only, never restructured, because React owns its children.
// Selectors carry two :not(#id) guards so they outrank chrome.js.

const svgUrl = (body) => 'url("data:image/svg+xml;utf8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">' + body + '</svg>') + '")';

const K = 'html[data-aemeath][data-ae-skin]';
const C = 'html[data-aemeath][data-ae-skin][data-ae-chrome]:not([style*="color-scheme: light"])';
const X = ':not(#ae-h1):not(#ae-h2)';
const HERO = C + ' [data-phase="hero"]';
const CARD = C + ' [data-composer-card]';
const CL = 'html[data-aemeath][data-ae-skin][data-ae-chrome][style*="color-scheme: light"]';
const HEROL = CL + ' [data-phase="hero"]';
const CARDL = CL + ' [data-composer-card]';
const T = K + ' body > div[role="alert"][class*="_toast_"]' + X;
const QR = K + ' [data-question-reply]';
const QRL = 'html[data-aemeath][data-ae-skin][style*="color-scheme: light"] [data-question-reply]';
const GOLD = 'var(--ae-gold-rgb,255,204,128)';
const TP = K + ' section[data-testid="todo-panel"]' + X;
const TPL = 'html[data-aemeath][data-ae-skin][style*="color-scheme: light"] section[data-testid="todo-panel"]' + X;
const CHECK = svgUrl('<path fill="none" stroke="#000" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round" d="M5.2 12.6l4.3 4.3 9.3-9.8"/>');
const PINK = 'var(--ae-pink-rgb,255,122,196)';
const CYAN = 'var(--ae-cyan-rgb,120,226,255)';
const VIOLET = 'var(--ae-violet-rgb,168,132,255)';
const TL = 'html[data-aemeath][data-ae-skin][style*="color-scheme: light"] body > div[role="alert"][class*="_toast_"]' + X;

const PD = 'html[data-aemeath][data-ae-skin]:not([style*="color-scheme: light"])';
const PL = 'html[data-aemeath][data-ae-skin][style*="color-scheme: light"]';
const SURF = '[class*="_surface_1w4el"]';
const MAT = '[class*="_material_1w4el"]';
const MI = '[class*="_item_70kcw"]';
const QA = K + ' [class*="Mbwy4a_card"]';
const QD = PD + ' [class*="Mbwy4a_card"]';
const QL = PL + ' [class*="Mbwy4a_card"]';
const AD = PD + ' [class*="mna1RW_card"]';
const AL = PL + ' [class*="mna1RW_card"]';
const PRD = PD + ' [class*="LVzXQa_card"]';
const PRL = PL + ' [class*="LVzXQa_card"]';
const both = (sels, tail) => sels.map((s) => s + X + tail).join(',');
const SPARK = svgUrl('<path fill="#000" d="M12 2l2.4 7.6L22 12l-7.6 2.4L12 22l-2.4-7.6L2 12l7.6-2.4z"/>');

function buildHeroCss() {
  return `
/* ================= hero: open stage instead of the chat scrim ================= */
${HERO} [data-composer-seat]${X}{background:none !important;-webkit-backdrop-filter:none !important;backdrop-filter:none !important}

/* empty stats rail renders as a hollow bar: hide it until it has content */
${C} [data-composer-card] ~ [data-composer-dock]:not(:has(*))${X}{display:none !important}

/* input: no permanent scrollbar on touch; thin rail on hover for mouse users */
${CARD} [data-input-scroll]${X}{scrollbar-width:none !important}
${CARD} [data-input-scroll]${X}::-webkit-scrollbar{display:none}
@media (hover:hover) and (pointer:fine){${CARD} [data-input-scroll]:hover${X}{scrollbar-width:thin !important;scrollbar-color:rgba(var(--ae-pink-rgb),.4) transparent !important}}

/* tool strip clips overflow: give the + gem's glow room instead of a square halo */
${CARD} [class*="_tools"]${X}{padding:6px !important;margin:-6px !important}

/* workspace + mode chips: rounded glass plates matching the composer */
${HERO} [class*="wSkVaW_heroWorkspaceRow"]${X}{gap:0 !important;margin-bottom:4px !important}
${HERO} [class*="wSkVaW_heroWorkspaceRow"] button[class*="pXSMma_workspace"]${X}{margin-right:8px !important}
${HERO} :is(button[class*="pXSMma_workspace"],button[class*="cubgiG_seat"])${X}{height:32px !important;min-height:32px !important;padding:0 12px 0 10px !important;gap:6px !important;
  border:0 !important;border-radius:12px !important;font-size:13px !important;font-weight:600 !important;letter-spacing:.3px;color:#f3e9fb !important;
  background:linear-gradient(125deg,rgba(var(--ae-pink-rgb),.16),rgba(var(--ae-plum2-rgb),.74) 55%,rgba(var(--ae-cyan-rgb),.08)) !important;
  -webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);
  box-shadow:inset 0 0 0 1px rgba(var(--ae-pink-rgb),.32),inset 0 1px 0 rgba(255,255,255,.10),0 4px 12px -6px rgba(0,0,0,.6) !important}
${HERO} button[class*="pXSMma_workspace"]${X} svg{color:var(--ae-cyan) !important}
${HERO} :is(button[class*="pXSMma_workspace"],button[class*="cubgiG_seat"])${X}:active{transform:scale(.97);background:rgba(var(--ae-pink-rgb),.22) !important}

/* collapse handle on the home stage: quiet ghost, not a second call to action */
${HERO} [data-mobile-nav="composer-toggle"]${X}{height:26px !important;min-height:26px !important;line-height:26px !important;margin-top:2px !important;
  font-size:11.5px !important;font-weight:500 !important;color:rgba(240,221,248,.66) !important;
  background:rgba(var(--ae-plum2-rgb),.32) !important;box-shadow:inset 0 0 0 1px rgba(var(--ae-pink-rgb),.16) !important}

/* ================= hero (light): open dawn stage, sakura glass chips & quiet handle ================= */
${HEROL} [data-composer-seat]${X}{background:none !important;-webkit-backdrop-filter:none !important;backdrop-filter:none !important}
${CL} [data-phase]:not([data-phase="hero"]) [data-composer-seat]${X}{background:linear-gradient(180deg,rgba(255,244,251,0) 0,rgba(255,244,251,.55) 26px,rgba(255,240,250,.78) 100%) !important;-webkit-backdrop-filter:blur(4px) !important;backdrop-filter:blur(4px) !important}
${CL} [data-composer-card] ~ [data-composer-dock]:not(:has(*))${X}{display:none !important}
${CARDL} [data-input-scroll]${X}{scrollbar-width:none !important}
${CARDL} [data-input-scroll]${X}::-webkit-scrollbar{display:none}
${CARDL} [class*="_tools"]${X}{padding:6px !important;margin:-6px !important}
${HEROL} [class*="wSkVaW_heroWorkspaceRow"]${X}{gap:0 !important;margin-bottom:4px !important}
${HEROL} [class*="wSkVaW_heroWorkspaceRow"] button[class*="pXSMma_workspace"]${X}{margin-right:8px !important}
${HEROL} :is(button[class*="pXSMma_workspace"],button[class*="cubgiG_seat"])${X}{height:32px !important;min-height:32px !important;padding:0 12px 0 10px !important;gap:6px !important;
  border:0 !important;border-radius:12px !important;font-size:13px !important;font-weight:600 !important;letter-spacing:.3px;color:#3c1f56 !important;
  background:linear-gradient(125deg,rgba(255,255,255,.9),rgba(255,238,248,.82) 55%,rgba(238,248,255,.82)) !important;
  -webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);
  box-shadow:inset 0 0 0 1px rgba(var(--ae-pink-rgb),.32),inset 0 1px 0 rgba(255,255,255,.96),0 5px 14px -6px rgba(126,56,120,.24) !important}
${HEROL} button[class*="pXSMma_workspace"]${X} svg{color:#0f86a3 !important}
${HEROL} :is(button[class*="pXSMma_workspace"],button[class*="cubgiG_seat"])${X}:active{transform:scale(.97);background:rgba(var(--ae-pink-rgb),.18) !important}
${HEROL} [data-mobile-nav="composer-toggle"]${X}{height:26px !important;min-height:26px !important;line-height:26px !important;margin-top:2px !important;
  font-size:11.5px !important;font-weight:600 !important;color:#82356b !important;
  background:rgba(255,250,254,.76) !important;box-shadow:inset 0 0 0 1px rgba(var(--ae-pink-rgb),.26),0 4px 10px -6px rgba(120,52,116,.2) !important}

/* ================= toast: starlight glass banner ================= */
${T}{z-index:9000 !important;gap:10px !important;padding:9px 14px 11px 9px !important;max-width:min(460px,calc(100vw - 24px)) !important;
  border-radius:16px !important;overflow:hidden;color:#f7f0ff !important;font-size:14px !important;line-height:22px !important;letter-spacing:.2px;
  background:radial-gradient(120% 160% at 0% 0%,rgba(var(--ae-pink-rgb),.24),transparent 56%),radial-gradient(120% 160% at 100% 100%,rgba(var(--ae-cyan-rgb),.16),transparent 60%),
    linear-gradient(170deg,rgba(var(--ae-plum2-rgb),.95),rgba(var(--ae-plum-rgb),.97)) !important;
  -webkit-backdrop-filter:blur(16px) saturate(1.3);backdrop-filter:blur(16px) saturate(1.3);
  box-shadow:inset 0 0 0 1px rgba(var(--ae-pink-rgb),.44),inset 0 1px 0 rgba(255,255,255,.14),0 14px 34px -12px rgba(0,0,0,.85),0 0 28px -10px rgba(var(--ae-pink-rgb),.6) !important;
  animation:ae-toast-in .34s cubic-bezier(.2,.9,.25,1.12) both,ae-toast-out .42s ease-in var(--dsh-toast-hold,3s) forwards !important}
${T}::before{content:"";position:absolute;left:18px;right:18px;top:0;height:1.5px;border-radius:2px;pointer-events:none;
  background:linear-gradient(90deg,transparent,rgba(var(--ae-pink-rgb),.9) 26%,rgba(255,255,255,.75) 50%,rgba(var(--ae-cyan-rgb),.9) 74%,transparent)}
${T}::after{content:"";position:absolute;left:16px;right:16px;bottom:4px;height:2px;border-radius:2px;pointer-events:none;opacity:.8;transform-origin:left center;
  background:linear-gradient(90deg,var(--ae-pink),rgba(255,255,255,.8),var(--ae-cyan));animation:ae-toast-count var(--dsh-toast-hold,3s) linear forwards}
${T} > [class*="_icon_"]{width:28px !important;height:28px !important;border-radius:50% !important;corner-shape:round;overflow:hidden;flex:none;color:rgb(var(--ae-gold-rgb,255,203,107)) !important;
  background:radial-gradient(circle at 35% 30%,rgba(255,255,255,.24),rgba(var(--ae-gold-rgb,255,203,107),.14) 62%);
  box-shadow:inset 0 0 0 1px rgba(var(--ae-gold-rgb,255,203,107),.5),0 0 12px -3px rgba(var(--ae-gold-rgb,255,203,107),.6)}
${T} > [class*="_icon_"][class*="_success_"]{color:var(--ae-cyan) !important;
  background:radial-gradient(circle at 35% 30%,rgba(255,255,255,.26),rgba(var(--ae-cyan-rgb),.16) 62%);
  box-shadow:inset 0 0 0 1px rgba(var(--ae-cyan-rgb),.55),0 0 12px -3px rgba(var(--ae-cyan-rgb),.7)}
${T} > [class*="_icon_"] svg{width:16px !important;height:16px !important}
${T} > [class*="_text_"]{min-width:0}
${T} [class*="_action_"]{position:relative;display:inline-block !important;vertical-align:baseline;margin:0 4px !important;padding:0 11px !important;
  border-radius:999px !important;corner-shape:round;line-height:24px !important;font-size:13px !important;font-weight:700 !important;letter-spacing:.5px;color:#fff !important;
  background:linear-gradient(135deg,rgba(255,255,255,.3),rgba(255,255,255,0) 45%),linear-gradient(135deg,var(--ae-pink),rgba(var(--ae-violet-rgb),1)) !important;
  box-shadow:inset 0 1px 0 rgba(255,255,255,.35),0 0 10px -2px rgba(var(--ae-pink-rgb),.75) !important;-webkit-tap-highlight-color:transparent}
${T} [class*="_action_"]::before{content:"";position:absolute;inset:-10px -4px}
${T} [class*="_action_"] ~ [class*="_action_"]{padding:0 2px !important;font-weight:600 !important;letter-spacing:.2px;color:var(--ae-cyan) !important;
  background:none !important;box-shadow:none !important;text-decoration:underline;text-decoration-color:rgba(var(--ae-cyan-rgb),.5);text-underline-offset:4px}
${T} [class*="_action_"]:active{transform:scale(.95);opacity:1 !important}
${T} [class*="_action_"]:focus-visible{outline:2px solid var(--ae-cyan) !important;outline-offset:2px}
@media (max-width:760px){
  ${T}{top:auto !important;bottom:calc(env(safe-area-inset-bottom,0px) + 20px) !important;
    animation:ae-toast-in-b .34s cubic-bezier(.2,.9,.25,1.12) both,ae-toast-out-b .42s ease-in var(--dsh-toast-hold,3s) forwards !important}
}
@media (prefers-reduced-motion:reduce){
  ${T}{animation:ae-toast-fade .42s ease var(--dsh-toast-hold,3s) forwards !important}
}
${TL}{color:#3a1d3f !important;background:linear-gradient(170deg,rgba(255,250,253,.96),rgba(255,239,248,.96)) !important;
  box-shadow:inset 0 0 0 1px rgba(var(--ae-pink-rgb),.4),0 12px 30px -12px rgba(120,40,90,.45) !important}
${TL} [class*="_action_"] ~ [class*="_action_"]{color:#b0337a !important}
@keyframes ae-toast-in{from{opacity:0;transform:translate(-50%,-10px) scale(.96)}to{opacity:1;transform:translate(-50%,0)}}
@keyframes ae-toast-out{to{opacity:0;visibility:hidden;transform:translate(-50%,-8px) scale(.98)}}

/* ================= answered ask-user batch: a reply receipt, not a chat bubble =================
   [data-question-reply] reuses the user-bubble primitive; it gets its own gold
   "回应发问" card so it reads apart from both user messages and AI replies. */
${QR} [class*="_bubble"]${X}{position:relative !important;
  padding:36px 16px 14px 16px !important;border-radius:16px 6px 16px 16px !important;clip-path:none !important;
  background:
    linear-gradient(180deg,rgba(${GOLD},.95),rgba(var(--ae-cyan-rgb),.75)) right 0 top 0/3px 100% no-repeat,
    radial-gradient(220px 90px at 0% 0%,rgba(${GOLD},.20),transparent 70%),
    linear-gradient(160deg,rgba(${GOLD},.10) 0%,rgba(var(--ae-plum2-rgb),.88) 42%,rgba(var(--ae-plum-rgb),.92) 100%) !important;
  border:1px dashed rgba(${GOLD},.55) !important;
  box-shadow:inset 0 1px 0 rgba(255,255,255,.14),0 10px 24px -14px rgba(${GOLD},.55),0 4px 12px -4px rgba(0,0,0,.45) !important;
  -webkit-backdrop-filter:blur(10px) saturate(1.2);backdrop-filter:blur(10px) saturate(1.2);
  color:#fff8ec !important;overflow:hidden}
${QR} [class*="_bubble"]${X}::before{content:"✦  回应发问";position:absolute;left:15px;top:10px;
  font-family:var(--ae-font-px,inherit);font-size:11px;font-weight:700;line-height:16px;letter-spacing:1.6px;
  color:rgb(${GOLD});text-shadow:0 0 8px rgba(${GOLD},.55);white-space:nowrap}
${QR} [class*="_bubble"]${X}::after{content:"";position:absolute;left:15px;right:15px;top:30px;height:1px;pointer-events:none;
  background:linear-gradient(90deg,rgba(${GOLD},.55),rgba(var(--ae-cyan-rgb),.25) 60%,transparent)}
${QR} dl > div + div${X}{margin-top:12px !important;padding-top:12px;border-top:1px dashed rgba(${GOLD},.22)}
${QR} :is(dt,dd)${X}{position:relative;padding-left:24px !important}
${QR} :is(dt,dd)${X}::before{position:absolute;left:0;top:calc((1.6em - 17px) / 2 + 2px);width:17px;height:17px;border-radius:50%;corner-shape:round;
  font-size:10px;font-weight:700;line-height:17px;text-align:center;font-style:normal}
${QR} dt${X}{color:rgba(255,236,210,.66) !important;font-size:calc(var(--dsh-content-font-size,14px) - 1px) !important}
${QR} dt${X}::before{content:"问";color:rgb(${GOLD});background:rgba(${GOLD},.16);box-shadow:inset 0 0 0 1px rgba(${GOLD},.45)}
${QR} dt > span:first-child:not(:last-child)${X}{font-size:11px !important;letter-spacing:1px;color:rgba(${GOLD},.85) !important}
${QR} dd${X}{margin-top:6px !important;color:#fffaf2 !important;font-weight:600}
${QR} dd${X}::before{content:"答";color:#06222b;background:linear-gradient(135deg,#bff6ff,var(--ae-cyan));box-shadow:0 0 8px -1px rgba(var(--ae-cyan-rgb),.8)}
${QRL} [class*="_bubble"]${X}{color:#4a2a08 !important;
  background:
    linear-gradient(180deg,#e8a530,#3fb7d0) right 0 top 0/3px 100% no-repeat,
    linear-gradient(160deg,rgba(255,236,200,.92),rgba(255,248,236,.96)) !important;
  border-color:rgba(214,150,40,.55) !important;box-shadow:0 6px 16px -10px rgba(170,110,20,.45) !important}
${QRL} [class*="_bubble"]${X}::before{color:#b0700a;text-shadow:none}
${QRL} dt${X}{color:rgba(90,60,20,.7) !important}
${QRL} dd${X}{color:#3a2206 !important}

/* ================= composer: steady send button while a busy send is in flight =================
   While a running session delivers a message, the core briefly inserts its
   interrupt button before the primary (spinner) one; the ringed stop glyph then
   appears one slot to the left and jumps back, reading as a send-button jolt.
   Hide that transient twin only while the primary reports data-sending. */
${CARD} [class$="_trailing"] > button[class*="_primary"]:has(+ button[class*="_primary"][data-sending])${X}{display:none !important}

/* ================= mobile header: keep the subagent (声骸) count chip readable =================
   dsh-client-ui-jobs switches its trigger to an icon-only 28px square under a
   460px container query, which hides "N 声骸待命" on phones. The themed chip
   already draws its own pulse icon and the chip-fit logic trims the text when
   room is short, so restore the counted label whenever a count exists. */
@media (max-width:760px){
  ${C} [data-phase] header button[class*="QsffPG_trigger"]:has([class*="QsffPG_count"]:not(:empty))${X}{width:auto !important;min-width:30px !important;max-width:none !important;padding:0 11px 0 26px !important}
  ${C} [data-phase] header:not([data-ae-chips="2"]) button[class*="QsffPG_trigger"] [class*="QsffPG_count"]:not(:empty)${X}{display:inline-block !important;overflow:visible !important;text-overflow:clip !important;line-height:30px !important}
  ${C} [data-phase] header button[class*="QsffPG_trigger"] [class*="QsffPG_compactIcon"]${X}{display:none !important}
  /* the subagent catalog chip (dsh-client-ui-subagent) has the same compact query */
  ${C} [data-phase] header button[class*="ZKlsPq_trigger"]:has([class*="ZKlsPq_count"]:not(:empty))${X}{width:auto !important;min-width:30px !important;max-width:none !important;padding:0 10px 0 26px !important}
  ${C} [data-phase] header:not([data-ae-chips="2"]) button[class*="ZKlsPq_trigger"] [class*="ZKlsPq_count"]:not(:empty)${X}{display:inline-block !important;overflow:visible !important;text-overflow:clip !important;line-height:30px !important}
  ${C} [data-phase] header button[class*="ZKlsPq_trigger"] [class*="ZKlsPq_compactIcon"]${X}{display:none !important}
}
/* ---- task list (conversation todo dock): starlight step rail ---- */
${TP}{position:relative;border-radius:18px !important;
  background:linear-gradient(180deg,rgba(var(--ae-plum-rgb,46,24,74),.94),rgba(14,10,30,.95)) !important;
  -webkit-backdrop-filter:blur(14px) saturate(1.2);backdrop-filter:blur(14px) saturate(1.2);
  box-shadow:0 0 0 1px rgba(${PINK},.2),0 14px 30px -14px rgba(0,0,0,.7),inset 0 1px 0 rgba(255,255,255,.06) !important}
${TP}::before{content:"";position:absolute;left:18px;right:18px;top:0;height:1px;pointer-events:none;
  background:linear-gradient(90deg,transparent,rgba(${PINK},.85),rgba(${VIOLET},.7),rgba(${CYAN},.85),transparent)}
${TP} [class$="_body"]{gap:6px !important;padding:9px 12px 10px !important}
${TP} button[class$="_header"]{position:relative;gap:9px !important;padding:0 0 12px !important;min-height:28px}
${TP} button[class$="_header"]::after{content:"";position:absolute;left:0;right:0;bottom:2px;height:5px;border-radius:999px;
  background:linear-gradient(90deg,rgb(${PINK}),rgb(${VIOLET}),rgb(${CYAN})) 0 0/var(--ae-td,0%) 100% no-repeat,
    linear-gradient(90deg,transparent var(--ae-td,0%),rgba(${PINK},.5) var(--ae-td,0%) var(--ae-ta,0%),rgba(255,255,255,.1) var(--ae-ta,0%));
  -webkit-mask:repeating-linear-gradient(90deg,#000 0 calc(100% / var(--ae-tn,1) - 3px),transparent 0 calc(100% / var(--ae-tn,1)));
  mask:repeating-linear-gradient(90deg,#000 0 calc(100% / var(--ae-tn,1) - 3px),transparent 0 calc(100% / var(--ae-tn,1)))}
${TP}[data-ae-todo-many] button[class$="_header"]::after{-webkit-mask:none;mask:none}
${TP} [class$="_lead"]{width:24px;height:24px;border-radius:8px;color:#fff !important;
  background:linear-gradient(135deg,rgba(${PINK},.9),rgba(${VIOLET},.85));box-shadow:0 0 12px -3px rgba(${PINK},.8)}
${TP} [class$="_lead"] svg{width:13px;height:13px}
${TP} [class$="_title"]{font-size:14px !important;font-weight:700 !important;color:#fff !important;letter-spacing:.04em}
${TP} [class$="_title"][data-ae-frac]::after{content:attr(data-ae-frac);display:inline-block;margin-left:7px;padding:0 7px;
  border-radius:999px;corner-shape:round;font-size:11px;line-height:18px;font-weight:700;vertical-align:1px;
  font-variant-numeric:tabular-nums;color:rgb(${CYAN});background:rgba(${CYAN},.12);box-shadow:inset 0 0 0 1px rgba(${CYAN},.3)}
${TP} [class$="_progress"]{font-size:12px !important;color:rgba(226,218,245,.58) !important}
${TP} [class$="_chevron"]{width:24px;height:24px;border-radius:50%;corner-shape:round;color:rgba(255,255,255,.75) !important;
  background:rgba(255,255,255,.06);box-shadow:inset 0 0 0 1px rgba(255,255,255,.1)}
${TP} ul[class$="_list"]{gap:0 !important;counter-reset:ae-td;max-height:min(36vh,252px) !important;padding:4px 2px 6px 5px !important;
  scrollbar-width:none;overscroll-behavior:contain;
  -webkit-mask:linear-gradient(180deg,#000 calc(100% - 16px),transparent);mask:linear-gradient(180deg,#000 calc(100% - 16px),transparent)}
${TP} ul[class$="_list"]::-webkit-scrollbar{display:none}
${TP} li[class$="_item"]{position:relative;counter-increment:ae-td;display:grid !important;grid-template-columns:26px minmax(0,1fr);
  align-items:start !important;gap:10px !important;margin:0 !important;padding:5px 8px 5px 4px;border-radius:12px;font-size:13.5px !important;line-height:20px !important}
${TP} li[class$="_item"]::before{content:"";position:absolute;left:16px;top:0;bottom:0;width:2px;border-radius:2px;background:rgba(255,255,255,.1)}
${TP} li[class$="_item"]:first-child::before{top:18px}
${TP} li[class$="_item"]:last-child::before{bottom:calc(100% - 18px)}
${TP} li[class$="_item"]:only-child::before{display:none}
${TP} li[class$="_item"][data-status="completed"]::before{background:linear-gradient(180deg,rgba(${CYAN},.7),rgba(${CYAN},.35))}
${TP} li[class$="_item"][data-status="completed"]:first-child::before{top:18px}
${TP} [class$="_glyph"]{position:relative;z-index:1;width:26px !important;height:26px !important;border-radius:50%;corner-shape:round;
  box-sizing:border-box;background:#150f2b;box-shadow:inset 0 0 0 1.5px rgba(255,255,255,.2)}
${TP} [class$="_glyph"] > *{display:none !important}
${TP} [class$="_glyph"]::after{content:counter(ae-td,decimal-leading-zero);font-size:10.5px;font-weight:700;line-height:1;
  font-variant-numeric:tabular-nums;color:rgba(226,218,245,.62);letter-spacing:.02em}
${TP} li[data-status="in_progress"] [class$="_glyph"]{background:radial-gradient(circle at 35% 30%,rgba(${PINK},1),rgba(${VIOLET},.95));
  box-shadow:0 0 0 3px rgba(${PINK},.18),0 0 16px -2px rgba(${PINK},.85)}
${TP} li[data-status="in_progress"] [class$="_glyph"]::after{color:#fff}
${TP} li[data-status="in_progress"] [class$="_glyph"]::before{content:"";position:absolute;inset:-5px;border-radius:50%;corner-shape:round;
  background:conic-gradient(from 0deg,rgba(${PINK},0),rgba(${PINK},.95) 30%,rgba(${CYAN},.9) 42%,rgba(${CYAN},0) 55%);
  -webkit-mask:radial-gradient(closest-side,transparent calc(100% - 2px),#000 calc(100% - 1.5px));
  mask:radial-gradient(closest-side,transparent calc(100% - 2px),#000 calc(100% - 1.5px));animation:ae-td-spin 1.6s linear infinite}
${TP} li[data-status="completed"] [class$="_glyph"]{background:linear-gradient(135deg,rgb(${CYAN}),rgba(${CYAN},.7));box-shadow:0 0 10px -3px rgba(${CYAN},.9)}
${TP} li[data-status="completed"] [class$="_glyph"]::after{content:"";width:14px;height:14px;background:#120c26;
  -webkit-mask:${CHECK} center/contain no-repeat;mask:${CHECK} center/contain no-repeat}
${TP} [class$="_content"]{padding-top:3px;white-space:normal !important;overflow:hidden;display:-webkit-box;-webkit-box-orient:vertical;
  -webkit-line-clamp:2;line-clamp:2;color:rgba(236,230,250,.86) !important;word-break:break-word}
${TP} li[data-status="completed"] [class$="_content"]{color:rgba(214,206,236,.46) !important;
  text-decoration:line-through;text-decoration-color:rgba(${CYAN},.4);text-decoration-thickness:1px}
${TP} li[data-status="in_progress"]{background:linear-gradient(90deg,rgba(${PINK},.17),rgba(${VIOLET},.08) 70%,rgba(${VIOLET},.02));
  box-shadow:inset 0 0 0 1px rgba(${PINK},.24)}
${TP} li[data-status="in_progress"] [class$="_content"]{color:#fff !important;font-weight:600;padding-right:50px}
${TP} li[data-status="in_progress"]::after{content:"进行中";position:absolute;right:8px;top:9px;padding:0 6px;border-radius:999px;corner-shape:round;
  font-size:10.5px;line-height:17px;font-weight:700;color:#fff;background:rgba(${PINK},.32);box-shadow:inset 0 0 0 1px rgba(${PINK},.55)}
${TP}[data-ae-todo-done] button[class$="_header"]::after{box-shadow:0 0 10px -2px rgba(${CYAN},.7)}
@keyframes ae-td-spin{to{transform:rotate(360deg)}}
@media (prefers-reduced-motion:reduce){${TP} li[data-status="in_progress"] [class$="_glyph"]::before{animation:none}}
${TPL}{background:linear-gradient(180deg,rgba(255,250,253,.96),rgba(247,240,252,.96)) !important;box-shadow:0 0 0 1px rgba(${PINK},.22),0 12px 26px -14px rgba(90,40,120,.35) !important}
${TPL} [class$="_title"]{color:#3a2550 !important}
${TPL} [class$="_progress"]{color:rgba(70,50,95,.6) !important}
${TPL} [class$="_content"]{color:#3a2a4f !important}
${TPL} li[data-status="completed"] [class$="_content"]{color:rgba(60,45,85,.45) !important}
${TPL} li[data-status="in_progress"] [class$="_content"]{color:#2a1840 !important}
${TPL} [class$="_glyph"]{background:#fff;box-shadow:inset 0 0 0 1.5px rgba(80,50,110,.25)}
${TPL} [class$="_glyph"]::after{color:rgba(70,50,95,.65)}
${TPL} li[class$="_item"]::before{background:rgba(80,50,110,.14)}
${TPL} button[class$="_header"]::after{background:linear-gradient(90deg,rgb(${PINK}),rgb(${VIOLET}),rgb(${CYAN})) 0 0/var(--ae-td,0%) 100% no-repeat,
    linear-gradient(90deg,transparent var(--ae-td,0%),rgba(${PINK},.45) var(--ae-td,0%) var(--ae-ta,0%),rgba(80,50,110,.12) var(--ae-ta,0%))}
${TPL} [class$="_chevron"]{color:#5a3f78 !important;background:rgba(80,50,110,.06)}
/* ================= popups: Starlight Prism Glass (session menu, mode picker, echo jobs, + trigger menu) =================
   Luminous translucent liquid-glass sheets that let the starlight dusk sky breathe through
   while keeping crisp WCAG contrast, specular rim highlights, semantic gem icon chips,
   card-separated mode options, telemetry job cards, and Raycast-grade slash/add palette. */

/* --- 0. Shared Prism Glass Shell (Dark) --- */
${PD} ${SURF}${X}{
  border-radius:20px !important;
  corner-shape:round;
  border:1px solid rgba(255,222,244,.22) !important;
  background:transparent !important;
  box-shadow:
    0 26px 58px -14px rgba(5,2,18,.78),
    0 10px 28px -12px rgba(${PINK},.32),
    0 0 0 1px rgba(${PINK},.14),
    inset 0 1px 0 rgba(255,255,255,.32),
    inset 0 -1px 0 rgba(${CYAN},.18) !important;
  animation:ae-pop-in .2s cubic-bezier(.16,1,.3,1);
}
${PD} ${SURF}[data-anchor-side="top"]${X}{transform-origin:50% 100%}
${PD} ${SURF}[data-anchor-side="bottom"]${X}{transform-origin:50% 0%}
${PD} ${SURF} > ${MAT}${X}{
  border-radius:inherit !important;
  background:
    radial-gradient(100% 54% at 8% 0%,rgba(${PINK},.31),transparent 62%),
    radial-gradient(90% 60% at 96% 100%,rgba(${CYAN},.22),transparent 60%),
    radial-gradient(72% 48% at 52% 24%,rgba(${VIOLET},.19),transparent 72%),
    linear-gradient(166deg,rgba(46,31,80,.86) 0%,rgba(25,18,50,.9) 54%,rgba(16,12,35,.93) 100%) !important;
  -webkit-backdrop-filter:blur(30px) saturate(1.6) brightness(1.05) !important;
  backdrop-filter:blur(30px) saturate(1.6) brightness(1.05) !important;
}
${PD} ${SURF}${X}::before{
  content:"";
  position:absolute;
  left:20px;right:20px;top:0;height:1.5px;z-index:2;pointer-events:none;
  background:linear-gradient(90deg,transparent,rgba(${PINK},.85) 26%,rgba(255,255,255,.92) 50%,rgba(${CYAN},.85) 74%,transparent);
  opacity:.9;
}

/* sleek translucent scrollbars inside all popups */
${PD} :is([class*="_viewport_70kcw"],[class*="_3e4SsG_viewport"],[class*="QsffPG_menuBody"],[class*="QsffPG_panel"])${X}{
  scrollbar-width:thin;
  scrollbar-color:rgba(${PINK},.34) transparent;
}
${PD} :is([class*="_viewport_70kcw"],[class*="_3e4SsG_viewport"],[class*="QsffPG_menuBody"],[class*="QsffPG_panel"])${X}::-webkit-scrollbar{width:4px !important;height:4px !important}
${PD} :is([class*="_viewport_70kcw"],[class*="_3e4SsG_viewport"],[class*="QsffPG_menuBody"],[class*="QsffPG_panel"])${X}::-webkit-scrollbar-track{background:transparent !important;margin:8px 0}
${PD} :is([class*="_viewport_70kcw"],[class*="_3e4SsG_viewport"],[class*="QsffPG_menuBody"],[class*="QsffPG_panel"])${X}::-webkit-scrollbar-thumb{border-radius:999px !important;background:linear-gradient(180deg,rgba(${PINK},.48),rgba(${CYAN},.42)) !important;border:0 !important}

/* --- 1. Context & Session "..." Menus (_list_70kcw) --- */
${PD} [class*="_list_70kcw"]${SURF}${X}{
  padding:8px !important;
  min-width:min(198px,calc(100vw - 24px)) !important;
}
${PD} ${SURF} [class*="_viewport_70kcw"]${X}{display:flex;flex-direction:column;gap:2px}
${PD} ${SURF} ${MI}${X}{
  position:relative;
  min-height:40px !important;
  padding:7px 11px 7px 8px !important;
  gap:11px !important;
  border-radius:13px !important;
  corner-shape:round;
  font-size:14px !important;
  font-weight:500;
  letter-spacing:.15px;
  color:#f7f2ff !important;
  transition:background .16s ease,box-shadow .16s ease,transform .1s ease,color .14s ease;
}
${PD} ${SURF} ${MI}${X}:is(:hover,:focus-visible):not(:disabled){
  background:linear-gradient(95deg,rgba(${PINK},.24),rgba(${VIOLET},.14) 68%,rgba(${CYAN},.08)) !important;
  box-shadow:inset 0 0 0 1px rgba(${PINK},.32),inset 0 1px 0 rgba(255,255,255,.16) !important;
  color:#ffffff !important;
}
${PD} ${SURF} ${MI}${X}:active:not(:disabled){transform:scale(.982)}

/* luminous gem icon chips */
${PD} ${SURF} [class*="_itemIcon_70kcw"]${X}{
  width:30px !important;height:30px !important;flex:none;
  display:inline-flex !important;align-items:center;justify-content:center;
  border-radius:10px !important;corner-shape:round;
  background:linear-gradient(145deg,rgba(${PINK},.24),rgba(${VIOLET},.14)) !important;
  box-shadow:inset 0 1px 0 rgba(255,255,255,.26),inset 0 0 0 1px rgba(${PINK},.28),0 4px 10px -4px rgba(${PINK},.35) !important;
  color:var(--ae-pink-soft,#ffd0ec) !important;
  transition:background .16s ease,box-shadow .16s ease,color .14s ease,transform .16s ease;
}
${PD} ${SURF} [class*="_itemIcon_70kcw"] svg${X}{width:15px !important;height:15px !important}
${PD} ${SURF} ${MI}${X}:is(:hover,:focus-visible):not(:disabled) [class*="_itemIcon_70kcw"]{
  background:linear-gradient(145deg,rgba(${PINK},.44),rgba(${VIOLET},.26)) !important;
  box-shadow:inset 0 1px 0 rgba(255,255,255,.4),inset 0 0 0 1px rgba(${PINK},.55),0 0 14px -2px rgba(${PINK},.55) !important;
  color:#ffffff !important;
  transform:translateY(-.5px);
}

/* utility items after separator (e.g. Copy Session ID): cyan crystal accent */
${PD} ${SURF} [class*="_viewport_70kcw"] [class*="_separator_70kcw"] ~ [class*="_itemWrap_70kcw"] ${MI}:not([class*="_danger_70kcw"]) [class*="_itemIcon_70kcw"]${X}{
  background:linear-gradient(145deg,rgba(${CYAN},.22),rgba(${VIOLET},.14)) !important;
  box-shadow:inset 0 1px 0 rgba(255,255,255,.24),inset 0 0 0 1px rgba(${CYAN},.32),0 4px 10px -4px rgba(${CYAN},.32) !important;
  color:#9cf0ff !important;
}
${PD} ${SURF} [class*="_viewport_70kcw"] [class*="_separator_70kcw"] ~ [class*="_itemWrap_70kcw"] ${MI}:not([class*="_danger_70kcw"])${X}:is(:hover,:focus-visible):not(:disabled){
  background:linear-gradient(95deg,rgba(${CYAN},.2),rgba(${VIOLET},.12)) !important;
  box-shadow:inset 0 0 0 1px rgba(${CYAN},.34),inset 0 1px 0 rgba(255,255,255,.16) !important;
}

/* footer items (e.g. Archive session): warm starlight amber-gold accent */
${PD} ${SURF} [class*="_footer_70kcw"]${X}{margin-top:2px !important;padding-top:2px !important;border-top:0 !important}
${PD} ${SURF} [class*="_footer_70kcw"] ${MI}:not([class*="_danger_70kcw"])${X}{color:#ffebd0 !important}
${PD} ${SURF} [class*="_footer_70kcw"] ${MI}:not([class*="_danger_70kcw"]) [class*="_itemIcon_70kcw"]${X}{
  background:linear-gradient(145deg,rgba(${GOLD},.24),rgba(${PINK},.14)) !important;
  box-shadow:inset 0 1px 0 rgba(255,255,255,.26),inset 0 0 0 1px rgba(${GOLD},.36),0 4px 10px -4px rgba(${GOLD},.32) !important;
  color:#ffe09e !important;
}
${PD} ${SURF} [class*="_footer_70kcw"] ${MI}:not([class*="_danger_70kcw"])${X}:is(:hover,:focus-visible):not(:disabled){
  background:linear-gradient(95deg,rgba(${GOLD},.2),rgba(${PINK},.14)) !important;
  box-shadow:inset 0 0 0 1px rgba(${GOLD},.42),inset 0 1px 0 rgba(255,255,255,.18) !important;
  color:#fff6e6 !important;
}

/* danger items */
${PD} ${SURF} [class*="_danger_70kcw"]${X}{color:#ffb0c0 !important}
${PD} ${SURF} [class*="_danger_70kcw"] [class*="_itemIcon_70kcw"]${X}{
  background:linear-gradient(145deg,rgba(255,88,124,.26),rgba(255,88,124,.12)) !important;
  box-shadow:inset 0 1px 0 rgba(255,255,255,.22),inset 0 0 0 1px rgba(255,104,138,.42) !important;
  color:#ff94ac !important;
}
${PD} ${SURF} [class*="_danger_70kcw"]${X}:is(:hover,:focus-visible):not(:disabled){
  background:linear-gradient(95deg,rgba(255,88,124,.26),rgba(255,88,124,.1)) !important;
  box-shadow:inset 0 0 0 1px rgba(255,104,138,.46) !important;
}

/* starlight hairline separator & section label */
${PD} ${SURF} [class*="_separator_70kcw"]${X}{
  height:1px !important;margin:6px 10px !important;
  background:linear-gradient(90deg,transparent,rgba(${PINK},.38) 30%,rgba(${CYAN},.36) 70%,transparent) !important;
}
${PD} ${SURF} [class*="_label_70kcw"]${X}{color:rgba(${CYAN},.9) !important;font-size:11px !important;letter-spacing:.12em;font-weight:600}

/* selected state + radiant check gem */
${PD} ${SURF} svg[class*="_check_70kcw"]${X}{
  width:24px !important;height:24px !important;padding:4.5px;box-sizing:border-box;align-self:center;flex:none;
  border-radius:50% !important;corner-shape:round;
  background:linear-gradient(135deg,var(--ae-pink,#ff7ac4),rgba(${VIOLET},1) 72%,rgba(${CYAN},.85)) !important;
  color:#ffffff !important;
  box-shadow:inset 0 1px 0 rgba(255,255,255,.45),0 0 14px rgba(${PINK},.6) !important;
}
${PD} ${SURF} ${MI}[class*="_selected_70kcw"]${X}{
  background:linear-gradient(108deg,rgba(${PINK},.26),rgba(${VIOLET},.15) 62%,rgba(${CYAN},.12)) !important;
  box-shadow:inset 0 0 0 1px rgba(${PINK},.48),inset 0 1px 0 rgba(255,255,255,.22),0 6px 18px -8px rgba(${PINK},.55) !important;
}
@media (max-width:760px){${PD} ${SURF} ${MI}${X}{min-height:43px !important}}
@keyframes ae-pop-in{from{opacity:0;transform:translateY(-6px) scale(.965)}to{opacity:1;transform:none}}
@media (prefers-reduced-motion:reduce){${PD} ${SURF}${X}{animation:none}}

/* --- 2. Resonance Mode Picker (agent preset selector cards) --- */
${PD} [class*="_list_70kcw"]${SURF}:has([class*="cubgiG_item"])${X}{
  padding:9px !important;
  max-height:min(66dvh,470px) !important;
}
${PD} ${SURF}:has([class*="cubgiG_item"]) [class*="_viewport_70kcw"]${X}{
  gap:6px !important;
  padding-right:2px;
}
${PD} ${SURF} ${MI}${X}:has([class*="cubgiG_item"]){
  position:relative;
  overflow:hidden;
  align-items:center !important;
  padding:10px 12px 10px 14px !important;
  margin:0 !important;
  border-radius:14px !important;
  background:linear-gradient(160deg,rgba(255,255,255,.065),rgba(255,255,255,.025)) !important;
  box-shadow:inset 0 0 0 1px rgba(255,255,255,.085),inset 0 1px 0 rgba(255,255,255,.1) !important;
}
${PD} ${SURF} ${MI}${X}:has([class*="cubgiG_item"]):is(:hover,:focus-visible):not(:disabled){
  background:linear-gradient(115deg,rgba(${PINK},.18),rgba(${VIOLET},.12) 65%,rgba(${CYAN},.08)) !important;
  box-shadow:inset 0 0 0 1px rgba(${PINK},.34),inset 0 1px 0 rgba(255,255,255,.18) !important;
}
/* active mode card: luminous resonance pillar on the left */
${PD} ${SURF} ${MI}[class*="_selected_70kcw"]${X}:has([class*="cubgiG_item"]){
  background:
    radial-gradient(90% 100% at 0% 50%,rgba(${PINK},.26),transparent 65%),
    linear-gradient(112deg,rgba(${PINK},.22),rgba(${VIOLET},.16) 56%,rgba(${CYAN},.14)) !important;
  box-shadow:
    inset 0 0 0 1px rgba(${PINK},.52),
    inset 0 1px 0 rgba(255,255,255,.26),
    0 8px 22px -10px rgba(${PINK},.58) !important;
}
${PD} ${SURF} ${MI}[class*="_selected_70kcw"]${X}:has([class*="cubgiG_item"])::before{
  content:"";
  position:absolute;
  left:4px;top:9px;bottom:9px;width:3px;border-radius:999px;
  background:linear-gradient(180deg,var(--ae-pink,#ff7ac4),var(--ae-cyan,#78e2ff));
  box-shadow:0 0 10px rgba(${PINK},.85),0 0 6px rgba(${CYAN},.6);
}
${PD} ${SURF} [class*="cubgiG_item"]:not([class*="Name"]):not([class*="Desc"])${X}{gap:4px !important}
${PD} ${SURF} [class*="cubgiG_itemName"]${X}{
  font-size:15px !important;line-height:20px !important;letter-spacing:.4px;
  color:#f2e8ff !important;gap:7px !important;
}
${PD} ${SURF} [class*="cubgiG_itemName"]${X}::before{
  filter:drop-shadow(0 0 5px rgba(${CYAN},.65));
}
${PD} ${SURF} [class*="_selected_70kcw"] [class*="cubgiG_itemName"]${X}{
  color:#fff3fa !important;
  text-shadow:0 0 12px rgba(${PINK},.55);
}
${PD} ${SURF} [class*="_selected_70kcw"] [class*="cubgiG_itemName"]${X}::before{
  background:linear-gradient(135deg,var(--ae-pink,#ff7ac4),var(--ae-cyan,#78e2ff)) !important;
  filter:drop-shadow(0 0 6px rgba(${PINK},.8));
}
${PD} ${SURF} [class*="cubgiG_itemDesc"]${X}{
  font-size:12px !important;line-height:17px !important;
  color:rgba(224,214,250,.66) !important;
  padding-left:19px !important;
}
${PD} ${SURF} [class*="_selected_70kcw"] [class*="cubgiG_itemDesc"]${X}{color:rgba(248,242,255,.88) !important}
@media (max-width:760px){
  ${PD} [class*="_list_70kcw"]${SURF}:has([class*="cubgiG_item"])${X}{max-height:min(55dvh,408px) !important;padding:8px !important}
  ${PD} ${SURF} ${MI}${X}:has([class*="cubgiG_item"]){padding:8px 11px 8px 14px !important}
  ${PD} ${SURF} [class*="cubgiG_itemDesc"]${X}{line-height:15.5px !important}
}

/* --- 3. Echo Background-Jobs Panel (QsffPG_menu) --- */
${PD} [class*="QsffPG_menu"]${SURF}${X}{
  border-color:rgba(${CYAN},.36) !important;
  box-shadow:
    0 26px 58px -14px rgba(5,2,18,.78),
    0 10px 28px -12px rgba(${CYAN},.34),
    0 0 0 1px rgba(${CYAN},.16),
    inset 0 1px 0 rgba(255,255,255,.32),
    inset 0 -1px 0 rgba(${PINK},.16) !important;
}
${PD} [class*="QsffPG_menu"]${SURF} > ${MAT}${X}{
  background:
    radial-gradient(100% 54% at 10% 0%,rgba(${CYAN},.28),transparent 62%),
    radial-gradient(90% 60% at 94% 100%,rgba(${PINK},.22),transparent 60%),
    radial-gradient(68% 46% at 50% 28%,rgba(${VIOLET},.18),transparent 72%),
    linear-gradient(166deg,rgba(28,34,74,.87) 0%,rgba(21,18,48,.91) 54%,rgba(15,12,33,.94) 100%) !important;
}
${PD} [class*="QsffPG_menu"]${SURF}${X}::before{
  background:linear-gradient(90deg,transparent,rgba(${CYAN},.9) 26%,rgba(255,255,255,.94) 50%,rgba(${PINK},.8) 74%,transparent);
}
${PD} [class*="QsffPG_menuBody"]${X}{background:transparent !important;padding:10px !important;gap:7px !important}
${PD} [class*="QsffPG_sectionHeader"]${X}{
  display:flex !important;align-items:center;gap:7px;
  margin:4px 2px 2px !important;padding:6px 6px 3px !important;
  border-top:1px solid rgba(255,255,255,.08) !important;
  font-size:11px !important;font-weight:600;letter-spacing:.14em;
  color:rgba(${CYAN},.92) !important;
}
${PD} [class*="QsffPG_sectionHeader"]:first-child${X}{border-top:0 !important;margin-top:0 !important;padding-top:2px !important}
${PD} [class*="QsffPG_sectionHeader"]:not(:has(button))${X}{justify-content:flex-start !important}
${PD} [class*="QsffPG_sectionHeader"]:first-child:not(:has(button))${X}::before{
  content:"";width:7px;height:7px;border-radius:50%;corner-shape:round;flex:none;
  background:var(--ae-pink,#ff7ac4);
  box-shadow:0 0 0 3px rgba(${PINK},.22),0 0 10px var(--ae-pink,#ff7ac4);
  animation:ae-twinkle 1.6s ease-in-out infinite;
}
${PD} [class*="QsffPG_rowLineLive"]${X}{
  position:relative;overflow:hidden;
  align-items:center !important;
  padding:8px 10px 8px 14px !important;
  border-radius:14px !important;corner-shape:round;
  background:
    radial-gradient(80% 100% at 0% 50%,rgba(${CYAN},.2),transparent 65%),
    linear-gradient(108deg,rgba(${CYAN},.15),rgba(${VIOLET},.12) 64%,rgba(${PINK},.09)) !important;
  box-shadow:inset 0 0 0 1px rgba(${CYAN},.34),inset 0 1px 0 rgba(255,255,255,.2),0 6px 18px -10px rgba(${CYAN},.45) !important;
}
${PD} [class*="QsffPG_rowLineLive"]${X}::before{
  content:"";position:absolute;left:4px;top:9px;bottom:9px;width:2.5px;border-radius:999px;
  background:linear-gradient(180deg,var(--ae-cyan,#78e2ff),var(--ae-pink,#ff7ac4));
  box-shadow:0 0 8px rgba(${CYAN},.85);
}
${PD} [class*="QsffPG_rowLineLive"] [class*="QsffPG_row"]${X}{background:transparent !important;padding:2px 4px !important}
${PD} [class*="QsffPG_rowSettled"]${X}{
  border-radius:13px !important;corner-shape:round;
  padding:6px 10px !important;
  background:rgba(255,255,255,.045) !important;
  box-shadow:inset 0 0 0 1px rgba(255,255,255,.08) !important;
  opacity:.9;
  transition:background .14s ease,box-shadow .14s ease,opacity .14s ease;
}
${PD} [class*="QsffPG_rowSettled"]${X}:hover{
  background:rgba(255,255,255,.085) !important;
  box-shadow:inset 0 0 0 1px rgba(${CYAN},.24) !important;
  opacity:1;
}
${PD} [class*="QsffPG_label"]${X}{color:#f8f5ff !important;font-weight:600;font-size:12.5px !important}
${PD} [class*="QsffPG_kind"]${X}{
  border-radius:999px !important;padding:1px 8px !important;
  font-size:10.5px !important;font-weight:600;letter-spacing:.04em;
  background:linear-gradient(135deg,rgba(${CYAN},.22),rgba(${VIOLET},.16)) !important;
  color:#9ef0ff !important;
  box-shadow:inset 0 0 0 1px rgba(${CYAN},.36),inset 0 1px 0 rgba(255,255,255,.2) !important;
}
${PD} :is([class*="QsffPG_status"],[class*="QsffPG_secondary"])${X}{color:rgba(228,220,252,.68) !important}
${PD} [class*="QsffPG_duration"]${X}{
  color:#9ceeff !important;font-variant-numeric:tabular-nums;
  font-size:11px !important;font-weight:500;
}
${PD} [class*="QsffPG_menu"] [class*="QsffPG_rowDot"]${X}{
  color:var(--ae-pink,#ff7ac4) !important;border-radius:50% !important;
  filter:drop-shadow(0 0 5px rgba(${PINK},.7));
}
${PD} [class*="QsffPG_chevronBox"]${X}{
  width:28px !important;height:28px !important;border-radius:50% !important;corner-shape:round;
  background:linear-gradient(160deg,rgba(255,255,255,.14),rgba(255,255,255,.05)) !important;
  box-shadow:inset 0 1px 0 rgba(255,255,255,.26),inset 0 0 0 1px rgba(255,255,255,.18) !important;
  border:0 !important;color:#f3eeff !important;
  transition:background .14s ease,transform .14s ease;
}
${PD} button[class*="QsffPG_stop"]${X}{
  min-width:28px !important;height:28px !important;align-self:center;
  border-radius:999px !important;corner-shape:round;border:0 !important;
  background:linear-gradient(145deg,rgba(${PINK},.24),rgba(255,95,138,.12)) !important;
  box-shadow:inset 0 1px 0 rgba(255,255,255,.26),inset 0 0 0 1px rgba(${PINK},.48) !important;
  color:#ffd0e9 !important;
  transition:background .16s ease,box-shadow .16s ease,transform .1s ease;
}
${PD} button[class*="QsffPG_stop"]${X}:hover{
  background:linear-gradient(145deg,rgba(255,95,138,.4),rgba(${PINK},.26)) !important;
  color:#ffffff !important;
}
${PD} button[class*="QsffPG_stopArmed"]${X}{
  padding:0 11px !important;
  background:linear-gradient(95deg,#ff5685,var(--ae-pink,#ff7ac4)) !important;
  color:#ffffff !important;
  box-shadow:inset 0 1px 0 rgba(255,255,255,.35),0 0 16px rgba(255,86,133,.58) !important;
}
${PD} :is(button[class*="QsffPG_sectionToggle"],button[class*="QsffPG_sectionClear"])${X}{
  border-radius:999px !important;padding:3px 10px !important;
  background:rgba(255,255,255,.06) !important;
  box-shadow:inset 0 0 0 1px rgba(255,255,255,.12) !important;
  color:rgba(236,230,255,.84) !important;
  transition:background .14s ease,color .14s ease;
}
${PD} button[class*="QsffPG_sectionClear"]${X}{color:#ffcae6 !important;box-shadow:inset 0 0 0 1px rgba(${PINK},.28) !important}
${PD} :is(button[class*="QsffPG_sectionToggle"],button[class*="QsffPG_sectionClear"])${X}:hover{
  background:rgba(${PINK},.2) !important;color:#ffffff !important;
}
${PD} [class*="QsffPG_panel"]${X}{
  margin:6px 2px 2px !important;padding:2px !important;
  border-radius:14px !important;corner-shape:round;
  border:1px solid rgba(${CYAN},.26) !important;
  background:rgba(8,6,22,.64) !important;
  box-shadow:inset 0 2px 10px rgba(0,0,0,.45),inset 0 1px 0 rgba(255,255,255,.08) !important;
}
${PD} [class*="QsffPG_notice"]${X}{
  padding:10px 12px !important;margin:2px !important;border-radius:12px !important;
  background:rgba(255,255,255,.04) !important;
  color:rgba(228,220,252,.72) !important;text-align:center;
}

/* --- 4. Composer "+" Add & Slash Command Palette (_3e4SsG_menu) --- */
/* Gently step #aemeath-pet behind while the trigger menu or a question card is open so it never covers their text */
html[data-aemeath][data-ae-skin]:has([data-trigger-menu],[data-question-key],[data-approval-key],[class*="LVzXQa_frame"]) #aemeath-pet${X}{
  z-index:0 !important;
  opacity:.14 !important;
  pointer-events:none !important;
}
html[data-aemeath][data-ae-skin]:has([data-trigger-menu],[data-question-key],[data-approval-key],[class*="LVzXQa_frame"]) #aemeath-pet .ae-pet-body${X},
html[data-aemeath][data-ae-skin]:has([data-trigger-menu],[data-question-key],[data-approval-key],[class*="LVzXQa_frame"]) #aemeath-pet .ae-pet-bubble${X}{
  opacity:.14 !important;
  transition:opacity .16s ease !important;
}
${PD} :is([data-composer-seat],[data-composer-card]):has([data-trigger-menu])${X},
${PL} :is([data-composer-seat],[data-composer-card]):has([data-trigger-menu])${X}{
  z-index:60 !important;
}
${PD} [class*="_3e4SsG_menu"]${SURF}${X}{
  padding:7px !important;
  bottom:calc(100% + 8px) !important;
}
/* Strip the double-nested border/solid box injected by generic [role="listbox"] rule */
${PD} [class*="_3e4SsG_menu"] [class*="_3e4SsG_viewport"]${X}{
  border:0 !important;
  border-radius:13px !important;
  background:transparent !important;
  box-shadow:none !important;
  padding:2px 4px 4px 2px !important;
  gap:2px !important;
}
/* Soften bottom overflow fade so there is no hard bar */
${PD} [class*="_3e4SsG_menu"][data-overflow-below]${X}::after{
  height:22px !important;
  left:8px !important;right:12px !important;bottom:7px !important;
  border-radius:0 0 13px 13px;
  background:linear-gradient(to bottom,transparent,rgba(18,13,38,.78)) !important;
}
${PD} [class*="_3e4SsG_sectionTitle"]${X}{
  display:flex !important;align-items:center;gap:7px;
  min-height:24px !important;
  padding:7px 9px 4px !important;
  font-size:11px !important;font-weight:600 !important;letter-spacing:.12em;
  color:rgba(${CYAN},.9) !important;
}
${PD} [class*="_3e4SsG_sectionTitle"]:not(:first-child)${X}{
  margin-top:6px !important;padding-top:9px !important;
  border-top:1px solid rgba(255,255,255,.08);
}
${PD} [class*="_3e4SsG_sectionTitle"]${X}::before{
  content:"";width:5px;height:5px;border-radius:1.5px;transform:rotate(45deg);flex:none;
  background:linear-gradient(135deg,var(--ae-pink,#ff7ac4),var(--ae-cyan,#78e2ff));
  box-shadow:0 0 7px rgba(${CYAN},.7);
}
${PD} [role="option"][class*="_3e4SsG_item"]${X}{
  position:relative;
  min-height:40px !important;
  padding:6px 10px 6px 11px !important;
  gap:9px !important;
  align-items:center !important;
  border-radius:12px !important;corner-shape:round;
  background:transparent !important;
  color:#f5f0ff !important;
  transition:background .15s ease,box-shadow .15s ease,transform .1s ease;
}
${PD} [role="option"][class*="_3e4SsG_item"]:is(:hover,:focus-visible,[class*="_3e4SsG_active"],[aria-selected="true"])${X}{
  background:linear-gradient(100deg,rgba(${PINK},.26),rgba(${VIOLET},.16) 58%,rgba(${CYAN},.1)) !important;
  box-shadow:inset 0 0 0 1px rgba(${PINK},.44),inset 0 1px 0 rgba(255,255,255,.2),0 6px 16px -8px rgba(${PINK},.5) !important;
  color:#ffffff !important;
}
${PD} [role="option"][class*="_3e4SsG_item"]:is([class*="_3e4SsG_active"],[aria-selected="true"])${X}::before{
  content:"";position:absolute;left:3.5px;top:9px;bottom:9px;width:2.5px;border-radius:999px;
  background:linear-gradient(180deg,var(--ae-pink,#ff7ac4),var(--ae-cyan,#78e2ff));
  box-shadow:0 0 8px rgba(${PINK},.85);
}
${PD} [role="option"][class*="_3e4SsG_item"]:active${X}{transform:scale(.988)}
${PD} [class*="_3e4SsG_itemIcon"]${X}{
  width:27px !important;height:27px !important;min-height:27px !important;padding:0 !important;flex:none;
  display:inline-flex !important;align-items:center !important;justify-content:center !important;
  border-radius:9px !important;corner-shape:round;
  background:linear-gradient(145deg,rgba(${PINK},.2),rgba(${VIOLET},.14)) !important;
  box-shadow:inset 0 1px 0 rgba(255,255,255,.22),inset 0 0 0 1px rgba(${PINK},.24) !important;
  color:var(--ae-pink-soft,#ffd0ec) !important;
  transition:background .15s ease,box-shadow .15s ease,color .14s ease;
}
${PD} [class*="_3e4SsG_itemIcon"] svg${X}{width:14px !important;height:14px !important}
${PD} [role="option"][class*="_3e4SsG_item"]:is(:hover,[class*="_3e4SsG_active"],[aria-selected="true"]) [class*="_3e4SsG_itemIcon"]${X}{
  background:linear-gradient(145deg,rgba(${PINK},.44),rgba(${CYAN},.24)) !important;
  box-shadow:inset 0 1px 0 rgba(255,255,255,.38),inset 0 0 0 1px rgba(${PINK},.55),0 0 10px rgba(${PINK},.45) !important;
  color:#ffffff !important;
}
${PD} [class*="_3e4SsG_itemName"]${X}{
  min-height:0 !important;padding:0 !important;
  font-size:13.5px !important;font-weight:600;line-height:20px !important;letter-spacing:.15px;color:#faf6ff !important;
}
/* Raycast-style compact kbd pill for command alias */
${PD} [class*="_3e4SsG_itemAlias"]${X}{
  max-width:none !important;min-height:0 !important;height:auto !important;align-self:center !important;
  display:inline-flex !important;align-items:center !important;
  padding:1px 7px !important;
  border-radius:6px !important;corner-shape:round;
  background:rgba(255,255,255,.085) !important;
  box-shadow:inset 0 0 0 1px rgba(255,255,255,.15),inset 0 1px 0 rgba(255,255,255,.12) !important;
  font-family:ui-monospace,SFMono-Regular,Menlo,monospace !important;
  font-size:11px !important;line-height:17px !important;
  color:rgba(${CYAN},.92) !important;
}
${PD} [role="option"][class*="_3e4SsG_item"]:is(:hover,[class*="_3e4SsG_active"],[aria-selected="true"]) [class*="_3e4SsG_itemAlias"]${X}{
  background:rgba(${CYAN},.2) !important;
  box-shadow:inset 0 0 0 1px rgba(${CYAN},.38) !important;
  color:#cff8ff !important;
}
${PD} [class*="_3e4SsG_itemDescription"]${X}{
  min-height:0 !important;padding:0 !important;margin-left:10px !important;
  font-size:12px !important;line-height:17px !important;
  color:rgba(226,218,252,.66) !important;
}
${PD} [role="option"][class*="_3e4SsG_item"]:is(:hover,[class*="_3e4SsG_active"],[aria-selected="true"]) [class*="_3e4SsG_itemDescription"]${X}{
  color:rgba(248,242,255,.88) !important;
}
${PD} [class*="_3e4SsG_crumbs"]${X}{
  border-bottom:1px solid rgba(255,255,255,.1) !important;
  padding:4px 6px 6px !important;margin-bottom:4px !important;
}
${PD} [class*="_3e4SsG_crumb"]${X}{border-radius:7px !important;color:rgba(232,224,255,.7) !important}
${PD} [class*="_3e4SsG_crumbCurrent"]${X}{color:#fff !important;font-weight:600}
${PD} [class*="_3e4SsG_drill"]${X}{
  width:22px !important;height:22px !important;border-radius:7px !important;
  background:rgba(255,255,255,.07) !important;color:rgba(240,234,255,.82) !important;
}
${PD} [class*="_3e4SsG_drillHint"]${X}{
  border-radius:6px !important;padding:1px 6px !important;
  background:rgba(${PINK},.2) !important;color:#ffd4ec !important;
  box-shadow:inset 0 0 0 1px rgba(${PINK},.34);
}

/* ================= Light Scheme: Dawn Pearl Prism Glass ================= */
${PL} ${SURF}${X}{
  border-radius:20px !important;corner-shape:round;
  border:1px solid rgba(${PINK},.32) !important;
  background:transparent !important;
  box-shadow:
    0 22px 48px -14px rgba(102,52,118,.26),
    0 6px 18px -8px rgba(${PINK},.24),
    inset 0 1px 0 rgba(255,255,255,.95),
    inset 0 -1px 0 rgba(${CYAN},.24) !important;
  animation:ae-pop-in .2s cubic-bezier(.16,1,.3,1);
}
${PL} ${SURF} > ${MAT}${X}{
  border-radius:inherit !important;
  background:
    radial-gradient(96% 52% at 8% 0%,rgba(${PINK},.16),transparent 62%),
    radial-gradient(88% 58% at 96% 100%,rgba(${CYAN},.14),transparent 60%),
    linear-gradient(166deg,rgba(255,252,255,.96),rgba(251,244,254,.98)) !important;
  -webkit-backdrop-filter:blur(26px) saturate(1.45) brightness(1.03) !important;
  backdrop-filter:blur(26px) saturate(1.45) brightness(1.03) !important;
}
${PL} ${SURF}${X}::before{
  content:"";position:absolute;left:20px;right:20px;top:0;height:1.5px;z-index:2;pointer-events:none;
  background:linear-gradient(90deg,transparent,rgba(${PINK},.75) 28%,rgba(255,255,255,.98) 50%,rgba(${CYAN},.72) 72%,transparent);
}
${PL} [class*="_list_70kcw"]${SURF}${X}{padding:8px !important;min-width:min(198px,calc(100vw - 24px)) !important}
${PL} ${SURF} [class*="_viewport_70kcw"]${X}{display:flex;flex-direction:column;gap:2px}
${PL} ${SURF} ${MI}${X}{
  position:relative;min-height:40px !important;padding:7px 11px 7px 8px !important;gap:11px !important;
  border-radius:13px !important;corner-shape:round;font-size:14px !important;font-weight:500;color:#341f4b !important;
  transition:background .15s ease,box-shadow .15s ease,transform .1s ease;
}
${PL} ${SURF} ${MI}${X}:is(:hover,:focus-visible):not(:disabled){
  background:linear-gradient(95deg,rgba(${PINK},.16),rgba(${VIOLET},.08)) !important;
  box-shadow:inset 0 0 0 1px rgba(${PINK},.3) !important;
}
${PL} ${SURF} [class*="_itemIcon_70kcw"]${X}{
  width:30px !important;height:30px !important;border-radius:10px !important;corner-shape:round;
  background:linear-gradient(145deg,rgba(${PINK},.18),rgba(${VIOLET},.08)) !important;
  box-shadow:inset 0 1px 0 rgba(255,255,255,.8),inset 0 0 0 1px rgba(${PINK},.26) !important;
  color:#b93580 !important;
}
${PL} ${SURF} [class*="_viewport_70kcw"] [class*="_separator_70kcw"] ~ [class*="_itemWrap_70kcw"] ${MI}:not([class*="_danger_70kcw"]) [class*="_itemIcon_70kcw"]${X}{
  background:linear-gradient(145deg,rgba(${CYAN},.2),rgba(${VIOLET},.08)) !important;
  box-shadow:inset 0 1px 0 rgba(255,255,255,.8),inset 0 0 0 1px rgba(${CYAN},.36) !important;
  color:#0e7a94 !important;
}
${PL} ${SURF} [class*="_footer_70kcw"] ${MI}:not([class*="_danger_70kcw"]) [class*="_itemIcon_70kcw"]${X}{
  background:linear-gradient(145deg,rgba(${GOLD},.28),rgba(${PINK},.1)) !important;
  box-shadow:inset 0 1px 0 rgba(255,255,255,.8),inset 0 0 0 1px rgba(210,140,40,.32) !important;
  color:#9c5d0b !important;
}
${PL} ${SURF} [class*="_separator_70kcw"]${X}{height:1px !important;margin:6px 10px !important;background:linear-gradient(90deg,transparent,rgba(${PINK},.36),rgba(${CYAN},.32),transparent) !important}
${PL} ${SURF} svg[class*="_check_70kcw"]${X}{
  width:24px !important;height:24px !important;padding:4.5px;box-sizing:border-box;align-self:center;
  border-radius:50% !important;corner-shape:round;
  background:linear-gradient(135deg,var(--ae-pink,#ff7ac4),rgba(${VIOLET},1)) !important;color:#fff !important;
  box-shadow:0 4px 10px -2px rgba(${PINK},.45) !important;
}
${PL} ${SURF} ${MI}[class*="_selected_70kcw"]${X}{
  background:linear-gradient(108deg,rgba(${PINK},.2),rgba(${VIOLET},.1),rgba(${CYAN},.1)) !important;
  box-shadow:inset 0 0 0 1px rgba(${PINK},.42),inset 0 1px 0 rgba(255,255,255,.85) !important;
}
/* Light mode: mode cards */
${PL} [class*="_list_70kcw"]${SURF}:has([class*="cubgiG_item"])${X}{padding:9px !important;max-height:min(66dvh,470px) !important}
${PL} ${SURF}:has([class*="cubgiG_item"]) [class*="_viewport_70kcw"]${X}{gap:6px !important}
${PL} ${SURF} ${MI}${X}:has([class*="cubgiG_item"]){
  overflow:hidden;padding:10px 12px 10px 14px !important;border-radius:14px !important;
  background:rgba(255,255,255,.54) !important;
  box-shadow:inset 0 0 0 1px rgba(120,76,156,.14),inset 0 1px 0 rgba(255,255,255,.9) !important;
}
${PL} ${SURF} ${MI}[class*="_selected_70kcw"]${X}:has([class*="cubgiG_item"])::before{
  content:"";position:absolute;left:4px;top:9px;bottom:9px;width:3px;border-radius:999px;
  background:linear-gradient(180deg,var(--ae-pink,#ff7ac4),#1ba9c9);
}
${PL} ${SURF} [class*="cubgiG_itemName"]${X}{font-size:15px !important;line-height:20px !important;color:#9d2d6d !important}
${PL} ${SURF} [class*="cubgiG_itemDesc"]${X}{font-size:12px !important;line-height:17px !important;color:rgba(52,31,75,.68) !important;padding-left:19px !important}
/* Light mode: jobs panel */
${PL} [class*="QsffPG_menu"]${SURF}${X}{border-color:rgba(${CYAN},.46) !important}
${PL} [class*="QsffPG_menu"]${SURF}${X}::before{background:linear-gradient(90deg,transparent,rgba(${CYAN},.85),rgba(255,255,255,.95),rgba(${PINK},.65),transparent)}
${PL} [class*="QsffPG_menuBody"]${X}{background:transparent !important;padding:10px !important;gap:7px !important}
${PL} [class*="QsffPG_sectionHeader"]${X}{display:flex !important;align-items:center;gap:7px;font-size:11px !important;font-weight:600;letter-spacing:.14em;color:#0f758e !important}
${PL} [class*="QsffPG_sectionHeader"]:not(:has(button))${X}{justify-content:flex-start !important}
${PL} [class*="QsffPG_rowLineLive"]${X}{
  position:relative;overflow:hidden;border-radius:14px !important;padding:7px 9px 7px 11px !important;
  background:linear-gradient(108deg,rgba(${CYAN},.18),rgba(${VIOLET},.08)) !important;
  box-shadow:inset 0 0 0 1px rgba(${CYAN},.38),inset 0 1px 0 rgba(255,255,255,.85) !important;
}
${PL} [class*="QsffPG_rowSettled"]${X}{border-radius:13px !important;padding:6px 10px !important;background:rgba(255,255,255,.55) !important;box-shadow:inset 0 0 0 1px rgba(100,68,140,.14) !important}
${PL} [class*="QsffPG_label"]${X}{color:#2b1a40 !important;font-weight:600}
${PL} [class*="QsffPG_kind"]${X}{border-radius:999px !important;padding:1px 8px !important;font-size:10.5px !important;background:rgba(${CYAN},.22) !important;color:#0b687e !important}
${PL} [class*="QsffPG_duration"]${X}{color:#0f758e !important;font-variant-numeric:tabular-nums}
${PL} [class*="QsffPG_chevronBox"]${X}{width:28px !important;height:28px !important;border-radius:50% !important;background:rgba(255,255,255,.82) !important;box-shadow:inset 0 0 0 1px rgba(80,50,110,.18) !important;border:0 !important}
${PL} button[class*="QsffPG_stop"]${X}{min-width:28px !important;height:28px !important;align-self:center;border-radius:999px !important;border:0 !important;background:rgba(${PINK},.16) !important;box-shadow:inset 0 0 0 1px rgba(${PINK},.45) !important;color:#b93580 !important}
${PL} button[class*="QsffPG_stopArmed"]${X}{padding:0 11px !important;background:linear-gradient(95deg,#ff5685,var(--ae-pink,#ff7ac4)) !important;color:#fff !important}
${PL} :is(button[class*="QsffPG_sectionToggle"],button[class*="QsffPG_sectionClear"])${X}{border-radius:999px !important;padding:3px 10px !important}
${PL} [class*="QsffPG_panel"]${X}{margin:6px 2px 2px !important;border-radius:14px !important;border:1px solid rgba(${CYAN},.34) !important;background:rgba(255,255,255,.72) !important;box-shadow:none !important}
/* Light mode: "+" command palette */
${PL} [class*="_3e4SsG_menu"]${SURF}${X}{padding:7px !important;bottom:calc(100% + 8px) !important}
${PL} [class*="_3e4SsG_menu"] [class*="_3e4SsG_viewport"]${X}{border:0 !important;border-radius:13px !important;background:transparent !important;box-shadow:none !important;padding:2px 4px 4px 2px !important;gap:2px !important}
${PL} [class*="_3e4SsG_menu"][data-overflow-below]${X}::after{height:22px !important;left:8px !important;right:12px !important;bottom:7px !important;background:linear-gradient(to bottom,transparent,rgba(250,242,253,.9)) !important}
${PL} [class*="_3e4SsG_sectionTitle"]${X}{display:flex !important;align-items:center;gap:7px;padding:7px 9px 4px !important;font-size:11px !important;font-weight:600 !important;letter-spacing:.12em;color:#0f758e !important}
${PL} [role="option"][class*="_3e4SsG_item"]${X}{position:relative;min-height:40px !important;padding:6px 10px 6px 11px !important;gap:9px !important;align-items:center !important;border-radius:12px !important;background:transparent !important;color:#341f4b !important}
${PL} [role="option"][class*="_3e4SsG_item"]:is(:hover,:focus-visible,[class*="_3e4SsG_active"],[aria-selected="true"])${X}{background:linear-gradient(100deg,rgba(${PINK},.18),rgba(${VIOLET},.1)) !important;box-shadow:inset 0 0 0 1px rgba(${PINK},.36) !important}
${PL} [class*="_3e4SsG_itemIcon"]${X}{width:27px !important;height:27px !important;min-height:27px !important;padding:0 !important;display:inline-flex !important;align-items:center !important;justify-content:center !important;border-radius:9px !important;background:rgba(${PINK},.14) !important;box-shadow:inset 0 0 0 1px rgba(${PINK},.26) !important;color:#b93580 !important}
${PL} [class*="_3e4SsG_itemName"]${X}{min-height:0 !important;padding:0 !important;font-size:13.5px !important;font-weight:600;color:#2e1a44 !important}
${PL} [class*="_3e4SsG_itemAlias"]${X}{max-width:none !important;min-height:0 !important;height:auto !important;align-self:center !important;display:inline-flex !important;align-items:center !important;padding:1px 7px !important;border-radius:6px !important;background:rgba(120,76,156,.09) !important;box-shadow:inset 0 0 0 1px rgba(120,76,156,.18) !important;font-family:ui-monospace,monospace !important;font-size:11px !important;line-height:17px !important;color:#0e7a94 !important}
${PL} [class*="_3e4SsG_itemDescription"]${X}{min-height:0 !important;padding:0 !important;margin-left:10px !important;font-size:12px !important;color:rgba(52,31,75,.64) !important}
@keyframes ae-toast-in-b{from{opacity:0;transform:translate(-50%,14px) scale(.96)}to{opacity:1;transform:translate(-50%,0)}}
@keyframes ae-toast-out-b{to{opacity:0;visibility:hidden;transform:translate(-50%,10px) scale(.98)}}
@keyframes ae-toast-fade{to{opacity:0;visibility:hidden}}
@keyframes ae-toast-count{from{transform:scaleX(1)}to{transform:scaleX(0)}}

/* ================= ask-user question card: Starlight Inquiry glass =================
   The card replaces the composer while a question is pending. It shares the prism
   glass of the popups; its own <header> must shed the conversation-header chrome
   that the broad "[data-phase] header" rules would otherwise paint on it. */
${QD}${X}{
  position:relative;
  border-radius:22px !important;corner-shape:round;
  border:1px solid rgba(255,222,244,.22) !important;
  background:
    radial-gradient(110% 60% at 0% 0%,rgba(${PINK},.26),transparent 60%),
    radial-gradient(90% 55% at 100% 100%,rgba(${CYAN},.17),transparent 62%),
    radial-gradient(70% 45% at 55% 18%,rgba(${VIOLET},.16),transparent 72%),
    linear-gradient(166deg,rgba(46,31,80,.86) 0%,rgba(25,18,50,.91) 55%,rgba(16,12,35,.94) 100%) !important;
  -webkit-backdrop-filter:blur(26px) saturate(1.5);backdrop-filter:blur(26px) saturate(1.5);
  box-shadow:0 24px 54px -16px rgba(5,2,18,.8),0 10px 30px -14px rgba(${PINK},.36),inset 0 1px 0 rgba(255,255,255,.28),inset 0 -1px 0 rgba(${CYAN},.16) !important;
  padding:0 0 12px !important;
  animation:ae-q-in .28s cubic-bezier(.16,1,.3,1);
}
${QD}${X}::before{content:"";position:absolute;left:22px;right:22px;top:0;height:1.5px;z-index:1;pointer-events:none;
  background:linear-gradient(90deg,transparent,rgba(${PINK},.85) 26%,rgba(255,255,255,.92) 50%,rgba(${CYAN},.85) 74%,transparent);opacity:.9}
${QA}${X} > header{position:static !important;isolation:auto !important;z-index:auto !important;background:none !important;-webkit-backdrop-filter:none !important;backdrop-filter:none !important;
  border:0 !important;box-shadow:none !important;min-height:0 !important;height:auto !important;padding:14px 12px 0 18px !important;margin:0 !important;align-items:center !important;gap:10px !important}
${QA}${X} > header::before,${QA}${X} > header::after{content:none !important;display:none !important}
${QA}${X}[class*="Mbwy4a_cardMinimized"] > header{padding-bottom:12px !important;align-items:flex-start !important}
${QA}${X} [class*="Mbwy4a_headingBlock"]{padding:0 !important;margin:0 !important;display:flex;flex-direction:column;align-items:flex-start;gap:6px;min-width:0}
${QD}${X} [class*="Mbwy4a_eyebrow"]{display:inline-flex !important;align-items:center;gap:6px;max-width:100%;transform:none !important;margin:0 !important;padding:3px 10px 3px 8px !important;
  border-radius:999px;font-family:inherit !important;font-size:11.5px !important;line-height:16px !important;font-weight:600 !important;letter-spacing:.6px !important;color:rgb(${CYAN}) !important;
  background:linear-gradient(90deg,rgba(${CYAN},.15),rgba(${VIOLET},.10));box-shadow:inset 0 0 0 1px rgba(${CYAN},.28);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
${QA}${X} [class*="Mbwy4a_eyebrow"]::before{content:"";width:11px;height:11px;flex:none;background:currentColor;-webkit-mask:${SPARK} center/contain no-repeat;mask:${SPARK} center/contain no-repeat;filter:drop-shadow(0 0 3px currentColor)}
${QA}${X} [class*="Mbwy4a_headerActions"]{gap:6px !important;align-self:flex-start}
${QD}${X} button[class*="Mbwy4a_iconButton"]{width:28px !important;height:28px !important;min-width:28px !important;min-height:28px !important;padding:0 !important;margin:0 !important;
  border-radius:999px !important;corner-shape:round;border:0 !important;background:rgba(255,255,255,.06) !important;box-shadow:inset 0 0 0 1px rgba(255,222,244,.16) !important;
  color:rgba(255,236,248,.74) !important;-webkit-backdrop-filter:none !important;backdrop-filter:none !important;transform:none !important;transition:background .15s,color .15s,box-shadow .15s}
${QD}${X} button[class*="Mbwy4a_iconButton"]:hover:not(:disabled){background:rgba(${PINK},.18) !important;color:#fff !important;box-shadow:inset 0 0 0 1px rgba(${PINK},.42) !important}
${QA}${X} button[class*="Mbwy4a_iconButton"]:disabled{opacity:.32 !important}
${QA}${X} button[class*="Mbwy4a_iconButton"]::before,${QA}${X} button[class*="Mbwy4a_iconButton"]::after{content:none !important;display:none !important}
${QA}${X} button[class*="Mbwy4a_iconButton"] svg{width:15px !important;height:15px !important}
${QA}${X} [class*="Mbwy4a_questionTitle"]{margin:10px 20px 0 !important}
${QD}${X} [class*="Mbwy4a_title"]{font-family:inherit !important;font-size:16.5px !important;line-height:25px !important;font-weight:600 !important;letter-spacing:.2px !important;color:#fff4fb !important;text-shadow:0 0 18px rgba(${PINK},.22)}
${QA}${X} [class*="Mbwy4a_headingBlock"] [class*="Mbwy4a_title"]{font-size:15px !important;line-height:22px !important}
${QD}${X} [class*="Mbwy4a_detail"]{margin:6px 20px 2px !important;color:rgba(232,222,250,.74) !important;font-size:14px;line-height:22px}
${QA}${X} [class*="Mbwy4a_detail"] p{margin:0 0 4px}
${QA}${X} [class*="Mbwy4a_options"]{gap:8px !important;margin:8px 0 0 !important;padding:4px 12px 2px !important}
${QD}${X} [data-option-row]{border-radius:16px !important;corner-shape:round;border:1px solid rgba(255,222,244,.12) !important;margin:0 !important;position:relative;overflow:hidden;
  background:linear-gradient(180deg,rgba(255,255,255,.055),rgba(255,255,255,.02)) !important;box-shadow:inset 0 1px 0 rgba(255,255,255,.06) !important;
  transition:border-color .15s,background .15s,box-shadow .15s}
${QD}${X} [data-option-row][class*="Mbwy4a_optionRowInteractive"]:hover{border-color:rgba(${PINK},.38) !important;background:linear-gradient(180deg,rgba(${PINK},.12),rgba(${VIOLET},.06)) !important}
${QD}${X} [data-option-row]:is([class*="Mbwy4a_optionSelected"],:has(> button[aria-checked="true"])){border-color:rgba(${PINK},.7) !important;
  background:linear-gradient(100deg,rgba(${PINK},.26),rgba(${VIOLET},.16) 60%,rgba(${CYAN},.10)) !important;box-shadow:0 8px 22px -12px rgba(${PINK},.6),inset 0 1px 0 rgba(255,255,255,.14) !important}
${QA}${X} [data-option-row]:is([class*="Mbwy4a_optionSelected"],:has(> button[aria-checked="true"]))::before{content:"";position:absolute;left:0;top:10px;bottom:10px;width:3px;border-radius:0 3px 3px 0;
  background:linear-gradient(180deg,rgb(${PINK}),rgb(${CYAN}));box-shadow:0 0 10px rgba(${PINK},.8);pointer-events:none}
${QA}${X} [data-option-row] > button{border:0 !important;background:none !important;box-shadow:none !important;border-radius:inherit !important;margin:0 !important;padding:10px 14px 10px 12px !important;gap:10px !important}
${QA}${X} [data-option-row] :is([class*="Mbwy4a_optionCopy"],[data-option-line],[class*="Mbwy4a_optionLabel"]){border:0 !important;background:none !important;box-shadow:none !important;margin:0 !important;border-radius:0 !important}
${QD}${X} [class*="Mbwy4a_optionLabel"]{font-size:14.5px !important;font-weight:600 !important;color:#fdf1fa !important}
${QD}${X} [class*="Mbwy4a_description"]{color:rgba(226,214,246,.66) !important;font-size:12.5px !important;line-height:19px !important}
${QD}${X} [class*="Mbwy4a_number"]{width:22px !important;height:22px !important;flex:0 0 22px !important;margin-top:1px !important;border-radius:8px !important;corner-shape:round;
  font-family:inherit !important;font-size:12px !important;font-weight:700 !important;line-height:22px !important;color:#fff !important;
  background:linear-gradient(145deg,rgba(${PINK},.5),rgba(${VIOLET},.42)) !important;box-shadow:inset 0 1px 0 rgba(255,255,255,.32),0 0 0 1px rgba(${PINK},.3) !important}
${QD}${X} [data-option-row]:is([class*="Mbwy4a_optionSelected"],:has(> button[aria-checked="true"])) [class*="Mbwy4a_number"]{background:linear-gradient(145deg,rgb(${PINK}),rgb(${VIOLET})) !important;
  box-shadow:inset 0 1px 0 rgba(255,255,255,.45),0 0 12px rgba(${PINK},.6) !important}
${QA}${X} [class*="Mbwy4a_checkbox"]::before{width:16px !important;height:16px !important;border-radius:5px !important;border:1px solid rgba(255,222,244,.42) !important;background:rgba(255,255,255,.04)}
${QA}${X} [class*="Mbwy4a_checkboxChecked"]{color:#fff !important}
${QA}${X} [class*="Mbwy4a_checkboxChecked"]::before{border-color:transparent !important;background:linear-gradient(145deg,rgb(${PINK}),rgb(${VIOLET})) !important;box-shadow:0 0 10px rgba(${PINK},.55)}
${QD}${X} [class*="Mbwy4a_badge"]{border-radius:999px !important;padding:0 7px !important;font-size:10.5px !important;line-height:18px !important;font-weight:700 !important;letter-spacing:.4px;
  color:#3a2208 !important;background:linear-gradient(90deg,#ffe6ad,#ffc77a) !important;box-shadow:0 0 10px rgba(${GOLD},.35)}
${QD}${X} :is([class*="Mbwy4a_customRow"],[class*="Mbwy4a_customBlock"]){border-radius:16px !important;corner-shape:round;border:1px dashed rgba(255,222,244,.24) !important;
  background:rgba(10,6,24,.3) !important;transition:border-color .15s,background .15s,box-shadow .15s,opacity .15s}
${QA}${X} [class*="Mbwy4a_customRow"]{padding:9px 12px !important;gap:10px !important}
${QA}${X} [class*="Mbwy4a_customBlock"]{margin:8px 12px 0 !important}
${QD}${X} :is([class*="Mbwy4a_customRow"]:focus-within:not([class*="Mbwy4a_customRowYielded"]),[class*="Mbwy4a_customRowActive"],[class*="Mbwy4a_customBlock"]:focus-within){
  border-style:solid !important;border-color:rgba(${CYAN},.55) !important;background:rgba(${CYAN},.07) !important;box-shadow:0 0 0 3px rgba(${CYAN},.12) !important}
${QA}${X} [class*="Mbwy4a_customRowYielded"]:not(:focus-within){opacity:.62}
${QD}${X} [class*="Mbwy4a_customRow"] [class*="Mbwy4a_number"]{background:rgba(${CYAN},.14) !important;color:rgb(${CYAN}) !important;box-shadow:inset 0 0 0 1px rgba(${CYAN},.36) !important}
${QA}${X} [class*="Mbwy4a_field"]{border:0 !important;background:none !important;border-radius:0 !important}
${QD}${X} [class*="Mbwy4a_fieldInput"]{color:#fdf1fa !important;caret-color:rgb(${PINK});font-size:14px !important}
${QD}${X} [class*="Mbwy4a_fieldInput"]::placeholder{color:rgba(226,214,246,.45) !important}
${QA}${X} [class*="Mbwy4a_reviewNote"]{padding:6px 8px !important;color:rgba(226,214,246,.62) !important}
${QD}${X} > footer{align-items:center !important;margin:12px 12px 0 !important;padding:10px 2px 0 4px !important;border-top:1px solid rgba(255,222,244,.10) !important;gap:10px}
${QD}${X} [class*="Mbwy4a_progress"]{background:rgba(255,255,255,.06) !important;box-shadow:inset 0 0 0 1px rgba(255,222,244,.14);border-radius:999px;padding:0 9px !important;
  color:rgba(255,226,244,.88) !important;font-size:12.5px !important;font-weight:600 !important;font-variant-numeric:tabular-nums;word-spacing:0 !important;line-height:22px !important}
${QD}${X} [class*="Mbwy4a_feedback"]{color:rgb(${PINK}) !important;font-size:12.5px}
${QA}${X} [class*="Mbwy4a_footerActions"]{gap:8px !important}
${QA}${X} [class*="Mbwy4a_footerActions"] button{height:34px !important;padding:0 16px !important;border-radius:999px !important;corner-shape:round;border:0 !important;
  font-size:13.5px !important;font-weight:600 !important;letter-spacing:.3px;transform:none;transition:background .15s,box-shadow .15s,filter .15s,transform .1s}
${QA}${X} [class*="Mbwy4a_footerActions"] button:active:not(:disabled){transform:translateY(1px) scale(.98)}
${QD}${X} [class*="Mbwy4a_footerActions"] button[data-variant="outline"]{background:rgba(255,255,255,.06) !important;color:rgba(255,232,246,.88) !important;box-shadow:inset 0 0 0 1px rgba(255,222,244,.26) !important}
${QD}${X} [class*="Mbwy4a_footerActions"] button[data-variant="outline"]:hover:not(:disabled){background:rgba(255,255,255,.11) !important;box-shadow:inset 0 0 0 1px rgba(${PINK},.45) !important}
${QA}${X} [class*="Mbwy4a_footerActions"] button[data-variant="primary"]{color:#fff !important;background:linear-gradient(100deg,rgb(${PINK}),rgb(${VIOLET})) !important;
  box-shadow:0 8px 20px -8px rgba(${PINK},.7),inset 0 1px 0 rgba(255,255,255,.4) !important;text-shadow:0 1px 1px rgba(80,20,60,.35)}
${QA}${X} [class*="Mbwy4a_footerActions"] button[data-variant="primary"]:hover:not(:disabled){filter:brightness(1.08) saturate(1.08)}
${QA}${X} [class*="Mbwy4a_footerActions"] button:disabled{opacity:.42 !important;box-shadow:none !important}
${QA}${X} [class*="Mbwy4a_body"]{scrollbar-width:thin;scrollbar-color:rgba(${PINK},.34) transparent}
@keyframes ae-q-in{from{opacity:0;transform:translateY(10px) scale(.985)}to{opacity:1;transform:none}}
@media (prefers-reduced-motion:reduce){${QA}${X}{animation:none !important}}

/* light scheme: sakura pearl inquiry card */
${QL}${X}{
  border-radius:22px !important;corner-shape:round;border:1px solid rgba(214,120,180,.3) !important;
  background:
    radial-gradient(110% 60% at 0% 0%,rgba(${PINK},.17),transparent 60%),
    radial-gradient(90% 55% at 100% 100%,rgba(${CYAN},.14),transparent 62%),
    linear-gradient(166deg,rgba(255,250,254,.92),rgba(249,239,252,.94)) !important;
  -webkit-backdrop-filter:blur(22px) saturate(1.3);backdrop-filter:blur(22px) saturate(1.3);
  box-shadow:0 22px 48px -18px rgba(120,60,120,.36),0 8px 22px -14px rgba(${PINK},.3),inset 0 1px 0 #fff !important;
  padding:0 0 12px !important;animation:ae-q-in .28s cubic-bezier(.16,1,.3,1)}
${QL}${X}::before{content:"";position:absolute;left:22px;right:22px;top:0;height:1.5px;z-index:1;pointer-events:none;
  background:linear-gradient(90deg,transparent,rgba(${PINK},.7) 26%,rgba(255,255,255,1) 50%,rgba(${CYAN},.7) 74%,transparent)}
${QL}${X}{position:relative}
${QL}${X} [class*="Mbwy4a_eyebrow"]{display:inline-flex !important;align-items:center;gap:6px;max-width:100%;transform:none !important;margin:0 !important;padding:3px 10px 3px 8px !important;
  border-radius:999px;font-family:inherit !important;font-size:11.5px !important;line-height:16px !important;font-weight:600 !important;letter-spacing:.6px !important;color:#1f86a8 !important;
  background:linear-gradient(90deg,rgba(${CYAN},.2),rgba(${VIOLET},.12));box-shadow:inset 0 0 0 1px rgba(40,150,190,.3);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
${QL}${X} button[class*="Mbwy4a_iconButton"]{width:28px !important;height:28px !important;min-width:28px !important;min-height:28px !important;padding:0 !important;margin:0 !important;
  border-radius:999px !important;border:0 !important;background:rgba(120,80,150,.07) !important;box-shadow:inset 0 0 0 1px rgba(120,80,150,.18) !important;color:#6a4a86 !important;
  -webkit-backdrop-filter:none !important;backdrop-filter:none !important;transform:none !important}
${QL}${X} button[class*="Mbwy4a_iconButton"]:hover:not(:disabled){background:rgba(${PINK},.16) !important;color:#4a2a66 !important}
${QL}${X} [class*="Mbwy4a_title"]{font-family:inherit !important;font-size:16.5px !important;line-height:25px !important;font-weight:600 !important;letter-spacing:.2px !important;color:#3b2350 !important;text-shadow:none}
${QL}${X} [class*="Mbwy4a_detail"]{margin:6px 20px 2px !important;color:rgba(70,50,95,.74) !important;font-size:14px;line-height:22px}
${QL}${X} [data-option-row]{border-radius:16px !important;border:1px solid rgba(180,110,170,.2) !important;margin:0 !important;position:relative;overflow:hidden;
  background:rgba(255,255,255,.6) !important;box-shadow:0 1px 0 rgba(255,255,255,.8) inset,0 4px 12px -8px rgba(120,60,120,.25) !important;transition:border-color .15s,background .15s,box-shadow .15s}
${QL}${X} [data-option-row][class*="Mbwy4a_optionRowInteractive"]:hover{border-color:rgba(${PINK},.45) !important;background:rgba(255,240,250,.85) !important}
${QL}${X} [data-option-row]:is([class*="Mbwy4a_optionSelected"],:has(> button[aria-checked="true"])){border-color:rgba(${PINK},.62) !important;
  background:linear-gradient(100deg,rgba(${PINK},.18),rgba(${VIOLET},.1) 60%,rgba(${CYAN},.08)) !important;box-shadow:0 8px 20px -12px rgba(${PINK},.5),inset 0 1px 0 #fff !important}
${QL}${X} [class*="Mbwy4a_optionLabel"]{font-size:14.5px !important;font-weight:600 !important;color:#3b2350 !important}
${QL}${X} [class*="Mbwy4a_description"]{color:rgba(70,50,95,.62) !important;font-size:12.5px !important;line-height:19px !important}
${QL}${X} [class*="Mbwy4a_number"]{width:22px !important;height:22px !important;flex:0 0 22px !important;margin-top:1px !important;border-radius:8px !important;
  font-family:inherit !important;font-size:12px !important;font-weight:700 !important;line-height:22px !important;color:#fff !important;
  background:linear-gradient(145deg,rgba(${PINK},.72),rgba(${VIOLET},.64)) !important;box-shadow:inset 0 1px 0 rgba(255,255,255,.45) !important}
${QL}${X} [data-option-row]:is([class*="Mbwy4a_optionSelected"],:has(> button[aria-checked="true"])) [class*="Mbwy4a_number"]{background:linear-gradient(145deg,rgb(${PINK}),rgb(${VIOLET})) !important;box-shadow:0 0 10px rgba(${PINK},.45) !important}
${QL}${X} [class*="Mbwy4a_badge"]{border-radius:999px !important;padding:0 7px !important;font-size:10.5px !important;line-height:18px !important;font-weight:700 !important;color:#6a3f00 !important;background:linear-gradient(90deg,#ffe8b8,#ffd08f) !important}
${QL}${X} :is([class*="Mbwy4a_customRow"],[class*="Mbwy4a_customBlock"]){border-radius:16px !important;border:1px dashed rgba(180,110,170,.32) !important;background:rgba(255,255,255,.5) !important}
${QL}${X} :is([class*="Mbwy4a_customRow"]:focus-within:not([class*="Mbwy4a_customRowYielded"]),[class*="Mbwy4a_customRowActive"],[class*="Mbwy4a_customBlock"]:focus-within){
  border-style:solid !important;border-color:rgba(40,150,190,.5) !important;background:rgba(240,250,255,.8) !important;box-shadow:0 0 0 3px rgba(${CYAN},.18) !important}
${QL}${X} [class*="Mbwy4a_customRow"] [class*="Mbwy4a_number"]{background:rgba(${CYAN},.2) !important;color:#1f86a8 !important;box-shadow:inset 0 0 0 1px rgba(40,150,190,.3) !important}
${QL}${X} [class*="Mbwy4a_checkbox"]:not([class*="Mbwy4a_checkboxChecked"])::before{border-color:rgba(120,80,150,.4) !important;background:rgba(255,255,255,.7)}
${QL}${X} [class*="Mbwy4a_reviewNote"]{color:rgba(70,50,95,.6) !important}
${QL}${X} [class*="Mbwy4a_fieldInput"]{color:#3b2350 !important;caret-color:rgb(${PINK});font-size:14px !important}
${QL}${X} [class*="Mbwy4a_fieldInput"]::placeholder{color:rgba(70,50,95,.42) !important}
${QL}${X} > footer{align-items:center !important;margin:12px 12px 0 !important;padding:10px 2px 0 4px !important;border-top:1px solid rgba(180,110,170,.16) !important;gap:10px}
${QL}${X} [class*="Mbwy4a_progress"]{background:rgba(120,80,150,.07) !important;box-shadow:inset 0 0 0 1px rgba(120,80,150,.16);border-radius:999px;padding:0 9px !important;
  color:#6a4a86 !important;font-size:12.5px !important;font-weight:600 !important;font-variant-numeric:tabular-nums;word-spacing:0 !important;line-height:22px !important}
${QL}${X} [class*="Mbwy4a_feedback"]{color:#c2367f !important;font-size:12.5px}
${QL}${X} [class*="Mbwy4a_footerActions"] button[data-variant="outline"]{background:rgba(255,255,255,.66) !important;color:#5a3f78 !important;box-shadow:inset 0 0 0 1px rgba(120,80,150,.26) !important}
${QL}${X} [class*="Mbwy4a_footerActions"] button[data-variant="outline"]:hover:not(:disabled){background:#fff !important;box-shadow:inset 0 0 0 1px rgba(${PINK},.5) !important}

/* ================= approval card (warm gold) + plan-review card (starlight violet): same glass shell =================
   Both cards also take the composer slot; they share the inquiry card's prism glass,
   a tinted semantic strip and the pill buttons. */
${both([AD, PRD], '')}{position:relative;overflow:hidden;border-radius:22px !important;corner-shape:round;
  border:1px solid rgba(255,222,244,.22) !important;
  -webkit-backdrop-filter:blur(26px) saturate(1.5);backdrop-filter:blur(26px) saturate(1.5);
  box-shadow:0 24px 54px -16px rgba(5,2,18,.8),0 10px 30px -14px rgba(${PINK},.3),inset 0 1px 0 rgba(255,255,255,.28) !important;animation:ae-q-in .28s cubic-bezier(.16,1,.3,1)}
${AD}${X}{border-color:rgba(${GOLD},.42) !important;
  background:radial-gradient(110% 60% at 0% 0%,rgba(${GOLD},.2),transparent 60%),radial-gradient(90% 55% at 100% 100%,rgba(${PINK},.16),transparent 62%),
    linear-gradient(166deg,rgba(52,34,70,.88) 0%,rgba(27,19,48,.92) 55%,rgba(16,12,35,.94) 100%) !important}
${PRD}${X}{background:radial-gradient(110% 60% at 0% 0%,rgba(${VIOLET},.24),transparent 60%),radial-gradient(90% 55% at 100% 100%,rgba(${CYAN},.17),transparent 62%),
    linear-gradient(166deg,rgba(40,31,84,.87) 0%,rgba(24,18,52,.91) 55%,rgba(16,12,35,.94) 100%) !important}
${both([AD, PRD], '::before')}{content:"";position:absolute;left:22px;right:22px;top:0;height:1.5px;z-index:1;pointer-events:none;
  background:linear-gradient(90deg,transparent,rgba(${PINK},.85) 26%,rgba(255,255,255,.92) 50%,rgba(${CYAN},.85) 74%,transparent)}
${AD}${X}::before{background:linear-gradient(90deg,transparent,rgba(${GOLD},.9) 26%,rgba(255,255,255,.92) 50%,rgba(${PINK},.8) 74%,transparent)}
${both([AD, PRD], ' :is([class*="mna1RW_strip"],[class*="LVzXQa_strip"])')}{margin:12px 12px 0 !important;border-radius:12px !important;corner-shape:round;padding:8px 12px !important;
  font-family:inherit !important;font-size:13px !important;line-height:18px !important;font-weight:600 !important;letter-spacing:.4px}
${AD}${X} [class*="mna1RW_strip"]{color:#ffe3a6 !important;background:linear-gradient(90deg,rgba(${GOLD},.2),rgba(${GOLD},.06)) !important;box-shadow:inset 0 0 0 1px rgba(${GOLD},.3) !important}
${PRD}${X} [class*="LVzXQa_strip"]{color:#d9ccff !important;background:linear-gradient(90deg,rgba(${VIOLET},.22),rgba(${CYAN},.08)) !important;box-shadow:inset 0 0 0 1px rgba(${VIOLET},.34) !important}
${both([AD, PRD], ' :is([class*="mna1RW_headline"],[class*="mna1RW_subject"],[class*="LVzXQa_title"])')}{color:#fff4fb !important;font-family:inherit !important;font-weight:600 !important}
${both([AD, PRD], ' :is([class*="mna1RW_description"],[class*="LVzXQa_description"])')}{color:rgba(232,222,250,.72) !important}
${AD}${X} [class*="mna1RW_command"]{border-radius:12px !important;corner-shape:round;border:1px solid rgba(${CYAN},.26) !important;background:rgba(9,7,22,.7) !important;
  padding:8px 10px !important;color:#bdf3ff !important;font-size:12.5px !important;box-shadow:inset 0 1px 0 rgba(255,255,255,.05) !important}
${AD}${X} button[class*="mna1RW_warningTrigger"]{background:none !important;border:0 !important;box-shadow:none !important;border-radius:999px !important;padding:0 !important;min-height:0 !important}
${AD}${X} [class*="mna1RW_warningTag"]{padding:1px 9px !important;font-size:12px !important;line-height:20px !important;border-radius:999px !important;color:#ffe3a6 !important;background:rgba(${GOLD},.16) !important;box-shadow:inset 0 0 0 1px rgba(${GOLD},.32)}
${both([AD, PRD], ' :is([class*="mna1RW_actionRow"],[class*="LVzXQa_actions"],[class*="LVzXQa_previewActions"]) button')}{border-radius:999px !important;corner-shape:round;border:0 !important;font-weight:600 !important;
  letter-spacing:.3px;transition:background .15s,box-shadow .15s,filter .15s,transform .1s}
${both([AD, PRD], ' :is([class*="mna1RW_actionRow"],[class*="LVzXQa_actions"],[class*="LVzXQa_previewActions"]) button[data-variant="outline"]')}{background:rgba(255,255,255,.06) !important;color:rgba(255,232,246,.88) !important;box-shadow:inset 0 0 0 1px rgba(255,222,244,.26) !important}
${both([AD, PRD], ' :is([class*="mna1RW_actionRow"],[class*="LVzXQa_actions"],[class*="LVzXQa_previewActions"]) button[data-variant="outline"]:hover:not(:disabled)')}{background:rgba(255,255,255,.11) !important;box-shadow:inset 0 0 0 1px rgba(${PINK},.45) !important}
${AD}${X} button[class*="mna1RW_reject"]:hover:not(:disabled){color:#ff9bb8 !important;background:rgba(255,90,130,.14) !important;box-shadow:inset 0 0 0 1px rgba(255,110,150,.5) !important}
${both([AD, PRD], ' :is([class*="mna1RW_actionRow"],[class*="LVzXQa_actions"]) button[data-variant="primary"]')}{color:#fff !important;background:linear-gradient(100deg,rgb(${PINK}),rgb(${VIOLET})) !important;
  box-shadow:0 8px 20px -8px rgba(${PINK},.7),inset 0 1px 0 rgba(255,255,255,.4) !important;text-shadow:0 1px 1px rgba(80,20,60,.35)}
${both([AD, PRD], ' :is([class*="mna1RW_actionRow"],[class*="LVzXQa_actions"]) button[data-variant="primary"]:hover:not(:disabled)')}{filter:brightness(1.08) saturate(1.08)}
${both([AD, PRD], ' :is([class*="mna1RW_actionRow"],[class*="LVzXQa_actions"],[class*="LVzXQa_previewActions"]) button:disabled')}{opacity:.42 !important;box-shadow:none !important}
${both([AD, PRD], ' :is([class*="mna1RW_actionRow"],[class*="LVzXQa_footer"])')}{border-top:1px solid rgba(255,222,244,.1);margin:10px 12px 0 !important;padding:10px 2px 12px !important}
/* light scheme */
${both([AL, PRL], '')}{position:relative;overflow:hidden;border-radius:22px !important;corner-shape:round;border:1px solid rgba(214,120,180,.3) !important;
  background:radial-gradient(110% 60% at 0% 0%,rgba(${PINK},.15),transparent 60%),radial-gradient(90% 55% at 100% 100%,rgba(${CYAN},.12),transparent 62%),
    linear-gradient(166deg,rgba(255,250,254,.93),rgba(249,239,252,.95)) !important;
  -webkit-backdrop-filter:blur(22px) saturate(1.3);backdrop-filter:blur(22px) saturate(1.3);
  box-shadow:0 22px 48px -18px rgba(120,60,120,.36),inset 0 1px 0 #fff !important;animation:ae-q-in .28s cubic-bezier(.16,1,.3,1)}
${AL}${X}{border-color:rgba(214,160,60,.45) !important;background:radial-gradient(110% 60% at 0% 0%,rgba(${GOLD},.24),transparent 60%),linear-gradient(166deg,rgba(255,252,246,.94),rgba(252,244,250,.95)) !important}
${both([AL, PRL], ' :is([class*="mna1RW_strip"],[class*="LVzXQa_strip"])')}{margin:12px 12px 0 !important;border-radius:12px !important;padding:8px 12px !important;font-family:inherit !important;font-size:13px !important;line-height:18px !important;font-weight:600 !important}
${AL}${X} [class*="mna1RW_strip"]{color:#8a5a00 !important;background:rgba(${GOLD},.22) !important;box-shadow:inset 0 0 0 1px rgba(214,160,60,.35) !important}
${PRL}${X} [class*="LVzXQa_strip"]{color:#5a3fa8 !important;background:rgba(${VIOLET},.14) !important;box-shadow:inset 0 0 0 1px rgba(${VIOLET},.3) !important}
${both([AL, PRL], ' :is([class*="mna1RW_headline"],[class*="mna1RW_subject"],[class*="LVzXQa_title"])')}{color:#3b2350 !important;font-family:inherit !important;font-weight:600 !important}
${both([AL, PRL], ' :is([class*="mna1RW_description"],[class*="LVzXQa_description"])')}{color:rgba(70,50,95,.72) !important}
${AL}${X} [class*="mna1RW_command"]{border-radius:12px !important;border:1px solid rgba(40,150,190,.3) !important;background:rgba(255,255,255,.72) !important;padding:8px 10px !important;color:#1f6f8a !important}
${both([AL, PRL], ' :is([class*="mna1RW_actionRow"],[class*="LVzXQa_actions"],[class*="LVzXQa_previewActions"]) button')}{border-radius:999px !important;border:0 !important;font-weight:600 !important}
${both([AL, PRL], ' :is([class*="mna1RW_actionRow"],[class*="LVzXQa_actions"],[class*="LVzXQa_previewActions"]) button[data-variant="outline"]')}{background:rgba(255,255,255,.66) !important;color:#5a3f78 !important;box-shadow:inset 0 0 0 1px rgba(120,80,150,.26) !important}
${both([AL, PRL], ' :is([class*="mna1RW_actionRow"],[class*="LVzXQa_actions"]) button[data-variant="primary"]')}{color:#fff !important;background:linear-gradient(100deg,rgb(${PINK}),rgb(${VIOLET})) !important;box-shadow:0 8px 18px -8px rgba(${PINK},.6) !important}
${both([AL, PRL], ' :is([class*="mna1RW_actionRow"],[class*="LVzXQa_footer"])')}{border-top:1px solid rgba(180,110,170,.16);margin:10px 12px 0 !important;padding:10px 2px 12px !important}
/* ---------- plugin pages in the main column: frosted starlight sheet ----------
   Automation, roleplay, the plugin list, prompt prep… mount under [data-slot="main"]
   in place of the conversation slot; without a sheet their text sits straight on the
   bright dusk sky. No backdrop blur here: the sky canvas animates under a full-size
   pane and a blur would be recomputed every frame on phones. */
${PD} [class*="pI_x6G_mainPanel"]:not(:has([data-slot="main.conversation"]))${X}{
  background:
    radial-gradient(70% 40% at 0% 0%,rgba(${PINK},.13),transparent 60%),
    radial-gradient(60% 40% at 100% 100%,rgba(${CYAN},.09),transparent 62%),
    linear-gradient(180deg,rgba(26,19,52,.86) 0%,rgba(15,11,33,.9) 100%) !important;
  box-shadow:inset 1px 0 0 rgba(255,222,244,.08) !important}
${PL} [class*="pI_x6G_mainPanel"]:not(:has([data-slot="main.conversation"]))${X}{
  background:radial-gradient(70% 40% at 0% 0%,rgba(255,150,205,.16),transparent 60%),linear-gradient(180deg,rgba(255,251,254,.9),rgba(249,242,255,.93)) !important}

/* ---------- prompt prep page (dsh-prompt-prep) ---------- */
${PD} .dsh-ppv-root${X} .dsh-ppv-head{border-bottom:1px solid rgba(${PINK},.16) !important;background:linear-gradient(180deg,rgba(${PINK},.08),transparent) !important}
${PD} .dsh-ppv-root${X} .dsh-ppv-title{color:#fff4fb !important;font-weight:700 !important}
${PD} .dsh-ppv-root${X} :is(.dsh-ppv-headMeta,.dsh-ppv-role,.dsh-ppv-hint,.dsh-ppv-thinking){color:rgba(226,214,255,.62) !important}
${PD} .dsh-ppv-root${X} .dsh-ppv-role{letter-spacing:.08em}
${PD} .dsh-ppv-root${X} .dsh-ppv-bubble{border-radius:18px !important;border:1px solid rgba(255,222,244,.16) !important;
  background:radial-gradient(100% 60% at 0% 0%,rgba(${PINK},.13),transparent 60%),radial-gradient(80% 50% at 100% 100%,rgba(${CYAN},.08),transparent 62%),linear-gradient(166deg,rgba(42,30,76,.82),rgba(22,17,44,.9)) !important;
  box-shadow:0 16px 34px -20px rgba(5,2,18,.85),inset 0 1px 0 rgba(255,255,255,.12) !important}
${PD} .dsh-ppv-root${X} .dsh-ppv-user .dsh-ppv-bubble{border-color:rgba(${PINK},.34) !important;
  background:linear-gradient(135deg,rgba(${PINK},.26),rgba(${VIOLET},.2)) !important}
${PD} .dsh-ppv-root${X} .dsh-ppv-area{border-radius:14px !important;border:1px solid rgba(${CYAN},.2) !important;background:rgba(10,8,26,.62) !important;color:#f4eefe !important;
  box-shadow:inset 0 1px 0 rgba(255,255,255,.05) !important;transition:border-color .16s,box-shadow .16s}
${PD} .dsh-ppv-root${X} .dsh-ppv-area::placeholder{color:rgba(226,214,255,.42) !important}
${PD} .dsh-ppv-root${X} .dsh-ppv-area:focus-visible{border-color:rgba(${CYAN},.7) !important;box-shadow:0 0 0 3px rgba(${CYAN},.14),inset 0 1px 0 rgba(255,255,255,.05) !important}
${PD} .dsh-ppv-root${X} .dsh-ppv-foot{border-top:1px solid rgba(${PINK},.16) !important;background:linear-gradient(0deg,rgba(14,10,30,.55),transparent) !important}
${PD} .dsh-ppv-root${X} :is(.dsh-ppv-btn,.dsh-ppv-opt){border-radius:999px !important;border:0 !important;background:rgba(255,255,255,.06) !important;color:#ecdff9 !important;
  box-shadow:inset 0 0 0 1px rgba(255,222,244,.2) !important;font-weight:600 !important;transition:background .16s,box-shadow .16s}
${PD} .dsh-ppv-root${X} .dsh-ppv-opt{border-radius:14px !important;font-weight:500 !important}
${PD} .dsh-ppv-root${X} :is(.dsh-ppv-btn,.dsh-ppv-opt):hover:not(:disabled){background:rgba(${PINK},.14) !important;color:#fff !important;box-shadow:inset 0 0 0 1px rgba(${PINK},.45) !important}
${PD} .dsh-ppv-root${X} :is(.dsh-ppv-btnOn,.dsh-ppv-optOn){color:#fff !important;background:linear-gradient(90deg,rgba(${CYAN},.2),rgba(${VIOLET},.16)) !important;box-shadow:inset 0 0 0 1px rgba(${CYAN},.6),0 0 14px -4px rgba(${CYAN},.5) !important}
${PD} .dsh-ppv-root${X} .dsh-ppv-btnPrimary{color:#fff !important;background:linear-gradient(100deg,rgb(${PINK}),rgb(${VIOLET})) !important;box-shadow:0 8px 18px -8px rgba(${PINK},.7),inset 0 1px 0 rgba(255,255,255,.3) !important}
${PD} .dsh-ppv-root${X} .dsh-ppv-btnPrimary:hover:not(:disabled){filter:brightness(1.08);background:linear-gradient(100deg,rgb(${PINK}),rgb(${VIOLET})) !important}
${PD} .dsh-ppv-root${X} .dsh-ppv-chip{background:rgba(${CYAN},.12) !important;color:rgb(${CYAN}) !important;box-shadow:inset 0 0 0 1px rgba(${CYAN},.28)}
${PD} .dsh-ppv-root${X} .dsh-ppv-question{border-top-color:rgba(${PINK},.14) !important}
${PD} .dsh-ppv-root${X} .dsh-ppv-warn{border-radius:14px !important;background:rgba(${GOLD},.08)}
${PL} .dsh-ppv-root${X} .dsh-ppv-bubble{border-radius:18px !important;border:1px solid rgba(242,76,158,.18) !important;background:linear-gradient(166deg,rgba(255,255,255,.86),rgba(250,242,255,.9)) !important;box-shadow:0 14px 30px -20px rgba(120,60,140,.4),inset 0 1px 0 #fff !important}
${PL} .dsh-ppv-root${X} .dsh-ppv-user .dsh-ppv-bubble{background:linear-gradient(135deg,#ffe0f0,#ece3ff) !important}
${PL} .dsh-ppv-root${X} .dsh-ppv-area{border-radius:14px !important;border:1px solid rgba(120,90,170,.22) !important;background:rgba(255,255,255,.82) !important}
${PL} .dsh-ppv-root${X} :is(.dsh-ppv-btn,.dsh-ppv-opt){border-radius:999px !important;border:0 !important;background:rgba(255,255,255,.7) !important;color:#5a3f78 !important;box-shadow:inset 0 0 0 1px rgba(120,90,170,.26) !important;font-weight:600 !important}
${PL} .dsh-ppv-root${X} .dsh-ppv-opt{border-radius:14px !important;font-weight:500 !important}
${PL} .dsh-ppv-root${X} :is(.dsh-ppv-btnOn,.dsh-ppv-optOn){color:#3b2350 !important;background:linear-gradient(90deg,rgba(255,150,205,.24),rgba(170,140,255,.2)) !important;box-shadow:inset 0 0 0 1px rgba(242,76,158,.5) !important}
${PL} .dsh-ppv-root${X} .dsh-ppv-btnPrimary{color:#fff !important;background:linear-gradient(100deg,#f24c9e,#8e72ff) !important;box-shadow:0 8px 18px -8px rgba(242,76,158,.6) !important}

/* ---------- roleplay plugin (dsh-rp): pill buttons, gem primary, glass entry page ---------- */
${PD} .dshrp-btn${X}{border-radius:999px !important;border:0 !important;background:rgba(255,255,255,.06) !important;color:#ecdff9 !important;
  box-shadow:inset 0 0 0 1px rgba(255,222,244,.2) !important;font-weight:600 !important;transition:background .16s,box-shadow .16s,filter .16s}
${PD} .dshrp-btn${X}:hover:not(:disabled){background:rgba(${PINK},.14) !important;color:#fff !important;box-shadow:inset 0 0 0 1px rgba(${PINK},.45) !important}
${PD} .dshrp-btn.is-primary${X}{color:#fff !important;background:linear-gradient(100deg,rgb(${PINK}),rgb(${VIOLET})) !important;
  box-shadow:0 8px 18px -8px rgba(${PINK},.7),inset 0 1px 0 rgba(255,255,255,.3) !important}
${PD} .dshrp-btn.is-primary${X}:hover:not(:disabled){filter:brightness(1.08);background:linear-gradient(100deg,rgb(${PINK}),rgb(${VIOLET})) !important}
${PD} .dshrp-btn.is-danger${X}{color:#ff9db6 !important}
${PD} .dshrp-btn.is-danger${X}:hover:not(:disabled){background:rgba(255,92,128,.14) !important;box-shadow:inset 0 0 0 1px rgba(255,92,128,.5) !important}
${PD} .dshrp-tab.is-active${X}{color:#fff !important;background:linear-gradient(90deg,rgba(${PINK},.24),rgba(${VIOLET},.18)) !important;box-shadow:inset 0 0 0 1px rgba(${PINK},.4) !important;border-radius:999px !important}
${PD} .dshrp-tab${X}{border-radius:999px !important}
${PD} .dshrp-item.is-active${X}{box-shadow:inset 3px 0 0 rgb(${PINK}) !important;background:rgba(${PINK},.1) !important}
${PD} .dshrp-web${X} :is(.dshrp-web-hero,.dshrp-web-card,.dshrp-web-feat){border-radius:18px !important;border:1px solid rgba(255,222,244,.14) !important;
  background:radial-gradient(100% 70% at 0% 0%,rgba(${PINK},.12),transparent 60%),radial-gradient(80% 60% at 100% 100%,rgba(${CYAN},.07),transparent 62%),linear-gradient(166deg,rgba(42,30,76,.72),rgba(22,17,44,.84)) !important;
  box-shadow:0 16px 34px -22px rgba(5,2,18,.85),inset 0 1px 0 rgba(255,255,255,.1) !important}
${PD} .dshrp-web${X} .dshrp-web-hero{border-color:rgba(${PINK},.28) !important}
${PD} .dshrp-web${X} .dshrp-web-icon{border-radius:16px !important;border:1px solid rgba(${PINK},.42) !important;color:rgb(${PINK}) !important;
  background:linear-gradient(150deg,rgba(${PINK},.22),rgba(${VIOLET},.16)) !important;box-shadow:0 0 18px -6px rgba(${PINK},.75) !important}
${PD} .dshrp-web${X} .dshrp-web-title{color:#fff4fb !important;font-weight:700 !important}
${PD} .dshrp-web${X} :is(.dshrp-web-desc,.dshrp-web-feat span,.dshrp-hint){color:rgba(226,214,255,.64) !important}
${PD} .dshrp-web${X} .dshrp-web-feat b{color:rgb(${CYAN}) !important}
${PD} .dshrp-web${X} .dshrp-web-addr{border-radius:14px !important;border:1px solid rgba(${CYAN},.22) !important;background:rgba(10,8,26,.6) !important}
${PD} .dshrp-web${X} .dshrp-web-addr code{color:rgb(${CYAN}) !important}
${PD} .dshrp-web${X} .dshrp-web-dot[data-state=online]{background:rgb(${CYAN}) !important;box-shadow:0 0 0 3px rgba(${CYAN},.18),0 0 10px rgba(${CYAN},.8) !important}
${PD} .dshrp-web${X} .dshrp-web-frame{border-radius:18px !important;border:1px solid rgba(${PINK},.26) !important}
${PL} .dshrp-btn${X}{border-radius:999px !important;border:0 !important;background:rgba(255,255,255,.7) !important;color:#5a3f78 !important;box-shadow:inset 0 0 0 1px rgba(120,90,170,.26) !important;font-weight:600 !important}
${PL} .dshrp-btn.is-primary${X}{color:#fff !important;background:linear-gradient(100deg,#f24c9e,#8e72ff) !important;box-shadow:0 8px 18px -8px rgba(242,76,158,.6) !important}
${PL} .dshrp-tab.is-active${X}{border-radius:999px !important;color:#3b2350 !important;background:linear-gradient(90deg,rgba(255,150,205,.24),rgba(170,140,255,.2)) !important}
${PL} .dshrp-web${X} :is(.dshrp-web-hero,.dshrp-web-card,.dshrp-web-feat){border-radius:18px !important;border:1px solid rgba(242,76,158,.18) !important;
  background:linear-gradient(166deg,rgba(255,255,255,.86),rgba(250,242,255,.9)) !important;box-shadow:0 12px 26px -20px rgba(126,56,120,.45) !important}
${PL} .dshrp-web${X} .dshrp-web-icon{border-radius:16px !important;color:#f24c9e !important;border-color:rgba(242,76,158,.3) !important;background:linear-gradient(150deg,#ffe3f1,#efe6ff) !important}
${PL} .dshrp-web${X} .dshrp-web-feat b{color:#0f86a3 !important}
${PL} .dshrp-web${X} .dshrp-web-addr code{color:#0f86a3 !important}
`;
}

module.exports = { buildHeroCss };
