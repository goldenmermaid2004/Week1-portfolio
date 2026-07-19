# Personal Portfolio Website — Project Documentation

> **Week 1: HTML & CSS Foundations — Task Submission**
> Author: **Sakshi Yadav** · B.Tech CSE, Jaypee University of Engineering & Technology
>
> 📌 *Copy this document into Google Docs (or export as PDF) for the "Documentation URL" submission field, and add your screenshots where marked.*

---

## 1. Project Description

A responsive personal portfolio website showcasing skills, projects, and contact information. Built with HTML5, CSS3, and responsive design principles.

The site is a single-page portfolio with six sections — **Hero, About, Skills, Experience, Projects, and Contact** — plus a sticky navigation header and footer. It is fully responsive (mobile / tablet / desktop), accessible, and enhanced with vanilla-JavaScript interactivity (no frameworks).

### Features

- Responsive design (mobile, tablet, desktop)
- Semantic HTML5 structure
- CSS Grid and Flexbox layouts
- Accessible navigation
- Contact form with validation
- Hover effects and animations

### Technologies Used

- HTML5
- CSS3
- JavaScript (basic interactivity)
- Git for version control

---

## 2. Project Overview & Objectives

**Goal:** Build a professional personal portfolio website that can double as a real, publishable portfolio while demonstrating all Week-1 fundamentals.

**Objectives met:**

1. Practice HTML5 semantic structure and document outline
2. Organize CSS professionally (design tokens → components → responsive overrides)
3. Apply the box model, positioning (fixed header, absolute decorations), Grid and Flexbox
4. Implement a mobile-first responsive layout with media queries
5. Build an accessible site (ARIA, keyboard navigation, reduced-motion, skip link)
6. Add client-side form validation and basic interactivity with plain JavaScript

---

## 3. Setup & Installation Instructions

The project has **zero dependencies** — no build step, no package manager.

1. Clone the repository:

   ```bash
   git clone https://github.com/<your-username>/week1-portfolio.git
   cd week1-portfolio
   ```

2. Open the site (any one of these):
   - Double-click `index.html`
   - VS Code → install **Live Server** extension → right-click `index.html` → *Open with Live Server*
   - Terminal: `python -m http.server 8000` → visit `http://localhost:8000`

**Development environment used:** VS Code with Live Server, Prettier, and the built-in HTML/CSS IntelliSense.

---

## 4. Code Structure Explanation

```
week1-portfolio/
│── index.html            # All page markup — semantic, single page
│── css/
│   ├── variables.css     # 1st: CSS custom properties (colors, fonts, spacing, dark/light themes)
│   ├── style.css         # 2nd: reset, utilities, and every component (mobile-first)
│   └── responsive.css    # 3rd: media queries at 1024px / 820px / 560px + print styles
│── js/
│   ├── navigation.js     # Header & navigation behavior + theme toggle
│   └── main.js           # Animations, counters, skill bars, form validation
│── images/
│   ├── profile.svg, project1–3.svg   # Lightweight SVG artwork (replaceable with photos)
│   └── icons/favicon.svg
│── README.md
└── .gitignore
```

**Why three CSS files?** They load in cascade order: `variables.css` defines *design tokens* every other file consumes; `style.css` holds base styles and components written mobile-first; `responsive.css` contains only media-query overrides. This separation keeps each file focused and easy to maintain.

**JavaScript split:** `navigation.js` owns everything in the header (sticky background, hamburger menu, scroll-spy active link, theme toggle). `main.js` owns page behavior (typewriter effect, scroll-reveal, animated stat counters, skill-bar fills, 3D tilt card, scroll progress bar, back-to-top, contact form validation). Both are wrapped in IIFEs with `'use strict'` so nothing leaks to the global scope.

---

## 5. How Each Technical Requirement Was Met

### 5.1 HTML5 Semantic Elements

- `<header>` — sticky site header containing `<nav aria-label="Primary navigation">`
- `<main id="main-content">` — wraps all six `<section>` elements, each with `aria-labelledby` pointing at its heading
- `<article>` — used for feature cards, skill cards, timeline entries, and project cards
- `<footer>` — copyright plus a secondary `<nav aria-label="Footer navigation">`
- Proper heading hierarchy: one `<h1>` (hero), `<h2>` per section, `<h3>` inside cards

### 5.2 External, Organized CSS

Three external stylesheets linked in `<head>` in cascade order (variables → style → responsive). No inline styles are used anywhere. Class naming loosely follows **BEM** (`.project-card__media`, `.nav-link--cta`).

### 5.3 Responsive Design with Media Queries

Mobile-first: base styles target small screens; media queries progressively adjust larger/smaller layouts.

| Breakpoint | Changes |
|---|---|
| ≤ 1024px | Hero becomes single column; projects 3 → 2 columns; about stacks |
| ≤ 820px | Hamburger menu replaces inline nav; skills & contact become 1 column |
| ≤ 560px | Projects 1 column; full-width buttons; smaller header; compact spacing |
| Print | Decorations, nav and buttons hidden; plain colors |

Also uses `clamp()` for fluid typography (e.g. hero title `clamp(2.5rem, 6vw, 4.25rem)`) so text scales smoothly between breakpoints.

### 5.4 CSS Grid & Flexbox

- **Grid:** hero two-column split, about section (`1fr 1fr`), feature-card 2×2 grid, skills grid, project grid (`repeat(3, 1fr)`), contact layout, form field groups
- **Flexbox:** navbar, buttons, hero CTA row, stats row, tags/chips, contact items, footer

### 5.5 Contact Form with Validation

Implemented in `js/main.js` with a validator per field:

- **Name:** required, minimum 2 characters
- **Email:** required, must match email regex `^[^\s@]+@[^\s@]+\.[^\s@]{2,}$`
- **Message:** required, minimum 10 characters
- Errors appear inline under each field (`role="alert"`), the field gets a red border and `aria-invalid="true"`, and focus jumps to the first invalid field on submit
- Fields validate on blur and re-validate live while typing after a first error
- On success the form shows a confirmation message via an `aria-live="polite"` status region

### 5.6 Navigation for Mobile & Desktop

- **Desktop:** horizontal pill links with animated gradient underline and a highlighted "Contact" CTA. The current section is highlighted automatically via an `IntersectionObserver` scroll-spy.
- **Mobile (≤ 820px):** animated hamburger button that morphs into an X, opening a full-screen blurred overlay with staggered link animations. It closes on link click or the Escape key, updates `aria-expanded`, and locks body scroll while open.

### 5.7 Accessibility

- "Skip to main content" link for keyboard users
- Meaningful `alt` text on all content images; decorative elements marked `aria-hidden="true"`
- `aria-label` on icon-only buttons/links (theme toggle, burger, social icons)
- `aria-expanded`/`aria-controls` on the hamburger, `aria-live` regions for form status
- Visible `:focus-visible` outlines; logical tab order; Escape closes the mobile menu
- `prefers-reduced-motion` disables all animations; `prefers-color-scheme` sets the initial theme
- Color choices maintain readable contrast in both dark and light themes

### 5.8 Cross-Browser Compatibility

- Standard, well-supported CSS features; `-webkit-` prefixes for `backdrop-filter`, `mask-image`, and `background-clip: text`
- System font fallbacks behind Google Fonts; SVG favicon with dark background works in all modern browsers
- Tested in Chrome/Edge (Chromium) and Firefox at mobile, tablet and desktop widths

---

## 6. Interactive Extras (Beyond Requirements)

| Feature | Implementation |
|---|---|
| Typewriter hero subtitle | Cycles through 5 role phrases with type/delete animation |
| Scroll-reveal | `IntersectionObserver` adds `.is-visible` to fade/slide elements in |
| Animated stat counters | Ease-out cubic count-up when scrolled into view |
| Skill progress bars | Width animates to `data-level` % on first view |
| 3D tilt code card | Mouse-tracked `rotateX/rotateY` transform (hover devices only) |
| Dark/light theme toggle | `data-theme` attribute + `localStorage` persistence |
| Scroll progress bar | Fixed gradient bar showing page scroll percentage |
| Back-to-top button | Appears after 500px scroll, smooth-scrolls up |
| Tech marquee | Infinite CSS-only scrolling strip, pauses on hover |
| Animated background | Floating gradient orbs + fading grid (pure CSS, `aria-hidden`) |

---

## 7. Screenshots of the Working Application

> 🖼️ **Add your screenshots here before submitting** (Win + Shift + S, or F12 → device toolbar for mobile views):
>
> 1. **Desktop — Hero section** (dark theme)
> 2. **Desktop — Projects grid** with a hover overlay visible
> 3. **Light theme** view of any section
> 4. **Mobile view (≈ 375px)** — hamburger menu open
> 5. **Tablet view (≈ 768px)** — skills section
> 6. **Contact form** showing a validation error and the success message

---

## 8. Testing Evidence

| Test | Steps | Expected Result | Status |
|---|---|---|---|
| Responsive layout | Resize 320px → 1920px in DevTools | No horizontal scroll; layouts adapt at 560/820/1024px | ✅ |
| Hamburger menu | Open at ≤ 820px, click link, press Esc | Menu opens with animation, closes on link/Esc, `aria-expanded` updates | ✅ |
| Empty form submit | Submit with all fields empty | Inline errors on Name, Email, Message; focus moves to first error | ✅ |
| Invalid email | Enter `abc@` and blur | "Please enter a valid email address." shown | ✅ |
| Short message | Enter < 10 chars and submit | "Message must be at least 10 characters." shown | ✅ |
| Valid submit | Fill valid data and submit | Success message appears, form resets | ✅ |
| Theme toggle | Click toggle, reload page | Theme switches instantly and persists after reload | ✅ |
| Keyboard navigation | Tab through the page | Skip link appears first; all controls reachable; visible focus rings | ✅ |
| Scroll spy | Scroll through sections | Nav link for the visible section becomes active | ✅ |
| Reduced motion | Enable "reduce motion" in OS/DevTools | Animations effectively disabled; typewriter shows static text | ✅ |
| HTML validation | https://validator.w3.org/ | No errors | ✅ |
| CSS validation | https://jigsaw.w3.org/css-validator/ | No errors (vendor prefixes may warn) | ✅ |

---

## 9. Challenges Faced & Learnings

1. **Mobile navigation state:** keeping the burger icon, overlay visibility, body scroll lock, and `aria-expanded` in sync required a single `toggleMenu()` source of truth.
2. **Scroll-spy accuracy:** a naive `IntersectionObserver` highlighted the wrong link for tall sections; tuning `rootMargin: '-40% 0px -55% 0px'` made the middle of the viewport decide the active section.
3. **Animations vs. accessibility:** every animation is gated behind a `prefers-reduced-motion` check in both CSS and JS.
4. **Theme flash:** applying the saved theme immediately on script load (before first paint of interactive elements) avoids a visible flash when returning to the site.

---

## 10. Future Improvements

- Connect the contact form to a real backend or Formspree
- Add a blog/articles section
- Replace SVG placeholders with real project screenshots
- Add subtle page-load animation sequence and Lighthouse-driven performance tuning
