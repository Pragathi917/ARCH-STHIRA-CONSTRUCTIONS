"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/data/site";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Logo } from "@/components/layout/Logo";
import { MobileNav } from "@/components/layout/MobileNav";

/**
 * Sticky site header: transparent over the home hero, transitioning to solid
 * forest green with a thin gold bottom border on scroll or inner routes.
 */
export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isTransparent = pathname === "/" && !scrolled;
  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-colors duration-200 ${
        isTransparent
          ? "bg-transparent border-b border-transparent"
          : "bg-forest-dark/95 backdrop-blur-sm border-b border-gold/30"
      }`}
    >
      <Container className="flex h-16 sm:h-20 items-center justify-between gap-4">
        <Logo />

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7"
        >
          {siteConfig.navLinks.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`min-h-11 inline-flex items-center text-sm tracking-wide transition-colors py-1 border-b focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold ${
                  active
                    ? "text-gold border-gold"
                    : "text-ivory/85 border-transparent hover:text-gold"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <Button href="/contact" variant="gold">
            Get a Quote
          </Button>
        </nav>

        <MobileNav />
      </Container>
    </header>
  );
}
