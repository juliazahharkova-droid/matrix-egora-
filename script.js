
const menuToggle = document.getElementById('menuToggle');
const nav = document.getElementById('nav');
if (menuToggle && nav) {
  menuToggle.addEventListener('click', () => nav.classList.toggle('open'));
  nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => nav.classList.remove('open')));
}
const checks = [...document.querySelectorAll('.tasks input')];
const progressText = document.getElementById('progressText');
const progressBar = document.getElementById('progressBar');
function updateProgress() {
  const done = checks.filter(c => c.checked).length;
  if (progressText) progressText.textContent = `${done} из ${checks.length} выполнено`;
  if (progressBar) progressBar.style.width = `${checks.length ? done / checks.length * 100 : 0}%`;
  checks.forEach(c => c.closest('label')?.classList.toggle('done', c.checked));
}
checks.forEach(c => c.addEventListener('change', updateProgress));

document.querySelectorAll('.arcana-photo img').forEach(img => {
  const figure = img.closest('.arcana-photo');
  const markLoaded = () => figure.classList.add('loaded');
  img.addEventListener('load', markLoaded);
  img.addEventListener('error', () => figure.classList.remove('loaded'));
  if (img.complete && img.naturalWidth > 0) markLoaded();
});
