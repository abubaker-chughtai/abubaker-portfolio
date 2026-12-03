import { skills } from "../data/skills.js";
import Reveal from "./Reveal.jsx";
import SectionHeader from "./SectionHeader.jsx";

export default function Skills() {
  return (
    <section id="skills" className="nb-section">
      <div className="nb-container">
        <Reveal>
          <SectionHeader
            index="04 — Stack & Capabilities"
            title="Tools I use in shipped systems."
            copy="Grouped by where they run in production—no arbitrary percentages or progress bars."
          />
        </Reveal>

        <div className="grid gap-5 sm:grid-cols-2">
          {skills.map((group) => (
            <Reveal key={group.id}>
              <article className="nb-surface h-full rounded-md p-5 sm:p-6">
                <h3 className="text-[1.15rem] font-medium text-[var(--text-ink)]">
                  {group.title}
                </h3>
                <p className="mt-1.5 text-[0.9375rem] leading-[1.55] text-[var(--text-secondary)]">
                  {group.evidence}
                </p>

                <ul
                  aria-label={group.title}
                  className="mt-4 flex list-none flex-wrap gap-2 p-0"
                >
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="nb-mono rounded border border-[var(--border-hairline)] bg-[var(--bg-paper)] px-2.5 py-1 text-[var(--text-ink)]"
                    >
                      {item}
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
