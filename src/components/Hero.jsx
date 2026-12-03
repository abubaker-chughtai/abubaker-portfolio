import { ArrowDownRight, Download, Mail } from "lucide-react";
import { profile } from "../data/profile.js";
import { useRouter } from "../utils/router.js";

const PROOF_CHIPS = [
  "2 live products",
  "30 calculators",
  "Co-founder of 2 companies",
];

export default function Hero() {
  const { navigate } = useRouter();

  const handleJump = (e, hash) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    navigate(`/${hash}`);
  };

  return (
    <section id="top" className="py-7 sm:py-12 lg:py-14">
      <div className="nb-container">
        <div className="grid items-center gap-8 lg:grid-cols-[1.35fr_0.65fr] lg:gap-12">
          <div className="min-w-0">
            {/* Status line + compact mobile portrait */}
            <div className="flex items-center justify-between gap-3">
              <p className="inline-flex items-center gap-2.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 py-1.5 text-[0.875rem] text-[var(--text-secondary)]">
                <span
                  className="inline-block h-2 w-2 shrink-0 rounded-full bg-[var(--accent)]"
                  aria-hidden="true"
                />
                <span>Available for internships and freelance work</span>
              </p>

              <img
                src={profile.photoUrl}
                alt={`${profile.name}, full-stack developer in Lahore`}
                width="1024"
                height="1024"
                fetchPriority="high"
                decoding="async"
                className="h-12 w-12 shrink-0 rounded-full border border-[var(--border-strong)] object-cover object-[center_12%] lg:hidden"
              />
            </div>

            {/* Name & Value Proposition */}
            <h1 className="mt-4 text-[length:var(--text-hero)] leading-[1.03] tracking-[-0.028em] sm:mt-5">
              {profile.name}
            </h1>

            <p className="mt-3 max-w-[54ch] text-[length:var(--text-lead)] font-medium leading-[1.45] text-[var(--text-ink)] sm:mt-4">
              Full-stack developer building{" "}
              <a
                href="/work/schoolos-ai/"
                onClick={(e) => {
                  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                  e.preventDefault();
                  navigate("/work/schoolos-ai/");
                }}
                className="nb-link"
              >
                SchoolOS AI
              </a>{" "}
              and{" "}
              <a
                href="/work/buildcalcs/"
                onClick={(e) => {
                  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                  e.preventDefault();
                  navigate("/work/buildcalcs/");
                }}
                className="nb-link"
              >
                BuildCalcs
              </a>
              .
            </p>

            <p className="mt-2.5 max-w-[58ch] text-[1rem] leading-[1.58] text-[var(--text-secondary)]">
              BS Software Engineering student at UMT Lahore shipping tested web applications with Next.js, TypeScript, Supabase, and PostgreSQL.
            </p>

            {/* Proof chips */}
            <ul
              aria-label="Key milestones"
              className="mt-4 flex list-none flex-wrap gap-2 p-0 sm:mt-5"
            >
              {PROOF_CHIPS.map((chip) => (
                <li
                  key={chip}
                  className="nb-mono rounded border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2.5 py-1 text-[var(--text-secondary)]"
                >
                  {chip}
                </li>
              ))}
            </ul>

            {/* Primary & Secondary Actions + Resume download */}
            <div className="mt-5 flex flex-wrap items-center gap-3 sm:mt-7">
              <a
                href="#work"
                onClick={(e) => handleJump(e, "#work")}
                className="nb-btn-primary"
              >
                <span>See my work</span>
                <ArrowDownRight size={17} aria-hidden="true" />
              </a>

              <a
                href="#contact"
                onClick={(e) => handleJump(e, "#contact")}
                className="nb-btn-secondary"
              >
                <Mail size={16} aria-hidden="true" />
                <span>Contact me</span>
              </a>

              <a
                href={profile.resumeUrl}
                download="Abubaker-Chughtai-Resume.pdf"
                className="nb-link inline-flex min-h-[2.75rem] items-center gap-1.5 px-2 text-[0.9375rem]"
              >
                <Download size={15} aria-hidden="true" />
                <span>Download resume</span>
              </a>
            </div>
          </div>

          {/* Editorial Portrait Card (Desktop) */}
          <figure className="m-0 hidden justify-self-end lg:block">
            <div className="nb-surface w-[16.5rem] rounded-md p-2.5 xl:w-[17.5rem]">
              <img
                src={profile.photoUrl}
                alt={`Portrait of ${profile.name}`}
                width="1024"
                height="1024"
                fetchPriority="high"
                decoding="async"
                className="aspect-[4/4.6] w-full rounded-sm object-cover object-[center_12%]"
              />
              <figcaption className="nb-mono mt-2.5 flex items-center justify-between border-t border-[var(--border-hairline)] pt-2 text-[var(--text-muted)]">
                <span>Lahore, PK</span>
                <span>BSSE · UMT</span>
              </figcaption>
            </div>
          </figure>
        </div>
      </div>
    </section>
  );
}
