import { heroStats, profile } from "../data";
import Reveal from "./Reveal";

export default function Hero() {
  return (
    <section id="top" className="mx-auto max-w-6xl px-4 pb-16 pt-32 sm:px-6 sm:pb-24 sm:pt-40">
      <Reveal>
        <p className="mb-8 inline-flex items-center gap-2.5 rounded-full border border-line bg-surface px-3 py-1.5 text-sm text-muted">
          <span className="live-dot" aria-hidden />
          Open to full-time roles &amp; freelance builds
        </p>
      </Reveal>

      <Reveal delay={0.05}>
        <h1 className="max-w-5xl text-[2.6rem] font-medium leading-[1.02] tracking-[-0.035em] sm:text-6xl md:text-7xl lg:text-[5.5rem]">
          I build apps people use every day, <span className="font-serif font-normal italic text-accent">and the backends</span> that
          keep them running.
        </h1>
      </Reveal>

      <Reveal delay={0.12}>
        <div className="mt-8 flex flex-col gap-6 sm:mt-10 sm:flex-row sm:items-end sm:justify-between">
          <p className="max-w-xl text-lg leading-relaxed text-muted">
            I&apos;m {profile.name}, a Flutter &amp; full-stack developer in {profile.location}. I took FoodRide from an
            empty repo to five production apps, and I build Shopify apps that merchants rate five stars.
          </p>
          <div className="flex shrink-0 gap-3">
            <a
              href="#foodride"
              className="rounded-full bg-accent px-5 py-3 text-sm font-medium text-accent-ink transition-transform hover:-translate-y-0.5"
            >
              See FoodRide ↓
            </a>
          </div>
        </div>
      </Reveal>

      <Reveal delay={0.2}>
        <dl className="mt-16 grid grid-cols-1 border-t border-line sm:mt-20 sm:grid-cols-3">
          {heroStats.map((s, i) => (
            <div
              key={s.label}
              className={`py-6 sm:py-8 ${i > 0 ? "border-t border-line sm:border-l sm:border-t-0 sm:pl-8" : ""}`}
            >
              <dt className="sr-only">{s.label}</dt>
              <dd className="font-serif text-5xl leading-none tracking-tight sm:text-6xl">{s.value}</dd>
              <dd className="mt-3 max-w-[16rem] text-sm text-muted">{s.label}</dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </section>
  );
}
