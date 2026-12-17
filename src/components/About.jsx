import { metrics } from "../data/metrics.js";
import Reveal from "./Reveal.jsx";
import SectionHeader from "./SectionHeader.jsx";

const bc = metrics.buildcalcs;

const NOW_ITEMS = [
  `Maintaining BuildCalcs (${bc.calculators} free calculators and ${bc.guides} guides at buildcalcs.app) and the standalone buildcalcs npm package.`,
  "Leading technical architecture, PostgreSQL RLS safeguards, and pilot readiness for SchoolOS AI in Lahore.",
  "Leading product for SkyBizz Desktop (commercial Windows ERP in use with multiple businesses) and SkyBizz Cloud (in active development).",
  "Completing BS Software Engineering at the University of Management and Technology (UMT), Lahore.",
];

export default function About() {
  return (
    <section id="about" className="nb-section">
      <div className="nb-container">
        <Reveal>
          <SectionHeader
            index="03 — About"
            title="Shaped by real school offices and customer desks."
          />
        </Reveal>

        <div className="grid gap-10 lg:grid-cols-[1.3fr_0.7fr] lg:items-start lg:gap-14">
          <Reveal>
            <div className="max-w-[63ch] space-y-5 text-[1rem] leading-[1.7] text-[var(--text-secondary)]">
              <p className="font-editorial text-[1.15rem] leading-[1.58] text-[var(--text-ink)] sm:text-[1.25rem]">
                I’m a full-stack engineer and product builder in Lahore focused on reliable software for real-world workflows. I built BuildCalcs ({bc.calculators} free DIY material calculators and {bc.guides} guides for US homeowners), co-founded SchoolOS AI where I lead technical architecture, testing, and deployment ahead of its first school pilot, and co-founded SkyBizz Technologies with{" "}
                <a
                  href="https://aazibshahbaz.me"
                  target="_blank"
                  rel="noreferrer"
                  className="nb-link"
                >
                  Muhammad Aazib Shahbaz
                </a>
                , where I lead product across SkyBizz Desktop and SkyBizz Cloud. Alongside this work, I am completing a BS in Software Engineering at UMT Lahore.
              </p>
              <p>
                Before writing multi-tenant schemas or designing ERP workflows, I spent years inside real operations—coordinating BISE Lahore affiliations and 9th/10th grade admissions across four partner schools, managing academy accounts at Unique Science Academy, and supporting customers for Pakistan LawBot.
              </p>
              <p>
                Sitting beside school accountants, trading counter staff, and support callers taught me a practical habit: software succeeds when staff can rely on the workflow and the numbers on screen without guesswork. That is why I prioritize clear domain terminology, PostgreSQL data integrity, automated tests, and fast load times.
              </p>
            </div>
          </Reveal>

          <Reveal>
            <aside
              aria-labelledby="now-heading"
              className="rounded-[4px] border border-[var(--border-hairline)] border-t-2 border-t-[var(--accent)] bg-[var(--bg-surface)] p-6"
            >
              <div className="flex items-center justify-between border-b border-[var(--border-hairline)] pb-3">
                <h3 id="now-heading" className="font-editorial text-[1.35rem] font-medium">
                  Now
                </h3>
                <span className="nb-mono text-[var(--text-muted)]">Lahore · 2026</span>
              </div>

              <ul className="mt-4 list-none space-y-3.5 p-0 text-[0.9375rem] leading-[1.58] text-[var(--text-secondary)]">
                {NOW_ITEMS.map((item) => (
                  <li key={item} className="flex gap-2.5">
                    <span
                      className="mt-2 inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </aside>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
