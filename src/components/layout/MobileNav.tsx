"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/data/site";
import { Button } from "@/components/ui/Button";
import { Logo } from "@/components/layout/Logo";

/**
 * Full-screen mobile navigation drawer rendered via React portal into document.body
 * so ancestor backdrop-filter/sticky rules in Header cannot trap fixed positioning.
 */
export function MobileNav() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const portalWrapperRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const wasOpenRef = useRef(false);

  useEffect(() => {
    if (!open) {
      if (wasOpenRef.current) {
        triggerRef.current?.focus();
      }
      wasOpenRef.current = false;
      return;
    }

    wasOpenRef.current = true;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    // Mark the rest of the page inert while the drawer is open
    const previousInertStates = new Map<HTMLElement, boolean>();
    for (const child of Array.from(document.body.children)) {
      if (
        child instanceof HTMLElement &&
        child !== portalWrapperRef.current
      ) {
        previousInertStates.set(child, child.inert);
        child.inert = true;
      }
    }

    closeRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        return;
      }

      if (event.key !== "Tab" || !dialogRef.current) return;

      const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );
      if (focusables.length === 0) return;

      const first = focusables[0];
      const last = focusables[focusables.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      previousInertStates.forEach((wasInert, el) => {
        el.inert = wasInert;
      });
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <div className="md:hidden">
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Open navigation menu"
        aria-expanded={open}
        aria-controls="mobile-nav-dialog"
        className="inline-flex items-center justify-center min-h-11 min-w-11 text-ivory hover:text-gold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold cursor-pointer"
      >
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          aria-hidden="true"
        >
          <path d="M4 7h16M4 12h16M4 17h16" />
        </svg>
      </button>

      {open &&
        typeof document !== "undefined" &&
        createPortal(
          <div ref={portalWrapperRef}>
            <div
              id="mobile-nav-dialog"
              ref={dialogRef}
              role="dialog"
              aria-modal="true"
              aria-label="Site navigation"
              className="mobile-drawer-enter fixed inset-0 z-[70] h-dvh w-full overflow-y-auto bg-forest-dark blueprint-grid text-ivory flex flex-col justify-between px-6 pt-[max(1.25rem,env(safe-area-inset-top))] pb-[max(1.5rem,env(safe-area-inset-bottom))]"
            >
              <div className="flex items-center justify-between border-b border-gold/25 pb-4 shrink-0">
                <div onClick={() => setOpen(false)}>
                  <Logo />
                </div>
                <button
                  ref={closeRef}
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close navigation menu"
                  className="inline-flex items-center justify-center min-h-11 min-w-11 text-ivory hover:text-gold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold cursor-pointer"
                >
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    aria-hidden="true"
                  >
                    <path d="M6 6l12 12M18 6L6 18" />
                  </svg>
                </button>
              </div>

              <div className="my-auto py-6 space-y-6">
                <nav
                  aria-label="Mobile navigation"
                  className="flex flex-col divide-y divide-gold/20 border-y border-gold/20"
                >
                  {siteConfig.navLinks.map((item) => {
                    const active = isActive(item.href);
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setOpen(false)}
                        aria-current={active ? "page" : undefined}
                        className={`font-serif text-3xl py-4 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold ${
                          active
                            ? "text-gold font-medium"
                            : "text-ivory hover:text-gold-light"
                        }`}
                      >
                        {item.label}
                      </Link>
                    );
                  })}
                </nav>

                <Button
                  href="/contact"
                  variant="gold"
                  className="w-full"
                  onClick={() => setOpen(false)}
                >
                  Get a Quote
                </Button>
              </div>

              <div className="border-t border-gold/25 pt-4 space-y-2 shrink-0">
                <div className="flex flex-wrap gap-x-4 gap-y-1">
                  {siteConfig.contact.phones.map((phone) => (
                    <a
                      key={phone.href}
                      href={phone.href}
                      onClick={() => setOpen(false)}
                      className="min-h-11 inline-flex items-center text-xs text-ivory/85 hover:text-gold transition-colors"
                    >
                      {phone.display}
                    </a>
                  ))}
                </div>
                <a
                  href={siteConfig.contact.emailHref}
                  onClick={() => setOpen(false)}
                  className="min-h-11 inline-flex items-center text-xs text-gold hover:text-gold-light transition-colors break-all"
                >
                  {siteConfig.contact.email}
                </a>
              </div>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}
