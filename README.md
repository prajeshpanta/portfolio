# Er. Prajesh Bilash Panta — Portfolio (React + Vite)

Rebuild of the original single-file `index.html` as a React project.
Same design, same animations, same behaviour — the CSS is the original stylesheet, split into files in the original order.

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build → dist/
npm run build:pages # build deployment files into the repository root
npm run preview    # serve the build locally
```

## Structure

```
src/index.html             Vite source HTML shell (fonts, meta tags, #root)
src/
  main.jsx                 React entry
  App.jsx                  page layout + theme / mobile-menu state
  components/              one file per section / widget
    Loader · Cursor · ScrollProgress · Background · Navbar · MobileNav
    Hero · About · Experience · Projects(ProjectCard, GithubProjects)
    GithubActivity         contribution calendar, loaded live
    Skills · Education · Contact(ContactForm) · Footer · BackToTop
    Reveal.jsx             scroll-reveal wrapper   Icons.jsx  icon map + brand SVGs
  hooks/                   useTypewriter, useActiveSection
  data/portfolio.js        ALL your text/links/projects/skills — edit content here
  data/assets.js           photo + CV + certificate imports
  config/site.js           EmailJS IDs, GitHub username, excluded repos
  styles/                  original CSS, split 01…13 (import order = original cascade)
  assets/                  profile.jpg, Prajesh_Panta_CV.pdf, ThemeGrill_Internship_Certificate.pdf
```

GitHub Pages serves the repository root. Run `npm run build:pages` before publishing so the root `index.html` and `assets/` contain the built site. The source HTML remains in `src/index.html`.

## What changed vs. the original

- Name: hero heading now reads **Er. Prajesh Bilash Panta** (title tag, photo alt text and footer already had "Er.").
- The photo and PDFs were base64 blobs inside the HTML (the CV was embedded 4 times, ~1.4 MB file). They're now real files under `src/assets/`.
- Everything else (layout, colours, animations, dark/light theme, custom cursor, typewriter, tilt cards, GitHub auto-list, EmailJS form) is unchanged.

## Notes

- The text inside your CV PDF itself isn't editable from code — re-export it if you want "Er." there too.
- If you upgrade `lucide-react` to v1+, a few icon names changed (CheckCircle2→CircleCheck, Code2→CodeXml, CheckSquare→SquareCheckBig, Layout→PanelsTopLeft) — update `src/components/Icons.jsx`.
