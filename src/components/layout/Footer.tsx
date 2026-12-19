import Link from "next/link";
import { siteConfig } from "@/data/site";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/layout/Logo";

/**
 * Site footer displaying brand mark, quick navigation, Mysore service areas,
 * and contact details from siteConfig.
 */
export function Footer() {
  return (
    <footer className="bg-forest-dark text-ivory border-t border-gold/30 pt-14 pb-24 md:pb-12">
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-gold/20">
          <div className="md:col-span-5 space-y-4">
            <Logo />
            <p className="text-sm text-ivory/75 max-w-sm leading-relaxed">
              {siteConfig.tagline}
            </p>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h2 className="font-serif text-lg text-gold">Quick Links</h2>
            <ul className="space-y-0.5 text-sm">
              {siteConfig.navLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="min-h-11 inline-flex items-center text-ivory/80 hover:text-gold transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <h2 className="font-serif text-lg text-gold">Contact</h2>
            <ul className="space-y-0.5 text-sm text-ivory/80">
              {siteConfig.contact.phones.map((phone) => (
                <li key={phone.href}>
                  <a
                    href={phone.href}
                    className="min-h-11 inline-flex items-center hover:text-gold transition-colors"
                  >
                    {phone.display}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={siteConfig.contact.emailHref}
                  className="min-h-11 inline-flex items-center hover:text-gold transition-colors break-all"
                >
                  {siteConfig.contact.email}
                </a>
              </li>
              <li>{siteConfig.contact.hours}</li>
              <li className="pt-1 text-ivory/70">
                <span className="text-gold/90">Service Areas: </span>
                {siteConfig.location.serviceAreas.join(", ")} ({siteConfig.location.city})
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-ivory/60">
          <p>
            © {siteConfig.copyrightYear} {siteConfig.nameUpper}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <Link
              href="/privacy"
              className="min-h-11 inline-flex items-center hover:text-gold transition-colors"
            >
              Privacy Policy (Draft)
            </Link>
            <p>
              {siteConfig.location.city}, {siteConfig.location.state},{" "}
              {siteConfig.location.country}
            </p>
          </div>
        </div>
      </Container>
    </footer>
  );
}
