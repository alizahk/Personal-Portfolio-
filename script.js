// ============================================================
// Background + loader. Runs first; app.js takes over when the
// loader finishes (it listens for the "studio:ready" event).
// ============================================================

const reduceMotionBg = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// ---------- pixel dot halftone ----------
const dotCanvas = document.getElementById('dotBg');
const ctx = dotCanvas.getContext('2d');

function resizeCanvas() {
  dotCanvas.width = window.innerWidth * devicePixelRatio;
  dotCanvas.height = window.innerHeight * devicePixelRatio;
  dotCanvas.style.width = window.innerWidth + 'px';
  dotCanvas.style.height = window.innerHeight + 'px';
  drawDots();
}

function drawDots() {
  const w = dotCanvas.width;
  const h = dotCanvas.height;
  ctx.clearRect(0, 0, w, h);
  const cell = 14 * devicePixelRatio;
  const cx = w / 2;
  const cy = h / 2;
  const maxDist = Math.hypot(cx, cy);

  for (let x = 0; x < w; x += cell) {
    for (let y = 0; y < h; y += cell) {
      const dist = Math.hypot(x - cx, y - cy) / maxDist; // 0 centre -> 1 corner
      const density = Math.pow(dist, 1.6);
      if (Math.random() < density * 0.55) {
        const size = cell * (0.28 + Math.random() * 0.4);
        const alpha = 0.1 + density * 0.26 * Math.random();
        ctx.fillStyle = `rgba(233, 30, 140, ${alpha.toFixed(3)})`;
        ctx.fillRect(x, y, size, size);
      }
    }
  }
}

let resizeTimer;
window.addEventListener('resize', () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(resizeCanvas, 150);
});
resizeCanvas();

// ---------- sparkles ----------
const SPARKLE_SVG = `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 0c.6 4.8 1.9 8 4 10 2.1 2 5.3 3.3 8 4-4.8.6-8 1.9-10 4-2 2.1-3.3 5.3-4 8-.6-4.8-1.9-8-4-10-2.1-2-5.3-3.3-8-4 4.8-.6 8-1.9 10-4 2-2.1 3.3-5.3 4-8z"/></svg>`;
const sparkleField = document.getElementById('sparkleField');
const trailField = document.getElementById('trailField');

function pickTone() {
  const r = Math.random();
  return r < 0.4 ? '' : r < 0.75 ? ' soft' : ' gold';
}

function spawnSparkle() {
  if (document.hidden) return;
  const el = document.createElement('div');
  el.className = 'sparkle' + pickTone();
  el.innerHTML = SPARKLE_SVG;
  const size = 8 + Math.random() * 14;
  el.style.width = size + 'px';
  el.style.height = size + 'px';
  el.style.left = Math.random() * 100 + 'vw';
  el.style.top = Math.random() * 100 + 'vh';
  el.style.animationDuration = (2 + Math.random() * 1.8) + 's';
  el.style.animationDelay = (Math.random() * 0.6) + 's';
  sparkleField.appendChild(el);
  setTimeout(() => el.remove(), 4400);
}

if (!reduceMotionBg) {
  var sparkleTimer = setInterval(spawnSparkle, 320);
  for (let i = 0; i < 8; i++) setTimeout(spawnSparkle, i * 110);
}

// ---------- cursor sparkle trail ----------
if (!reduceMotionBg && window.matchMedia('(pointer: fine)').matches) {
  let lastTrail = 0;
  window.addEventListener('pointermove', (e) => {
    if (document.body.classList.contains('app-on')) return; // no cursor trail after the intro
    const now = performance.now();
    if (now - lastTrail < 55) return;
    lastTrail = now;
    const el = document.createElement('div');
    el.className = 'trail-spark' + pickTone();
    el.innerHTML = SPARKLE_SVG;
    const size = 8 + Math.random() * 10;
    el.style.width = size + 'px';
    el.style.height = size + 'px';
    el.style.left = e.clientX - size / 2 + 'px';
    el.style.top = e.clientY - size / 2 + 'px';
    el.style.setProperty('--dx', (Math.random() * 24 - 12).toFixed(1) + 'px');
    el.style.setProperty('--dy', (Math.random() * 10 - 2).toFixed(1) + 'px');
    trailField.appendChild(el);
    el.addEventListener('animationend', () => el.remove());
  });
}

// ---------- calligraphy brush reveal (loader) ----------
const brushTitle = document.getElementById('brushTitle');
const brushIcon = document.getElementById('brushIcon');
const titleWrap = document.querySelector('.brush-title-wrap');
const progressLabel = document.getElementById('progressLabel');
const progressPct = document.getElementById('progressPct');
const loader = document.getElementById('loader');

const messages = [
  'mixing colors',
  'stretching the canvas',
  'sharpening brushes',
  'catching the light',
  'nearly there',
];

let progress = 0;
let titleLeftOffset = 0;
let titleWidth = 0;

function measureTitle() {
  if (!loader) return;
  const titleRect = brushTitle.getBoundingClientRect();
  const wrapRect = titleWrap.getBoundingClientRect();
  titleLeftOffset = titleRect.left - wrapRect.left;
  titleWidth = titleRect.width;
}

if (document.fonts && document.fonts.ready) document.fonts.ready.then(measureTitle);
window.addEventListener('resize', measureTitle);
setTimeout(measureTitle, 50);

function updateReveal(p) {
  const remaining = (1 - p) * 100;
  brushTitle.style.clipPath = `inset(0 ${remaining}% 0 0)`;
  const iconX = titleLeftOffset + titleWidth * p;
  const bob = Math.sin(p * 26) * 4;
  brushIcon.style.left = iconX + 'px';
  brushIcon.style.transform = `translate(-50%, calc(-60% + ${bob}px)) rotate(${bob * 1.5}deg)`;
}

// To use real asset loading later, replace tick() with your loader's
// progress callback and call updateReveal(ratio) / finish() yourself.
function tick() {
  progress += (0.4 + Math.random() * 1.6) * (1 - progress / 200);
  if (progress >= 100) {
    progress = 100;
    updateReveal(1);
    progressPct.textContent = '100%';
    progressLabel.textContent = 'done';
    finish();
    return;
  }
  updateReveal(progress / 100);
  progressPct.textContent = Math.floor(progress) + '%';
  progressLabel.textContent = messages[Math.min(messages.length - 1, Math.floor(progress / 22))];
  requestAnimationFrame(() => setTimeout(tick, 16));
}

function finish() {
  // keep the sparkles going after the loader, just a little calmer
  if (typeof sparkleTimer !== 'undefined') clearInterval(sparkleTimer); // sparkles are for the intro only
  brushIcon.style.opacity = '0';
  try { sessionStorage.setItem('studio:seen', '1'); } catch (e) {}
  setTimeout(() => {
    loader.classList.add('done');
    document.body.classList.add('app-on');
    window.__studioReady = true;
    window.dispatchEvent(new CustomEvent('studio:ready'));
  }, 500);
}

// the loader plays once per visit; coming back (e.g. from a project page) skips it
let seenLoader = false;
try { seenLoader = sessionStorage.getItem('studio:seen') === '1'; } catch (e) {}

if (loader && seenLoader) {
  loader.style.display = 'none';
  if (typeof sparkleTimer !== 'undefined') { clearInterval(sparkleTimer); window.__sparkleTimer = setInterval(spawnSparkle, 700); }
  document.body.classList.add('app-on');
  window.__studioReady = true;
} else if (loader) {
  requestAnimationFrame(() => setTimeout(tick, 300));
} else {
  // a page without the loader (view.html): calm sparkles straight away
  if (typeof sparkleTimer !== 'undefined') { clearInterval(sparkleTimer); window.__sparkleTimer = setInterval(spawnSparkle, 700); }
  document.body.classList.add('app-on');
}
