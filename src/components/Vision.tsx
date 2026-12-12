import { vision } from "@/content";
import Eyebrow from "./Eyebrow";
import Reveal from "./Reveal";
import ParallaxImage from "./ParallaxImage";

export default function Vision() {
  return (
    <section id="vision" aria-labelledby="vision-heading" className="scroll-mt-[72px] bg-limestone md:scroll-mt-[88px]">
      <div className="mx-auto grid max-w-[1290px] gap-10 px-6 py-24 md:grid-cols-[5fr_6fr] md:gap-20 md:px-10 md:py-36">
        <Reveal>
          <Eyebrow>{vision.eyebrow}</Eyebrow>
          <h2
            id="vision-heading"
            className="mt-6 font-serif text-[2.9rem] font-light leading-[1.02] text-navy md:text-[clamp(3.4rem,5vw,4.75rem)]"
          >
            {vision.heading}
          </h2>
        </Reveal>
        <Reveal className="space-y-6 text-[16px] leading-[1.75] text-navy-soft md:pt-14 md:text-[17px]" stagger={0.15}>
          {vision.paragraphs.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
        </Reveal>
      </div>

      <figure>
        <ParallaxImage src={vision.image} alt={vision.imageAlt} className="h-[70svh] min-h-[420px] md:h-[92svh]" />
        <figcaption className="mx-auto max-w-[1290px] px-6 pt-4 text-[11px] uppercase tracking-[0.16em] text-navy-soft md:px-10">
          {vision.imageCaption}
        </figcaption>
      </figure>
    </section>
  );
}
