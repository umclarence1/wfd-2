import { useEffect, useRef, useState } from 'react';

/**
 * Keeps purchase-form fields and the submit button comfortably visible
 * above the mobile soft keyboard + iOS autofill bar.
 */
export function usePurchaseFormKeyboard() {
  const formRef = useRef(null);
  const [keyboardInset, setKeyboardInset] = useState(0);

  useEffect(() => {
    const vv = window.visualViewport;
    if (!vv) return undefined;

    const update = () => {
      const inset = Math.max(0, window.innerHeight - vv.height - vv.offsetTop);
      // Ignore tiny chrome changes; treat ~80px+ as keyboard open.
      const next = inset > 80 ? inset : 0;
      setKeyboardInset(next);
      document.documentElement.classList.toggle('keyboard-open', next > 0);
    };

    vv.addEventListener('resize', update);
    vv.addEventListener('scroll', update);
    window.addEventListener('orientationchange', update);
    update();

    return () => {
      vv.removeEventListener('resize', update);
      vv.removeEventListener('scroll', update);
      window.removeEventListener('orientationchange', update);
      document.documentElement.classList.remove('keyboard-open');
    };
  }, []);

  const onFieldFocus = (event) => {
    const el = event.currentTarget;
    if (!el) return;

    const scroll = () => {
      const target = el.closest('[data-phone-field]') || el;
      const navHeight = parseFloat(
        getComputedStyle(document.documentElement).getPropertyValue('--app-nav-height')
      ) || 68;
      const rect = target.getBoundingClientRect();
      const desiredTop = navHeight + 16;
      const delta = rect.top - desiredTop;

      if (Math.abs(delta) > 8) {
        window.scrollBy({ top: delta, behavior: 'smooth' });
      }
    };

    // Soft keyboards open after focus; retry so the field + Buy button stay above it.
    requestAnimationFrame(() => {
      scroll();
      window.setTimeout(scroll, 180);
      window.setTimeout(scroll, 380);
    });
  };

  return { formRef, keyboardInset, onFieldFocus, keyboardOpen: keyboardInset > 0 };
}
