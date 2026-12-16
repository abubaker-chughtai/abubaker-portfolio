import { skills } from "../data/skills.js";
import Reveal from "./Reveal.jsx";
import SectionHeader from "./SectionHeader.jsx";

export default function Skills() {
  return (
    <section id="skills" className="nb-section">
      <div className="nb-container">
        <Reveal>
          <SectionHeader
            index="05 — Stack & Capabilities"
            title="Technical stack and product capabilities."
            copy="Grouped by where they are used across live products, SaaS architecture, and ERP workflows—no arbitrary percentages or progress bars."
          />
        </Reveal>

        <div className="grid gap-5 sm:grid-cols-2">
          {skills.map((group) => (
            <Reveal key={group.id}>
              <article className="nb-card h-full rounded-md p-5 sm:p-6">
                <h3 className="text-[1.125rem] font-medium tracking-[-0.01em] text-[var(--text-ink)]">
                  {group.title}
                </h3>
                <p className="mt-1.5 text-[0.9375rem] leading-[1.55] text-[var(--text-secondary)]">
                  {group.evidence}
                </p>

                <ul
                  aria-label={group.title}
                  className="mt-4 flex list-none flex-wrap items-center gap-x-2 gap-y-1.5 border-t border-[var(--border-hairline)] p-0 pt-3.5 text-[0.9375rem] leading-[1.6] text-[var(--text-ink)]"
                >
                  {group.items.map((item, idx) => (
                    <li key={item} className="inline-flex items-center gap-2">
                      {idx > 0 ? (
                        <span className="text-[var(--text-muted)]" aria-hidden="true">
                          ·
                        </span>
                      ) : null}
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
