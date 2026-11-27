import { experience, skills } from "../data";
import Reveal from "./Reveal";

export default function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
      <Reveal>
        <div className="mb-10 border-b border-line pb-4">
          <p className="eyebrow">03 · Experience</p>
        </div>
      </Reveal>

      <ol>
        {experience.map((e, i) => (
          <Reveal key={e.org} delay={i * 0.04}>
            <li className="grid gap-3 border-b border-line py-8 md:grid-cols-[13rem_1fr] md:gap-10">
              <p className="font-mono text-sm text-faint">{e.period}</p>
              <div>
                <h3 className="text-2xl font-medium tracking-[-0.02em]">
                  {e.org} <span className="font-serif text-xl font-normal italic text-muted">{e.role}</span>
                </h3>
                {e.points.length > 0 && (
                  <ul className="mt-4 space-y-2.5">
                    {e.points.map((pt) => (
                      <li key={pt} className="flex gap-3 leading-relaxed text-muted">
                        <span className="mt-[0.7em] h-px w-3 shrink-0 bg-accent" aria-hidden />
                        {pt}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </li>
          </Reveal>
        ))}
      </ol>

      <div className="mt-16 grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
        {skills.map((s, i) => (
          <Reveal key={s.group} delay={i * 0.05} className="bg-surface p-6">
            <p className="eyebrow">{s.group}</p>
            <ul className="mt-4 space-y-1.5">
              {s.items.map((it) => (
                <li key={it} className="text-sm">
                  {it}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
