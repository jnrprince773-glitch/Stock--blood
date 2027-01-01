(() => {
  if (!window.Android) return;
  window.print = () => Android.print();
  const open = () => document.getElementById('launchDemo').click();
  const mark = () => localStorage.setItem('ss_started', '1');
  ['launchDemo','launchDemoTop'].forEach(id => document.getElementById(id).addEventListener('click', mark));
  document.getElementById('welcomeForm').addEventListener('submit', mark);
  if (localStorage.getItem('ss_started')) open();
  window.ssBack = () => {
    const modal = document.querySelector('.open[role="dialog"], .modal-backdrop.open');
    if (modal) { modal.classList.remove('open'); return true; }
    const home = document.querySelector('[data-view="dashboard"]');
    if (!document.getElementById('app').hidden && !document.getElementById('view-dashboard').classList.contains('active')) { home.click(); return true; }
    return false;
  };
})();
