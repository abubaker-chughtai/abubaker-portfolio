import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  FileText,
  FolderOpen,
  Hash,
  Moon,
  Search,
  Sun,
  X,
} from "lucide-react";
import { profile } from "../data/profile.js";
import { useRouter } from "../utils/router.js";

export default function CommandMenu({ open, onClose, theme, onToggleTheme }) {
  const dialogRef = useRef(null);
  const inputRef = useRef(null);
  const { navigate } = useRouter();

  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [copiedNotice, setCopiedNotice] = useState("");

  const commands = useMemo(
    () => [
      {
        id: "cmd-work",
        group: "Section",
        label: "Jump to Selected Work",
        keywords: "projects portfolio work featured",
        Icon: Hash,
        action: () => {
          onClose();
          navigate("/#work");
        },
      },
      {
        id: "cmd-cs-buildcalcs",
        group: "Case Study",
        label: "Open Case Study: BuildCalcs",
        keywords: "buildcalcs calculators nextjs cloudflare vitest playwright",
        Icon: FolderOpen,
        action: () => {
          onClose();
          navigate("/work/buildcalcs/");
        },
      },
      {
        id: "cmd-cs-schoolos",
        group: "Case Study",
        label: "Open Case Study: SchoolOS AI",
        keywords: "schoolos ai school pakistan supabase postgresql rls",
        Icon: FolderOpen,
        action: () => {
          onClose();
          navigate("/work/schoolos-ai/");
        },
      },
      {
        id: "cmd-cs-skybizz",
        group: "Case Study",
        label: "Open Case Study: SkyBizz",
        keywords: "skybizz erp desktop cloud electron postgresql trading khata grn",
        Icon: FolderOpen,
        action: () => {
          onClose();
          navigate("/work/skybizz/");
        },
      },
      {
        id: "cmd-notes-index",
        group: "Notes",
        label: "Open Engineering Notes (/notes/)",
        keywords: "notes articles writing engineering blog",
        Icon: FolderOpen,
        action: () => {
          onClose();
          navigate("/notes/");
        },
      },
      {
        id: "cmd-note-buildcalcs",
        group: "Notes",
        label: "Note: How 1,100+ Tests Keep 48 Calculators Honest",
        keywords: "buildcalcs tests vitest formula audit diagrams note",
        Icon: FolderOpen,
        action: () => {
          onClose();
          navigate("/notes/how-tests-keep-48-calculators-honest/");
        },
      },
      {
        id: "cmd-note-schoolos",
        group: "Notes",
        label: "Note: Keeping Every School's Data Separate",
        keywords: "schoolos security rls supabase database multi-tenant note",
        Icon: FolderOpen,
        action: () => {
          onClose();
          navigate("/notes/keeping-every-schools-data-separate/");
        },
      },
      {
        id: "cmd-about",
        group: "Section",
        label: "Jump to About & Now",
        keywords: "about bio story now umt",
        Icon: Hash,
        action: () => {
          onClose();
          navigate("/#about");
        },
      },
      {
        id: "cmd-experience",
        group: "Section",
        label: "Jump to Experience",
        keywords: "experience timeline jobs skybizz schoolos",
        Icon: Hash,
        action: () => {
          onClose();
          navigate("/#experience");
        },
      },
      {
        id: "cmd-skills",
        group: "Section",
        label: "Jump to Skills",
        keywords: "skills stack typescript nextjs supabase",
        Icon: Hash,
        action: () => {
          onClose();
          navigate("/#skills");
        },
      },
      {
        id: "cmd-education",
        group: "Section",
        label: "Jump to Education & Research",
        keywords: "education research university umt crescent",
        Icon: Hash,
        action: () => {
          onClose();
          navigate("/#education");
        },
      },
      {
        id: "cmd-contact",
        group: "Section",
        label: "Jump to Contact Form",
        keywords: "contact message email hire freelance",
        Icon: Hash,
        action: () => {
          onClose();
          navigate("/#contact");
        },
      },
      {
        id: "cmd-copy-email",
        group: "Action",
        label: `Copy Email (${profile.email})`,
        keywords: "copy email address clipboard mail",
        Icon: copiedNotice ? Check : Copy,
        action: async () => {
          try {
            await navigator.clipboard?.writeText(profile.email);
            setCopiedNotice(`Copied ${profile.email} to clipboard.`);
            setTimeout(() => {
              setCopiedNotice("");
              onClose();
            }, 650);
          } catch {
            window.location.href = `mailto:${profile.email}`;
            onClose();
          }
        },
      },
      {
        id: "cmd-toggle-theme",
        group: "Action",
        label: theme === "dark" ? "Switch to Light Theme" : "Switch to Dark Theme",
        keywords: "theme toggle dark light mode color scheme",
        Icon: theme === "dark" ? Sun : Moon,
        action: () => {
          onToggleTheme();
          onClose();
        },
      },
      {
        id: "cmd-download-resume",
        group: "Resume",
        label: "Download Resume (PDF)",
        keywords: "resume cv pdf download",
        Icon: Download,
        action: () => {
          onClose();
          const a = document.createElement("a");
          a.href = profile.resumeUrl;
          a.download = "Abubaker-Chughtai-Resume.pdf";
          document.body.appendChild(a);
          a.click();
          a.remove();
        },
      },
      {
        id: "cmd-view-resume",
        group: "Resume",
        label: "Open Printable Resume Page",
        keywords: "resume html print view",
        Icon: FileText,
        action: () => {
          onClose();
          window.location.href = "/resume.html";
        },
      },
    ],
    [copiedNotice, navigate, onClose, onToggleTheme, theme],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands
      .filter(
        (item) =>
          item.label.toLowerCase().includes(q) ||
          item.group.toLowerCase().includes(q) ||
          item.keywords.includes(q),
      )
      .sort((a, b) => {
        const aLabel = a.label.toLowerCase().includes(q) ? 0 : 1;
        const bLabel = b.label.toLowerCase().includes(q) ? 0 : 1;
        return aLabel - bLabel;
      });
  }, [commands, query]);

  // Sync <dialog> open/close state with native top-layer showModal()
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open) {
      if (!dialog.open) {
        dialog.showModal();
      }
      requestAnimationFrame(() => {
        inputRef.current?.focus();
      });
    } else if (dialog.open) {
      dialog.close();
    }
  }, [open]);

  // Native dialog close listener & backdrop click fallback where closedby="any" is unsupported
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleNativeClose = () => {
      dialog.returnValue = "";
      setQuery("");
      setActiveIndex(0);
      setCopiedNotice("");
      onClose();
    };
    dialog.addEventListener("close", handleNativeClose);

    let cleanupBackdrop = null;
    if (typeof HTMLDialogElement !== "undefined" && !("closedBy" in HTMLDialogElement.prototype)) {
      const outside = (e) => {
        const r = dialog.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };
      let pressedOutside = false;
      const onDown = (e) => {
        pressedOutside = outside(e);
      };
      const onUp = (e) => {
        if (pressedOutside && outside(e)) dialog.close();
      };
      dialog.addEventListener("pointerdown", onDown);
      dialog.addEventListener("pointerup", onUp);
      cleanupBackdrop = () => {
        dialog.removeEventListener("pointerdown", onDown);
        dialog.removeEventListener("pointerup", onUp);
      };
    }

    return () => {
      dialog.removeEventListener("close", handleNativeClose);
      cleanupBackdrop?.();
    };
  }, [onClose]);

  const safeActiveIndex = filtered.length > 0 ? Math.min(activeIndex, filtered.length - 1) : -1;
  const activeItem = safeActiveIndex >= 0 ? filtered[safeActiveIndex] : null;

  const handleInputKeyDown = (e) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (filtered.length > 0) {
        setActiveIndex((prev) => (prev + 1) % filtered.length);
      }
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (filtered.length > 0) {
        setActiveIndex((prev) => (prev - 1 + filtered.length) % filtered.length);
      }
    } else if (e.key === "Home") {
      if (filtered.length > 0) {
        e.preventDefault();
        setActiveIndex(0);
      }
    } else if (e.key === "End") {
      if (filtered.length > 0) {
        e.preventDefault();
        setActiveIndex(filtered.length - 1);
      }
    } else if (e.key === "Enter") {
      if (activeItem) {
        e.preventDefault();
        activeItem.action();
      }
    }
  };

  return (
    <dialog
      ref={dialogRef}
      {...{ closedby: "any" }}
      aria-labelledby="cmdk-dialog-title"
      className="nb-dialog"
    >
      <div className="flex flex-col">
        <div className="flex items-center justify-between border-b border-[var(--border-hairline)] px-4 py-2.5">
          <h2 id="cmdk-dialog-title" className="nb-mono text-[0.875rem] font-medium text-[var(--text-muted)]">
            Command Menu
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="nb-icon-btn !px-2.5"
          >
            <X size={16} aria-hidden="true" />
            <span className="visually-hidden">Close command menu </span>
            <span className="nb-mono">Esc</span>
          </button>
        </div>

        <div className="flex items-center gap-3 border-b border-[var(--border-hairline)] px-4 py-2">
          <Search size={18} className="shrink-0 text-[var(--text-muted)]" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            role="combobox"
            aria-expanded="true"
            aria-controls="cmdk-listbox"
            aria-activedescendant={activeItem ? activeItem.id : undefined}
            aria-autocomplete="list"
            aria-label="Search sections, case studies, or actions"
            placeholder="Type a command or search..."
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            onKeyDown={handleInputKeyDown}
            className="min-h-[2.75rem] w-full border-0 bg-transparent text-[1rem] text-[var(--text-ink)] placeholder:text-[var(--text-muted)] focus:outline-none"
          />
        </div>

        <div aria-live="polite" className={copiedNotice ? "px-4 py-2 text-[0.875rem] font-medium text-[var(--accent)]" : "visually-hidden"}>
          {copiedNotice}
        </div>

        <ul
          id="cmdk-listbox"
          role="listbox"
          aria-label="Commands"
          className="m-0 max-h-[20rem] list-none overflow-y-auto p-2"
        >
          {filtered.length === 0 ? (
            <li
              role="option"
              aria-selected="false"
              aria-disabled="true"
              className="px-3 py-6 text-center text-[0.9375rem] text-[var(--text-muted)]"
            >
              No matching commands found.
            </li>
          ) : (
            filtered.map((item, index) => {
              const selected = index === safeActiveIndex;
              const Icon = item.Icon;
              return (
                <li
                  key={item.id}
                  id={item.id}
                  role="option"
                  aria-selected={selected}
                  onMouseEnter={() => setActiveIndex(index)}
                  onClick={() => item.action()}
                  className={`flex min-h-[2.875rem] cursor-pointer items-center justify-between gap-3 rounded-md px-3 py-2 text-[0.9375rem] transition-colors ${
                    selected
                      ? "bg-[var(--accent-tint)] text-[var(--text-ink)]"
                      : "text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)]"
                  }`}
                >
                  <span className="flex min-w-0 items-center gap-3">
                    <Icon
                      size={16}
                      className={selected ? "shrink-0 text-[var(--accent)]" : "shrink-0 text-[var(--text-muted)]"}
                      aria-hidden="true"
                    />
                    <span className="truncate font-medium text-[var(--text-ink)]">{item.label}</span>
                  </span>
                  <span className="nb-mono flex shrink-0 items-center gap-1.5 text-[var(--text-muted)]">
                    <span>{item.group}</span>
                    {selected ? <ArrowUpRight size={14} aria-hidden="true" /> : null}
                  </span>
                </li>
              );
            })
          )}
        </ul>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-hairline)] px-4 py-2.5 text-[0.875rem] text-[var(--text-muted)]">
          <span>Use arrow keys to navigate, Enter to run</span>
          <span className="nb-mono">Ctrl/Cmd + K</span>
        </div>
      </div>
    </dialog>
  );
}
