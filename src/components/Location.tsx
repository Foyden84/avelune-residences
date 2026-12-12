import { location } from "@/content";
import Eyebrow from "./Eyebrow";
import Reveal from "./Reveal";
import ParallaxImage from "./ParallaxImage";

export default function Location() {
  return (
    <section id="location" aria-labelledby="location-heading" className="bg-limestone">
      <ParallaxImage src={location.image} alt={location.imageAlt} className="h-[78svh] min-h-[480px] md:h-[95svh]">
        <div className="absolute inset-0 bg-gradient-to-t from-navy/65 via-navy/10 to-transparent" />
        <Reveal className="absolute inset-x-0 bottom-0 mx-auto max-w-[1290px] px-6 pb-12 text-white md:px-10 md:pb-20">
          <Eyebrow light>{location.eyebrow}</Eyebrow>
          <h2
            id="location-heading"
            className="mt-6 max-w-[14ch] font-serif text-[2.9rem] font-light leading-[1.02] md:text-[clamp(3.4rem,5vw,4.75rem)]"
          >
            {location.heading}
          </h2>
        </Reveal>
      </ParallaxImage>

      <div className="mx-auto grid max-w-[1290px] gap-14 px-6 py-20 md:grid-cols-[5fr_3fr_4fr] md:gap-14 md:px-10 md:py-32">
        <Reveal>
          <p className="font-serif text-[1.7rem] leading-[1.3] md:text-[2rem]">{location.body}</p>
        </Reveal>

        <Reveal>
          <h3 className="text-[11px] font-medium uppercase tracking-[0.2em] text-sea-deep">{location.amenitiesHeading}</h3>
          <ul className="mt-5 space-y-3 text-[15px] text-navy-soft">
            {location.amenities.map((a) => (
              <li key={a} className="flex gap-3">
                <span aria-hidden="true" className="mt-[0.7em] h-px w-3 shrink-0 bg-sea-deep/60" />
                {a}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal>
          <div className="flex items-baseline justify-between gap-4">
            <h3 className="text-[11px] font-medium uppercase tracking-[0.2em] text-sea-deep">{location.travelHeading}</h3>
            <span className="rounded-full border border-sea-deep/40 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-sea-deep">
              Sample
            </span>
          </div>
          <table className="mt-4 w-full text-[15px]">
            <caption className="sr-only">
              {location.travelHeading}. {location.travelNote}
            </caption>
            <thead className="sr-only">
              <tr>
                <th scope="col">Destination</th>
                <th scope="col">Time</th>
              </tr>
            </thead>
            <tbody>
              {location.travel.map((t) => (
                <tr key={t.place} className="border-b border-navy/10">
                  <th scope="row" className="py-3 text-left font-normal">
                    {t.place}
                  </th>
                  <td className="py-3 text-right text-navy-soft">
                    <span className="font-serif text-[1.35rem] text-navy">{t.time}</span> {t.mode}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mt-3 text-[12px] text-navy-soft">{location.travelNote}</p>
        </Reveal>
      </div>
    </section>
  );
}
