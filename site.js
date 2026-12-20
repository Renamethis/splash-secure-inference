const menu = document.getElementById("menu");
const nav = document.getElementById("links");
const links = [...nav.querySelectorAll("a")];
const sections = links.map(link => document.getElementById(link.hash.slice(1)));
const small = matchMedia("(max-width:840px)");

function toggleMenu(open) {
  menu.setAttribute("aria-expanded", String(open));
  nav.classList.toggle("open", open);
}
function adapt() {
  toggleMenu(false);
  menu.hidden = !small.matches;
}
function currentSection() {
  let index = 0;
  sections.forEach((section, i) => {
    if (section.getBoundingClientRect().top <= innerHeight * 0.36) index = i;
  });
  if (innerHeight + scrollY >= document.documentElement.scrollHeight - 2) index = links.length - 1;
  links.forEach((link, i) => {
    if (i === index) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });
}
menu.addEventListener("click", () => toggleMenu(!nav.classList.contains("open")));
document.addEventListener("click", event => {
  if (!menu.contains(event.target)) toggleMenu(false);
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && nav.classList.contains("open")) {
    toggleMenu(false);
    menu.focus();
  }
});
small.addEventListener("change", adapt);
window.addEventListener("scroll", currentSection, {passive:true});
window.addEventListener("resize", currentSection);
document.documentElement.classList.add("js");
adapt();
currentSection();
