// Mobilne przełączanie bocznych szuflad.

export function setupPanels() {
  const leftPanel = document.getElementById('panel-left');
  const rightPanel = document.getElementById('panel-right');

  document.getElementById('btn-toggle-left').addEventListener('click', () => {
    leftPanel.classList.toggle('-translate-x-full');
    rightPanel.classList.add('translate-x-full');
  });

  document.getElementById('btn-toggle-right').addEventListener('click', () => {
    rightPanel.classList.toggle('translate-x-full');
    leftPanel.classList.add('-translate-x-full');
  });
}
