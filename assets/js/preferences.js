(() => {
  const root = document.documentElement;
  try {
    const stored = localStorage.getItem('portfolio-theme');
    root.dataset.theme = stored === 'light' || stored === 'dark'
      ? stored
      : matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
    root.lang = localStorage.getItem('portfolio-language') === 'en' ? 'en' : 'pt-BR';
  } catch {}
})();
