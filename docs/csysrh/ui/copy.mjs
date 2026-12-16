// Przycisk Kopiuj: zawartość terminala main.ts (z użyciem kompatybilnego z iframe execCommand).

export function setupCopyButton() {
  const btnCopy = document.getElementById('btn-copy-json');
  btnCopy.addEventListener('click', () => {
    const text = document.getElementById('insp-terminal').textContent;
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      btnCopy.textContent = 'Skopiowano!';
      setTimeout(() => { btnCopy.textContent = 'Kopiuj'; }, 1500);
    } catch (_err) {
      btnCopy.textContent = 'Błąd';
    }
    document.body.removeChild(ta);
  });
}
