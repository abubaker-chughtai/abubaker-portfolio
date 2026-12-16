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

        <div className="grid gap-5 md:grid-cols-2">
          {notes.map((note) => (
            <Reveal key={note.slug}>
              <article className="nb-card flex h-full flex-col justify-between rounded-md p-5 sm:p-6">
                <div>
                  <div className="nb-mono flex flex-wrap items-center justify-between gap-2 text-[var(--text-muted)]">
                    <span>
                      Note {note.index} · {note.relatedStudy.name}
                    </span>
                    <time dateTime={note.published}>{note.publishedLabel}</time>
                  </div>

                  <h3 className="mt-2.5 text-[1.25rem] font-medium leading-[1.3] text-[var(--text-ink)]">
                    <a
                      href={note.route}
                      onClick={(e) => handleNav(e, note.route)}
                      className="text-[var(--text-ink)] no-underline transition-colors hover:text-[var(--accent)]"
                    >
                      {note.title}
                    </a>
                  </h3>

                  <p className="mt-2.5 max-w-[60ch] text-[0.96875rem] leading-[1.6] text-[var(--text-secondary)]">
                    {note.description}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-hairline)] pt-4">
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
