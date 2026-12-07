const chapters = [...document.querySelectorAll(".chapters a")].map((link) => ({
  link,
  panel: document.querySelector(link.hash),
}));
const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
function syncMotion() {
  document.documentElement.classList.toggle("scroll-effects", motion.matches);
  scheduleUpdate();
}
const clamp = (value) => Math.min(1, Math.max(0, value));
let queued = false;
function updateChapter() {
  const marker = window.innerHeight * 0.5;
  const height = window.innerHeight;
  const frames = chapters.map(({ panel }) => panel.getBoundingClientRect());
  for (const [index, { link, panel }] of chapters.entries()) {
    const { top, bottom } = frames[index];
    if (
      document.documentElement.classList.contains("scroll-effects") &&
      height > 0
    ) {
      // Hold at full strength through the middle; reverse naturally on scroll-up.
      const entering = clamp((height * 0.9 - top) / (height * 0.47));
      const leaving = clamp((bottom - height * 0.1) / (height * 0.47));
      const t = Math.min(entering, leaving);
      const fade = t * t * (3 - 2 * t);
      panel.style.setProperty("--chapter-opacity", fade.toFixed(3));
      // Position depends only on entry; fading out must not move the project.
      const offset = 1 - entering * entering * (3 - 2 * entering);
      panel.style.setProperty("--entry-remaining", offset.toFixed(3));
    }
    if (top <= marker && bottom > marker)
      link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  }
  queued = false;
}
function scheduleUpdate() {
  if (!queued) requestAnimationFrame(updateChapter);
  queued = true;
}
window.addEventListener("scroll", scheduleUpdate, { passive: true });
window.addEventListener("resize", scheduleUpdate);
window.addEventListener("load", scheduleUpdate);
motion.addEventListener("change", syncMotion);
syncMotion();
