import { experience } from "../data/experience.js";
import Reveal from "./Reveal.jsx";
import SectionHeader from "./SectionHeader.jsx";

export default function Experience() {
  return (
    <section id="experience" className="nb-section">
      <div className="nb-container">
        <Reveal>
          <SectionHeader
            index="04 — Experience"
            title="Engineering, product leadership, and school operations."
          />
        </Reveal>

        <ol className="m-0 list-none divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)] p-0">
          {experience.map((job) => (
            <li key={`${job.role}-${job.company}`} className="py-5 sm:py-7">
              <Reveal>
                <div className="grid gap-3 md:grid-cols-[13.5rem_1fr] md:gap-8">
                  <div className="nb-mono tracking-[0.01em] text-[var(--text-muted)] md:pt-1">
                    {job.period}
                  </div>

                  <div>
                    <h3 className="text-[length:var(--text-h3)] font-medium text-[var(--text-ink)]">
                      {job.role}
                    </h3>
                    <p className="mt-1 text-[0.9375rem] font-medium text-[var(--text-secondary)]">
                      {job.company}
                    </p>

                    <ul className="mt-3.5 max-w-[65ch] space-y-2 pl-4 text-[1rem] leading-[1.6] text-[var(--text-secondary)]">
                      {job.bullets.map((bullet, idx) =>
                        typeof bullet === "string" ? (
                          <li key={bullet}>{bullet}</li>
                        ) : (
                          <li key={`${job.company}-linked-${idx}`}>
                            {bullet.prefix}
                            <a
                              href={bullet.linkHref}
                              target="_blank"
                              rel="noreferrer"
                              className="nb-link"
                            >
                              {bullet.linkText}
                            </a>
                            {bullet.suffix}
                          </li>
                        ),
                      )}
                    </ul>
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
