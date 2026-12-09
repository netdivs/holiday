"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cn } from "@/lib/utils";

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  duration?: number;
  ease?: string;
  once?: boolean;
  trigger?: "self" | "parent";
  stagger?: number;
  splitText?: boolean;
}

export function Reveal({
  children,
  className,
  delay = 0,
  y = 40,
  duration = 1.2,
  ease = "expo.out",
  once = true,
  trigger = "self",
  stagger = 0,
  splitText = false,
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useRef(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    gsap.registerPlugin(ScrollTrigger);
    prefersReducedMotion.current = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
  }, []);

  useEffect(() => {
    const element = ref.current;
    if (!element || prefersReducedMotion.current) return;

    const ctx = gsap.context(() => {
      const targets = splitText 
        ? element.querySelectorAll(".reveal-split-line, .reveal-char")
        : [element];

      if (stagger > 0 && targets.length > 1) {
        gsap.fromTo(
          targets,
          { opacity: 0, y },
          {
            opacity: 1,
            y: 0,
            duration,
            ease,
            stagger,
            scrollTrigger: {
              trigger: trigger === "parent" ? element.parentElement : element,
              start: "top 85%",
              toggleActions: once ? "play none none reverse" : "play none none reset",
            },
          }
        );
      } else {
        gsap.fromTo(
          targets,
          { opacity: 0, y },
          {
            opacity: 1,
            y: 0,
            duration,
            ease,
            delay,
            scrollTrigger: {
              trigger: trigger === "parent" ? element.parentElement : element,
              start: "top 85%",
              toggleActions: once ? "play none none reverse" : "play none none reset",
            },
          }
        );
      }
    }, element);

    return () => ctx.revert();
  }, [delay, y, duration, ease, once, trigger, stagger, splitText]);

  return (
    <div ref={ref} className={cn(className)}>
      {splitText && typeof children === "string" ? (
        <span className="reveal-split-text">{children}</span>
      ) : (
        children
      )}
    </div>
  );
}

interface RevealGroupProps {
  children: React.ReactNode;
  className?: string;
  stagger?: number;
  delay?: number;
}

export function RevealGroup({
  children,
  className,
  stagger = 0.1,
  delay = 0,
}: RevealGroupProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useRef(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    gsap.registerPlugin(ScrollTrigger);
    prefersReducedMotion.current = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
  }, []);

  useEffect(() => {
    const element = ref.current;
    if (!element || prefersReducedMotion.current) return;

    const childElements = Array.from(element.children) as HTMLElement[];
    if (childElements.length === 0) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        childElements,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 1.2,
          ease: "expo.out",
          stagger,
          delay,
          scrollTrigger: {
            trigger: element,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        });
    }, element);

    return () => ctx.revert();
  }, [stagger, delay]);

  return <div ref={ref} className={cn(className)}>{children}</div>;
}

interface TextRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  stagger?: number;
  splitBy?: "lines" | "words" | "chars";
}

export function TextReveal({
  children,
  className,
  delay = 0,
  stagger = 0.05,
  splitBy = "lines",
}: TextRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useRef(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    gsap.registerPlugin(ScrollTrigger);
    prefersReducedMotion.current = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
  }, []);

  useEffect(() => {
    const element = ref.current;
    if (!element || prefersReducedMotion.current) return;

    const text = element.textContent || "";
    const lines = text.split("\n").filter((l) => l.trim());
    
    if (lines.length === 0) return;

    element.innerHTML = lines
      .map((line) => `<div class="reveal-line"><span>${line}</span></div>`)
      .join("");

    const lineElements = element.querySelectorAll(".reveal-line span");

    const ctx = gsap.context(() => {
      gsap.fromTo(
        lineElements,
        { y: "100%", opacity: 0 },
        {
          y: "0%",
          opacity: 1,
          duration: 1.4,
          ease: "power4.out",
          stagger,
          delay,
          scrollTrigger: {
            trigger: element,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        }
      );
    }, element);

    return () => ctx.revert();
  }, [delay, stagger]);

  return <div ref={ref} className={cn(className)}>{children}</div>;
}