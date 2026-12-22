# Task 2 · Personal Portfolio

**Track:** Web Development & Designing · **Level 1, Task 2**
**Tech stack:** HTML5, CSS3, JavaScript (for the mobile menu and active-link highlight)
**Live demo:** https://akhdansh1.github.io/OIBSIP/WebDev-L1-Portfolio/

My personal portfolio website: who I am, what I work with, what I've built and how to reach me.

![Desktop view](screenshots/desktop-hero.png)

## Feature checklist

| Requirement | How it is met |
| --- | --- |
| Profile/hero: name, role title, photo or avatar | Name, role title, short intro and an initials avatar |
| About Me: 2–3 sentences | Three sentences on my background and interests, plus a small facts grid |
| Skills: visual grid or list | 22 skills in four groups (Mobile, Web, Backend/data/AI, Tools), each with its official logo |
| Projects: at least 2 cards with title, description, GitHub link | Four project cards (SiagaMagma, Kakao Lens, SkyTrack, Quiz Blast) with tech tags and GitHub links |
| Contact: name, email, LinkedIn/GitHub icons | Name, email link, and GitHub, LinkedIn and Instagram buttons with official logos |
| Smooth scroll navigation | `scroll-behavior: smooth` with `scroll-padding-top` so headings are not hidden under the fixed header |
| Consistent branding | One colour palette (ink, teal, amber) and two font families used across every section |
| Fully responsive | Grid layouts collapse to one column under 900px, hamburger menu under 680px, tested at 390px and 1440px wide |

## Extra touches

- Fixed header that gains a border once you scroll.
- The nav link of the section on screen is highlighted (IntersectionObserver).
- Accessible mobile menu: `aria-expanded`, closes on link click or Escape, and the links stay visible if JavaScript is off.
- Visible keyboard focus, skip link, and reduced-motion support.

## Project structure

```
WebDev-L1-Portfolio/
├── index.html
├── style.css
├── script.js
├── assets/
│   ├── fonts/            self-hosted Google Fonts (Bricolage Grotesque, Instrument Sans)
│   └── icons/
│       ├── skills/       official technology logos (Devicon)
│       └── social/       official GitHub, LinkedIn, Instagram and Gmail logos
└── screenshots/
```

## How to run

Open `index.html` in a browser. Nothing to install.

## Screenshots

| Desktop | Mobile | Mobile menu |
| --- | --- | --- |
| ![Full desktop page](screenshots/desktop-full.png) | ![Mobile view](screenshots/mobile.png) | ![Mobile menu open](screenshots/mobile-menu.png) |
