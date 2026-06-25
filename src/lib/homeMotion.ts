/** Home-only: smooth scroll cue + section fade-in (skipped when reduced motion). */

function initHeroScrollArrow(): void {
  const link = document.querySelector<HTMLAnchorElement>(".hero__scroll");
  if (!link) return;

  const hash = link.getAttribute("href")?.trim();
  if (!hash?.startsWith("#")) return;
  const target = document.querySelector<HTMLElement>(hash);
  if (!target) return;

  link.addEventListener("click", (e) => {
    e.preventDefault();
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    target.scrollIntoView({
      behavior: prefersReduced ? "auto" : "smooth",
      block: "start",
    });
    history.replaceState(null, "", hash);
  });
}

function initSectionReveal(): void {
  if (!document.body.classList.contains("site-body--home")) return;

  const sections = document.querySelectorAll<HTMLElement>("main.site-main > section.section");
  if (sections.length === 0) return;

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return;
  }

  const reveal = (el: Element) => {
    el.classList.add("section--in-view");
  };

  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        reveal(entry.target);
        io.unobserve(entry.target);
      }
    },
    { root: null, rootMargin: "0px 0px -6% 0px", threshold: 0.06 },
  );

  for (const el of sections) {
    const rect = el.getBoundingClientRect();
    const vh = window.innerHeight;
    if (rect.top < vh * 0.88 && rect.bottom > 64) {
      reveal(el);
    } else {
      io.observe(el);
    }
  }
}

function initAgencyReveal(): void {
  if (!document.body.classList.contains("site-body--home")) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const sections = document.querySelectorAll<HTMLElement>(
    "main.site-main > .agency-section, main.site-main > .agency-hero",
  );
  if (sections.length === 0) return;

  const reveal = (el: Element) => {
    el.classList.add("agency-reveal--in-view");
  };

  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        reveal(entry.target);
        io.unobserve(entry.target);
      }
    },
    { root: null, rootMargin: "0px 0px -2% 0px", threshold: 0.05 },
  );

  for (const el of sections) {
    const rect = el.getBoundingClientRect();
    const vh = window.innerHeight;
    if (rect.top < vh * 0.92 && rect.bottom > 48) {
      reveal(el);
    } else {
      io.observe(el);
    }
  }
}

export function initHomeMotion(): void {
  initHeroScrollArrow();
  initSectionReveal();
  initAgencyReveal();
}
