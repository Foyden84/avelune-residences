"use client";

import { useEffect, useRef, useState } from "react";
import { inquiry, residences } from "@/content";
import { SELECT_RESIDENCE_EVENT } from "./Residences";
import Eyebrow from "./Eyebrow";

type Errors = Partial<Record<"name" | "email" | "residence", string>>;

const inputCls =
  "mt-2 block w-full border-0 border-b border-navy/30 bg-transparent px-0 py-3 text-[16px] text-navy placeholder:text-navy/40 focus:border-navy focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-4 aria-[invalid=true]:border-[#a2462f]";
const labelCls = "block text-[11px] font-medium uppercase tracking-[0.18em] text-navy-soft";

function ErrorText({ k, message }: { k: keyof Errors; message?: string }) {
  if (!message) return null;
  return (
    <p id={`inquiry-${k}-error`} className="mt-2 text-[13px] text-[#a2462f]">
      {message}
    </p>
  );
}

export default function Inquiry() {
  const [residence, setResidence] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);
  const form = useRef<HTMLFormElement>(null);
  const thanks = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const onSelect = (e: Event) => {
      setSent(false);
      setResidence((e as CustomEvent<string>).detail);
    };
    window.addEventListener(SELECT_RESIDENCE_EVENT, onSelect);
    return () => window.removeEventListener(SELECT_RESIDENCE_EVENT, onSelect);
  }, []);

  useEffect(() => {
    if (sent) thanks.current?.focus();
  }, [sent]);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const next: Errors = {};
    if (!String(data.get("name") ?? "").trim()) next.name = inquiry.errors.name;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(data.get("email") ?? "").trim())) next.email = inquiry.errors.email;
    if (!data.get("residence")) next.residence = inquiry.errors.residence;
    setErrors(next);

    const first = Object.keys(next)[0];
    if (first) {
      form.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    // Demo only: nothing is sent or stored.
    setSent(true);
  };

  const reset = () => {
    setSent(false);
    setResidence("");
    setErrors({});
  };

  const errId = (k: keyof Errors) => (errors[k] ? `inquiry-${k}-error` : undefined);

  return (
    <section id="inquiry" aria-labelledby="inquiry-heading" className="scroll-mt-[72px] bg-stone/60 md:scroll-mt-[88px]">
      <div className="mx-auto grid max-w-[1290px] gap-12 px-6 py-24 md:grid-cols-[5fr_7fr] md:gap-20 md:px-10 md:py-36">
        <div>
          <Eyebrow>{inquiry.eyebrow}</Eyebrow>
          <h2 id="inquiry-heading" className="mt-6 font-serif text-[2.9rem] font-light leading-[1.02] md:text-[clamp(3.4rem,5vw,4.75rem)]">
            {inquiry.heading}
          </h2>
          <p className="mt-5 max-w-[36ch] text-[16px] leading-relaxed text-navy-soft">{inquiry.body}</p>
          <p className="mt-8 inline-flex items-center gap-3 border border-navy/20 px-4 py-3 text-[13px] text-navy">
            <span aria-hidden="true" className="size-2 rounded-full bg-sea" />
            {inquiry.demoNote}
          </p>
        </div>

        {sent ? (
          <div className="flex flex-col justify-center bg-linen p-8 md:p-12" role="status">
            <h3 ref={thanks} tabIndex={-1} className="font-serif text-[2.6rem] leading-none focus:outline-none">
              {inquiry.success.heading}
            </h3>
            <p className="mt-5 text-[16px] leading-relaxed text-navy-soft">{inquiry.success.body}</p>
            <p className="mt-3 text-[14px] font-medium text-navy">{inquiry.success.demo}</p>
            <button
              type="button"
              onClick={reset}
              className="mt-8 self-start border-b border-navy pb-1 text-[14px] transition-opacity hover:opacity-60"
            >
              {inquiry.success.again}
            </button>
          </div>
        ) : (
          <form ref={form} noValidate onSubmit={onSubmit} className="grid gap-8 md:grid-cols-2">
            <div>
              <label htmlFor="inquiry-name" className={labelCls}>
                {inquiry.fields.name}
              </label>
              <input
                id="inquiry-name"
                name="name"
                autoComplete="name"
                required
                aria-invalid={!!errors.name}
                aria-describedby={errId("name")}
                className={inputCls}
              />
              <ErrorText k="name" message={errors.name} />
            </div>
            <div>
              <label htmlFor="inquiry-email" className={labelCls}>
                {inquiry.fields.email}
              </label>
              <input
                id="inquiry-email"
                name="email"
                type="email"
                autoComplete="email"
                inputMode="email"
                required
                aria-invalid={!!errors.email}
                aria-describedby={errId("email")}
                className={inputCls}
              />
              <ErrorText k="email" message={errors.email} />
            </div>
            <div>
              <label htmlFor="inquiry-phone" className={labelCls}>
                {inquiry.fields.phone}
              </label>
              <input id="inquiry-phone" name="phone" type="tel" autoComplete="tel" inputMode="tel" className={inputCls} />
            </div>
            <div>
              <label htmlFor="inquiry-residence" className={labelCls}>
                {inquiry.fields.residence}
              </label>
              <select
                id="inquiry-residence"
                name="residence"
                required
                value={residence}
                onChange={(e) => setResidence(e.target.value)}
                aria-invalid={!!errors.residence}
                aria-describedby={errId("residence")}
                className={`${inputCls} appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 12 8%22><path d=%22M1 1l5 5 5-5%22 fill=%22none%22 stroke=%22%2317303d%22/></svg>')] bg-[length:12px_8px] bg-[right_4px_center] bg-no-repeat pr-8`}
              >
                <option value="" disabled>
                  {inquiry.fields.residencePlaceholder}
                </option>
                {residences.map((r) => (
                  <option key={r.slug} value={r.slug}>
                    {r.name}
                  </option>
                ))}
                <option value="undecided">{inquiry.fields.residenceUndecided}</option>
              </select>
              <ErrorText k="residence" message={errors.residence} />
            </div>
            <div className="md:col-span-2">
              <label htmlFor="inquiry-message" className={labelCls}>
                {inquiry.fields.message}
              </label>
              <textarea id="inquiry-message" name="message" rows={4} className={`${inputCls} resize-y`} />
            </div>
            <div className="md:col-span-2">
              <button
                type="submit"
                className="group flex h-[58px] w-full items-center justify-between bg-navy px-6 text-[15px] text-linen transition-colors hover:bg-sea-deep md:w-[260px]"
              >
                {inquiry.submit}
                <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}
