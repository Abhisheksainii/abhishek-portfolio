import { testimonials } from "../data";
import Reveal from "./Reveal";

export default function Testimonials() {
  return (
    <section id="testimonials" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
      <Reveal>
        <div className="mb-10 border-b border-line pb-4">
          <p className="eyebrow">04 · Kind words</p>
        </div>
      </Reveal>

      <div className="grid gap-4 md:grid-cols-3">
        {testimonials.map((t, i) => (
          <Reveal key={t.name} delay={i * 0.06}>
            <figure className="flex h-full flex-col rounded-3xl border border-line bg-surface p-6 sm:p-7">
              <span className="font-serif text-6xl leading-none text-accent" aria-hidden>
                “
              </span>
              <blockquote className="mt-2 leading-relaxed text-muted">{t.quote}</blockquote>
              <figcaption className="mt-auto border-t border-line pt-5">
                <p className="font-medium">{t.name}</p>
                <p className="mt-0.5 text-sm text-faint">{t.role}</p>
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
