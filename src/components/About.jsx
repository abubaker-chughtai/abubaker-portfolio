import Reveal from "./Reveal.jsx";
import SectionHeader from "./SectionHeader.jsx";

const NOW_ITEMS = [
  "Preparing the first private school pilot for SchoolOS AI in Lahore.",
  "Maintaining BuildCalcs (buildcalcs.app) and the open-source buildcalcs npm package.",
  "Building SkyBizz Cloud for shops, marts, distributors, and pharmacies alongside SkyBizz Desktop.",
  "Studying BS Software Engineering at the University of Management and Technology (UMT), Lahore.",
];

export default function About() {
  return (
    <section id="about" className="nb-section">
      <div className="nb-container">
        <Reveal>
          <SectionHeader
            index="02 — About"
            title="Shaped by real school offices and customer desks."
          />
        </Reveal>

        <div className="grid gap-8 lg:grid-cols-[1.25fr_0.75fr] lg:items-start lg:gap-12">
          <Reveal>
            <div className="max-w-[63ch] space-y-4 text-[1rem] leading-[1.68] text-[var(--text-secondary)]">
              <p className="text-[var(--text-ink)]">
                I’m a BS Software Engineering student at the University of Management and Technology (UMT) in Lahore and a full-stack developer focused on practical software people rely on every day. I co-founded SchoolOS AI, where I lead product and engineering, co-founded SkyBizz Technologies with Muhammad Aazib Shahbaz, and built BuildCalcs for US homeowners.
              </p>
              <p>
                Before writing multi-tenant schemas or material calculators, I spent years inside real operations—coordinating BISE Lahore affiliations and 9th/10th grade admissions across four partner schools, managing academy accounts at Unique Science Academy, and supporting customers for Pakistan LawBot.
              </p>
              <p>
                Sitting beside school accountants, principals, and support callers taught me a simple engineering habit: software only works when non-technical staff can trust the numbers on the screen without reading a manual. That is why I obsess over clear interfaces, PostgreSQL data integrity, automated tests, and fast load times.
              </p>
            </div>
          </Reveal>

          <Reveal>
            <aside aria-labelledby="now-heading" className="nb-surface rounded-md p-5 sm:p-6">
              <div className="flex items-center justify-between border-b border-[var(--border-hairline)] pb-3">
                <h3 id="now-heading" className="font-editorial text-[1.25rem] font-medium">
                  Now
                </h3>
                <span className="nb-mono text-[var(--text-muted)]">Lahore · 2026</span>
              </div>

              <ul className="mt-4 list-none space-y-3 p-0 text-[0.9375rem] leading-[1.55] text-[var(--text-secondary)]">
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
