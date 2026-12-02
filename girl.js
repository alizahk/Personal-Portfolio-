// Moves the girl's hair like wind is blowing through it.
// The hair is its own transparent layer (assets/girl-hair.png). Each frame we
// redraw it in thin horizontal slices, shifting each slice sideways a little.
// Slices near the head barely move; the long ends move the most.
(function () {
  const rig = document.getElementById('girlRig');
  const canvas = document.getElementById('hairCanvas');
  if (!rig || !canvas || !canvas.getContext) return;
  const ctx = canvas.getContext('2d');
  const W = canvas.width, H = canvas.height;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const SLICE = 3;          // px per slice (smaller = smoother, slower)
  const START = 0.2;        // fraction of the height where the hair starts to move
  const AMP = 22;           // max sideways shift at the tips, in image px

  const img = new Image();
  img.onerror = () => rig.classList.add('no-canvas');
  img.onload = () => {
    function draw(t) {
      ctx.clearRect(0, 0, W, H);
      const gust = 1 + 0.35 * Math.sin(t * 0.45);
      for (let y = 0; y < H; y += SLICE) {
        const f = Math.max(0, (y / H - START) / (1 - START));
        const s = f * f * (3 - 2 * f);                       // ease in from the head
        const wave = 0.55 * Math.sin(t * 1.5 - y * 0.0065)
                   + 0.30 * Math.sin(t * 0.95 - y * 0.012 + 1.3)
                   + 0.30;                                   // steady lean with the wind
        const dx = AMP * gust * s * wave;
        ctx.drawImage(img, 0, y, W, SLICE, dx, y, W, SLICE);
      }
    }
    draw(0);
    if (reduce) return;
    let raf = 0;
    function loop(ms) {
      // pause while hidden or while you're inside a mini-site
      if (!document.hidden && !document.body.classList.contains('in-world')) draw(ms / 1000);
      raf = requestAnimationFrame(loop);
    }
    raf = requestAnimationFrame(loop);
  };
  img.src = 'assets/girl-hair.png';
})();
