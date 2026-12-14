(() => {
  'use strict';

  const preferenceKey = 'edwin-jose-portfolio-theme';
  const root = document.documentElement;
  const themeColor = document.querySelector('meta[name="theme-color"]');
  const systemDark = matchMedia('(prefers-color-scheme: dark)');
  let preference;
  let control;

  try {
    preference = localStorage.getItem(preferenceKey);
  } catch {
    // The in-page choice still works when storage is unavailable.
  }

  function applyTheme() {
    const dark = preference === 'dark' || (preference !== 'light' && systemDark.matches);
    root.dataset.theme = dark ? 'dark' : 'light';
    themeColor.content = dark ? '#131a18' : '#f3f5f4';
    control?.setAttribute('aria-pressed', String(dark));
  }

  applyTheme();

  document.addEventListener('DOMContentLoaded', () => {
    control = document.querySelector('[data-theme-toggle]');
    applyTheme();
    control.hidden = false;
    control.addEventListener('click', () => {
      preference = root.dataset.theme === 'dark' ? 'light' : 'dark';
      applyTheme();
      try {
        localStorage.setItem(preferenceKey, preference);
      } catch {
        // Keep the choice for the current page.
      }
    });
  }, { once: true });

  systemDark.addEventListener('change', applyTheme);
  window.addEventListener('storage', (event) => {
    if (event.key !== preferenceKey && event.key !== null) return;
    preference = event.newValue;
    applyTheme();
  });
})();
