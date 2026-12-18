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
            <p className="text-xs uppercase tracking-[0.2em] text-gold">
              {siteConfig.positioning} · Local Roots in {siteConfig.location.city}
            </p>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h2 className="font-serif text-lg text-gold">Quick Links</h2>
            <ul className="space-y-2 text-sm">
              {siteConfig.navLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-ivory/80 hover:text-gold transition-colors inline-block py-0.5"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <h2 className="font-serif text-lg text-gold">Contact</h2>
            <ul className="space-y-2 text-sm text-ivory/80">
              {siteConfig.contact.phones.map((phone) => (
                <li key={phone.href}>
                  <a
                    href={phone.href}
                    className="hover:text-gold transition-colors"
                  >
                    {phone.display}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={siteConfig.contact.emailHref}
                  className="hover:text-gold transition-colors break-all"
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
          <p>
            {siteConfig.location.city}, {siteConfig.location.state},{" "}
            {siteConfig.location.country}
          </p>
        </div>
      </Container>
    </footer>
  );
}
