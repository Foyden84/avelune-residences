"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

let lenis: Lenis | null = null;

/** Pause or resume smooth scrolling (e.g. while a dialog is open). */
export function setScrollLocked(locked: boolean) {
  if (locked) lenis?.stop();
  else lenis?.start();
}

/** Scroll to an element by id, through Lenis when it is running. */
export function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  if (lenis) {
    const navHeight = window.matchMedia("(min-width: 768px)").matches ? 88 : 72;
    lenis.scrollTo(el, { offset: -navHeight });
  } else {
    el.scrollIntoView();
  }
}

/** Lenis smooth scroll, synced to GSAP ScrollTrigger. Off when reduced motion is set. */
export default function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const navHeight = window.matchMedia("(min-width: 768px)").matches ? 88 : 72;
    const instance = new Lenis({ duration: 1.15, anchors: { offset: -navHeight } });
    lenis = instance;
    instance.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => instance.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      instance.destroy();
      lenis = null;
    };
  }, []);

  return null;
}
