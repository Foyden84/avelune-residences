"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { lightStudy } from "@/content";
import Eyebrow from "./Eyebrow";
import Reveal from "./Reveal";

gsap.registerPlugin(ScrollTrigger);

const START_MIN = 6 * 60 + 40; // 6:40 am
const END_MIN = 19 * 60 + 50; // 7:50 pm

function formatTime(mins: number) {
  const h24 = Math.floor(mins / 60);
  const m = Math.floor(mins % 60);
  const h = ((h24 + 11) % 12) + 1;
  return `${h}:${m.toString().padStart(2, "0")} ${h24 < 12 ? "am" : "pm"}`;
}

const clamp = (v: number) => Math.min(1, Math.max(0, v));

// Sun arc geometry (SVG units)
const CX = 100;
const CY = 52;
const R = 88;

export default function LightStudy() {
  const track = useRef<HTMLDivElement>(null);
  const midday = useRef<HTMLDivElement>(null);
  const evening = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const beam = useRef<HTMLDivElement>(null);
  const clock = useRef<HTMLParagraphElement>(null);
  const phase = useRef<HTMLParagraphElement>(null);
  const sun = useRef<SVGCircleElement>(null);
  const [f0, f1, f2] = lightStudy.frames;

  useEffect(() => {
    if (!track.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const st = ScrollTrigger.create({
      trigger: track.current,
      start: "top top",
      end: "bottom bottom",
      scrub: true,
      onUpdate: ({ progress: p }) => {
        if (midday.current) midday.current.style.opacity = String(clamp((p - 0.12) / 0.3));
        if (evening.current) evening.current.style.opacity = String(clamp((p - 0.58) / 0.3));
        if (stage.current) stage.current.style.transform = `scale(${1.04 - p * 0.04})`;
        if (beam.current) {
          beam.current.style.transform = `translateX(${-30 + p * 60}%)`;
          beam.current.style.opacity = String(0.25 + Math.sin(p * Math.PI) * 0.35);
        }
        if (clock.current) clock.current.textContent = formatTime(START_MIN + (END_MIN - START_MIN) * p);
        if (phase.current) phase.current.textContent = p < 0.3 ? f0.label : p < 0.72 ? f1.label : f2.label;
        if (sun.current) {
          const a = Math.PI * (1 - p);
          sun.current.setAttribute("cx", String(CX + R * Math.cos(a)));
          sun.current.setAttribute("cy", String(CY + 40 - R * Math.sin(a) * 0.95));
        }
      },
    });
    return () => st.kill();
  }, [f0.label, f1.label, f2.label]);

  return (
    <section id="light" aria-labelledby="light-heading" className="bg-navy text-linen">
      <Reveal className="mx-auto max-w-[1290px] px-6 pb-14 pt-24 md:px-10 md:pb-20 md:pt-36">
        <Eyebrow light>{lightStudy.eyebrow}</Eyebrow>
        <h2 id="light-heading" className="mt-6 font-serif text-[2.9rem] font-light leading-[1.02] md:text-[clamp(3.4rem,5vw,4.75rem)]">
          {lightStudy.heading}
        </h2>
        <p className="mt-5 max-w-[46ch] text-[16px] leading-relaxed text-linen/75">
          <span className="motion-reduce:hidden">{lightStudy.intro}</span>
          <span className="hidden motion-reduce:inline">{lightStudy.introStatic}</span>
        </p>
      </Reveal>

      {/* Scroll-scrubbed stage */}
      <div ref={track} className="relative h-[340vh] motion-reduce:hidden">
        <div className="sticky top-[72px] h-[calc(100svh-72px)] overflow-hidden md:top-[88px] md:h-[calc(100svh-88px)]">
          <div ref={stage} className="absolute inset-0 origin-center will-change-transform" style={{ transform: "scale(1.04)" }}>
            <Image src={f0.src} alt={f0.alt} fill placeholder="blur" sizes="100vw" quality={78} className="object-cover object-[35%_50%]" />
            <div ref={midday} className="absolute inset-0 opacity-0">
              <Image src={f1.src} alt={f1.alt} fill sizes="100vw" quality={78} className="object-cover object-[35%_50%]" />
            </div>
            <div ref={evening} className="absolute inset-0 opacity-0">
              <Image src={f2.src} alt={f2.alt} fill sizes="100vw" quality={78} className="object-cover object-[35%_50%]" />
            </div>
          </div>

          {/* Soft travelling beam */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
            <div
              ref={beam}
              className="absolute inset-y-0 -left-1/4 w-[150%] opacity-25 mix-blend-soft-light"
              style={{
                transform: "translateX(-30%)",
                background: "linear-gradient(110deg, transparent 30%, rgba(255,236,200,0.9) 48%, transparent 62%)",
              }}
            />
            <div className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-navy/70 to-transparent" />
          </div>

          {/* Clock */}
          <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-6 px-6 pb-8 md:px-[75px] md:pb-12">
            <div aria-live="off">
              <p ref={phase} className="text-[11px] uppercase tracking-[0.22em] text-linen/80 md:text-[12px]">
                {f0.label}
              </p>
              <p ref={clock} className="mt-1 font-serif text-[3.2rem] font-light leading-none tabular-nums md:text-[5rem]">
                {f0.time}
              </p>
            </div>
            <svg viewBox="0 0 200 100" aria-hidden="true" className="w-32 shrink-0 md:w-52">
              <path d={`M${CX - R} ${CY + 40} A${R} ${R * 0.95} 0 0 1 ${CX + R} ${CY + 40}`} fill="none" stroke="rgba(250,248,243,0.45)" strokeDasharray="2 5" />
              <line x1="4" y1={CY + 40} x2="196" y2={CY + 40} stroke="rgba(250,248,243,0.45)" />
              <circle ref={sun} cx={CX - R} cy={CY + 40} r="6" fill="#ffd9a0" />
            </svg>
          </div>
        </div>
      </div>

      {/* Reduced motion: the three frames side by side */}
      <div className="mx-auto hidden max-w-[1290px] gap-6 px-6 pb-24 motion-reduce:grid md:grid-cols-3 md:px-10">
        {lightStudy.frames.map((f) => (
          <figure key={f.label}>
            <div className="relative aspect-[16/10] overflow-hidden">
              <Image src={f.src} alt={f.alt} fill placeholder="blur" sizes="(max-width: 767px) 100vw, 420px" className="object-cover" />
            </div>
            <figcaption className="mt-3 flex justify-between text-[13px] text-linen/80">
              <span>{f.label}</span>
              <span>{f.time}</span>
            </figcaption>
          </figure>
        ))}
      </div>

      <p className="mx-auto max-w-[1290px] px-6 py-6 text-[11px] uppercase tracking-[0.16em] text-linen/60 md:px-10">
        {lightStudy.caption}
      </p>
    </section>
  );
}
