"use client";

import { useEffect, useRef } from "react";
import { getImageProps } from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { hero } from "@/content";
import heroImg from "@/assets/hero-villa.jpg";
import heroImgMobile from "@/assets/hero-villa-mobile.jpg";

gsap.registerPlugin(ScrollTrigger);

// Art direction: phones get a portrait crop of the same photograph (same pixels on screen, a third of the bytes).
const DESKTOP_SIZES = "100vw";
const MOBILE_SIZES = "160vw";
const { props: desktopProps } = getImageProps({ src: heroImg, alt: "", fill: true, quality: 80, sizes: DESKTOP_SIZES });
const { props: mobileProps } = getImageProps({
  src: heroImgMobile,
  alt: hero.imageAlt,
  fill: true,
  quality: 78,
  sizes: MOBILE_SIZES,
  loading: "eager",
  fetchPriority: "high",
});

export default function Hero() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      // Slow settle on load
      gsap.from("[data-hero-media]", { scale: 1.06, duration: 2.6, ease: "power2.out" });

      // Scroll-scrubbed: push in on the villa, warm light sweeps across the stone
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: 0.6 },
      });
      tl.to("[data-hero-zoom]", { scale: 1.16, yPercent: 6 }, 0)
        .fromTo("[data-hero-sweep]", { xPercent: -60, opacity: 0.25 }, { xPercent: 35, opacity: 0.9 }, 0)
        .to("[data-hero-warm]", { opacity: 0.55 }, 0)
        .to("[data-hero-title]", { yPercent: -35, opacity: 0 }, 0)
        .to("[data-hero-script]", { yPercent: -60, opacity: 0 }, 0)
        .to("[data-hero-foot]", { y: -40, opacity: 0 }, 0);
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={root}
      id="top"
      aria-label="Introduction"
      className="relative isolate h-[calc(100svh-72px)] min-h-[600px] overflow-hidden bg-[#a9bfd0] text-navy md:h-[calc(100svh-88px)] md:max-h-[1000px] md:min-h-[640px]"
    >
      {/* Photograph */}
      <div data-hero-zoom className="absolute inset-0 origin-[55%_60%] will-change-transform">
        <div data-hero-media className="absolute inset-0">
          <picture>
            <source media="(min-width: 768px)" srcSet={desktopProps.srcSet} sizes={DESKTOP_SIZES} />
            {/* eslint-disable-next-line jsx-a11y/alt-text -- alt comes from mobileProps */}
            <img {...mobileProps} className="object-cover object-[50%_50%] md:object-[50%_58%]" />
          </picture>
        </div>
      </div>

      {/* Light: a warm band that travels across the stone, and an evening warmth that builds */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          data-hero-sweep
          className="absolute inset-y-0 -left-1/2 w-[200%] mix-blend-soft-light"
          style={{
            background:
              "linear-gradient(100deg, transparent 32%, rgba(255,222,170,0.85) 48%, rgba(255,240,215,0.5) 54%, transparent 68%)",
          }}
        />
        <div
          data-hero-warm
          className="absolute inset-0 opacity-0 mix-blend-multiply"
          style={{ background: "linear-gradient(180deg, rgba(255,196,140,0.35), rgba(232,150,92,0.45))" }}
        />
        {/* Legibility scrim for the bottom copy */}
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-navy/45 via-navy/10 to-transparent md:h-1/3 md:from-navy/25" />
      </div>

      {/* Inset frame line */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-3 border border-white/45 md:inset-x-6 md:inset-y-[27px]" />

      {/* Title block */}
      <div className="relative flex flex-col items-center px-4 pt-11 text-center md:pt-[45px]">
        <p className="rise-in text-[11px] uppercase tracking-[0.2em] md:text-[13px] md:tracking-[0.22em]">
          {hero.eyebrow}
        </p>
        <h1
          data-hero-title
          className="rise-in mt-3 font-serif text-[clamp(4.6rem,20vw,19.8vw)] font-normal leading-[0.9] tracking-[-0.01em] md:mt-0 md:text-[18.5vw] md:leading-[1]"
          style={{ animationDelay: "120ms" }}
        >
          <span className="sr-only">Avelune Residences. </span>
          <span aria-hidden="true">{hero.wordmark}</span>
        </h1>
        <p
          data-hero-script
          className="rise-in -mt-1 font-serif text-[clamp(2.1rem,9vw,4.1vw)] italic leading-none md:-mt-[1.4vw] md:text-[4.1vw]"
          style={{ animationDelay: "260ms" }}
        >
          {hero.script}
        </p>
      </div>

      {/* Bottom copy */}
      <div
        data-hero-foot
        className="absolute inset-x-0 bottom-0 flex flex-col gap-6 px-7 pb-9 md:flex-row md:items-end md:justify-between md:px-[75px] md:pb-[65px]"
      >
        <div className="rise-in text-white" style={{ animationDelay: "420ms" }}>
          <p className="font-serif text-[2.35rem] leading-[1.04] md:text-[clamp(2.2rem,2.75vw,3rem)]">
            {hero.lineOne}
            <br />
            {hero.lineTwo}
          </p>
          <p className="mt-4 text-[10.5px] font-medium uppercase tracking-[0.12em] text-white/90 md:mt-8 md:text-[11.5px] md:-mb-[30px]">
            {hero.caption}
          </p>
        </div>
        <a
          href={hero.button.href}
          className="rise-in group flex h-[58px] w-full items-center justify-between bg-limestone px-6 text-[15px] text-navy transition-colors hover:bg-white md:w-[239px] md:mb-[2px]"
          style={{ animationDelay: "520ms" }}
        >
          {hero.button.label}
          <span aria-hidden="true" className="text-lg transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
            ↗
          </span>
        </a>
      </div>
    </section>
  );
}
