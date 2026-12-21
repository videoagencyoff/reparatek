(function () {
  'use strict';

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
  document.documentElement.dataset.theme = 'dark';
  const themeColor = $('meta[name="theme-color"]');
  if (themeColor) themeColor.content = '#0b1120';

  let installPrompt = null;
  const installButtons = $$('.install-app-btn');

  window.addEventListener('beforeinstallprompt', (event) => {
    event.preventDefault();
    installPrompt = event;
    installButtons.forEach((button) => { button.hidden = false; });
  });

  window.addEventListener('appinstalled', () => {
    installPrompt = null;
    installButtons.forEach((button) => { button.hidden = true; });
  });

  installButtons.forEach((button) => {
    button.addEventListener('click', async () => {
      if (!installPrompt) return;
      const prompt = installPrompt;
      installPrompt = null;
      await prompt.prompt();
      await prompt.userChoice;
      installButtons.forEach((installButton) => { installButton.hidden = true; });
    });
  });

  if (
    'serviceWorker' in navigator
    && (window.location.protocol === 'https:' || window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')
  ) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch((error) => {
        console.error('Échec de l’activation du mode hors ligne Réparatek.', error);
      });
    });
  }

})();
