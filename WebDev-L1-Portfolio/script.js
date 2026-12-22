// Portfolio enhancements: mobile menu, header shadow, active section highlight.
document.documentElement.classList.remove("no-js");
// The page works without this file; smooth scrolling itself is done in CSS.

const header = document.getElementById("header");
const toggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");
const links = Array.from(navLinks.querySelectorAll("a"));

// Mobile menu
function setMenu(open) {
  toggle.setAttribute("aria-expanded", String(open));
  toggle.querySelector(".visually-hidden").textContent = open ? "Close menu" : "Open menu";
  navLinks.classList.toggle("is-open", open);
}

toggle.addEventListener("click", () => {
  setMenu(toggle.getAttribute("aria-expanded") !== "true");
});

// Close the menu after picking a section, or when Escape is pressed
links.forEach((link) => link.addEventListener("click", () => setMenu(false)));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") setMenu(false);
});

// Header gets a border once the page is scrolled
function onScroll() {
  header.classList.toggle("is-scrolled", window.scrollY > 8);
}
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

// Highlight the nav link of the section currently on screen
const sections = links
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      links.forEach((link) => {
        link.classList.toggle("is-active", link.getAttribute("href") === `#${entry.target.id}`);
      });
    });
  },
  { rootMargin: "-45% 0px -50% 0px" }
);
sections.forEach((section) => observer.observe(section));

// Keep the footer year current
document.getElementById("year").textContent = new Date().getFullYear();
