import { useEffect, useRef, useState } from 'react';

const KEYBOARD_THRESHOLD_PX = 80;
const TOP_GAP_PX = 12;

const getVisibleArea = () => {
  const vv = window.visualViewport;
  return {
    top: vv ? vv.offsetTop : 0,
    height: vv ? vv.height : window.innerHeight,
  };
};

const getNavHeight = () =>
  parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--app-nav-height')) || 68;

/**
 * Keeps the focused purchase-form field (and the Buy button below it) inside the
 * part of the screen that is still visible once the mobile keyboard opens.
 */
export function usePurchaseFormKeyboard() {
  const formRef = useRef(null);
  const focusedRef = useRef(null);
  const alignRef = useRef(() => {});
  const [keyboardInset, setKeyboardInset] = useState(0);

  useEffect(() => {
    const vv = window.visualViewport;

    const alignFocused = () => {
      const el = focusedRef.current;
      if (!el || document.activeElement !== el) return;

      const target = el.closest('[data-phone-field]') || el;
      const { top: visibleTop, height: visibleHeight } = getVisibleArea();
      const keyboardOpen = window.innerHeight - visibleHeight > KEYBOARD_THRESHOLD_PX;
      // The navbar is hidden while the keyboard is open, so the field can sit near the top.
      const desiredTop = visibleTop + (keyboardOpen ? TOP_GAP_PX : getNavHeight() + TOP_GAP_PX);
      const delta = target.getBoundingClientRect().top - desiredTop;

      if (Math.abs(delta) > 4) {
        window.scrollBy({ top: delta, behavior: 'instant' });
      }
    };

    const update = () => {
      if (vv) {
        const inset = Math.max(0, window.innerHeight - vv.height - vv.offsetTop);
        const next = inset > KEYBOARD_THRESHOLD_PX ? inset : 0;
        setKeyboardInset(next);
        document.documentElement.classList.toggle('keyboard-open', next > 0);
      }
      alignFocused();
    };

    vv?.addEventListener('resize', update);
    window.addEventListener('orientationchange', update);
    update();
    alignRef.current = alignFocused;

    return () => {
      vv?.removeEventListener('resize', update);
      window.removeEventListener('orientationchange', update);
      document.documentElement.classList.remove('keyboard-open');
      alignRef.current = () => {};
    };
  }, []);

  const onFieldFocus = (event) => {
    const el = event.currentTarget;
    if (!el) return;
    focusedRef.current = el;

    const align = () => alignRef.current();
    // The keyboard animates in after focus; align once it has settled.
    requestAnimationFrame(align);
    window.setTimeout(align, 300);
    window.setTimeout(align, 600);
  };

  return { formRef, keyboardInset, onFieldFocus, keyboardOpen: keyboardInset > 0 };
}
