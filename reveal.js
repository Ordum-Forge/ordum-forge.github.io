// Hides the page until its images and fonts are loaded, then fades it in.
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
})();
