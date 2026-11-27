import { profile } from "../data";
import Reveal from "./Reveal";

export default function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-6xl px-4 pb-10 pt-16 sm:px-6 sm:pt-24">
      <Reveal>
        <div className="rounded-[28px] bg-fg px-6 py-14 text-bg sm:px-12 sm:py-20">
          <p className="eyebrow !text-bg/60">04 · Contact</p>
          <h2 className="mt-6 max-w-3xl text-4xl font-medium leading-[1.05] tracking-[-0.03em] sm:text-6xl">
            Have an app to build? <span className="font-serif font-normal italic text-accent">Let&apos;s talk.</span>
          </h2>
          <a
            href={`mailto:${profile.email}`}
            className="mt-10 inline-block break-all border-b border-bg/30 pb-1 text-lg transition-colors hover:border-accent hover:text-accent sm:text-2xl"
          >
            {profile.email}
          </a>
          {profile.socials.length > 0 && (
          <div className="mt-10 flex flex-wrap gap-3">
            {profile.socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-bg/25 px-5 py-3 text-sm font-medium transition-colors hover:border-bg/60"
              >
                {s.label} ↗
              </a>
            ))}
          </div>
          )}
        </div>
      </Reveal>

      <footer className="mt-10 flex flex-col gap-2 text-sm text-faint sm:flex-row sm:justify-between">
        <p>© {new Date().getFullYear()} {profile.name}</p>
        <p>{profile.location} · Built with Next.js</p>
      </footer>
    </section>
  );
}
