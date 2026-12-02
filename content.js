// ============================================================
// CONTENT: edit your text here. Everything is plain text in arrays.
// Used by both the main site (index.html) and the pages that open
// in a new tab when you click a project or a creative works folder
// (view.html).
// ============================================================
const EMAIL = 'alizahh33@gmail.com';
const GITHUB = 'https://github.com/alizahk';
const LINKEDIN = 'https://www.linkedin.com/in/alizahkarwani';

const TRAITS = ['CURIOUS', 'ADAPTABLE', 'EMPATHETIC', 'COMMUNICATOR', 'PROBLEM-SOLVER', 'DRIVEN', 'SELF-STARTER', 'COLLABORATOR'];

const STACK = {
  tech: [
    ['Languages', ['Python', 'C/C++', 'Java', 'JavaScript', 'HTML/CSS', 'Assembly']],
    ['Frameworks, Web & Data', ['React', 'Next.js', 'FastAPI', 'Supabase', 'SQLite', 'Figma']],
    ['Tools & Platforms', ['OpenAI & DeepSeek APIs', 'Prompt Engineering', 'LLM Evaluation', 'Hugging Face', 'Git/GitHub/GitLab', 'Docker', 'Linux', 'Vercel', 'Makefiles']],
  ],
  art: [
    ['Digital art & illustration', ['Procreate', 'Krita', 'Photoshop', 'Figma', 'PicsArt', 'Canva']],
    ['Photography', ['Portrait', 'Event', 'Editorial', 'Post-processing', 'Natural lighting']],
    ['Layout & print', ['Photoshop', 'Layout design', 'Print production', 'Team leadership']],
    ['Brand & social', ['Canva', 'Photoshop', 'Content strategy', 'Social media management']],
  ],
};

// links: [label, url]
const EXPERIENCE = {
  tech: [
    {
      when: 'Sept 2026 – Present', role: 'Vice President of Technology', org: 'SOCIS (Society of Computing and Information Science) · Guelph, ON',
      bullets: [
        'Coordinate events with 6 sub-clubs, including hackathons (NASA Space Apps), coding competitions, and collaborative events with the Gaming and Rocketry clubs.',
        "Manage and update SOCIS's website, and develop a new incubator site launching Winter 2027.",
      ],
      tags: ['Leadership', 'Web', 'Events'],
    },
    {
      when: 'Sept 2026 – Present', role: 'Teaching Assistant', org: 'University of Guelph · CIS*1300 Introduction to Programming',
      bullets: [
        'Instruct 87 students across two weekly labs, assessing understanding through live code reviews.',
        'Gave targeted feedback on 50+ assignments to build foundational C programming skills.',
      ],
      tags: ['C', 'Teaching', 'Code review'],
    },
    {
      when: 'May 2026 – Present', role: 'Research Assistant', org: 'University of Guelph · Rubriq',
      bullets: [
        "Developed Rubriq, an LLM tool that quizzes students on their own C code, using DeepSeek-V3 and 7 course-specific prompt inputs to generate Bloom's level 4–6 questions.",
        'Evaluated question quality with human Bloom\'s ratings and 19 ablation runs scored by G-EVAL, PMAN, and QUEST to isolate the 2 prompt inputs driving quality.',
        'Oversaw the rollout across 7 CIS*1300 lab sections (272 students); 79% rated questions relevant to their code. Trained 7+ TAs and presented at the CCMPS poster session.',
      ],
      tags: ['LLMs', 'Prompt engineering', 'Evaluation', 'Python'],
      links: [['About Rubriq', 'view.html?project=rubriq']],
    },
    {
      when: 'June 2025', role: 'AI Developer', org: 'Anthropic AI Hackathon · Bloomfund',
      bullets: [
        'Developed the frontend and Supabase authentication (email verification, persistent sessions) using Next.js and React for an AI-powered scholarship-matching platform.',
      ],
      tags: ['Next.js', 'React', 'Supabase'],
      links: [['Live demo', 'https://bloomfund-lac.vercel.app/']],
    },
    {
      when: 'June 2025', role: 'ML Researcher · Top 3 of 45 teams', org: 'STEM Fellowship Big Data Challenge · University of Toronto',
      bullets: [
        'Predicted adverse drug reactions in 1,000 elderly patients with 83% accuracy (0.83 F1) by engineering MIMIC-IV features and comparing Random Forest, XGBoost, and Logistic Regression.',
        'Identified unique drug and procedure counts as the strongest predictors through feature importance analysis; first author on the research paper.',
      ],
      tags: ['Python', 'XGBoost'],
      links: [['Read the paper', 'https://doi.org/10.48448/1rpd-7x32'], ['Certificate', 'https://drive.google.com/file/d/1pjuwaT7781zhzRZXE30TfKkD-8CrUzDf/view']],
    },
    {
      when: 'University of Guelph', role: 'Open House Tour Guide', org: 'School of Computer Science building',
      bullets: ['Led open house tours of the Computer Science building for prospective students and their families.'],
      tags: ['Communication', 'Leadership'],
    },
    {
      when: '2022 – 2024', role: 'Tutor', org: 'Toronto Public Library',
      bullets: [
        'Tutored young students one-on-one in English, math, and other subjects.',
        'Adapted teaching approaches to different learning styles and kept parents updated on progress.',
      ],
      tags: ['Communication', 'Mentorship'],
    },
  ],
  art: [
    {
      when: '2020 – present', role: 'Photographer · Head of Photography Club', org: 'High school · Portrait, event & editorial photography',
      bullets: ['Multiple competition wins.', 'Focus on composition, natural lighting, and storytelling.'],
      tags: ['Portrait', 'Event', 'Editorial', 'Post-processing'],
    },
    {
      when: '2022 – 2023', role: 'Head of Yearbook Committee', org: 'High school yearbook',
      bullets: ['Designed and laid out the yearbook.', 'Managed the photography team and oversaw production from layout to final print.'],
      tags: ['Photoshop', 'Layout design', 'Print production', 'Team leadership'],
    },
    {
      when: '2021 – 2023', role: 'Social media & brand design', org: 'High school prom committee',
      bullets: ['Designed content and managed social media for both groups.', 'Created graphics and visual assets that grew engagement and built a recognizable visual identity.'],
      tags: ['Canva', 'Photoshop', 'Content strategy'],
    },
  ],
};

// Each tech project fills one identical card + its own detail page (view.html?project=<slug>).
//   summary   one line for the card          text       the longer overview on the detail page
//   status    small badge on the card        role       your role (optional)
//   did       "What I did" bullets           results    [['272', 'students'], ...] big numbers (optional)
//   challenges / learned   write these yourself (optional: sections only show when filled in)
//   images    file names inside assets/projects/<slug>/  (shown as a clickable gallery)
const PROJECTS = {
  tech: [
    {
      slug: 'united-way', cat: 'web', status: 'Client project', g: 'linear-gradient(135deg,#E7B0C0,#B24B72)', label: 'CIS*3750 Client Project · Fall 2026 · 4-person team', title: 'United Way Volunteer Platform',
      summary: 'A redesigned volunteer platform for United Way that connects volunteers, organizations, and admins.',
      text: 'A redesigned volunteer platform for United Way that connects volunteers, organizations, and admins. We built it through a client-centered process, going from a paper prototype to Figma wireframes to a full-stack web app.',
      tags: ['FastAPI', 'SQLite', 'Figma', 'GitLab'],
      role: 'Backend and database developer; also built the save-job feature on the volunteer side.',
      did: [
        'Consulted United Way over 3 client reviews and gathered feedback from 12 community organizations, documenting it to iterate from paper prototype to Figma to a full-stack app.',
        'Built the FastAPI/SQLite backend, multi-role authentication, and a save-job feature for volunteers, organizations, and admins.',
        'Presented each version to the client in 15-minute sessions, condensing our design decisions and progress into clear updates.',
      ],
      challenges: '',
      learned: '',
      images: [],
      cover: 'assets/projects/unitedway.png',
    },
    {
      slug: 'rubriq', cat: 'ai research', status: 'Research', g: 'linear-gradient(135deg,#C4607F,#6B1537)', label: 'Research project · 2026', title: 'Rubriq',
      summary: 'An LLM tool that quizzes students on their own C code.',
      text: "Rubriq is an LLM tool that quizzes students on their own C code. It uses DeepSeek-V3 and 7 course-specific prompt inputs to generate Bloom's Taxonomy level 4–6 questions, so students are asked to analyze, evaluate, and create rather than just recall.",
      tags: ['Python', 'LangChain', 'LangGraph', 'DeepSeek-V3', 'Next.js', 'FastAPI', 'PostgreSQL', 'Docker'],
      role: 'Research Assistant · University of Guelph, School of Computer Science',
      did: [
        'Developed Rubriq, an LLM tool that quizzes students on their own C code.',
        "Evaluated question quality with human Bloom's ratings and 19 ablation runs scored by G-EVAL, PMAN, and QUEST, to isolate the 2 prompt inputs driving quality.",
        'Oversaw the rollout across 7 CIS*1300 lab sections.',
        'Trained 7+ TAs on Rubriq so the rollout could run in every lab.',
        'Presented the work at the CCMPS poster session.',
        'Co-authoring a peer-reviewed paper with the supervising professor.',
      ],
      results: [['272', 'students in the rollout'], ['79%', 'rated questions relevant to their code'], ['19', 'ablation runs'], ['7+', 'TAs trained']],
      challenges: '',
      learned: '',
      images: [],
      cover: 'assets/projects/rubriq.png',
    },
    {
      slug: 'adr-detection', cat: 'ai research', status: 'Published', g: 'linear-gradient(135deg,#D98BA6,#4A0E27)', label: 'Published research · June 2025', title: 'ADR Detection',
      summary: 'Predicting adverse drug reactions in elderly patients.',
      text: 'An end-to-end machine learning pipeline that predicts adverse drug reactions (ADRs) in elderly patients using the MIMIC-IV clinical database. Published as a peer-reviewed paper.',
      tags: ['Python', 'Random Forest', 'XGBoost'],
      links: [['Read the paper', 'https://doi.org/10.48448/1rpd-7x32'], ['Research poster', 'assets/projects/adr.pdf'], ['Certificate', 'https://drive.google.com/file/d/1pjuwaT7781zhzRZXE30TfKkD-8CrUzDf/view']],
      role: 'Team member · STEM Fellowship Big Data Challenge, University of Toronto',
      did: [
        'Built the pipeline on MIMIC-IV: data filtering, cleaning, and feature engineering.',
        'Compared Random Forest (83% accuracy), Logistic Regression, and XGBoost. Random Forest performed best and was the most interpretable.',
      ],
      results: [['83%', 'accuracy (0.83 F1)'], ['1,000', 'elderly patients'], ['3 / 45', 'teams, top three'], ['1', 'published paper']],
      challenges: '',
      learned: '',
      images: [],
    },
    {
      slug: 'bloomfund', cat: 'ai web', status: 'Hackathon', g: 'linear-gradient(135deg,#E7A3B7,#8A1C4A)', label: 'Hackathon · June 2025', title: 'Bloomfund',
      summary: 'An AI-powered scholarship-matching platform.',
      text: 'An AI-powered scholarship-matching platform built at the Anthropic AI Hackathon. Upload a resume or transcript and get matching scholarships.',
      tags: ['Next.js', 'React', 'Supabase'],
      links: [['Live demo', 'https://bloomfund-lac.vercel.app/'], ['GitHub', GITHUB]],
      role: 'AI Developer · Anthropic AI Hackathon',
      did: [
        'Developed the frontend using Next.js and React.',
        'Built Supabase authentication with email verification and persistent sessions.',
        'Managed data flow and integrated the product end to end.',
      ],
      challenges: '',
      learned: '',
      images: [],
    },
    {
      slug: 'rosewood-reveries', cat: 'web', status: 'Personal', g: 'linear-gradient(135deg,#F1C6D2,#8A1C4A)', label: 'Personal project · 2025', title: 'Rosewood Reveries',
      summary: 'A watercolor storefront for a handcrafted bouquet shop.',
      text: 'An elegant web experience with immersive visuals and responsive front-end development.',
      tags: ['Next.js', 'React', 'TypeScript'],
      links: [['Live demo', 'https://rosewood-reveries.vercel.app/'], ['GitHub', 'https://github.com/alizahk/rosewood-reveries']],
      did: [
        'A storefront for a handcrafted flower bouquet shop.',
        'Designed the watercolor floral look and immersive visuals.',
        'Built a responsive front end in Next.js, React, and TypeScript.',
      ],
      challenges: '',
      learned: '',
      images: [],
    },
  ],
  // Tech projects: cover image = assets/projects/<slug>.jpg (or .png). Gallery images = assets/projects/<slug>/ (list them in `images`).
  //   Clicking a project opens its details: role (optional) + did (the "what I did" list).
  // Art folders: put photos in assets/art/<slug>/ (any names), then run  python3 make-gallery.py
  //   The order + list lives in gallery.js; the first photo is the folder cover.
  //   scatter: true lays the folder out like prints scattered on a table.
  art: [
    {
      slug: 'photography', scatter: true, label: '2020 – present', title: 'Photography',
      text: 'High school portrait, event, and editorial photography as Head of Photography Club, with multiple competition wins. Focused on composition, natural lighting, and storytelling.',
      tags: ['Portrait', 'Event', 'Editorial', 'Post-processing'], g: 'linear-gradient(135deg,#FFD3E6,#F26BAA)',
    },
    {
      slug: 'sketches', label: '2019 – present', title: 'Sketches',
      text: 'Loose studies, figure work, and concept sketches that explore line, form, expression, and observation.',
      tags: ['Pencil', 'Ink', 'Markers', 'Study'], g: 'linear-gradient(135deg,#FFE3C2,#FFB3CF 55%,#CDA6F0)',
    },
    {
      slug: 'paints-pastels', label: '2020 – present', title: 'Paints / Pastels',
      text: 'Finished works using colour, texture, layering, and soft blending to create expressive, tactile compositions.',
      tags: ['Paint', 'Pastel', 'Colour', 'Texture'], g: 'linear-gradient(135deg,#F9D8A8,#F3C566 60%,#F583BE)',
    },
    {
      slug: 'digital-art', label: '2020 – present', title: 'Digital art',
      text: 'Illustration, concept work, and digital compositions created with stylus-based tools and layered design workflows.',
      tags: ['Procreate', 'Krita', 'Photoshop', 'Illustration'], g: 'linear-gradient(135deg,#D9D0FF,#C9A8F0 55%,#F583BE)',
    },
    {
      slug: 'woodshop', label: 'Woodshop', title: 'Woodshop projects',
      text: 'Pieces designed, cut, shaped, and finished by hand in the woodshop: measuring, joinery, sanding, and staining.',
      tags: ['Woodworking', 'Joinery', 'Sanding', 'Finishing'], g: 'linear-gradient(135deg,#F9E2C8,#E3B98F 55%,#F583BE)',
    },
    {
      slug: 'web-design', label: '2021 – present', title: 'Web design',
      text: 'Visual interfaces, branding, and digital experiences blending UX thinking, layouts, and storytelling for the web.',
      tags: ['UI design', 'Branding', 'Layouts', 'UX'], g: 'linear-gradient(135deg,#E4D2FA,#C9A8F0 55%,#F583BE)',
    },
  ],
};

const WORLDS = {
  tech: {
    name: 'software',
    script: 'software',
    desc: 'AI, full-stack and research',
    other: 'art',
    pages: {
      overview: { nav: 'overview', title: "Hi, I'm Alizah", sub: 'Full-stack developer and creative technologist' },
      stack: { nav: 'stack', title: 'The stack', sub: 'Languages, frameworks, tools, and platforms across research and development.' },
      experience: { nav: 'experience', title: 'Experience', sub: 'Research, teaching, leadership, and hackathons.' },
      projects: { nav: 'projects', title: 'Projects', sub: 'AI systems, ML pipelines, and full-stack apps.' },
    },
  },
  art: {
    name: 'studio',
    script: 'studio',
    desc: 'art, photography and design',
    other: 'tech',
    pages: {
      overview: { nav: 'overview', title: 'Where it all started', sub: 'Curious by nature. Creative by origin.' },
      stack: { nav: 'toolbox', title: 'The toolbox', sub: 'The programs and practices behind the art, photography, and design.' },
      experience: { nav: 'experience', title: 'Experience', sub: 'Photography clubs, yearbooks, and visual identities.' },
      projects: { nav: 'creative works', title: 'Creative works', sub: 'Photography, yearbook design, digital illustration, and social media content.' },
    },
  },
};
