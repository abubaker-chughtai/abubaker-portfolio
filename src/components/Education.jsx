import { education, research } from "../data/experience.js";
import Reveal from "./Reveal.jsx";
import SectionHeader from "./SectionHeader.jsx";

export default function Education() {
  return (
    <section id="education" className="nb-section">
      <div className="nb-container">
        <Reveal>
          <SectionHeader
            index="06 — Education & Research"
            title="Academic foundation."
          />
        </Reveal>

        <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-start lg:gap-14">
          <Reveal>
            <div className="divide-y divide-[var(--border-hairline)] border-y border-[var(--border-neutral)]">
              {education.map((item) => (
                <div
                  key={item.title}
                  className="flex flex-col justify-between gap-1.5 py-5 sm:flex-row sm:items-baseline sm:gap-6 sm:py-6"
                >
                  <div>
                    <h3 className="text-[1.2rem] font-medium text-[var(--text-ink)]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-[0.96875rem] text-[var(--text-secondary)]">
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
            <article className="border-l-2 border-l-[var(--accent)] pl-6">
              <p className="nb-mono text-[var(--accent)]">Course Research Paper</p>
              <h3 className="mt-2 text-[1.25rem] font-medium leading-[1.3] text-[var(--text-ink)]">
                {research.title}
              </h3>
              <p className="mt-2.5 text-[0.96875rem] leading-[1.6] text-[var(--text-secondary)]">
                {research.note}
              </p>
              <p className="nb-mono mt-4 text-[var(--text-muted)]">
                {research.authors}
              </p>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
