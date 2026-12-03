import { education, research } from "../data/experience.js";
import Reveal from "./Reveal.jsx";
import SectionHeader from "./SectionHeader.jsx";

export default function Education() {
  return (
    <section id="education" className="nb-section">
      <div className="nb-container">
        <Reveal>
          <SectionHeader
            index="05 — Education & Research"
            title="Academic foundation."
          />
        </Reveal>

        <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          <Reveal>
            <div className="nb-surface divide-y divide-[var(--border-hairline)] rounded-md">
              {education.map((item) => (
                <div
                  key={item.title}
                  className="flex flex-col justify-between gap-1 p-5 sm:flex-row sm:items-baseline sm:gap-4"
                >
                  <div>
                    <h3 className="text-[1.125rem] font-medium text-[var(--text-ink)]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-[0.9375rem] text-[var(--text-secondary)]">
                      {item.school}
                    </p>
                  </div>
                  <span className="nb-mono shrink-0 text-[var(--text-muted)]">
                    {item.detail}
                  </span>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal>
            <article className="nb-surface flex h-full flex-col justify-between rounded-md p-5">
              <div>
                <p className="nb-mono text-[var(--text-muted)]">Course Research Paper</p>
                <h3 className="mt-2 text-[1.125rem] font-medium text-[var(--text-ink)]">
                  {research.title}
                </h3>
                <p className="mt-2 text-[0.9375rem] leading-[1.58] text-[var(--text-secondary)]">
                  {research.note}
                </p>
              </div>
              <p className="nb-mono mt-4 border-t border-[var(--border-hairline)] pt-3 text-[var(--text-muted)]">
                {research.authors}
              </p>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
