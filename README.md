# Personal Portfolio Website

## Project Description

A responsive personal portfolio website showcasing skills, projects, and contact information. Built with HTML5, CSS3, and responsive design principles as part of **Week 1: HTML & CSS Foundations**.

**Live focus areas:** semantic HTML5 structure, organized external CSS (design tokens → components → media queries), CSS Grid & Flexbox layouts, mobile-first responsive design, accessibility, and vanilla-JS interactivity.

## Features

- Responsive design (mobile, tablet, desktop) with a mobile-first approach
- Semantic HTML5 structure (`header`, `nav`, `main`, `section`, `article`, `footer`)
- CSS Grid and Flexbox layouts throughout
- Accessible navigation (skip link, ARIA labels, keyboard support, focus styles)
- Contact form with real-time client-side validation and inline error messages
- Hover effects and animations (scroll reveal, animated counters, skill bars, 3D tilt card)
- Hamburger menu with staggered animation and Escape-to-close for mobile
- Dark / light theme toggle persisted in `localStorage` (respects `prefers-color-scheme`)
- Typewriter hero effect, scroll progress bar, scroll-spy active nav links, back-to-top button
- Respects `prefers-reduced-motion` for users who disable animations
- Print stylesheet and cross-browser friendly CSS (with `-webkit-` fallbacks)

## Technologies Used

- HTML5
- CSS3 (custom properties, Grid, Flexbox, media queries, animations)
- JavaScript (basic interactivity — no frameworks or libraries)
- Git for version control

## Project Structure

```
week1-portfolio/
│── index.html            # Single-page site with all sections
│── css/
│   ├── variables.css     # Design tokens: colors, fonts, spacing, shadows, themes
│   ├── style.css         # Base styles, layout and components (mobile-first)
│   └── responsive.css    # Media queries: 1024px / 820px / 560px breakpoints + print
│── js/
│   ├── navigation.js     # Sticky header, hamburger menu, scroll spy, theme toggle
│   └── main.js           # Typewriter, scroll reveal, counters, skill bars, form validation
│── images/
│   ├── profile.svg       # Profile placeholder (replace with profile.jpg if desired)
│   ├── project1.svg      # ZenTask thumbnail
│   ├── project2.svg      # EmoZen thumbnail
│   ├── project3.svg      # NeuroWeather thumbnail
│   └── icons/
│       └── favicon.svg   # Site favicon
│── README.md
└── .gitignore
```

## Setup Instructions

No build tools or dependencies are required — this is a pure HTML/CSS/JS project.

1. **Clone the repository**

   ```bash
   git clone https://github.com/<your-username>/week1-portfolio.git
   cd week1-portfolio
   ```

2. **Open it**

   - Easiest: double-click `index.html` to open it in your browser, **or**
   - Recommended: in VS Code, install the **Live Server** extension, right-click `index.html` → *Open with Live Server* (auto-reloads on save), **or**
   - Any static server, e.g. `npx serve .` or `python -m http.server 8000`

3. That's it — no `npm install`, no build step.

## How the Technical Requirements Are Met

| Requirement | Where / How |
|---|---|
| HTML5 semantic elements | `header`, `nav`, `main`, `section` (×6), `article`, `footer` in `index.html` |
| External organized CSS | 3 files: `variables.css` (tokens) → `style.css` (components) → `responsive.css` (media queries) |
| Responsive media queries | Mobile-first; breakpoints at 1024px, 820px, 560px + print styles |
| CSS Grid / Flexbox | Grid: hero split, about, skills, projects, contact. Flexbox: navbar, buttons, tags, footer |
| Contact form validation | `js/main.js` — required/min-length/email regex checks, inline `role="alert"` errors, `aria-invalid` |
| Mobile + desktop navigation | Inline links on desktop; hamburger overlay menu ≤ 820px with animation and keyboard support |
| Accessible markup | Skip link, `alt` text, `aria-label`/`aria-expanded`/`aria-live`, focus-visible styles, reduced-motion support |
| Cross-browser compatibility | Standard CSS with `-webkit-` prefixes for backdrop-filter/mask; tested in Chromium & Firefox |

## Customization

- Colors and fonts live in `css/variables.css` — change once, updates everywhere.
- Replace `images/profile.svg` and project SVGs with your own screenshots (update the `src` in `index.html`).
- Update the GitHub/LinkedIn links in the Contact section with your real profile URLs.
- To make the contact form actually send email, point it at a service like [Formspree](https://formspree.io/) or your own backend.

## License

Free to use for learning and personal portfolio purposes.

---

Built with ❤️ by **Sakshi Yadav** — [sakshiyadav.in](https://www.sakshiyadav.in/)
