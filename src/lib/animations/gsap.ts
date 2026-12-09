"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

function ensureScrollTrigger() {
  if (typeof window !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
  }
}

export const easeOut = "power3.out";
export const easeInOut = "power3.inOut";
export const easeExpo = "expo.out";
export const easeCirc = "circ.out";

export const defaultDuration = 1.2;
export const defaultEase = easeExpo;

export function createScrollTrigger(
  trigger: Element | string,
  animation: gsap.core.Timeline,
  options?: ScrollTrigger.Vars
) {
  ensureScrollTrigger();
  return ScrollTrigger.create({
    trigger,
    start: "top 85%",
    end: "bottom 15%",
    toggleActions: "play none none reverse",
    ...options,
    animation,
  });
}

export function animateOnScroll(
  elements: Element | Element[],
  vars: gsap.TweenVars,
  stagger?: number
) {
  ensureScrollTrigger();
  const targets = Array.isArray(elements) ? elements : [elements];
  
  return gsap.fromTo(
    targets,
    { opacity: 0, y: 60, ...vars },
    {
      opacity: 1,
      y: 0,
      duration: defaultDuration,
      ease: defaultEase,
      stagger: stagger || 0.1,
      scrollTrigger: {
        trigger: targets[0],
        start: "top 85%",
        end: "bottom 15%",
        toggleActions: "play none none reverse",
      },
    }
  );
}

export function animateTextReveal(
  elements: Element | Element[],
  stagger = 0.05
) {
  ensureScrollTrigger();
  const targets = Array.isArray(elements) ? elements : [elements];
  
  return gsap.fromTo(
    targets,
    { opacity: 0, y: 30, clipPath: "inset(0 100% 0 0)" },
    {
      opacity: 1,
      y: 0,
      clipPath: "inset(0 0% 0 0)",
      duration: 1.4,
      ease: "power4.out",
      stagger,
      scrollTrigger: {
        trigger: targets[0],
        start: "top 85%",
        toggleActions: "play none none reverse",
      },
    }
  );
}

export function animateImageReveal(
  image: Element,
  overlay?: Element
) {
  ensureScrollTrigger();
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: image,
      start: "top 85%",
      toggleActions: "play none none reverse",
    },
  });

  tl.fromTo(
    image,
    { scale: 1.15, opacity: 0 },
    { scale: 1, opacity: 1, duration: 1.8, ease: "expo.out" }
  );

  if (overlay) {
    tl.fromTo(
      overlay,
      { scaleX: 1, transformOrigin: "left center" },
      { scaleX: 0, transformOrigin: "right center", duration: 1.2, ease: "expo.inOut" },
      "-=1.4"
    );
  }

  return tl;
}

export function animateParallax(
  element: Element,
  speed = 0.3
) {
  ensureScrollTrigger();
  return gsap.to(element, {
    yPercent: -100 * speed,
    ease: "none",
    scrollTrigger: {
      trigger: element,
      start: "top bottom",
      end: "bottom top",
      scrub: 1,
    },
  });
}

export function animateCounter(
  element: Element,
  endValue: number,
  duration = 2,
  decimals = 0
) {
  ensureScrollTrigger();
  const obj = { value: 0 };
  
  return gsap.to(obj, {
    value: endValue,
    duration,
    ease: "expo.out",
    onUpdate: () => {
      element.textContent = obj.value.toFixed(decimals);
    },
    scrollTrigger: {
      trigger: element,
      start: "top 85%",
      toggleActions: "play none none none",
    },
  });
}

export function splitTextLines(element: Element) {
  const text = element.textContent || "";
  element.innerHTML = text
    .split("\n")
    .map((line) => `<div class="split-line"><span>${line}</span></div>`)
    .join("");
  
  return element.querySelectorAll(".split-line span");
}

export function animateSplitText(
  element: Element,
  stagger = 0.08
) {
  ensureScrollTrigger();
  const lines = splitTextLines(element);
  
  return gsap.fromTo(
    lines,
    { y: "100%", opacity: 0 },
    {
      y: "0%",
      opacity: 1,
      duration: 1.2,
      ease: "power4.out",
      stagger,
      scrollTrigger: {
        trigger: element,
        start: "top 85%",
        toggleActions: "play none none reverse",
      },
    }
  );
}

export function killScrollTriggers(context?: gsap.Context) {
  ensureScrollTrigger();
  if (context) {
    context.revert();
  } else {
    ScrollTrigger.getAll().forEach((st) => st.kill());
  }
}

export function refreshScrollTrigger() {
  ensureScrollTrigger();
  ScrollTrigger.refresh();
}

export { gsap, ScrollTrigger };