(function () {
  const btn = document.getElementById('themeToggle');
  function apply(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('vizzone_theme', theme);
    if (btn) btn.textContent = theme === 'dark' ? 'Light Mode' : 'Dark Mode';
  }
  apply(localStorage.getItem('vizzone_theme') || 'light');
  if (btn) {
    btn.addEventListener('click', function () {
      const cur = document.documentElement.getAttribute('data-theme');
      apply(cur === 'dark' ? 'light' : 'dark');
    });
  }
})();
