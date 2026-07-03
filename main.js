document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector("nav.main");
  if (toggle && nav) {
    toggle.addEventListener("click", () => nav.classList.toggle("open"));
    nav.querySelectorAll("a").forEach(a =>
      a.addEventListener("click", () => nav.classList.remove("open"))
    );
  }

  // live-ish capacity bar (reads a number you set below)
  document.querySelectorAll("[data-capacity]").forEach(el => {
    const total = parseInt(el.dataset.total, 10);
    const taken = parseInt(el.dataset.taken, 10);
    const bar = el.querySelector(".bar span");
    if (bar) bar.style.width = Math.min(100, (taken / total) * 100) + "%";
  });
});
