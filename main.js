/* main.js - personal page interactions (theme toggle, scroll reveal, footer year) */

// Footer year stays current
document.getElementById("year").textContent = new Date().getFullYear();

// Dark / light theme, remembered in localStorage
const root = document.body;
const toggle = document.getElementById("theme-toggle");
if (localStorage.getItem("theme") === "dark") {
  root.classList.add("dark");
  toggle.textContent = "☀️";
}
toggle.addEventListener("click", () => {
  const dark = root.classList.toggle("dark");
  toggle.textContent = dark ? "☀️" : "🌙";
  localStorage.setItem("theme", dark ? "dark" : "light");
});

// Reveal sections as they scroll into view
const observer = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (e.isIntersecting) {
      e.target.classList.add("visible");
      observer.unobserve(e.target);
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll(".section, .card").forEach((el) => {
  el.classList.add("reveal");
  observer.observe(el);
});
