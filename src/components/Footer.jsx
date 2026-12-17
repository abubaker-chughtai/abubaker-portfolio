import { profile } from "../data/profile.js";

const FOOTER_LINKS = [
  { label: "Email", href: `mailto:${profile.email}`, external: false },
  { label: "LinkedIn", href: profile.linkedin, external: true },
  { label: "GitHub", href: profile.github, external: true },
  { label: "npm", href: "https://www.npmjs.com/package/buildcalcs", external: true },
  { label: "Resume", href: "/resume.html", external: false },
];

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="border-t border-[var(--border-neutral)] py-9">
      <div className="nb-container flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <nav aria-label="Footer links" className="flex flex-wrap items-center gap-x-6 gap-y-2">
          {FOOTER_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={link.external ? "_blank" : undefined}
              rel={link.external ? "noreferrer" : undefined}
              className="nb-link inline-flex min-h-[2.75rem] items-center text-[0.9375rem]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <p className="nb-mono text-[var(--text-muted)]">
          © {CURRENT_YEAR} {profile.name} · Lahore, Pakistan
        </p>
      </div>
    </footer>
  );
}
