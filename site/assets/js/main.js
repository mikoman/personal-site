// Page behavior: masthead state, the scroll-drawn rail, active nav, and line focus events.

const root = document.documentElement;
const masthead = document.querySelector("[data-masthead]");
const network = document.querySelector("[data-network]");
const rail = document.querySelector("[data-rail]");
const railEnd = document.querySelector("[data-rail-end]");
const yearEl = document.querySelector("[data-year]");

if (yearEl) {
  yearEl.textContent = String(new Date().getFullYear());
}

// Theme toggle. The system setting applies until the reader picks a theme.
const themeToggle = document.querySelector("[data-theme-toggle]");
const systemDark = window.matchMedia("(prefers-color-scheme: dark)");
const themeColors = document.querySelectorAll('meta[name="theme-color"]');

function currentTheme() {
  return root.dataset.theme || (systemDark.matches ? "dark" : "light");
}

function syncTheme() {
  const dark = currentTheme() === "dark";

  if (themeToggle) {
    themeToggle.setAttribute("aria-pressed", String(dark));
  }

  // With a saved theme, the browser bar follows it and not the system setting.
  if (root.dataset.theme) {
    themeColors.forEach((meta) => {
      meta.setAttribute("content", dark ? "#121311" : "#F4F4F1");
    });
  }
}

if (themeToggle) {
  themeToggle.hidden = false;
  themeToggle.addEventListener("click", () => {
    const next = currentTheme() === "dark" ? "light" : "dark";
    root.dataset.theme = next;

    try {
      localStorage.setItem("theme", next);
    } catch (error) {
      // Storage is not available. The theme still applies until the page reloads.
    }

    syncTheme();
  });
}

systemDark.addEventListener("change", syncTheme);
syncTheme();

// The rail leaves the bottom edge of the hero and runs to the terminus bar.
let railTop = 0;
let railHeight = 0;

// Stations and branch points on the rail, with their page positions.
const railStops = network
  ? [...network.querySelectorAll(".section-title .station, .stop > .station, .branch")]
  : [];
let railStopY = [];

function measureRail() {
  if (!network || !rail || !railEnd) {
    return;
  }

  const base = network.getBoundingClientRect().top + window.scrollY;
  const end = railEnd.getBoundingClientRect();
  const bottom = end.top + window.scrollY + end.height / 2 - base;

  railTop = base;
  railHeight = Math.max(0, bottom);
  network.style.setProperty("--rail-top", "0px");
  network.style.setProperty("--rail-h", `${railHeight}px`);

  railStopY = railStops.map((el) => {
    const rect = el.getBoundingClientRect();
    const offset = el.classList.contains("branch") ? 23 : rect.height / 2;
    return rect.top + window.scrollY + offset;
  });
}

function updateScroll() {
  const y = window.scrollY;

  if (masthead) {
    masthead.classList.toggle("is-scrolled", y > 24);
  }

  if (rail && railHeight > 0) {
    const reachY = y + window.innerHeight * 0.6;
    const progress = Math.min(1, Math.max(0, (reachY - railTop) / railHeight));
    rail.style.setProperty("--rail-progress", progress.toFixed(4));

    railStops.forEach((el, i) => {
      el.classList.toggle("is-reached", reachY >= railStopY[i]);
    });
  }
}

if (network && rail) {
  network.classList.add("is-live");
}

let ticking = false;

function onScroll() {
  if (ticking) {
    return;
  }

  ticking = true;
  requestAnimationFrame(() => {
    updateScroll();
    ticking = false;
  });
}

function refresh() {
  measureRail();
  updateScroll();
}

window.addEventListener("scroll", onScroll, { passive: true });
window.addEventListener("resize", refresh);
window.addEventListener("load", refresh);

if (document.fonts && document.fonts.ready) {
  document.fonts.ready.then(refresh);
}

if ("ResizeObserver" in window && network) {
  new ResizeObserver(refresh).observe(network);
}

refresh();

// Mark the nav link of the section in view.
const navLinks = [...document.querySelectorAll("[data-nav]")];
const sections = navLinks
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);

if ("IntersectionObserver" in window && sections.length > 0) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) {
          return;
        }

        navLinks.forEach((link) => {
          const isCurrent = link.getAttribute("href") === `#${entry.target.id}`;

          if (isCurrent) {
            link.setAttribute("aria-current", "true");
          } else {
            link.removeAttribute("aria-current");
          }
        });
      });
    },
    { rootMargin: "-45% 0px -50% 0px" }
  );

  sections.forEach((section) => observer.observe(section));
}

// Legend keys and map labels ask the 3D network to lift one line.
function focusLine(line) {
  window.dispatchEvent(new CustomEvent("network:focus", { detail: { line } }));
}

document.querySelectorAll("[data-line]").forEach((el) => {
  const line = el.getAttribute("data-line");

  el.addEventListener("pointerenter", (event) => {
    if (event.pointerType === "mouse") {
      focusLine(line);
    }
  });
  el.addEventListener("pointerleave", (event) => {
    if (event.pointerType === "mouse") {
      focusLine(null);
    }
  });
  el.addEventListener("focus", () => focusLine(line));
  el.addEventListener("blur", () => focusLine(null));
});

// A tap or a click on a key pins its line until the next tap.
const legendKeys = [...document.querySelectorAll(".legend-item")];

legendKeys.forEach((key) => {
  key.setAttribute("aria-pressed", "false");
  key.addEventListener("click", () => {
    const pressed = key.getAttribute("aria-pressed") === "true";

    legendKeys.forEach((other) => other.setAttribute("aria-pressed", "false"));
    key.setAttribute("aria-pressed", String(!pressed));
    window.dispatchEvent(
      new CustomEvent("network:pin", { detail: { line: pressed ? null : key.dataset.line } })
    );
  });
});

root.classList.add("js");
