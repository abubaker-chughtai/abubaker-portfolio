import { ArrowLeft, ArrowRight } from "lucide-react";
import Contact from "../components/Contact.jsx";
import { notes } from "../data/notes.js";
import { useRouter } from "../utils/router.js";

export default function NotesPage() {
  const { navigate } = useRouter();

  const handleNav = (e, route) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    navigate(route);
  };

  return (
    <div className="nb-page-enter">
      <section className="py-8 sm:py-12">
        <div className="nb-container">
          <a
            href="/"
            onClick={(e) => handleNav(e, "/")}
            className="nb-link inline-flex min-h-[2.75rem] items-center gap-2 text-[0.9375rem]"
          >
            <ArrowLeft size={16} aria-hidden="true" />
            <span>Back to home</span>
          </a>

          <p className="nb-mono mt-4 text-[var(--accent)]">Engineering Notes · Index</p>
          <h1 className="mt-2 max-w-[24ch] text-[length:var(--text-h1)] leading-[1.08] tracking-[-0.024em]">
            How I build and test software people depend on.
          </h1>
          <p className="mt-4 max-w-[64ch] text-[length:var(--text-lead)] leading-[1.58] text-[var(--text-secondary)]">
            Technical notes on formula integrity across BuildCalcs and multi-school database isolation in SchoolOS AI.
          </p>

          <div className="mt-10 grid border-y border-[var(--border-neutral)] divide-y divide-[var(--border-hairline)] md:grid-cols-2 md:divide-x md:divide-y-0">
            {notes.map((note, idx) => (
              <article
                key={note.slug}
                className={`flex flex-col justify-between py-7 md:py-9 ${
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

                  <h2 className="mt-3 text-[length:var(--text-h3)] leading-[1.24] tracking-[-0.015em]">
                    <a
                      href={note.route}
                      onClick={(e) => handleNav(e, note.route)}
                      className="text-[var(--text-ink)] no-underline transition-colors hover:text-[var(--link-accent)]"
                    >
                      {note.title}
                    </a>
                  </h2>

                  <p className="mt-3 max-w-[60ch] text-[1rem] leading-[1.64] text-[var(--text-secondary)]">
                    {note.description}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-hairline)] pt-4">
                  <a
                    href={note.route}
                    onClick={(e) => handleNav(e, note.route)}
                    className="nb-btn-primary !text-[0.9375rem]"
                  >
                    <span>Read note</span>
                    <ArrowRight size={16} className="nb-arrow-shift" aria-hidden="true" />
                  </a>

                  <a
                    href={note.relatedStudy.route}
                    onClick={(e) => handleNav(e, note.relatedStudy.route)}
                    className="nb-link inline-flex min-h-[2.75rem] items-center text-[0.9375rem]"
                  >
                    {note.relatedStudy.name} case study
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <Contact sectionIndex="Contact" />
    </div>
  );
}
