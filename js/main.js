const nav = document.getElementById("nav");
const toggle = document.getElementById("navToggle");
const links = document.getElementById("navLinks");

toggle.addEventListener("click", () => {
  toggle.classList.toggle("open");
  links.classList.toggle("open");
});

links.querySelectorAll(".nav__link").forEach((link) => {
  link.addEventListener("click", () => {
    toggle.classList.remove("open");
    links.classList.remove("open");
  });
});

const onScroll = () => {
  const y = window.scrollY;
  document.querySelectorAll(".nav__link").forEach((l) => {
    l.classList.toggle("active", isNearSection(l.getAttribute("href"), y));
  });
  nav.classList.toggle("scrolled", y > 10);
};

function isNearSection(id, y) {
  if (id === "#home") return y < 80;
  const el = document.querySelector(id);
  if (!el) return false;
  const r = el.getBoundingClientRect();
  return r.top <= 140 && r.bottom > 140;
}

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in-view");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
);

document.querySelectorAll(".reveal:not(.hero .reveal)").forEach((el) => observer.observe(el));

document.getElementById("year").textContent = new Date().getFullYear();

window.addEventListener("scroll", onScroll, { passive: true });
onScroll();