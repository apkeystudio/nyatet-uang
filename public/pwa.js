(() => {
  let deferredPrompt;
  const isStandalone = window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
  if (isStandalone) localStorage.setItem('nyatet-uang-installed', '1');
  if (isStandalone || localStorage.getItem('nyatet-uang-installed') === '1') return;

  const popup = document.getElementById('pwa-install-popup');
  const install = document.getElementById('pwa-install-button');
  const close = document.getElementById('pwa-install-close');
  const help = document.getElementById('pwa-install-help');
  const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent);
  const isSafari = /safari/i.test(navigator.userAgent) && !/chrome|android/i.test(navigator.userAgent);
  const show = () => popup?.classList.remove('hidden');
  window.addEventListener('beforeinstallprompt', (event) => { event.preventDefault(); deferredPrompt = event; show(); });
  window.addEventListener('load', () => { if (isIOS || isSafari) window.setTimeout(show, 1200); });
  install?.addEventListener('click', async () => {
    if (!deferredPrompt) { help?.classList.remove('hidden'); return; }
    deferredPrompt.prompt();
    const choice = await deferredPrompt.userChoice;
    if (choice.outcome === 'accepted') { localStorage.setItem('nyatet-uang-installed', '1'); popup?.classList.add('hidden'); }
    deferredPrompt = null;
  });
  close?.addEventListener('click', () => popup?.classList.add('hidden'));
  window.addEventListener('appinstalled', () => { localStorage.setItem('nyatet-uang-installed', '1'); popup?.classList.add('hidden'); });
  if ('serviceWorker' in navigator) window.addEventListener('load', () => navigator.serviceWorker.register('/sw.js'));
})();
