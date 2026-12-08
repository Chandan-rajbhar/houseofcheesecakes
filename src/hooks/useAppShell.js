import { useEffect } from 'react';

/**
 * Manages viewport height (--app-h) safely across mobile keyboards/address bars
 * and computes --frame-scale for the centered 390x844 desktop phone bezel.
 */
export function useAppShell() {
  useEffect(() => {
    const updateShellVars = () => {
      const vvHeight = window.visualViewport?.height || window.innerHeight;
      const root = document.documentElement;
      root.style.setProperty('--app-h', `${Math.round(vvHeight)}px`);

      const frameScale = Math.min(0.88, Math.max(0.55, (window.innerHeight - 40) / 872));
      root.style.setProperty('--frame-scale', frameScale.toFixed(4));
    };

    updateShellVars();
    window.addEventListener('resize', updateShellVars);
    window.visualViewport?.addEventListener('resize', updateShellVars);

    return () => {
      window.removeEventListener('resize', updateShellVars);
      window.visualViewport?.removeEventListener('resize', updateShellVars);
    };
  }, []);
}
