"use client";

import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { siteConfig } from "@/data/site";

interface CallMenuProps {
  buttonClassName?: string;
}

/**
 * Accessible "Call" menu button opening a compact list of tap-to-call numbers:
 * bottom sheet on mobile (portaled to escape backdrop-filter parents) and
 * popover on desktop.
 */
export function CallMenu({ buttonClassName = "text-ivory" }: CallMenuProps) {
  const [open, setOpen] = useState(false);
  const menuId = useId();
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };

    const handlePointerDown = (event: MouseEvent) => {
      const target = event.target as Node | null;
      if (!target) return;
      if (
        containerRef.current?.contains(target) ||
        sheetRef.current?.contains(target)
      ) {
        return;
      }
      setOpen(false);
    };

    window.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handlePointerDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handlePointerDown);
    };
  }, [open]);

  const phoneLinks = siteConfig.contact.phones.map((phone) => (
    <a
      key={phone.href}
      href={phone.href}
      role="menuitem"
      onClick={() => setOpen(false)}
      className="min-h-11 px-3 py-2.5 flex items-center justify-between gap-3 text-sm text-ivory hover:bg-forest hover:text-gold transition-colors rounded-xs focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
    >
      <span>{phone.display}</span>
      <span className="text-[11px] uppercase tracking-[0.16em] text-gold">
        Call
      </span>
    </a>
  ));

  return (
    <div ref={containerRef} className="relative inline-block">
      <button
        ref={triggerRef}
        type="button"
        aria-expanded={open}
        aria-haspopup="menu"
        aria-controls={menuId}
        onClick={() => setOpen((prev) => !prev)}
        className={`inline-flex items-center justify-center gap-2 min-h-11 px-5 py-2.5 text-sm tracking-wide rounded-xs transition-colors duration-200 bg-transparent border border-gold hover:bg-gold/10 font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold cursor-pointer ${buttonClassName}`}
      >
        Call
      </button>

      {/* Desktop popover */}
      {open && (
        <div
          id={menuId}
          role="menu"
          aria-label="Phone numbers"
          className="hidden md:block absolute bottom-full right-0 mb-2 w-64 bg-forest-dark text-ivory border border-gold/40 p-2 rounded-xs shadow-xl z-50"
        >
          <p className="px-3 py-1.5 text-[11px] uppercase tracking-[0.2em] text-gold border-b border-gold/20 mb-1">
            Select a number
          </p>
          <div className="flex flex-col">{phoneLinks}</div>
        </div>
      )}

      {/* Mobile bottom sheet (portaled to document.body so fixed positioning is never clipped) */}
      {open &&
        typeof document !== "undefined" &&
        createPortal(
          <div className="md:hidden">
            <div
              aria-hidden="true"
              onClick={() => setOpen(false)}
              className="fixed inset-0 z-[55] bg-black/60"
            />
            <div
              ref={sheetRef}
              id={`${menuId}-mobile`}
              role="menu"
              aria-label="Phone numbers"
              className="fixed inset-x-0 bottom-0 z-[60] bg-forest-dark text-ivory border-t border-gold/40 px-5 pt-4 pb-[max(1.25rem,env(safe-area-inset-bottom))] space-y-2 shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-gold/25 pb-2.5">
                <p className="text-xs uppercase tracking-[0.2em] text-gold font-medium">
                  Call Arch Sthira
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    triggerRef.current?.focus();
                  }}
                  aria-label="Close phone list"
                  className="min-h-11 min-w-11 inline-flex items-center justify-center text-ivory/80 hover:text-gold cursor-pointer"
                >
                  ✕
                </button>
              </div>
              <div className="flex flex-col divide-y divide-gold/15">
                {phoneLinks}
              </div>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}
