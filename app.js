// ============================================================
// The studio + the two painting mini-sites.
//
//   #            -> the studio (home)
//   #tech        -> Software: overview
//   #tech/stack, #tech/experience, #tech/projects
//   #art         -> Studio: overview
//   #art/stack, #art/experience, #art/projects
//
// EDIT YOUR CONTENT in the "CONTENT" section below. Everything is
// plain text in arrays, so you never have to touch the layout code.
// ============================================================
(function () {
  'use strict';

  const $ = (sel, el = document) => el.querySelector(sel);
  const $$ = (sel, el = document) => [...el.querySelectorAll(sel)];
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // CONTENT (projects, experience, stack, page titles) lives in content.js

  // ============================================================
  // PAINTINGS (generated SVG; swapped for your own PNGs if present)
  //   assets/painting-*.png   assets/girl-base.png, girl-hair.png, girl-hand.png
  // ============================================================
  function paintingSVG(kind, u) {
    const open = (vb) => `<svg viewBox="${vb}" preserveAspectRatio="xMidYMid slice" aria-hidden="true">`;
    const mono = "ui-monospace, 'SF Mono', Menlo, Consolas, monospace";
    const sans = "'DM Sans', system-ui, sans-serif";

    // ---- projects: a laptop with code on the screen ----
    if (kind === 'projects') {
      const code = (y, parts) => `<text x="62" y="${y}" font-family="${mono}" font-size="9.5" xml:space="preserve">${parts.map(([c, t]) => `<tspan fill="${c}">${t}</tspan>`).join('')}</text>`;
      const N = '#8A4A66', K = '#E58BAA', F = '#E8C48A', T = '#F4D6DF';
      return `${open('0 0 320 200')}
        <defs>
          <linearGradient id="pj-bg-${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#611633"/><stop offset="1" stop-color="#3A0C20"/></linearGradient>
          <linearGradient id="pj-sc-${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2C0B1A"/><stop offset="1" stop-color="#1B0610"/></linearGradient>
        </defs>
        <rect width="320" height="200" fill="url(#pj-bg-${u})"/>
        <rect y="152" width="320" height="48" fill="#2B0A19"/><rect y="152" width="320" height="2.5" fill="#8A1C4A" opacity="0.7"/>
        <ellipse cx="142" cy="164" rx="122" ry="6" fill="#000" opacity="0.28"/>
        <rect x="44" y="22" width="196" height="126" rx="9" fill="#D9AEBD"/>
        <rect x="49" y="27" width="186" height="116" rx="5" fill="#120509"/>
        <rect x="53" y="31" width="178" height="108" rx="3" fill="url(#pj-sc-${u})"/>
        <rect x="53" y="31" width="178" height="14" rx="3" fill="#3A0F23"/>
        <circle cx="62" cy="38" r="2.6" fill="#B24B72"/><circle cx="70" cy="38" r="2.6" fill="#D9A866"/><circle cx="78" cy="38" r="2.6" fill="#D98BA6"/>
        <rect x="96" y="33" width="52" height="12" rx="2" fill="#2C0B1A"/><text x="104" y="42" font-family="${mono}" font-size="7" fill="${T}">agent.py</text>
        ${code(62, [[N, '1  '], [K, 'def '], [F, 'answer'], [T, '(q):']])}
        ${code(76, [[N, '2    '], [T, 'docs = '], [F, 'search'], [T, '(q)']])}
        ${code(90, [[N, '3    '], [T, 'ctx = '], [F, 'rank'], [T, '(docs)']])}
        ${code(104, [[N, '4    '], [K, 'return '], [F, 'llm'], [T, '(ctx)']])}
        ${code(118, [[N, '5  ']])}
        ${code(132, [[N, '6  # ship it']])}
        <rect x="150" y="96" width="5" height="10" fill="#E58BAA"/>
        <g fill="#8A4A66" opacity="0.7"><rect x="204" y="54" width="20" height="3" rx="1.5"/><rect x="204" y="62" width="14" height="3" rx="1.5"/><rect x="204" y="70" width="18" height="3" rx="1.5"/><rect x="204" y="78" width="10" height="3" rx="1.5"/><rect x="204" y="86" width="16" height="3" rx="1.5"/></g>
        <path d="M26 148 H258 L252 158 Q250 161 246 161 H38 Q34 161 32 158 Z" fill="#C79BAB"/><rect x="120" y="148" width="44" height="4" rx="2" fill="#A7788A"/>
        <g><rect x="268" y="124" width="28" height="30" rx="5" fill="#F4D6DF"/><path d="M296 132 q12 0 12 10 q0 10 -12 10" fill="none" stroke="#F4D6DF" stroke-width="4"/><ellipse cx="282" cy="124" rx="14" ry="3.5" fill="#8A1C4A"/><rect x="268" y="138" width="28" height="4" fill="#B24B72" opacity="0.5"/></g>
      </svg>`;
    }

    // ---- stack: a keyboard whose keys are the languages, with circuit traces ----
    if (kind === 'stack') {
      const rows = [
        ['Py', 'JS', 'TS', 'SQL', 'C++'],
        ['React', 'Next', 'AI', 'RAG', 'Git'],
        ['Docker', 'REST', 'LLM', 'Linux', 'SQL'],
      ];
      const hot = { Py: 'r', AI: 'r', LLM: 'r', RAG: 'g' };
      let keys = '';
      rows.forEach((r, ri) => r.forEach((label, ci) => {
        const x = 48 + ci * 46, y = 62 + ri * 38;
        const fill = hot[label] === 'r' ? '#B24B72' : hot[label] === 'g' ? '#D9A866' : '#F3DCD3';
        const ink = hot[label] === 'r' ? '#FFF4F0' : '#4A0E27';
        keys += `<rect x="${x}" y="${y + 2.5}" width="40" height="32" rx="6" fill="#000" opacity="0.28"/><rect x="${x}" y="${y}" width="40" height="32" rx="6" fill="${fill}"/><text x="${x + 20}" y="${y + 20}" text-anchor="middle" font-family="${sans}" font-weight="700" font-size="${label.length > 5 ? 8 : 9.5}" fill="${ink}">${label}</text>`;
      }));
      return `${open('0 0 320 240')}
        <defs><linearGradient id="st-bg-${u}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#611633"/><stop offset="1" stop-color="#3A0C20"/></linearGradient></defs>
        <rect width="320" height="240" fill="url(#st-bg-${u})"/>
        <g fill="none" stroke="#D98BA6" stroke-opacity="0.32" stroke-width="2" stroke-linejoin="round">
          <path d="M0 36 H58 V62 H30"/><path d="M0 64 H20"/><path d="M320 44 H268 V74 H238"/><path d="M320 78 H298"/>
          <path d="M0 206 H40 V184 H28"/><path d="M320 200 H284 V170 H262"/><path d="M122 0 V30 H146"/><path d="M200 240 V214 H178"/>
        </g>
        <g fill="#D98BA6" fill-opacity="0.5"><circle cx="30" cy="62" r="3.5"/><circle cx="20" cy="64" r="3.5"/><circle cx="238" cy="74" r="3.5"/><circle cx="298" cy="78" r="3.5"/><circle cx="28" cy="184" r="3.5"/><circle cx="262" cy="170" r="3.5"/><circle cx="146" cy="30" r="3.5"/><circle cx="178" cy="214" r="3.5"/></g>
        <rect x="270" y="14" width="30" height="30" rx="4" fill="none" stroke="#D98BA6" stroke-opacity="0.4" stroke-width="2"/><rect x="278" y="22" width="14" height="14" rx="2" fill="#D98BA6" fill-opacity="0.3"/>
        <rect x="38" y="50" width="244" height="156" rx="14" fill="#241014" stroke="#8A1C4A" stroke-width="2"/>
        ${keys}
        <rect x="86" y="180" width="148" height="20" rx="5" fill="#000" opacity="0.28" transform="translate(0 2.5)"/><rect x="86" y="180" width="148" height="20" rx="5" fill="#E9C9D3"/>
      </svg>`;
    }

    // ---- about: a notebook page with an ID card clipped on ----
    if (kind === 'about') {
      let rings = '';
      for (let y = 56; y < 340; y += 34) rings += `<circle cx="34" cy="${y}" r="6" fill="#C79BAB"/><circle cx="34" cy="${y}" r="2.6" fill="#3A0C20"/>`;
      let lines = '';
      for (let y = 222; y < 340; y += 24) lines += `<path d="M44 ${y} H258"/>`;
      return `${open('0 0 300 375')}
        <defs>
          <linearGradient id="ab-bg-${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F7DCE4"/><stop offset="1" stop-color="#E2A6BA"/></linearGradient>
          <clipPath id="ab-clip-${u}"><circle cx="53" cy="70" r="22"/></clipPath>
        </defs>
        <rect width="300" height="375" fill="url(#ab-bg-${u})"/>
        <rect x="38" y="38" width="236" height="322" rx="8" fill="#6B1537" opacity="0.2"/>
        <rect x="30" y="30" width="240" height="322" rx="8" fill="#FFF4F0"/>
        <path d="M62 30 V352" stroke="#E58BAA" stroke-opacity="0.6" stroke-width="1.5"/>
        <g stroke="#EBCBD5" stroke-width="1.5">${lines}</g>
        ${rings}
        <text x="74" y="112" font-family="'Miss Fajardose', cursive" font-size="82" fill="#6B1537">hi,</text>
        <text x="74" y="196" font-family="'Miss Fajardose', cursive" font-size="58" fill="#6B1537">I'm Alizah</text>
        <path d="M78 206 C 120 214, 160 200, 226 208" fill="none" stroke="#B24B72" stroke-width="2.5" stroke-linecap="round"/>
        <g fill="#B24B72" opacity="0.6"><rect x="80" y="238" width="118" height="7" rx="3.5"/><rect x="80" y="262" width="150" height="7" rx="3.5"/><rect x="80" y="286" width="96" height="7" rx="3.5"/></g>
        <g fill="#6B1537"><circle cx="70" cy="241.5" r="3"/><circle cx="70" cy="265.5" r="3"/><circle cx="70" cy="289.5" r="3"/></g>
        <text x="190" y="334" font-family="${mono}" font-size="22" font-weight="700" fill="#B24B72" opacity="0.75">&lt;/&gt;</text>
        <circle cx="86" cy="326" r="20" fill="none" stroke="#8A5A3C" stroke-opacity="0.22" stroke-width="3"/>
        <g transform="rotate(5 203 90)">
          <rect x="150" y="26" width="106" height="150" rx="8" fill="#000" opacity="0.22" transform="translate(4 5)"/>
          <rect x="150" y="26" width="106" height="150" rx="8" fill="#FFFFFF"/>
          <path d="M150 34 a8 8 0 0 1 8 -8 h90 a8 8 0 0 1 8 8 V58 H150 Z" fill="#8A1C4A"/>
          <text x="203" y="47" text-anchor="middle" font-family="${sans}" font-weight="700" font-size="7.5" letter-spacing="2" fill="#FFF4F0">CS · CO-OP</text>
          <g transform="translate(150 0)"><circle cx="53" cy="86" r="22" fill="#E58BAA"/><g clip-path="url(#ab-clip-${u})" transform="translate(0 16)"><circle cx="53" cy="62" r="8.5" fill="#FFF4F0"/><ellipse cx="53" cy="92" rx="19" ry="14" fill="#FFF4F0"/></g></g>
          <text x="203" y="130" text-anchor="middle" font-family="${sans}" font-weight="800" font-size="11.5" fill="#2E0A1A">ALIZAH</text>
          <text x="203" y="144" text-anchor="middle" font-family="${sans}" font-weight="800" font-size="11.5" fill="#2E0A1A">KARWANI</text>
          <rect x="176" y="156" width="54" height="3.5" rx="1.75" fill="#B24B72"/>
          <rect x="178" y="12" width="50" height="22" rx="3" fill="#2E0A1A"/><path d="M186 12 V4 a6 6 0 0 1 6 -4 h18 a6 6 0 0 1 6 4 V12" fill="none" stroke="#A7788A" stroke-width="2.5"/>
        </g>
      </svg>`;
    }

    // ---- experience: a clipboard checklist ----
    if (kind === 'experience') {
      const check = (y, done) => `<rect x="80" y="${y - 12}" width="18" height="18" rx="4" fill="none" stroke="#8A1C4A" stroke-width="2.5"/>${done ? `<path d="M83 ${y - 3} l5 5 l10 -13" fill="none" stroke="#B24B72" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>` : ''}<rect x="112" y="${y - 10}" width="100" height="8" rx="4" fill="#4A0E27" opacity="${done ? 0.85 : 0.55}"/><rect x="112" y="${y + 3}" width="70" height="6" rx="3" fill="#D98BA6"/>`;
      return `${open('0 0 300 360')}
        <defs><linearGradient id="ex-bg-${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F3CDD8"/><stop offset="1" stop-color="#C9768F"/></linearGradient></defs>
        <rect width="300" height="360" fill="url(#ex-bg-${u})"/>
        <rect x="56" y="42" width="200" height="300" rx="12" fill="#000" opacity="0.22"/>
        <rect x="50" y="34" width="200" height="300" rx="12" fill="#6B1537"/>
        <rect x="64" y="66" width="172" height="254" rx="4" fill="#FFF4F0"/>
        <rect x="104" y="22" width="92" height="34" rx="8" fill="#C79BAB"/><rect x="124" y="14" width="52" height="16" rx="6" fill="#A7788A"/><rect x="112" y="34" width="76" height="6" rx="3" fill="#E9C9D3" opacity="0.6"/>
        <text x="80" y="92" font-family="${sans}" font-weight="800" font-size="9.5" letter-spacing="3" fill="#8A1C4A">EXPERIENCE</text>
        ${check(128, true)}${check(178, true)}${check(228, true)}${check(278, false)}
        <g transform="translate(238 338) rotate(-64)"><rect width="104" height="9" rx="4" fill="#2E0A1A"/><rect x="74" width="14" height="9" fill="#D9A866"/><path d="M104 0 L120 4.5 L104 9 Z" fill="#E9C9D3"/></g>
      </svg>`;
    }

    // ---- art & photography: a camera and a palette ----
    return `${open('0 0 300 380')}
      <defs>
        <linearGradient id="ag-bg-${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F7DCE4"/><stop offset="1" stop-color="#E0A0B5"/></linearGradient>
        <radialGradient id="ag-gl-${u}" cx="42%" cy="38%" r="70%"><stop offset="0" stop-color="#B24B72"/><stop offset="0.55" stop-color="#5E1431"/><stop offset="1" stop-color="#1A0510"/></radialGradient>
      </defs>
      <rect width="300" height="380" fill="url(#ag-bg-${u})"/>
      <rect x="46" y="76" width="208" height="116" rx="14" fill="#6B1537" opacity="0.25" transform="translate(0 6)"/>
      <rect x="46" y="72" width="208" height="116" rx="14" fill="#2A0A18"/>
      <rect x="46" y="72" width="208" height="42" rx="14" fill="#E3BAC7"/><rect x="46" y="96" width="208" height="18" fill="#E3BAC7"/>
      <rect x="112" y="54" width="76" height="24" rx="6" fill="#E3BAC7"/><rect x="124" y="60" width="52" height="12" rx="3" fill="#3A0F23"/>
      <circle cx="78" cy="88" r="7" fill="#B24B72"/><rect x="204" y="80" width="34" height="14" rx="4" fill="#8A1C4A"/><g stroke="#E3BAC7" stroke-width="1.5"><path d="M212 84 v6 M220 84 v6 M228 84 v6"/></g>
      <circle cx="216" cy="130" r="3.4" fill="#D9A866"/>
      <g fill="#3E1424" opacity="0.9"><rect x="58" y="124" width="26" height="52" rx="6"/><rect x="216" y="146" width="26" height="30" rx="6"/></g>
      <circle cx="150" cy="146" r="52" fill="#E3BAC7"/><circle cx="150" cy="146" r="46" fill="#1A0510"/><circle cx="150" cy="146" r="38" fill="#3A0F23"/>
      <circle cx="150" cy="146" r="30" fill="url(#ag-gl-${u})"/><circle cx="150" cy="146" r="13" fill="#0D0308"/>
      <ellipse cx="136" cy="132" rx="10" ry="5" fill="#fff" opacity="0.5" transform="rotate(-35 136 132)"/><circle cx="162" cy="160" r="3" fill="#fff" opacity="0.25"/>
      <path d="M72 306 C 54 262, 112 228, 172 236 C 232 242, 272 268, 264 310 C 257 350, 202 368, 152 360 C 130 356, 126 336, 108 334 C 86 332, 84 326, 72 306 Z" fill="#6B1537" opacity="0.22" transform="translate(0 6)"/>
      <path d="M72 306 C 54 262, 112 228, 172 236 C 232 242, 272 268, 264 310 C 257 350, 202 368, 152 360 C 130 356, 126 336, 108 334 C 86 332, 84 326, 72 306 Z" fill="#FFF7F3"/>
      <circle cx="116" cy="304" r="12" fill="#5C1634"/>
      <circle cx="160" cy="262" r="13" fill="#B24B72"/><circle cx="198" cy="266" r="12" fill="#D9A866"/><circle cx="230" cy="290" r="12" fill="#8A1C4A"/><circle cx="214" cy="328" r="11" fill="#F4A9BE"/><circle cx="170" cy="338" r="10" fill="#6B1537"/>
      <g transform="translate(70 352) rotate(-36)"><rect width="104" height="8" rx="4" fill="#D9A866"/><rect x="104" width="16" height="8" fill="#C79BAB"/><path d="M120 0 C 138 -2, 148 3, 152 4 C 148 5, 138 10, 120 8 Z" fill="#B24B72"/></g>
    </svg>`;
  }

  // try each URL in order; resolve with the first image that loads (or null)
  function firstLoadable(urls) {
    return new Promise((resolve) => {
      let i = 0;
      (function next() {
        if (i >= urls.length) return resolve(null);
        const im = new Image();
        im.onload = () => resolve(im.src ? urls[i] : null);
        im.onerror = () => { i++; next(); };
        im.src = urls[i];
      })();
    });
  }

  // photos listed in gallery.js (made by make-gallery.py): [{ src, w, h }] or null
  function galleryOf(slug) {
    const list = window.GALLERY && window.GALLERY[slug];
    if (!list || !list.length) return null;
    return list.map(([file, w, h]) => ({ src: `assets/web/${slug}/${file}`, w, h }));
  }

  // ============================================================
  // BUILD THE WORLDS
  // ============================================================
  const chips = (arr) => `<ul class="tags">${arr.map((t) => `<li>${t}</li>`).join('')}</ul>`;
  const links = (arr) => (arr && arr.length ? `<div class="links">${arr.map(([l, u]) => `<a class="link" href="${u}" target="_blank" rel="noopener">${l} ↗</a>`).join('')}</div>` : '');
  const goLink = (hash, label) => `<a class="btn" href="${hash}">${label}</a>`;

  // stack logos: one maroon colour (Simple Icons paths from logos.js); no logo -> small monogram tile
  const MONO = { cobol: 'CB', matlab: 'M', assembly: 'ASM', sql: 'SQL', mcp: 'MCP', 'vs code': 'VS', 'ci/cd': 'CI', 'rest apis': 'API', makefiles: 'Mk', procreate: 'Pr', sqlalchemy: 'SA' };
  function iconFor(name, world) {
    const key = name.toLowerCase();
    const path = window.LOGOS && window.LOGOS[key];
    if (path) return `<span class="ico"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${path}"/></svg></span>`;
    const m = MONO[key] || (world === 'tech' ? name.split(/[\s\/.]+/).map((x) => x[0]).join('').slice(0, 2).toUpperCase() : '');
    return m ? `<span class="ico mono${m.length > 2 ? ' sm' : ''}" aria-hidden="true">${m}</span>` : '';
  }

  const ticker = () => {
    const words = [...TRAITS, ...TRAITS, ...TRAITS, ...TRAITS].map((w) => `<span>${w}</span>`).join('');
    return `<div class="ticker rise" aria-hidden="true"><div class="ticker-track">${words}</div></div>`;
  };

  const PAGES = {
    tech: {
      overview: () => `
        <div class="ov-lead rise">
          <p class="ov-statement">I love coding and research.</p>
          <p class="ov-sub">Third-year Computer Science (Co-op) student at the University of Guelph, Dean's Honours List.</p>
          <span class="badge"><i></i> Open to co-op opportunities</span>
        </div>
        <div class="ov-hl rise">
          <div><b>Published</b><span>First author on a peer-reviewed paper predicting adverse drug reactions.</span></div>
          <div><b>Top 3 of 45</b><span>STEM Fellowship Big Data Challenge, University of Toronto.</span></div>
          <div><b>Research Assistant</b><span>Built Rubriq, rolled out to 272 students at Guelph.</span></div>
        </div>
        ${ticker()}
        <div class="ov-do rise">
          <p class="eyebrow">what I do</p>
          <div class="ov-cols">
            <div><h3>AI systems</h3><p>LLM pipelines, prompt design, and careful evaluation of what the model gets right.</p></div>
            <div><h3>Full-stack</h3><p>Next.js, React, FastAPI, and Supabase, from the interface to auth and data.</p></div>
            <div><h3>Research and ML</h3><p>Feature engineering, model comparison, and writing the results up as papers.</p></div>
          </div>
        </div>
        <div class="card ov-feat rise">
          <p class="eyebrow">featured · research project · 2026</p>
          <h3 class="script-h big">Rubriq</h3>
          <p>An LLM tool that quizzes students on their own C code, generating Bloom's Taxonomy level 4–6 questions. Rolled out across 7 lab sections.</p>
          ${chips(['Python', 'LangChain', 'LangGraph', 'DeepSeek-V3'])}
          <div class="links"><a class="btn" href="view.html?project=rubriq">Read the case study →</a><a class="btn ghost" href="#tech/projects">All projects</a></div>
        </div>`,

      stack: () => stackPage('tech'),
      experience: () => experiencePage('tech'),
      projects: () => `
        <div class="filters rise" role="group" aria-label="Filter projects">
          <button class="fchip active" type="button" data-filter="all">All</button>
          <button class="fchip" type="button" data-filter="ai">AI &amp; ML</button>
          <button class="fchip" type="button" data-filter="web">Web</button>
          <button class="fchip" type="button" data-filter="research">Research</button>
        </div>
        <div class="proj-grid">${PROJECTS.tech.map(projectCard).join('')}</div>`,
    },

    art: {
      overview: () => `
        <div class="card rise">
          <p>I've loved art since I was a kid. It's what pulled me into front-end development, and from there into backend systems, databases, machine learning, and AI infrastructure.</p>
          <p>Art, photography, yearbook design, Adobe Creative Suite, Canva, Procreate. Design thinking is baked into how I build.</p>
        </div>
        <div class="stats-grid rise">
          <div class="card stat"><b>2019</b><span>Digital art, self-taught</span></div>
          <div class="card stat"><b>2020</b><span>Photography, competition wins</span></div>
          <div class="card stat"><b>2021</b><span>Brand &amp; social design</span></div>
          <div class="card stat"><b>2022</b><span>Led the yearbook</span></div>
          <div class="card stat"><b>6</b><span>Creative tools</span></div>
          <div class="card stat"><b>6</b><span>Creative categories</span></div>
        </div>
        <div class="card contact rise">
          <p class="eyebrow">see the work</p>
          <h3 class="script-h big">Photography, traditional art, digital art, web design, and woodshop</h3>
          <div class="contact-actions">${goLink('#art/projects', 'Creative works →')}<a class="btn ghost" href="#art/experience">Experience</a></div>
        </div>`,

      stack: () => stackPage('art'),
      experience: () => experiencePage('art'),
      projects: () => `<p class="folder-hint rise">Click a folder to open the full set</p><div class="folder-grid">${PROJECTS.art.map(folderCard).join('')}</div>`,
    },
  };

  function stackPage(w) {
    const group = ([h, items]) => `<div class="card chip-group rise"><h3>${h}</h3><ul class="tags">${items.map((t) => `<li>${iconFor(t, w)}<span>${t}</span></li>`).join('')}</ul></div>`;
    return `<div class="stack-y">${STACK[w].map(group).join('')}</div>`;
  }

  function experiencePage(w) {
    const rows = EXPERIENCE[w].map((e) => `
      <div class="tl-row rise">
        <p class="tl-when">${e.when}</p>
        <div class="card tl-item">
          <h3 class="h3">${e.role}</h3>
          <p class="tl-org">${e.org}</p>
          <ul>${e.bullets.map((b) => `<li>${b}</li>`).join('')}</ul>
          ${e.tags ? chips(e.tags) : ''}${links(e.links)}
        </div>
      </div>`).join('');
    return `<div class="timeline side">${rows}</div>`;
  }

  function mediaBox(p, dir, note = true) {
    return `<div class="proj-media" data-slug="${p.slug}" data-dir="${dir}" data-cover="${p.cover || ''}" style="--g:${p.g}"><span>${p.title.replace(/&/g, 'and')}</span>${note ? '<small>cover image goes here</small>' : ''}</div>`;
  }

  // every project card has the same parts: cover, status, title, one line, up to 4 tags, link
  function projectCard(p) {
    return `
      <article class="card proj rise" data-cat="${p.cat || ''}" data-proj="${p.slug}" role="button" tabindex="0" aria-label="Open ${p.title}">
        <div class="proj-cover">${mediaBox(p, 'assets/projects', false)}<em class="status">${p.status || 'Project'}</em></div>
        <p class="label">${p.label}</p>
        <h3 class="h3">${p.title}</h3>
        <p class="sum">${p.summary || ''}</p>
        ${p.tags && p.tags.length ? chips(p.tags.slice(0, 3)) : '<ul class="tags"></ul>'}
        <span class="folder-open proj-more">View project <b>↗</b></span>
      </article>`;
  }

  function folderCard(p) {
    return `
      <div class="folder rise" role="button" tabindex="0" data-folder="${p.slug}" aria-label="Open the ${p.title.replace(/&/g, 'and')} folder (opens in a new tab)">
        <span class="folder-tab">${p.title.replace(/&/g, 'and')}</span>
        <div class="folder-body">
          <i class="sheet s-a"></i><i class="sheet s-b"></i>
          ${mediaBox(p, 'assets/art')}
          <div class="folder-text">
            <p class="label">${p.label}</p>
            <h3 class="h3">${p.title}</h3>
            <p>${p.text}</p>
            ${chips(p.tags)}
            <span class="folder-open">open folder <b>↗</b></span>
          </div>
        </div>
      </div>`;
  }

  const worldsEl = $('#worlds');
  function buildWorlds() {
    Object.entries(WORLDS).forEach(([key, w]) => {
      const el = document.createElement('div');
      el.className = 'world';
      el.dataset.world = key;
      el.setAttribute('aria-label', w.name);
      const navLinks = Object.entries(w.pages).map(([p, meta]) => `<a href="#${key}${p === 'overview' ? '' : '/' + p}" data-page="${p}">${meta.nav}</a>`).join('');
      const pages = Object.entries(w.pages).map(([p, meta]) => `
        <section class="w-page" data-page="${p}">
          <div class="w-main">
            <div class="page-head rise"><h2 class="page-title">${meta.title}</h2><p class="page-sub">${meta.sub}</p></div>
            ${PAGES[key][p]()}
          </div>
        </section>`).join('');
      el.innerHTML = `
        <header class="w-head">
          <div class="w-left">
            <button class="pill" type="button" data-back aria-label="Back to the home page">← <span>home</span></button>
            <span class="w-title"><span class="w-name">${w.script}</span><small class="w-desc">${w.desc}</small></span>
          </div>
          <nav class="w-nav" aria-label="${w.name}">${navLinks}</nav>
          <div class="w-right"><a class="pill" href="#${w.other}" aria-label="Go to ${WORLDS[w.other].name}"><span>${WORLDS[w.other].name}</span> ↗</a></div>
        </header>
        ${pages}
        <footer class="w-foot">
          <div class="foot-inner">
            <div class="foot-btns">
              <a class="fbtn f1" href="mailto:${EMAIL}">✉ Email me</a>
              <a class="fbtn f2" href="${LINKEDIN}" target="_blank" rel="noopener">LinkedIn ↗</a>
              <a class="fbtn f3" href="${GITHUB}" target="_blank" rel="noopener">GitHub ↗</a>
              <a class="fbtn f4" href="#${w.other}">${WORLDS[w.other].name} ↗</a>
              <button class="fbtn f5" type="button" data-top>Back to top ↑</button>
            </div>
            <p class="foot-line">© 2026 Guelph, Ontario · Full-Stack Developer, Creative Technologist</p>
          </div>
        </footer>`;
      worldsEl.appendChild(el);
    });

    // stagger index for rise animations
    $$('.w-page').forEach((page) => $$('.rise', page).forEach((el, i) => el.style.setProperty('--i', Math.min(i, 12))));
    $$('.studio .rise').forEach((el, i) => el.style.setProperty('--i', i));
  }

  // ============================================================
  // FILL IN PAINTINGS / GIRL / ART IMAGES (swap in real PNGs if present)
  // ============================================================
  async function fillArt() {
    $$('.frame-art[data-art]').forEach((el) => { el.innerHTML = paintingSVG(el.dataset.art, 'a'); });

    ['projects', 'art', 'about', 'stack', 'experience'].forEach((k) => {
      firstLoadable([`assets/painting-${k}.png`, `assets/painting-${k}.jpg`]).then((src) => {
        if (src) $(`.frame-art[data-art="${k}"]`).innerHTML = `<img src="${src}" alt="" />`;
      });
    });

    $$('.proj-media[data-slug]').forEach((box) => {
      const urls = box.dataset.cover ? [box.dataset.cover] : [];
      urls.push(...['jpg', 'jpeg', 'png', 'webp'].map((x) => `${box.dataset.dir}/${box.dataset.slug}.${x}`));
      const listed = box.dataset.dir === 'assets/art' && galleryOf(box.dataset.slug);
      if (listed && listed.length) urls.push(listed[0].src);
      firstLoadable(urls).then((src) => {
        if (!src) return;
        const img = document.createElement('img');
        img.src = src;
        img.alt = '';
        box.innerHTML = '';
        box.appendChild(img);
      });
    });
  }

  // ============================================================
  // ROUTING + TRANSITIONS
  // ============================================================
  const studio = $('#studio');
  let ready = false;
  let busy = false;
  let again = false;
  let currentWorld = null;
  let currentPage = null;

  function parseHash() {
    const raw = location.hash.replace(/^#\/?/, '');
    const [w, p] = raw.split('/');
    if (!WORLDS[w]) return { world: null, page: null };
    return { world: w, page: p && WORLDS[w].pages[p] ? p : 'overview' };
  }

  function worldEl(w) { return $(`.world[data-world="${w}"]`); }

  function showPage(w, p) {
    const el = worldEl(w);
    $$('.w-page', el).forEach((pg) => pg.classList.toggle('active', pg.dataset.page === p));
    $$('.w-nav a', el).forEach((a) => a.classList.toggle('active', a.dataset.page === p));
    el.scrollTop = 0;
    currentPage = p;
    document.title = `${WORLDS[w].pages[p].title} — Alizah Karwani`;
  }

  const frames = () => $$('.frame[data-hash]');
  const artOf = (f) => $('.frame-art', f);
  let originFrame = null; // the painting we stepped into (so we can step back out of it)

  function frameFor(w, p) {
    const list = frames();
    const exact = '#' + w + (p && p !== 'overview' ? '/' + p : '');
    return list.find((f) => f.dataset.hash === exact)
      || list.find((f) => f.dataset.hash.split('/')[0] === '#' + w)
      || list[0];
  }

  function makePortal(frame, rect) {
    const portal = document.createElement('div');
    portal.className = 'portal';
    portal.innerHTML = artOf(frame).innerHTML
      .replace(/(id="[^"]*)-a"/g, '$1-p"')
      .replace(/url\(#([^)]*)-a\)/g, 'url(#$1-p)');
    if (rect) {
      portal.style.left = rect.left + 'px';
      portal.style.top = rect.top + 'px';
      portal.style.width = rect.width + 'px';
      portal.style.height = rect.height + 'px';
    }
    document.body.appendChild(portal);
    return portal;
  }

  const reflow = (el) => void el.offsetWidth;

  async function enterWorld(w, p, animate) {
    const el = worldEl(w);
    if (animate && !reduceMotion) {
      const frame = originFrame || frameFor(w, p);
      originFrame = frame;
      const portal = makePortal(frame, artOf(frame).getBoundingClientRect());
      reflow(portal);
      portal.classList.add('open');
      await wait(920);
      showPage(w, p);
      document.body.classList.add('in-world');
      studio.classList.add('away');
      el.classList.add('active');
      await wait(60);
      portal.classList.add('fade');
      await wait(600);
      portal.remove();
    } else {
      showPage(w, p);
      document.body.classList.add('in-world');
      studio.classList.add('away');
      el.classList.add('active');
    }
    currentWorld = w;
  }

  async function exitWorld(animate) {
    const w = currentWorld;
    const el = worldEl(w);
    if (animate && !reduceMotion) {
      const frame = originFrame || frameFor(w, currentPage);
      const portal = makePortal(frame, null);
      portal.classList.add('open', 'fade');
      reflow(portal);
      portal.classList.remove('fade'); // fades the full-screen painting in over the page
      await wait(560);
      el.classList.remove('active');
      document.body.classList.remove('in-world');
      studio.classList.remove('away');
      await wait(60);
      const r = artOf(frame).getBoundingClientRect();
      portal.classList.remove('open');
      portal.style.left = r.left + 'px';
      portal.style.top = r.top + 'px';
      portal.style.width = r.width + 'px';
      portal.style.height = r.height + 'px';
      await wait(920);
      portal.classList.add('fade');
      await wait(500);
      portal.remove();
    } else {
      el.classList.remove('active');
      document.body.classList.remove('in-world');
      studio.classList.remove('away');
    }
    originFrame = null;
    currentWorld = null;
    currentPage = null;
    document.title = 'Alizah Karwani — the art studio';
  }

  async function switchWorld(from, to, p) {
    originFrame = null; // stepping back out should use the new world's painting
    worldEl(from).classList.remove('active');
    await wait(260);
    showPage(to, p);
    worldEl(to).classList.add('active');
    currentWorld = to;
  }

  // idempotent: compares where we are with where the URL says we should be
  async function route(first) {
    if (!ready) return;
    if (busy) { again = true; return; }
    const { world, page } = parseHash();
    if (world === currentWorld && page === currentPage) return;

    busy = true;
    try {
      if (world === currentWorld) showPage(world, page);
      else if (!currentWorld) await enterWorld(world, page, !first);
      else if (!world) await exitWorld(true);
      else await switchWorld(currentWorld, world, page);
    } finally {
      busy = false;
      if (again) { again = false; route(); }
    }
  }

  function go(hash) {
    history.pushState(null, '', hash || location.pathname + location.search);
    route();
  }

  // ============================================================
  // EVENTS
  // ============================================================
  document.addEventListener('click', (e) => {
    const frame = e.target.closest('.frame[data-hash]');
    if (frame) { originFrame = frame; go(frame.dataset.hash); return; }

    if (e.target.closest('[data-back]')) { go(''); return; }

    const copy = e.target.closest('[data-copy]');
    if (copy) {
      const original = copy.textContent;
      const done = (txt) => { copy.textContent = txt; setTimeout(() => (copy.textContent = original), 2200); };
      if (navigator.clipboard) navigator.clipboard.writeText(copy.dataset.copy).then(() => done('Copied'), () => done(copy.dataset.copy));
      else done(copy.dataset.copy);
    }
  });

  // ---- project filters ----
  document.addEventListener('click', (e) => {
    const f = e.target.closest('[data-filter]');
    if (!f) return;
    const page = f.closest('.w-page');
    $$('.fchip', page).forEach((c) => c.classList.toggle('active', c === f));
    const want = f.dataset.filter;
    $$('.proj', page).forEach((card) => {
      const show = want === 'all' || card.dataset.cat.split(' ').includes(want);
      card.classList.toggle('hide', !show);
    });
  });

  document.addEventListener('click', (e) => {
    const t = e.target.closest('[data-top]');
    if (t) { const w = t.closest('.world'); if (w) w.scrollTo({ top: 0, behavior: 'smooth' }); }
  });

  // ============================================================
  // OPEN A PROJECT / CREATIVE WORKS FOLDER IN A NEW TAB (view.html)
  // ============================================================
  function openView(el) {
    const url = el.dataset.proj ? `view.html?project=${el.dataset.proj}` : `view.html?folder=${el.dataset.folder}`;
    window.location.href = url;
  }
  document.addEventListener('click', (e) => {
    const el = e.target.closest('[data-proj], [data-folder]');
    if (el && !e.target.closest('a')) openView(el);
  });
  document.addEventListener('keydown', (e) => {
    const el = e.target.closest && e.target.closest('[data-proj], [data-folder]');
    if (el && e.target === el && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); openView(el); }
  });

  window.addEventListener('hashchange', () => route());
  window.addEventListener('popstate', () => route());
  window.addEventListener('keydown', (e) => { if (e.key === 'Escape' && currentWorld) go(''); });

  // ============================================================
  // START
  // ============================================================
  buildWorlds();
  fillArt();

  function start() {
    ready = true;
    route(true);
  }
  if (window.__studioReady) start();
  else window.addEventListener('studio:ready', start);
})();
