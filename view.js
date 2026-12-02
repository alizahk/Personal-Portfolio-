// ============================================================
// view.html: one project or one creative works folder, in its own tab.
//   view.html?project=rubriq    (a tech project, from PROJECTS.tech)
//   view.html?folder=photography    (a creative works folder, from PROJECTS.art)
// All the text comes from content.js; folder photos come from gallery.js.
// ============================================================
(function () {
  'use strict';

  const $ = (sel, el = document) => el.querySelector(sel);
  const root = $('#view');
  const params = new URLSearchParams(location.search);
  const projectSlug = params.get('project');
  const folderSlug = params.get('folder');

  const plain = (t) => t.replace(/&/g, 'and');
  const chips = (arr) => `<ul class="tags">${arr.map((t) => `<li>${t}</li>`).join('')}</ul>`;
  const links = (arr) => (arr && arr.length ? `<div class="links">${arr.map(([l, u]) => `<a class="link" href="${u}" target="_blank" rel="noopener">${l} ↗</a>`).join('')}</div>` : '');

  function firstLoadable(urls) {
    return new Promise((resolve) => {
      let i = 0;
      (function next() {
        if (i >= urls.length) return resolve(null);
        const im = new Image();
        im.onload = () => resolve(urls[i]);
        im.onerror = () => { i++; next(); };
        im.src = urls[i];
      })();
    });
  }

  function galleryOf(slug) {
    const list = window.GALLERY && window.GALLERY[slug];
    if (!list || !list.length) return [];
    return list.map(([file, w, h]) => ({ src: `assets/web/${slug}/${file}`, w, h }));
  }

  function shell(world, backHash, backLabel, activePage, inner) {
    const w = WORLDS[world];
    const nav = Object.entries(w.pages).map(([p, meta]) =>
      `<a href="index.html#${world}${p === 'overview' ? '' : '/' + p}"${p === activePage ? ' class="active"' : ''}>${meta.nav}</a>`).join('');
    root.dataset.world = world;
    root.innerHTML = `
      <header class="w-head">
        <div class="w-left">
          <a class="pill" href="index.html${backHash}">← <span>${backLabel}</span></a>
          <span class="w-title"><span class="w-name">${w.script}</span><small class="w-desc">${w.desc}</small></span>
        </div>
        <nav class="w-nav" aria-label="${w.name}">${nav}</nav>
        <div class="w-right"><a class="pill" href="index.html" aria-label="Back to the home page"><span>home</span> ↗</a></div>
      </header>
      <section class="w-page active">
        <div class="w-main view-main">${inner}</div>
      </section>
      <footer class="w-foot">
        <div class="foot-inner">
          <div class="foot-btns">
            <a class="fbtn f1" href="mailto:${EMAIL}">✉ Email me</a>
            <a class="fbtn f2" href="${LINKEDIN}" target="_blank" rel="noopener">LinkedIn ↗</a>
            <a class="fbtn f3" href="${GITHUB}" target="_blank" rel="noopener">GitHub ↗</a>
            <a class="fbtn f4" href="index.html${backHash}">← ${backLabel}</a>
            <button class="fbtn f5" type="button" data-top>Back to top ↑</button>
          </div>
          <p class="foot-line">© 2026 Guelph, Ontario · Full-Stack Developer, Creative Technologist</p>
        </div>
      </footer>`;
    root.querySelectorAll('.w-page .rise').forEach((el, i) => el.style.setProperty('--i', Math.min(i, 10)));
    root.addEventListener('click', (e) => { if (e.target.closest('[data-top]')) root.scrollTo({ top: 0, behavior: 'smooth' }); });
  }

  // "← previous · next →" between items in the same list
  function siblings(list, slug, param) {
    const i = list.findIndex((x) => x.slug === slug);
    const prev = list[(i - 1 + list.length) % list.length];
    const next = list[(i + 1) % list.length];
    return `
      <nav class="view-sibs rise" aria-label="More">
        <a class="pill" href="view.html?${param}=${prev.slug}">← <span>${plain(prev.title)}</span></a>
        <a class="pill" href="view.html?${param}=${next.slug}"><span>${plain(next.title)}</span> →</a>
      </nav>`;
  }

  function notFound() {
    shell('tech', '', 'home', null, `
      <div class="page-head rise"><h1 class="page-title">Not found</h1>
      <p class="page-sub">That page doesn't exist. Head back home and pick a painting</p></div>`);
    document.title = 'Not found · Alizah Karwani';
  }

  // ============================================================
  // A TECH PROJECT
  // ============================================================
  function renderProject(p) {
    document.title = `${p.title} · Alizah Karwani`;
    const paras = (t) => String(t).split(/\n\s*\n/).map((x) => `<p>${x}</p>`).join('');
    const results = p.results && p.results.length
      ? `<div class="pm-results rise">${p.results.map(([n, l]) => `<div><b>${n}</b><span>${l}</span></div>`).join('')}</div>` : '';
    const block = (h, inner) => `<section class="pm-sec"><h2 class="pm-h">${h}</h2>${inner}</section>`;
    const imgs = (p.images || []).map((f) => `assets/projects/${p.slug}/${f}`);
    const gallery = imgs.length
      ? `<div class="card view-text rise">${block('Gallery', `<div class="pm-gallery">${imgs.map((s, i) => `<button type="button" data-i="${i}" aria-label="Enlarge image ${i + 1}"><img src="${s}" alt="${p.title} ${i + 1}" loading="lazy" /></button>`).join('')}</div>`)}</div>` : '';
    shell('tech', '#tech/projects', 'projects', 'projects', `
      <div class="page-head rise">
        <p class="pm-label">${p.label}</p>
        <h1 class="page-title">${p.title}</h1>
        ${p.role ? `<p class="page-sub">${p.role}</p>` : ''}
      </div>
      <div class="card view-media pm-media rise" style="--g:${p.g}"><span>${p.title}</span></div>
      ${results}
      <div class="card view-text rise">
        ${block('Overview', `<div class="pm-about">${paras(p.text)}</div>`)}
        ${p.did && p.did.length ? block('My role', `<ul class="pm-list">${p.did.map((d) => `<li>${d}</li>`).join('')}</ul>`) : ''}
        ${p.challenges ? block('Challenges', `<div class="pm-about">${paras(p.challenges)}</div>`) : ''}
        ${p.learned ? block('What I learned', `<div class="pm-about">${paras(p.learned)}</div>`) : ''}
        ${p.tags && p.tags.length ? block('Built with', chips(p.tags)) : ''}
        ${links(p.links)}
      </div>
      ${gallery}
      ${siblings(PROJECTS.tech, p.slug, 'project')}`);

    firstLoadable((p.cover ? [p.cover] : []).concat(['jpg', 'jpeg', 'png', 'webp'].map((x) => `assets/projects/${p.slug}.${x}`))).then((src) => {
      if (src) $('.view-media').innerHTML = `<img src="${src}" alt="${p.title}" />`;
    });
    if (imgs.length) viewer(imgs, (i) => `${p.title} ${i + 1}`, $('.pm-gallery'), 'button');
  }

  // full-screen image viewer: click a thumbnail (matching `sel`) to open, arrows and Esc to move
  function viewer(srcs, altOf, container, sel) {
    const lb = document.createElement('div');
    lb.className = 'lightbox';
    lb.hidden = true;
    lb.innerHTML = '<button class="lb-x" type="button" aria-label="Close photo">×</button><button class="lb-prev" type="button" aria-label="Previous photo">‹</button><img alt="" /><button class="lb-next" type="button" aria-label="Next photo">›</button>';
    document.body.appendChild(lb);
    const lbImg = $('img', lb);
    let at = 0;
    const show = (i) => { at = (i + srcs.length) % srcs.length; lbImg.src = srcs[at]; lbImg.alt = altOf(at); lb.hidden = false; };
    container.addEventListener('click', (e) => { const t = e.target.closest(sel); if (t) show(+t.dataset.i); });
    lb.addEventListener('click', (e) => {
      if (e.target.closest('.lb-prev')) show(at - 1);
      else if (e.target.closest('.lb-next')) show(at + 1);
      else if (e.target.closest('.lb-x') || e.target === lb) lb.hidden = true;
    });
    document.addEventListener('keydown', (e) => {
      if (lb.hidden) return;
      if (e.key === 'Escape') lb.hidden = true;
      else if (e.key === 'ArrowRight') show(at + 1);
      else if (e.key === 'ArrowLeft') show(at - 1);
    });
  }

  // ============================================================
  // A CREATIVE WORKS FOLDER (masonry gallery + full-screen viewer)
  // ============================================================
  function renderFolder(p) {
    const photos = galleryOf(p.slug);
    document.title = `${plain(p.title)} · Alizah Karwani`;
    shell('art', '#art/projects', 'back to creative works', 'projects', `
      <div class="page-head rise">
        <p class="pm-label">${p.label} · ${photos.length ? `${photos.length} ${photos.length === 1 ? 'piece' : 'pieces'}` : 'empty for now'}</p>
        <h1 class="page-title">${p.title}</h1>
        <p class="page-sub">${p.text}</p>
        <div class="view-tags">${chips(p.tags)}</div>
      </div>
      ${photos.length
        ? `<div class="fm-grid view-grid${p.scatter ? ' scatter' : ''}"></div>`
        : `<p class="card fm-empty rise">Nothing in here yet.<br>Add photos to <code>assets/art/${p.slug}/</code>, then run <code>python3 make-gallery.py</code> and they appear here.</p>`}
      ${siblings(PROJECTS.art, p.slug, 'folder')}`);
    if (!photos.length) return;

    const grid = $('.view-grid');
    const els = photos.map((ph, i) => {
      const im = document.createElement('img');
      im.src = ph.src; im.alt = `${plain(p.title)} ${i + 1}`; im.loading = 'lazy'; im.decoding = 'async'; im.dataset.i = i;
      if (ph.w && ph.h) { im.width = ph.w; im.height = ph.h; }
      im.style.setProperty('--d', Math.min(i, 14) * 0.04 + 's');
      if (p.scatter) im.style.setProperty('--r', (((i * 37) % 5 - 2) * 0.5).toFixed(2) + 'deg');
      return im;
    });

    // masonry: each photo drops into the shortest column, so the order reads left-to-right
    let cols = 0;
    function layout(force) {
      const width = grid.clientWidth || 900;
      const n = Math.max(1, Math.min(els.length, Math.round(width / (width < 560 ? 320 : 400))));
      if (n === cols && !force) return;
      cols = n;
      const colEls = Array.from({ length: n }, () => { const c = document.createElement('div'); c.className = 'fm-col'; return c; });
      const heights = new Array(n).fill(0);
      els.forEach((im) => {
        const k = heights.indexOf(Math.min(...heights));
        colEls[k].appendChild(im);
        heights[k] += (im.height && im.width ? im.height / im.width : 1.25) + 0.08;
      });
      grid.innerHTML = '';
      colEls.forEach((c) => grid.appendChild(c));
    }
    layout(true);
    let t = 0;
    window.addEventListener('resize', () => { clearTimeout(t); t = setTimeout(() => layout(), 150); });

    viewer(photos.map((x) => x.src), (i) => els[i].alt, grid, 'img');
  }

  const project = projectSlug && PROJECTS.tech.find((x) => x.slug === projectSlug);
  const folder = folderSlug && PROJECTS.art.find((x) => x.slug === folderSlug);
  if (project) renderProject(project);
  else if (folder) renderFolder(folder);
  else notFound();
})();
