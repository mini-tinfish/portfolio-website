/* ==========================================================================
   site.js — progressive enhancement only.
   Everything on the page works without this file; it simply:
     1. folds the navigation behind a Menu button on narrow screens, and
     2. marks the nav link for the chapter currently being read.
   ========================================================================== */
(() => {
  "use strict";

  /* ---- 1. Mobile navigation ---------------------------------------------- */
  const header = document.querySelector("[data-site-header]");
  const toggle = header && header.querySelector("[data-nav-toggle]");
  const nav = document.getElementById("site-nav");

  if (header && toggle && nav) {
    header.classList.add("has-js-nav");
    toggle.hidden = false;

    const setOpen = (open) => {
      toggle.setAttribute("aria-expanded", String(open));
      header.classList.toggle("is-open", open);
    };

    toggle.addEventListener("click", () => {
      setOpen(toggle.getAttribute("aria-expanded") !== "true");
    });

    // Close after choosing a destination.
    nav.addEventListener("click", (event) => {
      if (event.target.closest("a")) setOpen(false);
    });

    // Escape closes the menu and returns focus to the button.
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && header.classList.contains("is-open")) {
        setOpen(false);
        toggle.focus();
      }
    });

    // Reset when the viewport grows past the breakpoint.
    window.matchMedia("(min-width: 64em)").addEventListener("change", () => setOpen(false));
  }

  /* ---- 2. Current-chapter indicator --------------------------------------- */
  const links = Array.from(document.querySelectorAll('.site-nav__link[href^="#"]'));
  const byId = new Map(links.map((link) => [link.getAttribute("href").slice(1), link]));
  const targets = Array.from(byId.keys())
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  if ("IntersectionObserver" in window && targets.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          links.forEach((link) => link.removeAttribute("aria-current"));
          const active = byId.get(entry.target.id);
          if (active) active.setAttribute("aria-current", "true");
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    targets.forEach((target) => observer.observe(target));
  }
})();
