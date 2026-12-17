import { useEffect, useRef } from "react";
import { X } from "lucide-react";

/**
 * Accessible native modal dialog for inspecting product screenshots cleanly
 * without cropping or adding third-party UI libraries.
 */
export default function ImageLightbox({ shot, onClose }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (shot) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [shot]);

  const handleBackdropClick = (e) => {
    if (e.target === dialogRef.current) {
      dialogRef.current.close();
    }
  };

  return (
    <dialog
      ref={dialogRef}
      closedby="any"
      aria-labelledby="lightbox-caption"
      onClose={onClose}
      onClick={handleBackdropClick}
      className="nb-lightbox"
    >
      {shot ? (
        <div className="flex max-h-[92dvh] flex-col">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-hairline)] bg-[var(--bg-paper)] px-4 py-2.5 sm:px-5">
            <div className="flex min-w-0 flex-wrap items-center gap-2.5">
              <span className="nb-mono truncate font-medium text-[var(--text-ink)]">
                {shot.windowLabel || "Product screenshot"}
              </span>
              {shot.badge ? (
                <span className="nb-mono rounded-[4px] border border-[var(--border-neutral)] bg-[var(--bg-surface)] px-2 py-0.5 text-[var(--text-muted)]">
                  {shot.badge}
                </span>
              ) : null}
            </div>
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              className="nb-icon-btn gap-1.5 px-3 font-medium"
              autoFocus
            >
              <X size={16} aria-hidden="true" />
              <span>Close</span>
            </button>
          </div>

          <div className="overflow-auto bg-[var(--bg-stage)] p-3 sm:p-5">
            <picture className="block">
              <source srcSet={shot.avif} type="image/avif" />
              <img
                src={shot.webp}
                alt={shot.alt}
                width={shot.width}
                height={shot.height}
                className="mx-auto block h-auto max-h-[70dvh] w-auto max-w-full rounded border border-[var(--border-hairline)] bg-[var(--bg-surface)] object-contain"
              />
            </picture>
          </div>

          <div className="border-t border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-3 sm:px-5">
            <p id="lightbox-caption" className="nb-mono m-0 text-[var(--text-secondary)]">
              {shot.caption}
            </p>
          </div>
        </div>
      ) : null}
    </dialog>
  );
}
