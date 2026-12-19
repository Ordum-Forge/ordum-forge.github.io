// Hides the page until its images and fonts are loaded, then reveals it from top to bottom.
(() => {
  const MAX_WAIT_MS = 1000;
  const root = document.documentElement;

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return;
  }

  const reveal = () => root.classList.replace("is-loading", "is-revealing");

  root.classList.add("is-loading");
  window.addEventListener("load", reveal, { once: true });
  window.setTimeout(reveal, MAX_WAIT_MS);

  root.addEventListener("animationend", (event) => {
    if (event.animationName === "page-reveal") {
      root.classList.remove("is-revealing");
    }
  });
})();
