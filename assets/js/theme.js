/* theme.js: makes the light/dark toggle button work.
   (The very first theme choice is applied by a tiny inline script in each
   page's <head>, so the page never flashes the wrong colors.) */
(function () {
  var root = document.documentElement;
  var themeColor = document.querySelector('meta[name="theme-color"]');
  var colors = { light: '#FAF7F2', dark: '#0F1115' }; // browser address-bar color

  function apply(theme) {
    root.setAttribute('data-theme', theme);
    if (themeColor) themeColor.setAttribute('content', colors[theme]);
    document.querySelectorAll('[data-theme-toggle]').forEach(function (btn) {
      btn.setAttribute('aria-pressed', theme === 'dark' ? 'true' : 'false');
    });
  }

  apply(root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light');

  document.querySelectorAll('[data-theme-toggle]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      apply(next);
      try { localStorage.setItem('theme', next); } catch (e) { /* storage blocked: still works for this visit */ }
    });
  });
})();
