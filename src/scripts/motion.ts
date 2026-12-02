/**
 * Loader for the scroll motion. GSAP + ScrollTrigger is about 45 KB gzipped, so it is fetched
 * as its own chunk and only when it will do something: the visitor has not asked for reduced
 * motion and the page has at least one element that opts in (see motion-gsap.ts for the
 * attributes). If the visitor turns reduced motion off later, it loads then; turning it back on
 * is handled inside motion-gsap.ts by gsap.matchMedia.
 */
const OPT_IN = "[data-depth],[data-reveal],[data-parallax],[data-rule],[data-line],[data-stagger],[data-timeline],[data-steps],[data-progress]";
const mq = matchMedia("(prefers-reduced-motion: no-preference)");
let loaded = false;

const load = () => {
  if (loaded || !mq.matches || !document.querySelector(OPT_IN)) return;
  loaded = true;
  import("./motion-gsap");
};

load();
mq.addEventListener("change", load);
