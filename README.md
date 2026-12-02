# Alizah Karwani — the art studio

**Flow:** loader (brush writes the title) → the studio → click a painting and it
zooms until it becomes that painting's mini-site.

- **Studio (home):** a big stage in the middle: the girl from behind, painting
  a canvas, with wind in her hair. Five paintings around her:
  - projects (top left) -> Software / projects
  - art & photography (tall, bottom left) -> Studio
  - about me (top right) -> Software / overview
  - stack (middle right) -> Software / stack
  - experience (bottom right) -> Software / experience
  (This mapping is easy to change: each frame's `data-hash` in `index.html`.)
- Each mini-site has its own nav bar. "← studio" (or the Esc key) zooms back out.
  The browser's back button works too, and every page has its own link
  (`#tech/stack`, `#art/projects`, ...).
- **Background everywhere:** blush gradient + pink halftone dots + twinkling
  sparkles + slow drifting watercolor color + a sparkle trail that follows
  your cursor.

## Run it

No build step, no installs, and it works offline.

- Easiest: **double-click `index.html`.**
- Nicer while editing: in VS Code, File → Open Folder → this folder, install the
  "Live Server" extension, right-click `index.html` → Open with Live Server.

## Put YOUR artwork in (this is the main thing to do next)

Drop files in `assets/` with exactly these names. Nothing else to change:
the page picks them up automatically, and shows a drawn placeholder until then.

| File                        | What                                   | Tips                                                                 |
| --------------------------- | -------------------------------------- | -------------------------------------------------------------------- |
| `assets/girl-base.png`      | The girl (your drawing), without her brush hand | Transparent PNG. Made from your PDF.            |
| `assets/girl-hair.png`      | Her hair only, same size as the base            | The page waves this layer in the wind.          |
| `assets/girl-hand.png`      | Her brush hand                                  | Gently rotates, like she is dabbing paint.      |
| `assets/painting-projects.png` | Projects painting (landscape 16:10)  | Also becomes the zoom-in screen. `.jpg` works too.                  |
| `assets/painting-art.png`   | Art & photography painting (3:4)       |                                                                      |
| `assets/painting-about.png` | About me painting (4:5)                |                                                                      |
| `assets/painting-stack.png` | Stack painting (4:3)                   |                                                                      |
| `assets/painting-experience.png` | Experience painting (5:6)         |                                                                      |
| `assets/art/photography.jpg`  | Creative works card images           | 16:10 landscape (e.g. 1600×1000). `.jpg` or `.png`.                  |
| `assets/art/illustration.jpg` |                                      |                                                                      |
| `assets/art/yearbook.jpg`     |                                      |                                                                      |
| `assets/art/brand.jpg`        |                                      |                                                                      |

The girl is your own drawing, split into three layers so she can move: the hair
waves like wind (`girl.js`), the brush hand dabs, and she floats a little. To
change her, replace those three PNGs (keep the same canvas size for all three).
If you only have a flat picture, replace `girl-base.png` and delete the hair/hand files.

## Photos and project images

- **Project covers (tech):** `assets/projects/rubriq.jpg`, `bloomfund.jpg`, `adr-detection.jpg`, `rosewood-reveries.jpg` (16:10, `.png` works too).
- **Creative works folders:** drop photos (any file names) into `assets/art/<folder>/`
  (`photography`, `sketches` or `traditional-art`, `paints-pastels`, `digital-art`, `woodshop`, `web-design`),
  then run **`python3 make-gallery.py`** in this folder. It makes small web copies in `assets/web/`
  (your originals are never touched) and updates `gallery.js`.
  - **Order:** move lines around in `gallery.js`. The first photo in each list is the folder's cover.
    New photos are added at the end; re-running the script keeps your order.
  - The photography folder uses the "scattered prints" layout (`scatter: true` in `content.js`); add that to any other folder to get the same look.

## Edit your content

Open `content.js`: everything is plain text there.

- `EXPERIENCE`, `PROJECTS`, `STACK`: add, remove, or reorder items.
- Each tech project's `role` and `did` ("What I did") show on its own page.
- `WORLDS`: the page titles and subtitles.
- `EMAIL`, `GITHUB`, `LINKEDIN`: your links.

Colors are the variables at the top of `style.css`.

## Things to check

- **The art side is thin on purpose.** Your old site had no images for creative
  works ("Add Your Work Here"), so those cards are labelled placeholders.
- **First-person copy** on the overview pages is adapted from your old
  About section. Reword anything that doesn't sound like you.
- **"Open to co-op opportunities"** replaces the old "Fall 2026" badge, which
  is out of date. Add your next term if you want.
- **Stats** (3rd year, 80+ CGPA, ...) are copied from your old site. Update
  them when they change. On the art side, "6 creative tools" and "4 creative
  projects" are counted from your Stack and Projects lists.
- **Phones:** the studio scrolls (the stage is on top and the paintings sit below it).

## Files

- `index.html`: loader + studio markup
- `style.css`: background, sparkles, loader
- `studio.css`: studio, paintings, mini-sites, transitions
- `script.js`: background + loader
- `content.js`: all your text (projects, experience, stack, links)
- `app.js`: routing, zoom transition
- `view.html` + `view.js`: the page that opens in a new tab when you click a project or a creative works folder (`view.html?project=bloomfund`, `view.html?folder=photography`)
- `girl.js`: the wind in her hair
- `gallery.js`: the list + order of photos in each creative works folder (made by `make-gallery.py`)
- `fonts.css` + `vendor/fonts/`: bundled fonts (Miss Fajardose, DM Sans; both open licence)
- `assets/`: your artwork goes here
