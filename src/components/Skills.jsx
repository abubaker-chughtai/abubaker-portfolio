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
            copy="Grouped by where they are used across live products, SaaS architecture, and ERP workflows."
          />
        </Reveal>

        <div className="grid border-y border-[var(--border-neutral)] sm:grid-cols-2">
          {skills.map((group, idx) => {
            const borderClasses = [
              idx > 0 ? "border-t border-[var(--border-hairline)] sm:border-t-0" : "",
              idx >= 2 ? "sm:border-t sm:border-[var(--border-hairline)]" : "",
              idx % 2 === 1 ? "sm:border-l sm:border-[var(--border-hairline)]" : "",
            ]
              .filter(Boolean)
              .join(" ");

            return (
              <Reveal key={group.id} className={borderClasses}>
                <article
                  className={`h-full py-6 sm:py-8 ${
                    idx % 2 === 0 ? "sm:pr-8 lg:pr-10" : "sm:pl-8 lg:pl-10"
                  }`}
                >
                  <p className="nb-mono text-[var(--accent)]">
                    {String(idx + 1).padStart(2, "0")}
                  </p>
                  <h3 className="mt-1.5 text-[length:var(--text-h3)] font-medium tracking-[-0.01em] text-[var(--text-ink)]">
                    {group.title}
                  </h3>
                  <p className="mt-2 max-w-[54ch] text-[0.96875rem] leading-[1.58] text-[var(--text-secondary)]">
                    {group.evidence}
                  </p>

                  <ul
                    aria-label={group.title}
                    className="mt-4 flex list-none flex-wrap items-center gap-x-2.5 gap-y-1.5 border-t border-[var(--border-hairline)] p-0 pt-3.5 text-[0.9375rem] font-medium leading-[1.6] text-[var(--text-ink)]"
                  >
                    {group.items.map((item, itemIdx) => (
                      <li key={item} className="inline-flex items-center gap-2.5">
                        {itemIdx > 0 ? (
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
            );
          })}
        </div>
      </div>
    </section>
  );
}
