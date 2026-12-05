"use strict";
// Keyboard guard (touch devices) + composer "+" button no-keyboard & toggle-close.
// 1. On touch devices, the stock composer programmatically focuses its editor when
//    toolbar buttons ("+", send/stop) are tapped or when a session opens, popping the
//    virtual keyboard unexpectedly. We keep the editor focusable with inputmode="none"
//    (and virtualKeyboardPolicy="manual") until the user genuinely taps the text area.
// 2. Clicking the composer "+" add button NEVER wakes the on-screen keyboard, and
//    clicking "+" a second time while the add/command popup ([data-trigger-menu]) is
//    already open cleanly dismisses the popup.
const store = require('./store.js');

const EDITABLE = '[data-composer-card] [contenteditable="true"], [data-composer-card] textarea';
const ADD_BTN = 'button[class*="uV2eYG_add"], [data-composer-card] button[aria-label*="添加文件"]';
// Taps on these never mean "I want to type".
const NOT_TEXT = 'button,[role="button"],a,label,select,summary,[aria-haspopup],[role="menuitem"],[role="option"],[class*="_tools"],[class*="_trailing"],[data-trigger-menu]';

function isTouch() {
  try { return window.matchMedia('(pointer: coarse)').matches || navigator.maxTouchPoints > 0; } catch { return false; }
}

function dismissTriggerMenu(card) {
  const editor = card?.querySelector(EDITABLE) || document.querySelector(EDITABLE);
  const targets = [editor, document.activeElement, document].filter(Boolean);
  const evInit = { key: 'Escape', code: 'Escape', keyCode: 27, which: 27, bubbles: true, cancelable: true };
  for (const tgt of targets) {
    try { tgt.dispatchEvent(new KeyboardEvent('keydown', evInit)); } catch {}
    if (!document.querySelector('[data-trigger-menu]')) break;
  }
  // Blur editor only after Escape so virtual keyboard stays closed too
  if (editor && document.activeElement === editor) {
    try { editor.blur(); } catch {}
  }
  try { navigator.virtualKeyboard?.hide?.(); } catch {}
}

function install() {
  let armedUntil = 0; // a real tap on the text area allows the keyboard until then
  let plusClosePending = false;
  let plusCloseAt = 0;
  let plusHoldLock = false; // temporary no-keyboard lock triggered by "+" even if global guard is off

  const editors = () => document.querySelectorAll(EDITABLE);
  const guardOn = () => store.get().keyboardGuard !== false && isTouch();

  const lock = (el) => {
    if (!el) return;
    if (el.getAttribute('inputmode') !== 'none') el.setAttribute('inputmode', 'none');
    if (el.getAttribute('virtualkeyboardpolicy') !== 'manual') el.setAttribute('virtualkeyboardpolicy', 'manual');
    try { if ('virtualKeyboardPolicy' in el) el.virtualKeyboardPolicy = 'manual'; } catch {}
  };
  const unlock = (el) => {
    if (!el) return;
    if (el.getAttribute('inputmode') === 'none') el.removeAttribute('inputmode');
    if (el.getAttribute('virtualkeyboardpolicy') === 'manual') el.removeAttribute('virtualkeyboardpolicy');
    try { if ('virtualKeyboardPolicy' in el && el.virtualKeyboardPolicy === 'manual') el.virtualKeyboardPolicy = 'auto'; } catch {}
  };

  const lockCardEditors = (card) => {
    const scope = card || document;
    for (const el of scope.querySelectorAll(EDITABLE)) {
      el.dataset.aeKb = '1';
      lock(el);
    }
    try { navigator.virtualKeyboard?.hide?.(); } catch {}
  };

  const sync = () => {
    const on = guardOn();
    for (const el of editors()) {
      if (!on && !plusHoldLock) {
        if (el.dataset.aeKb) { unlock(el); delete el.dataset.aeKb; }
        continue;
      }
      el.dataset.aeKb = '1';
      if (document.activeElement === el && Date.now() < armedUntil) unlock(el);
      else if (document.activeElement !== el || plusHoldLock) lock(el);
    }
  };

  const onDown = (e) => {
    const t = e.target;
    if (!(t instanceof Element)) return;

    // 1. Handle "+" add button press before React focuses the editor or toggles menu
    const addBtn = t.closest(ADD_BTN);
    if (addBtn) {
      const card = addBtn.closest('[data-composer-card]');
      const menuOpen = !!(card?.querySelector('[data-trigger-menu]') || document.querySelector('[data-trigger-menu]'));
      armedUntil = 0;
      plusHoldLock = true;
      lockCardEditors(card);
      if (menuOpen) {
        plusClosePending = true;
        plusCloseAt = Date.now();
        // Prevent browser from moving focus into the editor on pointerdown
        e.preventDefault();
      } else {
        plusClosePending = false;
      }
      return;
    }

    const card = t.closest('[data-composer-card]');
    if (!card) return;
    const textTap = (!!t.closest('[contenteditable="true"], textarea') || !t.closest(NOT_TEXT)) && !t.closest('[data-trigger-menu]');
    if (!textTap) {
      // Tapping any non-text toolbar button or menu option should not arm the keyboard
      if (guardOn() || plusHoldLock) {
        armedUntil = 0;
        lockCardEditors(card);
      }
      return;
    }

    // Genuine user tap on the text editing area: unlock keyboard immediately
    plusHoldLock = false;
    armedUntil = Date.now() + 1500;
    for (const el of card.querySelectorAll(EDITABLE)) {
      const wasLocked = el.getAttribute('inputmode') === 'none';
      unlock(el);
      if (wasLocked && document.activeElement === el && window.visualViewport) {
        const h0 = window.visualViewport.height;
        setTimeout(() => {
          if (document.activeElement === el && window.visualViewport.height >= h0 - 40) {
            el.blur();
            el.focus({ preventScroll: true });
          }
        }, 380);
      }
    }
  };

  const onClick = (e) => {
    const t = e.target;
    if (!(t instanceof Element)) return;
    const addBtn = t.closest(ADD_BTN);
    if (!addBtn) return;

    const card = addBtn.closest('[data-composer-card]');
    const menuOpenNow = !!(card?.querySelector('[data-trigger-menu]') || document.querySelector('[data-trigger-menu]'));
    const shouldClose = (plusClosePending && Date.now() - plusCloseAt < 1000) || menuOpenNow;
    plusClosePending = false;

    armedUntil = 0;
    plusHoldLock = true;
    lockCardEditors(card);

    if (shouldClose) {
      // Second click on "+": intercept React re-opening and cleanly close the popup
      e.preventDefault();
      e.stopImmediatePropagation();
      dismissTriggerMenu(card);
      setTimeout(() => {
        if (document.querySelector('[data-trigger-menu]')) dismissTriggerMenu(card);
        lockCardEditors(card);
      }, 20);
      return;
    }

    // First click on "+": allow React to open the popup, while keeping virtual keyboard down
    setTimeout(() => {
      if (Date.now() >= armedUntil) {
        lockCardEditors(card);
        try { navigator.virtualKeyboard?.hide?.(); } catch {}
      }
    }, 0);
    setTimeout(() => {
      if (Date.now() >= armedUntil) {
        lockCardEditors(card);
        try { navigator.virtualKeyboard?.hide?.(); } catch {}
      }
    }, 80);
  };

  const onFocusIn = (e) => {
    const el = e.target;
    if (!(el instanceof Element) || !el.matches(EDITABLE)) return;
    if (!guardOn() && !plusHoldLock) return;
    el.dataset.aeKb = '1';
    if (Date.now() < armedUntil) {
      plusHoldLock = false;
      unlock(el);
    } else {
      lock(el);
      try { navigator.virtualKeyboard?.hide?.(); } catch {}
    }
  };

  const onFocusOut = (e) => {
    const el = e.target;
    if (el instanceof Element && el.matches(EDITABLE)) {
      armedUntil = 0;
      if (guardOn()) lock(el);
      else if (plusHoldLock && !document.querySelector('[data-trigger-menu]')) {
        plusHoldLock = false;
        unlock(el);
      }
    }
  };

  document.addEventListener('pointerdown', onDown, true);
  document.addEventListener('click', onClick, true);
  document.addEventListener('focusin', onFocusIn, true);
  document.addEventListener('focusout', onFocusOut, true);

  const mo = new MutationObserver(() => {
    if (guardOn()) {
      for (const el of editors()) {
        if (!el.dataset.aeKb && document.activeElement !== el) {
          el.dataset.aeKb = '1';
          lock(el);
        }
      }
    } else if (plusHoldLock && !document.querySelector('[data-trigger-menu]') && Date.now() < armedUntil) {
      plusHoldLock = false;
      for (const el of editors()) unlock(el);
    }
  });
  mo.observe(document.body, { childList: true, subtree: true });
  sync();
  const off = store.subscribe(sync);

  return () => {
    off();
    mo.disconnect();
    document.removeEventListener('pointerdown', onDown, true);
    document.removeEventListener('click', onClick, true);
    document.removeEventListener('focusin', onFocusIn, true);
    document.removeEventListener('focusout', onFocusOut, true);
    for (const el of editors()) if (el.dataset.aeKb) { unlock(el); delete el.dataset.aeKb; }
  };
}

module.exports = { install };
