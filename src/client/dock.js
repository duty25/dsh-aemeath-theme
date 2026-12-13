"use strict";
// Aemeath quick menu: a column of pixel 9-slice buttons that pops up next to
// the pixel Aemeath ONLY when she is tapped. It never appears on its own:
// tapping her again, tapping anywhere else, pressing Escape or running one of
// its actions closes it. Move it by dragging Aemeath herself (the menu always
// opens beside her, on the side with more room). Buttons and their order are
// edited in the theme panel.
const store = require('./store.js');
const icons = require('./icons.js');
const { asset } = require('./assets.js');

const svg = (name) => `<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">${icons[name] || icons.star}</svg>`;

const CSS = `
#aemeath-dock{position:fixed;left:0;top:0;z-index:46;display:flex;flex-direction:column;align-items:stretch;gap:2px;padding:6px;min-width:176px;box-sizing:border-box;
  --b:40px;--pk:var(--ae-pink-rgb,255,105,183);--cy:var(--ae-cyan-rgb,119,232,255);--vi:var(--ae-violet-rgb,142,114,255);
  border:0 !important;border-radius:18px !important;corner-shape:round;color:#f6f1ff;isolation:isolate;
  background:
    radial-gradient(120% 55% at 0% 0%,rgba(var(--pk),.26),transparent 62%),
    radial-gradient(110% 55% at 100% 100%,rgba(var(--cy),.15),transparent 62%),
    linear-gradient(170deg,rgba(46,31,80,.9) 0%,rgba(24,17,46,.93) 55%,rgba(15,11,32,.95) 100%) !important;
  -webkit-backdrop-filter:blur(26px) saturate(1.5);backdrop-filter:blur(26px) saturate(1.5);
  box-shadow:inset 0 0 0 1px rgba(var(--pk),.32),inset 0 1px 0 rgba(255,255,255,.14),0 20px 44px -14px rgba(0,0,0,.8),0 0 30px -10px rgba(var(--pk),.5) !important;
  transform-origin:var(--ox,50%) var(--oy,50%);animation:ae-dock-pop .22s cubic-bezier(.2,.9,.25,1.12) both}
#aemeath-dock::before{content:"";position:absolute;left:20px;right:20px;top:0;height:1px;border-radius:1px;pointer-events:none;
  background:linear-gradient(90deg,transparent,rgba(var(--pk),.9) 28%,rgba(255,255,255,.85) 50%,rgba(var(--cy),.9) 72%,transparent)}
#aemeath-dock[hidden]{display:none}
#aemeath-dock[data-size="s"]{--b:36px}
#aemeath-dock[data-size="l"]{--b:46px}
@keyframes ae-dock-pop{from{opacity:0;transform:scale(.82)}to{opacity:1;transform:none}}
#aemeath-dock .ae-dock-head{display:flex;align-items:center;gap:7px;padding:4px 10px 6px;font-size:10.5px;font-weight:700;letter-spacing:.16em;color:rgba(var(--cy),.9);white-space:nowrap;user-select:none;-webkit-user-select:none}
#aemeath-dock .ae-dock-head i{width:6px;height:6px;flex:none;transform:rotate(45deg);border-radius:1.5px;background:linear-gradient(135deg,rgb(var(--pk)),rgb(var(--cy)));box-shadow:0 0 8px rgba(var(--pk),.85)}
#aemeath-dock .ae-dock-btn{position:relative;height:var(--b);min-width:var(--b);display:flex;align-items:center;gap:10px;padding:0 16px 0 6px;margin:0;box-sizing:border-box;
  border:0 !important;border-image:none !important;border-radius:12px !important;corner-shape:round;background:transparent !important;box-shadow:none;color:#f3ecff;
  font:inherit;font-size:13.5px;font-weight:600;letter-spacing:.02em;white-space:nowrap;text-align:left;cursor:pointer;
  -webkit-tap-highlight-color:transparent;touch-action:manipulation;transition:background .15s ease,box-shadow .15s ease,transform .1s ease}
#aemeath-dock .ae-dock-ico{flex:none;width:calc(var(--b) - 12px);height:calc(var(--b) - 12px);display:grid;place-items:center;border-radius:10px;corner-shape:round;
  color:#ffd2ec;background:linear-gradient(145deg,rgba(var(--pk),.24),rgba(var(--vi),.16));
  box-shadow:inset 0 1px 0 rgba(255,255,255,.22),inset 0 0 0 1px rgba(var(--pk),.28);transition:background .15s ease,box-shadow .15s ease,color .15s ease}
#aemeath-dock .ae-dock-ico svg{width:16px;height:16px;flex:none}
#aemeath-dock .ae-dock-btn:is(:hover,:focus-visible){outline:0;background:linear-gradient(100deg,rgba(var(--pk),.26),rgba(var(--vi),.15) 60%,rgba(var(--cy),.08)) !important;
  box-shadow:inset 0 0 0 1px rgba(var(--pk),.42),0 6px 16px -8px rgba(var(--pk),.55)}
#aemeath-dock .ae-dock-btn:is(:hover,:focus-visible) .ae-dock-ico{color:#fff;background:linear-gradient(145deg,rgba(var(--pk),.55),rgba(var(--vi),.4));
  box-shadow:inset 0 1px 0 rgba(255,255,255,.38),inset 0 0 0 1px rgba(var(--pk),.6),0 0 12px rgba(var(--pk),.5)}
#aemeath-dock .ae-dock-btn:active{transform:scale(.97);background:rgba(var(--pk),.3) !important}
#aemeath-dock .ae-dock-btn[data-on] .ae-dock-ico{color:#05262e;background:linear-gradient(145deg,rgb(var(--cy)),rgba(var(--vi),.85));box-shadow:inset 0 1px 0 rgba(255,255,255,.5),0 0 12px rgba(var(--cy),.55)}
#aemeath-dock .ae-dock-btn[data-on]::after{content:"";position:absolute;right:12px;top:50%;width:6px;height:6px;margin-top:-3px;border-radius:50%;background:rgb(var(--cy));box-shadow:0 0 8px rgb(var(--cy))}
#aemeath-dock .ae-dock-btn[data-action="settings"] .ae-dock-ico{color:#cdf7ff;background:linear-gradient(145deg,rgba(var(--cy),.24),rgba(var(--vi),.16));box-shadow:inset 0 1px 0 rgba(255,255,255,.22),inset 0 0 0 1px rgba(var(--cy),.32)}
#aemeath-dock .ae-dock-btn[data-action="settings"]:not(:first-of-type){margin-top:9px}
#aemeath-dock .ae-dock-btn[data-action="settings"]:not(:first-of-type)::before{content:"";position:absolute;left:10px;right:10px;top:-5px;height:1px;pointer-events:none;
  background:linear-gradient(90deg,transparent,rgba(var(--pk),.4),rgba(var(--cy),.35),transparent)}
#aemeath-dock .ae-dock-btn[data-action="pet"] .ae-dock-ico{color:rgba(240,228,255,.78);background:rgba(255,255,255,.06);box-shadow:inset 0 0 0 1px rgba(255,255,255,.14)}
#aemeath-dock[data-compact]{min-width:0;padding:5px}
#aemeath-dock[data-compact] .ae-dock-btn{padding:0;justify-content:center;width:var(--b)}
#aemeath-dock[data-compact] .ae-dock-label{display:none}
#aemeath-dock[data-compact] .ae-dock-btn[data-on]::after{right:3px;top:6px;margin:0;width:5px;height:5px}
/* the speech bubble steps aside while the menu is open */
html:has(#aemeath-dock:not([hidden])) #aemeath-pet .ae-pet-bubble{opacity:0 !important}
/* light scheme: pearl glass */
html[style*="color-scheme: light"] #aemeath-dock{color:#2e1a44;
  background:radial-gradient(120% 55% at 0% 0%,rgba(var(--pk),.16),transparent 62%),radial-gradient(110% 55% at 100% 100%,rgba(var(--cy),.14),transparent 62%),
    linear-gradient(170deg,rgba(255,253,255,.95),rgba(251,243,253,.97)) !important;
  box-shadow:inset 0 0 0 1px rgba(var(--pk),.28),inset 0 1px 0 #fff,0 20px 44px -16px rgba(110,48,120,.34) !important}
html[style*="color-scheme: light"] #aemeath-dock .ae-dock-head{color:#0f7f9a}
html[style*="color-scheme: light"] #aemeath-dock .ae-dock-btn{color:#36204c}
html[style*="color-scheme: light"] #aemeath-dock .ae-dock-ico{color:#c0337f;background:linear-gradient(145deg,rgba(var(--pk),.14),rgba(var(--vi),.1));box-shadow:inset 0 1px 0 #fff,inset 0 0 0 1px rgba(var(--pk),.26)}
html[style*="color-scheme: light"] #aemeath-dock .ae-dock-btn:is(:hover,:focus-visible){background:linear-gradient(100deg,rgba(var(--pk),.14),rgba(var(--vi),.08)) !important;box-shadow:inset 0 0 0 1px rgba(var(--pk),.36)}
html[style*="color-scheme: light"] #aemeath-dock .ae-dock-btn:is(:hover,:focus-visible) .ae-dock-ico{color:#fff;background:linear-gradient(145deg,rgb(var(--pk)),rgba(var(--vi),.9))}
html[style*="color-scheme: light"] #aemeath-dock .ae-dock-btn[data-action="settings"] .ae-dock-ico{color:#0f7f9a;background:rgba(var(--cy),.16);box-shadow:inset 0 1px 0 #fff,inset 0 0 0 1px rgba(var(--cy),.4)}
html[style*="color-scheme: light"] #aemeath-dock .ae-dock-btn[data-action="pet"] .ae-dock-ico{color:#7a6690;background:rgba(120,90,150,.08);box-shadow:inset 0 0 0 1px rgba(120,90,150,.18)}
@media (prefers-reduced-motion:reduce){#aemeath-dock{animation:none}#aemeath-dock .ae-dock-btn,#aemeath-dock .ae-dock-ico{transition:none}}
`;

/** Action table. `run()` performs, `on()` (optional) reports a toggle state. */
function actions(ctx, hooks) {
  const q = (s) => document.querySelector(s);
  const clickFirst = (...sels) => { for (const s of sels) { const e = q(s); if (e) { e.click(); return true; } } return false; };
  const scroller = () => q('[data-conversation-scroll]') || q('[data-conversation-content]');
  const pager = hooks.pager || {};
  return {
    newSession: {
      label: '新会话', icon: 'plus',
      run() {
        if (clickFirst('button[class*="_newSession"]')) { pager.navigatePager?.('chat', () => {}); return; }
        try { ctx.get('uiWorkspace')?.startSession?.(); } catch { /* ignore */ }
      },
    },
    sidebar: {
      label: '会话列表', icon: 'menu',
      run() {
        const toggle = () => { try { ctx.get('layout').toggleSidebar(); } catch { /* ignore */ } };
        if (pager.togglePager && window.matchMedia('(max-width: 1023px)').matches) pager.togglePager(toggle); else toggle();
      },
    },
    composer: {
      label: '收起/展开输入框', icon: 'message',
      run() {
        if (clickFirst('[data-mobile-nav="composer-toggle"]')) return;
        const seat = q('[data-composer-seat]');
        if (seat) seat.style.display = seat.style.display === 'none' ? '' : 'none';
      },
      on: () => !!q('[data-dshm-composer="collapsed"]'),
    },
    scrollBottom: {
      label: '回到最新', icon: 'bar-down',
      run() { const s = scroller(); if (s) s.scrollTo({ top: s.scrollHeight, behavior: 'smooth' }); },
    },
    scrollTop: {
      label: '回到顶部', icon: 'bar-up',
      run() { const s = scroller(); if (s) s.scrollTo({ top: 0, behavior: 'smooth' }); },
    },
    rightbar: {
      label: '右侧面板', icon: 'layout',
      run() {
        if (clickFirst('button[data-sidebar-right-expand]')) return;
        const open = q('[class*="_rightbarCol"]')?.offsetWidth > 0;
        try { const l = ctx.get('layout'); if (open) l.closeRightbar(); else l.openRightbar(); } catch { /* ignore */ }
      },
    },
    pet: {
      label: '隐藏爱弥斯', icon: 'eye-closed',
      run() { store.set({ pet: false }); },
    },
    scheme: {
      label: '深色/浅色', icon: 'moon',
      run() {
        const dark = document.documentElement.style.colorScheme !== 'light';
        try { ctx.get('theme').setTheme(dark ? 'light' : 'dark'); } catch { /* ignore */ }
      },
    },
    settings: {
      label: '主题设置', icon: 'sliders',
      run() { hooks.openPanel?.(); },
    },
  };
}

function install(ctx, hooks) {
  const style = document.createElement('style');
  style.dataset.plugin = 'dsh-aemeath-theme';
  style.dataset.pluginCss = 'dsh-aemeath-theme/dock.css';
  style.textContent = CSS;
  document.head.appendChild(style);

  const el = document.createElement('div');
  el.id = 'aemeath-dock';
  el.setAttribute('role', 'menu');
  el.setAttribute('aria-label', '爱弥斯快捷按键');
  el.hidden = true;
  document.body.appendChild(el);
  const table = actions(ctx, hooks);
  let open = false;

  function render() {
    const p = store.get();
    el.dataset.size = p.dockSize;
    const compact = p.dockLabels === false;
    el.toggleAttribute('data-compact', compact);
    el.innerHTML = compact ? '' : '<div class="ae-dock-head" role="presentation"><i aria-hidden="true"></i>爱弥斯 · 快捷</div>';
    for (const a of p.dockActions) {
      if (!a.on || !table[a.id]) continue;
      const def = table[a.id];
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'ae-dock-btn';
      b.setAttribute('role', 'menuitem');
      b.dataset.action = a.id;
      b.setAttribute('aria-label', def.label);
      b.innerHTML = `<span class="ae-dock-ico">${svg(def.icon)}</span><span class="ae-dock-label">${def.label}</span>`;
      if (def.on && def.on()) b.setAttribute('data-on', '');
      b.addEventListener('click', (e) => {
        e.stopPropagation();
        close();
        try { def.run(); } catch (err) { console.warn('[aemeath-theme] menu action failed', a.id, err); }
      });
      el.appendChild(b);
    }
  }

  /** Open beside the pet, on whichever side has more room; grow out of her. */
  function place() {
    const anchor = hooks.petRect?.();
    const w = el.offsetWidth, h = el.offsetHeight;
    let x, y;
    if (anchor) {
      const roomRight = innerWidth - anchor.right, roomLeft = anchor.left;
      if (roomRight >= w + 8 || roomLeft >= w + 8) {
        const right = roomRight >= w + 8 && (roomRight >= roomLeft || roomLeft < w + 8);
        x = right ? anchor.right + 4 : anchor.left - w - 4;
        y = anchor.top + anchor.height / 2 - h / 2;
      } else {
        // Not enough room on either side: stack above / below the pet instead.
        x = anchor.left + anchor.width / 2 - w / 2;
        y = anchor.top - h - 8 >= 6 ? anchor.top - h - 8 : anchor.bottom + 8;
      }
    } else {
      x = innerWidth - w - 8; y = innerHeight / 2 - h / 2;
    }
    x = Math.max(6, Math.min(innerWidth - w - 6, x));
    y = Math.max(6, Math.min(innerHeight - h - 6, y));
    const pct = (v) => `${Math.round(Math.max(0, Math.min(100, v)))}%`;
    el.style.setProperty('--ox', anchor ? pct((anchor.left + anchor.width / 2 - x) / w * 100) : '100%');
    el.style.setProperty('--oy', anchor ? pct((anchor.top + anchor.height / 2 - y) / h * 100) : '50%');
    el.style.left = `${Math.round(x)}px`;
    el.style.top = `${Math.round(y)}px`;
  }

  function show() {
    if (!store.get().dock) return false;
    open = true;
    render();
    el.hidden = false;
    el.style.animation = 'none'; void el.offsetWidth; el.style.animation = '';
    place();
    return true;
  }
  function close() {
    if (!open) return;
    open = false;
    el.hidden = true;
  }
  function toggle() { return open ? (close(), false) : show(); }

  // Outside tap / Escape / resize close the menu. Taps on the pet are handled
  // by the pet itself (it calls toggle()).
  const onDown = (e) => {
    if (!open) return;
    const t = e.target;
    if (el.contains(t) || (t && t.closest && t.closest('#aemeath-pet'))) return;
    close();
  };
  const onKey = (e) => {
    if (!open) return;
    if (e.key === 'Escape') { close(); return; }
    if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
    const btns = [...el.querySelectorAll('.ae-dock-btn')];
    if (!btns.length) return;
    const i = btns.indexOf(document.activeElement);
    const n = e.key === 'ArrowDown' ? (i + 1) % btns.length : (i <= 0 ? btns.length - 1 : i - 1);
    btns[n].focus();
    e.preventDefault();
  };
  // Mobile URL-bar / keyboard changes fire height-only resizes: keep the menu, re-place it.
  let lastW = innerWidth;
  const onResize = () => {
    const widthChanged = Math.abs(innerWidth - lastW) > 2;
    lastW = innerWidth;
    if (!open) return;
    if (widthChanged) close(); else place();
  };
  document.addEventListener('pointerdown', onDown, true);
  document.addEventListener('keydown', onKey);
  window.addEventListener('resize', onResize);

  const off = store.subscribe(() => { if (!store.get().dock || !store.get().pet) close(); else if (open) { render(); place(); } });
  return {
    toggle, show, close, isOpen: () => open,
    dispose() {
      off();
      document.removeEventListener('pointerdown', onDown, true);
      document.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
      el.remove(); style.remove();
    },
  };
}

module.exports = { install, actions, svg };
