import { ArrowRight } from "lucide-react";
import { notes } from "../data/notes.js";
import { useRouter } from "../utils/router.js";
import Reveal from "./Reveal.jsx";
import SectionHeader from "./SectionHeader.jsx";

export default function NotesPreview() {
  const { navigate } = useRouter();

  const handleNav = (e, route) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    navigate(route);
  };

  return (
    <section id="notes" className="nb-section">
      <div className="nb-container">
        <Reveal>
          <SectionHeader
            index="02 — Notes"
            title="Engineering notes"
            copy="Short write-ups on how BuildCalcs and SchoolOS AI are built, tested, and kept reliable."
          />
        </Reveal>

        <div className="grid border-y border-[var(--border-neutral)] divide-y divide-[var(--border-hairline)] md:grid-cols-2 md:divide-x md:divide-y-0">
          {notes.map((note, idx) => (
            <Reveal key={note.slug}>
              <article
                className={`flex h-full flex-col justify-between py-7 md:py-8 ${
                  idx === 0 ? "md:pr-9 lg:pr-12" : "md:pl-9 lg:pl-12"
                }`}
              >
                <div>
                  <div className="nb-mono flex flex-wrap items-center justify-between gap-2 text-[var(--text-muted)]">
                    <span className="text-[var(--accent)]">
                      Note {note.index} · {note.relatedStudy.name}
                    </span>
                    <time dateTime={note.published}>{note.publishedLabel}</time>
                  </div>

                  <h3 className="mt-3 text-[length:var(--text-h3)] font-medium leading-[1.24] text-[var(--text-ink)]">
                    <a
                      href={note.route}
                      onClick={(e) => handleNav(e, note.route)}
                      className="text-[var(--text-ink)] no-underline transition-colors hover:text-[var(--link-accent)]"
                    >
                      {note.title}
                    </a>
                  </h3>

                  <p className="mt-3 max-w-[58ch] text-[1rem] leading-[1.62] text-[var(--text-secondary)]">
                    {note.description}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 pt-1">
                  <a
                    href={note.route}
                    onClick={(e) => handleNav(e, note.route)}
                    className="nb-link inline-flex min-h-[2.75rem] items-center gap-1.5 text-[0.9375rem] font-medium"
                  >
                    <span>Read note</span>
                    <ArrowRight size={15} className="nb-arrow-shift" aria-hidden="true" />
                  </a>
                  <span className="nb-mono text-[var(--text-muted)]">{note.readTime}</span>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-6">
          <a
            href="/notes/"
            onClick={(e) => handleNav(e, "/notes/")}
            className="nb-link inline-flex min-h-[2.75rem] items-center gap-1.5 text-[0.9375rem]"
          >
            <span>All engineering notes</span>
            <ArrowRight size={15} className="nb-arrow-shift" aria-hidden="true" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
