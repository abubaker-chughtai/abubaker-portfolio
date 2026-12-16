export default function SectionHeader({ index, title, copy }) {
  return (
    <div className="mb-7 sm:mb-9">
      <p className="nb-mono mb-2 tracking-[0.04em] text-[var(--accent)]">
        {index}
      </p>
      <h2 className="text-[length:var(--text-h2)] leading-[1.14] tracking-[-0.02em]">
        {title}
      </h2>
      {copy ? (
        <p className="mt-3 max-w-[60ch] text-[1rem] leading-[1.6] text-[var(--text-secondary)]">
          {copy}
        </p>
      ) : null}
    </div>
  );
}
