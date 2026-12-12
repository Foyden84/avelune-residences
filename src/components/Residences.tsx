"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { residences, residencesIntro, residenceDetail, type Residence } from "@/content";
import { scrollToId, setScrollLocked } from "./SmoothScroll";
import Eyebrow from "./Eyebrow";
import Reveal from "./Reveal";
import FloorPlan from "./FloorPlan";

export const SELECT_RESIDENCE_EVENT = "avelune:select-residence";

const fmt = (n: number) => n.toLocaleString("en-US");

function Specs({ r, className = "" }: { r: Residence; className?: string }) {
  return (
    <p className={`text-[13px] text-navy-soft ${className}`}>
      {r.bedrooms} bedrooms <span aria-hidden="true">·</span> {fmt(r.interiorSqFt)} sq ft interior{" "}
      <span aria-hidden="true">·</span> {r.view}
    </p>
  );
}

function SampleBadge() {
  return (
    <span className="rounded-full border border-sea-deep/40 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-sea-deep">
      {residencesIntro.sampleLabel}
    </span>
  );
}

function Gallery({ r }: { r: Residence }) {
  const [active, setActive] = useState(0);
  return (
            <section aria-label={residenceDetail.galleryLabel}>
              <div className="relative aspect-[3/2] overflow-hidden bg-stone">
                <Image
                  key={active}
                  src={r.images[active].src}
                  alt={r.images[active].alt}
                  fill
                  placeholder="blur"
                  sizes="(max-width: 767px) 100vw, 640px"
                  className="object-cover"
                />
              </div>
              <ul className="mt-3 grid grid-cols-3 gap-3">
                {r.images.map((img, i) => (
                  <li key={i}>
                    <button
                      type="button"
                      onClick={() => setActive(i)}
                      aria-pressed={active === i}
                      aria-label={`Show image ${i + 1} of ${r.images.length}`}
                      className={`relative block aspect-[3/2] w-full overflow-hidden transition-opacity ${
                        active === i ? "outline outline-2 outline-offset-2 outline-sea" : "opacity-70 hover:opacity-100"
                      }`}
                    >
                      <Image src={img.src} alt="" fill sizes="200px" className="object-cover" />
                    </button>
                  </li>
                ))}
              </ul>
            </section>
  );
}

function ResidenceDialog({
  residence,
  onClose,
}: {
  residence: Residence | null;
  onClose: (restoreFocus: boolean) => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const goingToInquiry = useRef(false);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (residence) {
      if (!d.open) d.showModal();
      setScrollLocked(true);
      document.documentElement.style.overflow = "hidden";
    } else if (d.open) {
      d.close();
    }
  }, [residence]);

  const handleClose = () => {
    setScrollLocked(false);
    document.documentElement.style.overflow = "";
    const toInquiry = goingToInquiry.current;
    goingToInquiry.current = false;
    onClose(!toInquiry);
    if (toInquiry) {
      scrollToId("inquiry");
      document.getElementById("inquiry-name")?.focus({ preventScroll: true });
    }
  };

  const inquire = () => {
    if (!residence) return;
    window.dispatchEvent(new CustomEvent(SELECT_RESIDENCE_EVENT, { detail: residence.slug }));
    goingToInquiry.current = true;
    ref.current?.close();
  };

  const r = residence;
  return (
    <dialog
      ref={ref}
      onClose={handleClose}
      onClick={(e) => e.target === ref.current && ref.current?.close()}
      aria-labelledby="residence-title"
      data-lenis-prevent
      className="m-0 h-full max-h-none w-full max-w-none overflow-y-auto overscroll-contain bg-linen p-0 text-navy backdrop:bg-navy/60 md:m-auto md:h-auto md:max-h-[92vh] md:w-[min(1120px,92vw)]"
    >
      {r && (
        <div>
          <div className="sticky top-0 z-10 flex items-center justify-between border-b border-navy/10 bg-linen/95 px-5 py-4 backdrop-blur md:px-8">
            <h2 id="residence-title" className="font-serif text-[1.9rem] leading-none md:text-[2.3rem]">
              {r.name}
            </h2>
            <button
              type="button"
              onClick={() => ref.current?.close()}
              className="flex h-11 items-center gap-2 px-2 text-[12px] uppercase tracking-[0.16em]"
            >
              {residenceDetail.closeLabel}
              <span aria-hidden="true" className="text-xl leading-none">×</span>
            </button>
          </div>

          <div className="grid gap-8 p-5 md:grid-cols-[3fr_2fr] md:gap-10 md:p-8">
            <Gallery key={r.slug} r={r} />

            {/* Facts */}
            <div>
              <p className="text-[16px] leading-[1.7] text-navy-soft">{r.description}</p>
              <dl className="mt-7 grid grid-cols-2 border-t border-navy/10 text-[14px]">
                {[
                  ["Bedrooms", r.bedrooms],
                  ["Bathrooms", r.bathrooms],
                  ["Interior", `${fmt(r.interiorSqFt)} sq ft`],
                  ["Outdoor", `${fmt(r.outdoorSqFt)} sq ft`],
                  ["View", r.view],
                ].map(([k, v]) => (
                  <div key={k as string} className="border-b border-navy/10 py-3 pr-3">
                    <dt className="text-[11px] uppercase tracking-[0.14em] text-navy-soft">{k}</dt>
                    <dd className="mt-1">{v}</dd>
                  </div>
                ))}
                <div className="col-span-2 border-b border-navy/10 py-4">
                  <dt className="flex items-center gap-3 text-[11px] uppercase tracking-[0.14em] text-navy-soft">
                    From <SampleBadge />
                  </dt>
                  <dd className="mt-1 font-serif text-[2rem] leading-tight">{r.priceFrom}</dd>
                </div>
              </dl>
              <p className="mt-3 text-[12px] text-navy-soft">{residencesIntro.note}</p>
              <button
                type="button"
                onClick={inquire}
                className="group mt-7 flex h-[56px] w-full items-center justify-between bg-navy px-6 text-[15px] text-linen transition-colors hover:bg-sea-deep"
              >
                {residenceDetail.inquireLabel}
                <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
              </button>
            </div>

            {/* Floor plan placeholder */}
            <section aria-labelledby="plan-heading" className="border-t border-navy/10 pt-6 md:col-span-2">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 id="plan-heading" className="font-serif text-[1.6rem]">{residenceDetail.floorPlanLabel}</h3>
                <p className="text-[12px] text-navy-soft">{residenceDetail.floorPlanNote}</p>
              </div>
              <div className="mt-4 border border-dashed border-navy/25 bg-limestone p-4 md:p-8">
                <FloorPlan bedrooms={r.bedrooms} bathrooms={r.bathrooms} name={r.name} />
              </div>
            </section>
          </div>
        </div>
      )}
    </dialog>
  );
}

export default function Residences() {
  const [selected, setSelected] = useState<Residence | null>(null);
  const lastTrigger = useRef<HTMLButtonElement | null>(null);

  return (
    <section
      id="residences"
      aria-labelledby="residences-heading"
      className="scroll-mt-[72px] bg-linen py-24 md:scroll-mt-[88px] md:py-36"
    >
      <div className="mx-auto max-w-[1290px] px-6 md:px-10">
        <Reveal className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <Eyebrow>{residencesIntro.eyebrow}</Eyebrow>
            <h2
              id="residences-heading"
              className="mt-6 max-w-[14ch] font-serif text-[2.9rem] font-light leading-[1.02] md:text-[clamp(3.4rem,5vw,4.75rem)]"
            >
              {residencesIntro.heading}
            </h2>
          </div>
          <p className="max-w-[34ch] text-[14px] leading-relaxed text-navy-soft">{residencesIntro.note}</p>
        </Reveal>

        <Reveal as="ul" className="mt-14 grid gap-x-8 gap-y-14 md:mt-20 md:grid-cols-2" stagger={0.1}>
          {residences.map((r, i) => (
            <li key={r.slug} className={i % 2 === 1 ? "md:mt-24" : ""}>
              <button
                type="button"
                onClick={(e) => {
                  lastTrigger.current = e.currentTarget;
                  setSelected(r);
                }}
                aria-haspopup="dialog"
                className="group block w-full text-left"
              >
                <div className="relative aspect-[4/5] overflow-hidden bg-stone">
                  <Image
                    src={r.images[0].src}
                    alt={r.images[0].alt}
                    fill
                    placeholder="blur"
                    sizes="(max-width: 767px) 100vw, 620px"
                    className="object-cover transition-transform duration-[1.4s] ease-[var(--ease-calm)] group-hover:scale-[1.04]"
                  />
                </div>
                <div className="mt-5 flex items-start justify-between gap-4">
                  <h3 className="font-serif text-[2rem] leading-none md:text-[2.25rem]">{r.name}</h3>
                  <span
                    aria-hidden="true"
                    className="mt-1 text-lg transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  >
                    ↗
                  </span>
                </div>
                <p className="mt-3 text-[15px] leading-relaxed text-navy-soft">{r.summary}</p>
                <Specs r={r} className="mt-4 border-t border-navy/10 pt-4" />
                <p className="mt-3 flex flex-wrap items-center gap-3 text-[15px]">
                  <span>
                    From <span className="font-serif text-[1.4rem]">{r.priceFrom}</span>
                  </span>
                  <SampleBadge />
                </p>
                <span className="sr-only">Open details for {r.name}</span>
              </button>
            </li>
          ))}
        </Reveal>
      </div>

      <ResidenceDialog
        residence={selected}
        onClose={(restoreFocus) => {
          setSelected(null);
          if (restoreFocus) lastTrigger.current?.focus({ preventScroll: true });
        }}
      />
    </section>
  );
}
