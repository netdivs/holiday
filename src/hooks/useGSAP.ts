"use client";

import { useEffect, useRef, useCallback, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { animateOnScroll, animateTextReveal, animateImageReveal, animateSplitText, killScrollTriggers, refreshScrollTrigger } from "@/lib/animations/gsap";

function ensureScrollTrigger() {
  if (typeof window !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
  }
}

export function useGSAPContext() {
  const ctxRef = useRef<gsap.Context | null>(null);

  useEffect(() => {
    ensureScrollTrigger();
    ctxRef.current = gsap.context(() => {});
    return () => ctxRef.current?.revert();
  }, []);

  return ctxRef;
}

function getSelector(context: gsap.Context) {
  return context.selector as gsap.Context["selector"] | undefined;
}

export function useScrollAnimation() {
  const ctx = useGSAPContext();

  const revealUp = useCallback(
    (selector: string, options?: { stagger?: number; delay?: number }) => {
      ensureScrollTrigger();
      const context = ctx.current;
      if (!context) return;
      const select = getSelector(context);
      if (!select) return;
      const elements = select(selector);
      if (!elements?.length) return;
      
      gsap.fromTo(
        elements,
        { opacity: 0, y: 60 },
        {
          opacity: 1,
          y: 0,
          duration: 1.2,
          ease: "expo.out",
          stagger: options?.stagger || 0.1,
          scrollTrigger: {
            trigger: elements[0],
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        }
      );
    },
    [ctx]
  );

  const revealFade = useCallback(
    (selector: string, options?: { stagger?: number }) => {
      ensureScrollTrigger();
      const context = ctx.current;
      if (!context) return;
      const select = getSelector(context);
      if (!select) return;
      const elements = select(selector);
      if (!elements?.length) return;
      
      gsap.fromTo(
        elements,
        { opacity: 0 },
        {
          opacity: 1,
          duration: 1,
          ease: "power3.out",
          stagger: options?.stagger || 0.08,
          scrollTrigger: {
            trigger: elements[0],
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        }
      );
    },
    [ctx]
  );

  const revealText = useCallback(
    (selector: string, options?: { stagger?: number }) => {
      const context = ctx.current;
      if (!context) return;
      const select = getSelector(context);
      if (!select) return;
      const elements = select(selector);
      if (!elements?.length) return;
      
      elements.forEach((el: Element) => {
        animateSplitText(el, options?.stagger || 0.08);
      });
    },
    [ctx]
  );

  const revealImage = useCallback(
    (imgSelector: string, overlaySelector?: string) => {
      const context = ctx.current;
      if (!context) return;
      const select = getSelector(context);
      if (!select) return;
      const images = select(imgSelector);
      const overlays = overlaySelector ? select(overlaySelector) : [];
      
      if (!images?.length) return;
      
      images.forEach((img: Element, i: number) => {
        animateImageReveal(img, overlays[i] as Element | undefined);
      });
    },
    [ctx]
  );

  const parallax = useCallback(
    (selector: string, speed = 0.3) => {
      ensureScrollTrigger();
      const context = ctx.current;
      if (!context) return;
      const select = getSelector(context);
      if (!select) return;
      const elements = select(selector);
      if (!elements?.length) return;
      
      elements.forEach((el: Element) => {
        gsap.to(el, {
          yPercent: -100 * speed,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top bottom",
            end: "bottom top",
            scrub: 1,
          },
        });
      });
    },
    [ctx]
  );

  const counter = useCallback(
    (selector: string, endValue: number, options?: { duration?: number; decimals?: number }) => {
      ensureScrollTrigger();
      const context = ctx.current;
      if (!context) return;
      const select = getSelector(context);
      if (!select) return;
      const elements = select(selector);
      if (!elements?.length) return;
      
      elements.forEach((el: Element) => {
        const obj = { value: 0 };
        gsap.to(obj, {
          value: endValue,
          duration: options?.duration || 2,
          ease: "expo.out",
          onUpdate: () => {
            el.textContent = obj.value.toFixed(options?.decimals || 0);
          },
          scrollTrigger: {
            trigger: el,
            start: "top 85%",
            toggleActions: "play none none none",
          },
        });
      });
    },
    [ctx]
  );

  return {
    revealUp,
    revealFade,
    revealText,
    revealImage,
    parallax,
    counter,
    refresh: refreshScrollTrigger,
    kill: () => killScrollTriggers(ctx.current ?? undefined),
  };
}

export function useReducedMotion() {
  const [prefersReduced, setPrefersReduced] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReduced(mediaQuery.matches);
    
    const handler = (e: MediaQueryListEvent) => setPrefersReduced(e.matches);
    mediaQuery.addEventListener("change", handler);
    
    return () => mediaQuery.removeEventListener("change", handler);
  }, []);

  return prefersReduced;
}