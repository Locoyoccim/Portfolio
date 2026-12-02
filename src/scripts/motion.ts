/**
 * Scroll motion for the whole site, driven by data attributes so components stay declarative.
 *
 * Contract:
 * - Content is fully visible without JS and under prefers-reduced-motion; every effect here only
 *   adds movement on top. CSS that hides or dims a "before" state is scoped to `.has-motion`.
 * - Only transform, opacity and clip-path move. No pinning or scroll-jacking: a recruiter must be
 *   able to scan at their own speed.
 *
 * Attributes:
 *   [data-depth="n"]        hero layer that drifts up n px over the hero's scroll
 *   [data-reveal]           frame that opens bottom-up the first time it enters
 *   [data-parallax]         frame whose <picture> drifts inside it (window parallax)
 *   [data-rule]             dimension rule that draws from the left
 *   [data-line]             element whose 1px border(s) grow from the left when reached (see motion.css)
 *   [data-stagger]          list whose children rise in sequence
 *   [data-timeline]         list whose children get .is-lit; a sibling [data-timeline-fill] tracks progress
 *   [data-steps]            list whose children get .is-lit as they pass
 *   [data-progress="sel"]   bar that fills with reading progress of the element at sel
 */
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const root = document.documentElement;
const all = (sel: string) => Array.from(document.querySelectorAll<HTMLElement>(sel));
const EASE = "expo.out";

const mm = gsap.matchMedia();

mm.add("(prefers-reduced-motion: no-preference)", () => {
  root.classList.add("has-motion");

  // Hero: two real screenshots at different depths.
  for (const layer of all("[data-depth]")) {
    const hero = layer.closest("[data-hero]") ?? layer;
    gsap.to(layer, {
      y: () => -Number(layer.dataset.depth ?? 0),
      ease: "none",
      scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: true, invalidateOnRefresh: true },
    });
  }

  for (const frame of all("[data-reveal]")) {
    gsap.fromTo(
      frame,
      { clipPath: "inset(100% 0% 0% 0% round 6px)" },
      {
        clipPath: "inset(0% 0% 0% 0% round 6px)",
        duration: 1.1,
        ease: EASE,
        clearProps: "clipPath",
        scrollTrigger: { trigger: frame, start: "top 88%", once: true },
      },
    );
  }

  // Kept small on purpose: the drift (±1.5%) must stay inside the overflow that the scale (3%)
  // creates, and a bigger scale crops the screenshot's edges and resamples its small UI text.
  // Figure.astro sizes its srcset for the same 1.03.
  for (const frame of all("[data-parallax]")) {
    const pic = frame.querySelector("picture, img");
    if (!pic) continue;
    gsap.fromTo(
      pic,
      { yPercent: -1.5, scale: 1.03 },
      {
        yPercent: 1.5,
        scale: 1.03,
        ease: "none",
        scrollTrigger: { trigger: frame, start: "top bottom", end: "bottom top", scrub: true },
      },
    );
  }

  for (const rule of all("[data-rule]")) {
    gsap.from(rule, {
      scaleX: 0,
      transformOrigin: "left center",
      duration: 0.9,
      ease: EASE,
      scrollTrigger: { trigger: rule, start: "top 92%", once: true },
    });
  }

  // Borders reached together (a list's separators) draw in a short cascade.
  ScrollTrigger.batch(all("[data-line]"), {
    start: "top 92%",
    once: true,
    onEnter: (batch) =>
      batch.forEach((el, i) => {
        (el as HTMLElement).style.setProperty("--line-delay", `${Math.min(i, 8) * 90}ms`);
        el.classList.add("is-drawn");
      }),
  });

  for (const list of all("[data-stagger]")) {
    gsap.from(list.children, {
      y: 24,
      opacity: 0,
      duration: 0.8,
      ease: EASE,
      stagger: 0.1,
      clearProps: "transform,opacity",
      scrollTrigger: { trigger: list, start: "top 85%", once: true },
    });
  }

  const light = (items: HTMLElement[], start: string) => {
    for (const item of items) {
      ScrollTrigger.create({
        trigger: item,
        start,
        onEnter: () => item.classList.add("is-lit"),
        onLeaveBack: () => item.classList.remove("is-lit"),
      });
    }
  };

  for (const list of all("[data-timeline]")) {
    const fill = list.parentElement?.querySelector<HTMLElement>("[data-timeline-fill]");
    if (fill) {
      gsap.fromTo(
        fill,
        { scaleY: 0 },
        {
          scaleY: 1,
          transformOrigin: "top center",
          ease: "none",
          scrollTrigger: { trigger: list, start: "top 70%", end: "bottom 70%", scrub: 0.4 },
        },
      );
    }
    light(Array.from(list.children) as HTMLElement[], "top 70%");
  }

  for (const list of all("[data-steps]")) light(Array.from(list.children) as HTMLElement[], "top 75%");

  for (const bar of all("[data-progress]")) {
    const target = document.querySelector(bar.dataset.progress || "main");
    if (!target) continue;
    gsap.fromTo(
      bar,
      { scaleX: 0 },
      {
        scaleX: 1,
        transformOrigin: "left center",
        ease: "none",
        scrollTrigger: { trigger: target, start: "top 4rem", end: "bottom bottom", scrub: 0.3 },
      },
    );
  }

  return () => {
    root.classList.remove("has-motion");
    for (const el of all(".is-lit")) el.classList.remove("is-lit");
    for (const el of all(".is-drawn")) el.classList.remove("is-drawn");
  };
});

// Lazy images and web fonts can shift section heights after first measure.
addEventListener("load", () => ScrollTrigger.refresh());
document.fonts?.ready.then(() => ScrollTrigger.refresh());
