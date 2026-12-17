import { ArrowLeft, ArrowRight } from "lucide-react";
import Contact from "../components/Contact.jsx";
import { notes, notesBySlug } from "../data/notes.js";
import { useRouter } from "../utils/router.js";

export default function NoteArticlePage({ slug }) {
  const { navigate } = useRouter();
  const note = notesBySlug[slug] || notes[0];
  const otherNote = notes.find((n) => n.slug !== note.slug) || notes[0];

  const handleNav = (e, route) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    navigate(route);
  };

  return (
    <div className="nb-page-enter">
      <article className="py-8 sm:py-12">
        <div className="nb-container">
          <a
            href="/notes/"
            onClick={(e) => handleNav(e, "/notes/")}
            className="nb-link inline-flex min-h-[2.75rem] items-center gap-2 text-[0.9375rem]"
          >
            <ArrowLeft size={16} aria-hidden="true" />
            <span>Back to notes</span>
          </a>

          <header className="mt-4 border-b border-[var(--border-hairline)] pb-8">
            <div className="nb-mono flex flex-wrap items-center gap-x-4 gap-y-1 text-[var(--accent)]">
              <span>Engineering Note {note.index}</span>
              <span aria-hidden="true">·</span>
              <time dateTime={note.published} className="text-[var(--text-muted)]">
                {note.publishedLabel}
              </time>
              <span aria-hidden="true">·</span>
              <span className="text-[var(--text-muted)]">{note.readTime}</span>
            </div>

            <h1 className="mt-2 max-w-[26ch] text-[length:var(--text-h1)] leading-[1.08] tracking-[-0.024em]">
              {note.title}
            </h1>

            <p className="mt-4 max-w-[64ch] text-[length:var(--text-lead)] leading-[1.58] text-[var(--text-secondary)]">
              {note.description}
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-4">
              <a
                href={note.relatedStudy.route}
                onClick={(e) => handleNav(e, note.relatedStudy.route)}
                className="nb-btn-secondary !text-[0.9375rem]"
              >
                <span>{note.relatedStudy.label}</span>
                <ArrowRight size={15} aria-hidden="true" />
              </a>
            </div>
          </header>

          <div className="mt-9 max-w-[65ch] space-y-9">
            <div className="space-y-4 text-[1.0625rem] leading-[1.7] text-[var(--text-ink)]">
              {note.intro.map((para) => (
                <p key={para}>{para}</p>
              ))}
            </div>

            {note.sections.map((section) => (
              <section
                key={section.heading}
                className="border-t border-[var(--border-hairline)] pt-7"
              >
                <h2 className="text-[length:var(--text-h2)] leading-[1.18] tracking-[-0.02em] text-[var(--text-ink)]">
                  {section.heading}
                </h2>
                <div className="mt-3.5 space-y-4 text-[1rem] leading-[1.7] text-[var(--text-secondary)]">
                  {section.paragraphs.map((para) => (
                    <p key={para}>{para}</p>
                  ))}
                </div>
              </section>
            ))}

            <footer className="border-t border-[var(--border-hairline)] pt-8">
              <div className="flex flex-col justify-between gap-4 rounded-[4px] border border-[var(--border-neutral)] bg-[var(--bg-surface)] p-5 sm:flex-row sm:items-center sm:p-6">
                <div>
                  <p className="nb-mono text-[var(--text-muted)]">Related case study</p>
                  <p className="mt-1 font-editorial text-[1.2rem] text-[var(--text-ink)]">
                    {note.relatedStudy.name}
                  </p>
                </div>
                <a
                  href={note.relatedStudy.route}
                  onClick={(e) => handleNav(e, note.relatedStudy.route)}
                  className="nb-btn-secondary shrink-0"
                >
                  <span>{note.relatedStudy.label}</span>
                  <ArrowRight size={16} className="nb-arrow-shift" aria-hidden="true" />
                </a>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <a
                  href="/notes/"
                  onClick={(e) => handleNav(e, "/notes/")}
                  className="nb-link inline-flex min-h-[2.75rem] items-center gap-1.5 text-[0.9375rem]"
                >
                  <ArrowLeft size={15} aria-hidden="true" />
                  <span>Back to notes</span>
                </a>

                <a
                  href={otherNote.route}
                  onClick={(e) => handleNav(e, otherNote.route)}
                  className="nb-link inline-flex min-h-[2.75rem] items-center gap-1.5 text-[0.9375rem]"
                >
                  <span>Next: {otherNote.title}</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </a>
              </div>
            </footer>
          </div>
        </div>
      </article>

      <Contact key={note.relatedStudy.name} defaultTopic={note.relatedStudy.name} sectionIndex="Contact" />
    </div>
  );
}
