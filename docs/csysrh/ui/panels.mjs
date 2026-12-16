// Pokazywanie i chowanie paneli: Sterowanie i Inspektor na telefonie.
// Nazwy osi pokazują się zamiast Inspektora, w tym samym miejscu.

export function setupPanels() {
  const leftPanel = document.getElementById('panel-left');
  const rightPanel = document.getElementById('panel-right');
  const namesPanel = document.getElementById('panel-names');
  const namesButton = document.getElementById('btn-toggle-names');

  const showNames = (visible) => {
    namesPanel.classList.toggle('hidden', !visible);
    rightPanel.classList.toggle('hidden', visible);
    namesButton.classList.toggle('!bg-sky-600', visible); // przycisk świeci, gdy widać nazwy
  };

  document.getElementById('btn-toggle-left').addEventListener('click', () => {
    showNames(false);
    leftPanel.classList.toggle('-translate-x-full');
    rightPanel.classList.add('translate-x-full');
  });

  document.getElementById('btn-toggle-right').addEventListener('click', () => {
    showNames(false);
    rightPanel.classList.toggle('translate-x-full');
    leftPanel.classList.add('-translate-x-full');
  });

  namesButton.addEventListener('click', () => {
    showNames(namesPanel.classList.contains('hidden'));
    leftPanel.classList.add('-translate-x-full');
    rightPanel.classList.add('translate-x-full');
  });
}
