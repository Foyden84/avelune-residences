"use client";

import { useEffect, useRef } from "react";
import Image, { type StaticImageData } from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/** Full-bleed image that drifts slowly against the scroll. */
export default function ParallaxImage({
  src,
  alt,
  className = "",
  sizes = "100vw",
  children,
}: {
  src: StaticImageData;
  alt: string;
  className?: string;
  sizes?: string;
  children?: React.ReactNode;
}) {
  const frame = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = frame.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-parallax]",
        { yPercent: -8, scale: 1.08 },
        {
          yPercent: 8,
          scale: 1.02,
          ease: "none",
          scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: 0.5 },
        },
      );
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={frame} className={`relative overflow-hidden ${className}`}>
      <div data-parallax className="absolute inset-0 will-change-transform">
        <Image src={src} alt={alt} fill placeholder="blur" sizes={sizes} quality={78} className="object-cover" />
      </div>
      {children}
    </div>
  );
}
