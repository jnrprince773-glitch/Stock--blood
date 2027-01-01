(() => {
  'use strict';
  let deferredInstallPrompt = null;
  let promptScheduled = false;
  const overlay = document.getElementById('pwaInstallPrompt');
  const installButton = document.getElementById('pwaInstallButton');
  const helpPanel = document.getElementById('pwaInstallHelp');
  const instructions = document.getElementById('pwaInstallInstructions');
  const dismissedKey = 'stocksense_pwa_dismissed_at';
  const installedKey = 'stocksense_pwa_installed';
  const isStandalone = () => window.matchMedia?.('(display-mode: standalone)').matches || navigator.standalone === true;

  function isSuppressed() {
    try {
      if (localStorage.getItem(installedKey) === '1') return true;
      const dismissedAt = Number(localStorage.getItem(dismissedKey) || 0);
      return dismissedAt > 0 && Date.now() - dismissedAt < 7 * 24 * 60 * 60 * 1000;
    } catch (_) { return false; }
  }
  function closePrompt(dismissed = true) {
    if (!overlay) return;
    overlay.classList.remove('open');
    overlay.hidden = true;
    if (dismissed) {
      try { localStorage.setItem(dismissedKey, String(Date.now())); } catch (_) {}
    }
  }
  function showPrompt() {
    if (!overlay || window.Android || isStandalone() || isSuppressed()) return;
    helpPanel.hidden = true;
    installButton.hidden = false;
    installButton.textContent = deferredInstallPrompt ? 'Install on this device' : 'How to install';
    overlay.hidden = false;
    requestAnimationFrame(() => overlay.classList.add('open'));
    window.setTimeout(() => installButton.focus(), 80);
  }
  function schedulePrompt() {
    if (promptScheduled) return;
    promptScheduled = true;
    window.setTimeout(showPrompt, 850);
  }
  function showInstructions() {
    const ua = navigator.userAgent || '';
    if (/iPad|iPhone|iPod/.test(ua)) {
      instructions.innerHTML = 'In Safari, tap <b>Share</b>, scroll down and choose <b>Add to Home Screen</b>, then tap <b>Add</b>.';
    } else if (/Android/i.test(ua)) {
      instructions.innerHTML = 'In Chrome, open the <b>⋮ menu</b> and choose <b>Install app</b> or <b>Add to Home screen</b>. Confirm the install prompt.';
    } else {
      instructions.innerHTML = 'In Chrome or Edge, select the <b>Install</b> icon in the address bar, or open the browser menu and choose <b>Install StockSense</b>.';
    }
    helpPanel.hidden = false;
    installButton.hidden = true;
  }

  window.addEventListener('beforeinstallprompt', event => {
    event.preventDefault();
    deferredInstallPrompt = event;
    if (overlay && !overlay.hidden) installButton.textContent = 'Install on this device';
  });
  window.addEventListener('appinstalled', () => {
    deferredInstallPrompt = null;
    try { localStorage.setItem(installedKey, '1'); } catch (_) {}
    closePrompt(false);
  });
  installButton?.addEventListener('click', async () => {
    if (!deferredInstallPrompt) { showInstructions(); return; }
    const installEvent = deferredInstallPrompt;
    deferredInstallPrompt = null;
    installButton.disabled = true;
    try {
      await installEvent.prompt();
      const choice = await installEvent.userChoice;
      if (choice?.outcome === 'accepted') {
        try { localStorage.setItem(installedKey, '1'); } catch (_) {}
        closePrompt(false);
      } else closePrompt(true);
    } catch (error) {
      console.warn('Native install prompt could not be opened:', error);
      showInstructions();
    } finally { installButton.disabled = false; }
  });
  document.getElementById('pwaInstallDismiss')?.addEventListener('click', () => closePrompt(true));
  overlay?.addEventListener('click', event => { if (event.target === overlay) closePrompt(true); });
  document.addEventListener('keydown', event => { if (event.key === 'Escape' && overlay?.classList.contains('open')) closePrompt(true); });

  // The app's own entry handlers run first; these listeners show the PWA sheet
  // only after the welcome screen has been dismissed or setup has completed.
  ['launchDemo', 'launchDemoTop'].forEach(id => document.getElementById(id)?.addEventListener('click', schedulePrompt));
  document.getElementById('welcomeForm')?.addEventListener('submit', schedulePrompt);

  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
    navigator.serviceWorker.register('./service-worker.js', { scope: './' })
      .catch(error => console.warn('StockSense offline support is unavailable:', error));
  }
})();
