(function () {
  'use strict';
  var root = document.documentElement;
  try {
    var storedTheme = localStorage.getItem('netdev_theme');
    if (storedTheme === 'light' || storedTheme === 'dark' || storedTheme === 'crt') {
      root.dataset.theme = storedTheme;
    } else if (!root.dataset.theme) {
      root.dataset.theme = 'light';
    }
    var storedMotion = localStorage.getItem('netdev_reduce_motion');
    if (storedMotion === 'true' || storedMotion === 'false') {
      root.dataset.reduceMotion = storedMotion;
    } else if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      root.dataset.reduceMotion = 'true';
    } else {
      root.dataset.reduceMotion = 'false';
    }
  } catch (e) {
    root.dataset.theme = root.dataset.theme || 'light';
    root.dataset.reduceMotion = root.dataset.reduceMotion || 'false';
  }
})();
