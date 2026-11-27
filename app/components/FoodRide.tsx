import Image from "next/image";
import { foodride } from "../data";
import Reveal from "./Reveal";

export default function FoodRide() {
  return (
    <section id="foodride" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
      <Reveal>
        <div className="mb-8 flex items-baseline justify-between gap-4 border-b border-line pb-4">
          <p className="eyebrow">01 · Featured project</p>
          <p className="eyebrow hidden sm:block">Live in production</p>
        </div>
      </Reveal>

      <div className="overflow-hidden rounded-[28px] border border-line bg-surface">
        {/* header */}
        <div className="grid gap-8 p-6 sm:p-10 lg:grid-cols-[1.15fr_1fr] lg:gap-12">
          <Reveal>
            <div className="mb-6 inline-flex rounded-xl bg-white px-3 py-2 ring-1 ring-black/5">
              <Image src={foodride.logo} alt="FoodRide logo" width={150} height={50} className="h-8 w-auto" priority />
            </div>
            <h2 className="text-4xl font-medium leading-[1.05] tracking-[-0.03em] sm:text-5xl">
              {foodride.tagline.split(", ")[0]},{" "}
              <span className="font-serif font-normal italic text-fr">{foodride.tagline.split(", ")[1]}</span>
            </h2>
          </Reveal>
          <Reveal delay={0.08} className="flex flex-col justify-end">
            <p className="text-lg leading-relaxed text-muted">{foodride.summary}</p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {foodride.stack.map((t) => (
                <li key={t} className="rounded-full border border-line px-3 py-1 font-mono text-xs text-muted">
                  {t}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        {/* architecture */}
        <div className="border-y border-line bg-fr-soft/60 p-6 sm:p-10">
          <p className="eyebrow mb-6">How it fits together</p>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {foodride.clients.map((c, i) => (
              <Reveal key={c.name} delay={i * 0.06} className="flex flex-col">
                <div className="flex flex-1 flex-col rounded-2xl border border-line bg-surface p-5">
                  <h3 className="font-medium">{c.name}</h3>
                  <p className="mt-1 font-mono text-xs text-fr">{c.tech}</p>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{c.detail}</p>
                  <p className="mt-auto pt-4 font-mono text-[11px] text-faint">{c.meta}</p>
                </div>
                <div className="connector hidden lg:block" style={{ ["--d" as string]: `${i * 0.5}s` }} aria-hidden />
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.15}>
            <div className="mt-3 rounded-2xl bg-fr p-5 text-white sm:p-6 lg:mt-0 dark:text-[#06140a]">
              <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                <h3 className="text-xl font-medium">{foodride.backend.name}</h3>
                <p className="font-mono text-xs opacity-80">{foodride.backend.detail}</p>
              </div>
              <ul className="mt-4 flex flex-wrap gap-2">
                {foodride.services.map((s) => (
                  <li key={s} className="rounded-full bg-white/15 px-3 py-1 font-mono text-xs dark:bg-black/10">
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        {/* highlights */}
        <div className="grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-4">
          {foodride.highlights.map((h, i) => (
            <Reveal key={h.title} delay={i * 0.05} className="bg-surface p-6 sm:p-8">
              <p className="font-mono text-xs text-fr">0{i + 1}</p>
              <h3 className="mt-3 font-medium">{h.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{h.body}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
