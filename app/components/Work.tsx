import { projects, type Project } from "../data";
import Reveal from "./Reveal";

const span: Record<NonNullable<Project["size"]>, string> = {
  wide: "sm:col-span-2",
  wideLg: "lg:col-span-2",
  tall: "lg:row-span-2",
  normal: "",
};

function Card({ p }: { p: Project }) {
  const wide = p.size === "wide";
  const Tag = p.href ? "a" : "div";
  return (
    <Tag
      {...(p.href ? { href: p.href, target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`group flex h-full flex-col rounded-3xl border border-line bg-surface p-6 transition-all duration-300 sm:p-7 ${
        p.href ? "hover:-translate-y-1 hover:border-fg/30" : ""
      }`}
    >
      <div className="flex items-center justify-between gap-3">
        <p className="eyebrow">{p.kind}</p>
        {p.href && (
          <span className="inline-flex items-center gap-1 font-mono text-xs text-muted transition-colors group-hover:text-accent">
            {p.linkLabel ?? "Visit"}
            <span className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">↗</span>
          </span>
        )}
      </div>

      <div className={`mt-6 ${wide ? "sm:flex sm:items-end sm:justify-between sm:gap-10" : ""}`}>
        <div className="max-w-xl">
          <h3 className={`font-medium tracking-[-0.02em] ${wide ? "text-3xl sm:text-4xl" : "text-2xl"}`}>{p.name}</h3>
          <p className="mt-3 leading-relaxed text-muted">{p.summary}</p>
        </div>
        {p.stat && wide && (
          <p className="mt-6 shrink-0 font-serif text-5xl leading-none text-accent sm:mt-0 sm:text-6xl">
            {p.stat.split(" · ")[0]}
            <span className="mt-2 block font-sans text-sm text-muted">{p.stat.split(" · ")[1]}</span>
          </p>
        )}
      </div>

      {p.features && (
        <ul className="mt-6 divide-y divide-line border-y border-line">
          {p.features.map((f) => (
            <li key={f} className="flex items-center gap-3 py-2.5 text-sm">
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden />
              {f}
            </li>
          ))}
        </ul>
      )}

      <ul className="mt-auto flex flex-wrap gap-1.5 pt-6">
        {p.stack.map((t) => (
          <li key={t} className="rounded-full bg-bg px-2.5 py-1 font-mono text-[11px] text-muted">
            {t}
          </li>
        ))}
      </ul>
    </Tag>
  );
}

export default function Work() {
  return (
    <section id="work" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
      <Reveal>
        <div className="mb-10 flex flex-col gap-4 border-b border-line pb-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="eyebrow">02 · Selected work</p>
            <h2 className="mt-4 text-4xl font-medium tracking-[-0.03em] sm:text-5xl">
              Shopify apps, tools <span className="font-serif font-normal italic">&amp; side quests</span>
            </h2>
          </div>
          <p className="max-w-sm text-sm text-muted">
            Live apps merchants pay for, internal tools I needed, and things I built because they were fun.
          </p>
        </div>
      </Reveal>

      <div className="grid grid-flow-row-dense grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((p, i) => (
          <Reveal key={p.name} delay={(i % 3) * 0.06} className={span[p.size ?? "normal"]}>
            <Card p={p} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
