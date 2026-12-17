export default function SectionHeader({ index, title, copy }) {
  return (
    <div
      className={`mb-9 sm:mb-12 ${
        copy ? "grid gap-4 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:items-end lg:gap-12" : ""
      }`}
    >
      <div>
        <p className="nb-mono mb-2.5 uppercase tracking-[0.08em] text-[var(--accent)]">
          {index}
        </p>
        <h2 className="text-[length:var(--text-h2)] leading-[1.12] tracking-[-0.022em]">
          {title}
        </h2>
      </div>
      {copy ? (
        <p className="max-w-[54ch] text-[1rem] leading-[1.62] text-[var(--text-secondary)] lg:justify-self-end">
          {copy}
        </p>
      ) : null}
    </div>
  );
}
