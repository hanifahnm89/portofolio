const root = document.documentElement;
const themeBtn = document.getElementById('theme');
function setTheme(t){
  root.dataset.theme = t;
  themeBtn.setAttribute('aria-label', t === 'dark' ? 'Ganti ke mode terang' : 'Ganti ke mode gelap');
}
let saved;
try { saved = localStorage.getItem('theme'); } catch(e) {}
setTheme(saved || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'));
themeBtn.onclick = () => {
  const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
  setTheme(next);
  try { localStorage.setItem('theme', next); } catch(e) {}
};

// Slider inspector
document.querySelectorAll('[data-var]').forEach(input => {
  input.oninput = () => {
    const key = input.dataset.var;
    document.getElementById('inspector').style.setProperty('--' + key, input.value + 'px');
    document.getElementById(key + 'Text').textContent = (key === 'pad' ? 'padding: ' : 'radius: ') + input.value + 'px';
  };
});

// Animasi muncul saat di-scroll
const reveal = new IntersectionObserver(entries => entries.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('show'); reveal.unobserve(e.target); }
}));
document.querySelectorAll('.reveal').forEach(el => reveal.observe(el));

// Menu aktif sesuai bagian yang terlihat
const spy = new IntersectionObserver(entries => entries.forEach(e => {
  if (!e.isIntersecting) return;
  document.querySelectorAll('nav a').forEach(a =>
    a.classList.toggle('active', a.hash === '#' + e.target.id));
}), { rootMargin: '-40% 0px -55% 0px' });
document.querySelectorAll('section').forEach(s => spy.observe(s));

const copyBtn = document.getElementById('copy');
copyBtn.onclick = async () => {
  try {
    await navigator.clipboard.writeText(copyBtn.dataset.email);
    copyBtn.textContent = 'Email tersalin';
  } catch(e) {
    copyBtn.textContent = copyBtn.dataset.email;
  }
};

document.getElementById('year').textContent = new Date().getFullYear();

// Stiker bisa digeser
document.querySelectorAll('.sticker').forEach(el => {
  let x = 0, y = 0, sx, sy;
  el.onpointerdown = e => { el.setPointerCapture(e.pointerId); sx = e.clientX - x; sy = e.clientY - y; };
  el.onpointermove = e => {
    if (!el.hasPointerCapture(e.pointerId)) return;
    x = e.clientX - sx; y = e.clientY - sy;
    el.style.translate = x + 'px ' + y + 'px';
  };
});

// Filter project berdasarkan teks di .tags
const filters = document.querySelectorAll('[data-f]');
filters.forEach(btn => btn.onclick = () => {
  filters.forEach(b => b.setAttribute('aria-pressed', b === btn));
  document.querySelectorAll('.project').forEach(card => {
    card.hidden = !card.querySelector('.tags').textContent.includes(btn.dataset.f);
    card.classList.add('show');
  });
});