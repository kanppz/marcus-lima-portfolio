# Marcus Lima — Portfolio

Personal website focused on IT operations, infrastructure and application support.

## Pages

- `index.html`: overview
- `about.html`: profile and working principles
- `expertise.html`: technical expertise and troubleshooting method
- `career.html`: professional timeline and education
- `cases.html`: anonymized technical case studies, including outcomes and limitations
- `projects.html`: compact project gallery
- `projects/central-fiscal.html`: fiscal automation project detail
- `projects/rede-solidaria.html`: academic web application detail
- `contact.html`: professional links

## Visual identity

Mineral Blue uses midnight navy, muted blue accents and porcelain light surfaces. Both themes share semantic color tokens. Cross-document transitions are progressive enhancements in supporting browsers.

## Styles

`assets/css/main.css` imports nine focused modules:

- `tokens.css`: colors, theme variables, typography and spacing
- `base.css`: reset, typography, media and accessibility defaults
- `layout.css`: shared navigation, sections, footer and breakpoints
- `components.css`: buttons, cards, filters and reusable elements
- `pages.css`: page-specific layouts and responsive illustrations
- `motion.css`: animation, reduced motion and print styles
- `career.css`: timeline and career cards
- `portfolio.css`: professional pillars, case studies and responsive explorer
- `projects.css`: project gallery, detail pages and conceptual diagrams

## Scripts

- `preferences.js`: early theme and language initialization
- `content.js`: bilingual copy and page metadata
- `project-content.js`: bilingual project descriptions and navigation
- `components.js`: reusable skill cards, filters and structured content rendering
- `explorer.js`: bilingual skills explorer and evidence links
- `main.js`: interaction and application initialization

Pages use Jekyll layouts and includes. `_layouts/default.html` composes `_includes/head.html`, `header.html` and `footer.html`. Each page contains its own content and front matter. GitHub Pages builds the final static HTML.

## Development

Use a GitHub Pages-compatible Jekyll environment to preview locally (`bundle exec jekyll serve` after installing the github-pages gem in a local Gemfile). A plain HTTP server does not render Liquid includes.

## Deployment

GitHub Pages serves `main` from the repository root.

## Review checklist

Check all nine pages in both languages and themes, mobile navigation, persistent preferences, keyboard focus, reduced motion, illustration sizing and sharing.

## Roadmap

Expand professional history with confirmed details, add approved résumé files, and expand project demonstrations using approved, synthetic data.
