import { footer, nav, site } from "@/content";
import { LogoMark } from "./Nav";

export default function Footer() {
  return (
    <footer className="bg-navy text-linen">
      <div className="mx-auto max-w-[1290px] px-6 py-16 md:px-10 md:py-20">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <a href="#top" className="flex items-center gap-3.5 text-linen">
            <LogoMark light />
            <span className="font-serif text-[26px] leading-none tracking-[0.12em]">{site.name.toUpperCase()}</span>
            <span className="sr-only"> Residences, back to top</span>
          </a>
          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-8 gap-y-3 text-[14px] text-linen/80">
              {[...nav.links, { label: "Light study", href: "#light" }, { label: "Location", href: "#location" }, nav.cta].map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="transition-colors hover:text-linen">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-linen/15 pt-8 text-[13px] text-linen/75 md:flex-row md:items-center md:justify-between">
          <p>{footer.disclaimer}</p>
          <a
            href={footer.credit.href}
            target="_blank"
            rel="noopener"
            className="inline-flex items-center gap-2 text-linen underline decoration-linen/40 underline-offset-4 transition-colors hover:decoration-linen"
          >
            {footer.credit.label}
            <span aria-hidden="true">↗</span>
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
