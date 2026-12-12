"use client";

import { useEffect, useState } from "react";
import { nav, site } from "@/content";

export function LogoMark({ light = false }: { light?: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={`relative inline-flex size-11 shrink-0 items-center justify-center rounded-full border md:size-[46px] ${light ? "border-linen/70" : "border-navy/80"}`}
    >
      <span className="-mt-1.5 font-serif text-[26px] leading-none md:text-[28px]">A</span>
      <svg
        viewBox="0 0 20 8"
        className="absolute bottom-[9px] w-3"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
      >
        <path d="M1 2.5c2.2-1.6 3.8 1.6 6 0s3.8-1.6 6 0 3.8 1.6 6 0" />
        <path d="M1 6c2.2-1.6 3.8 1.6 6 0s3.8-1.6 6 0 3.8 1.6 6 0" />
      </svg>
    </span>
  );
}

export default function Nav() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="relative z-30 border-b border-navy/10 bg-limestone text-navy">
      <div className="mx-auto flex h-[72px] items-center justify-between px-5 md:h-[88px] md:px-[75px]">
        <a href="#top" className="flex items-center gap-3.5">
          <LogoMark />
          <span className="flex flex-col">
            <span className="font-serif text-[24px] leading-none tracking-[0.12em] md:text-[27px]">
              {site.name.toUpperCase()}
            </span>
            <span className="mt-1.5 text-[9px] uppercase leading-none tracking-[0.18em] text-navy-soft md:text-[9.5px]">
              {nav.logoSub}
            </span>
          </span>
          <span className="sr-only">, back to top</span>
        </a>

        {/* Desktop links */}
        <nav aria-label="Main" className="hidden items-center gap-9 text-[14px] md:flex">
          {nav.links.map((l) => (
            <a key={l.href} href={l.href} className="transition-opacity hover:opacity-60">
              {l.label}
            </a>
          ))}
          <a
            href={nav.cta.href}
            className="group flex w-[137px] items-center justify-between border-b border-navy pb-3 pt-3"
          >
            {nav.cta.label}
            <span aria-hidden="true" className="text-[10px] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
              ↗
            </span>
          </a>
        </nav>

        {/* Mobile menu button */}
        <button
          type="button"
          className="flex h-11 items-center gap-2.5 text-[13px] uppercase tracking-[0.16em] md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "Close" : "Menu"}
          <span aria-hidden="true" className="flex w-5 flex-col gap-[5px]">
            <span className={`h-px bg-navy transition-transform ${open ? "translate-y-[3px] rotate-45" : ""}`} />
            <span className={`h-px bg-navy transition-transform ${open ? "-translate-y-[3px] -rotate-45" : ""}`} />
          </span>
        </button>
      </div>

      <nav
        id="mobile-menu"
        aria-label="Main"
        hidden={!open}
        className="absolute inset-x-0 top-full border-b border-navy/10 bg-limestone px-5 pb-6 md:hidden"
      >
        <ul className="flex flex-col">
          {[...nav.links, nav.cta].map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                onClick={() => setOpen(false)}
                className="flex items-center justify-between border-b border-navy/10 py-4 font-serif text-[26px]"
              >
                {l.label}
                <span aria-hidden="true" className="font-sans text-sm">↗</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
