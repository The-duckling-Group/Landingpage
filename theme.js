(function () {
  const root = document.documentElement;
  const saved = localStorage.getItem('theme');
  const initial = saved || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  root.setAttribute('data-theme', initial);

  const btn = document.getElementById('theme-toggle');
  if (!btn) return;

  function updateLabel(theme) {
    btn.textContent = theme === 'dark' ? 'Light' : 'Dark';
  }

  updateLabel(initial);

  btn.addEventListener('click', () => {
    const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
    updateLabel(next);
  });
})();
