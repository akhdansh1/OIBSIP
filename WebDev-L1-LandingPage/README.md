# Task 1 · Landing Page — Pagi Roastery

**Track:** Web Development & Designing · **Level 1, Task 1**
**Tech stack:** HTML5, CSS3 (no JavaScript)
**Live demo:** https://akhdansh1.github.io/OIBSIP/WebDev-L1-LandingPage/

A static landing page for **Pagi Roastery**, a fictional coffee subscription that ships freshly roasted single-origin beans from four Indonesian highlands (Gayo, Kintamani, Toraja and Bajawa) every two weeks.

![Desktop view](screenshots/desktop-hero.png)

## Feature checklist

| Requirement | How it is met |
| --- | --- |
| Fixed or sticky navigation bar with at least 3 links | Sticky header (`position: sticky`) with 4 links: Origins, How it works, Plans, Contact |
| Hero with headline, subheadline and call-to-action | Headline, subheadline, "Choose a plan" button and a secondary button |
| At least 2 distinct content sections | Origins, How it works and Plans |
| Footer with placeholder contact/social links | Placeholder email, phone, hours, and Instagram, LinkedIn and GitHub links |
| Consistent colour palette | Six colours taken from the coffee plant, defined once as CSS custom properties |
| Responsive layout with Flexbox or Grid | CSS Grid for page sections, Flexbox for the navbar and buttons, breakpoints at 1024px, 860px and 560px |
| No element overlap | `box-sizing: border-box` on every element, explicit padding and margin, tested at 390px and 1440px wide |
| At least 2 font sizes | Type scale with `h1`, `h2`, `h3`, body and small sizes, Fraunces for headings and Figtree for body text |

## Design notes

- **Palette:** forest green `#1E3A2B` (coffee leaf), cherry red `#A8322D` (ripe coffee cherry, used only for calls to action), mustard `#D9A441`, sage `#E4EADF`, off-white `#F7F8F4`.
- **Signature element:** the hero shows the altitude of each origin as a row of mountain-shaped bars drawn with CSS `clip-path`, so the brand's main selling point is visible before any scrolling.
- **Accessibility:** skip link, visible keyboard focus, semantic landmarks, and smooth scrolling that turns off when the visitor prefers reduced motion.

## Project structure

```
WebDev-L1-LandingPage/
├── index.html
├── style.css
├── assets/
│   ├── fonts/      self-hosted Google Fonts (Fraunces, Figtree)
│   └── icons/      official Instagram, LinkedIn and GitHub logos
└── screenshots/
```

## How to run

Open `index.html` in a browser. Nothing to install.

## Screenshots

| Desktop | Mobile |
| --- | --- |
| ![Full desktop page](screenshots/desktop-full.png) | ![Mobile view](screenshots/mobile.png) |

> Pagi Roastery is a fictional brand created for this internship task. Contact details and social links are placeholders.
