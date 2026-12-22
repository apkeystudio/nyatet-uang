(() => {
  let lastEvent = 0;
  fetch('/api/realtime/config').then((response) => response.ok ? response.json() : null).then((config) => {
    if (!config?.key || !config?.cluster || !window.Pusher) return;
    const pusher = new window.Pusher(config.key, { cluster: config.cluster });
    pusher.subscribe(config.channel).bind('data-updated', () => {
      const now = Date.now();
      if (now - lastEvent < 1500) return;
      lastEvent = now;
      window.dispatchEvent(new CustomEvent('nyatet-uang:data-updated'));
      window.dispatchEvent(new CustomEvent('nyatet-uang:refresh-data'));
    });
  }).catch(() => {});
})();
