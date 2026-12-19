import { siteConfig } from "@/data/site";

/**
 * Direct contact details panel populated from siteConfig.
 */
export function ContactDetails() {
  return (
    <aside className="bg-forest-dark text-ivory border border-gold/30 p-6 sm:p-8 space-y-6 rounded-xs h-fit">
      <div className="space-y-2">
        <p className="text-xs uppercase tracking-[0.25em] text-gold font-medium">
          Direct Contact
        </p>
        <h2 className="font-serif text-2xl sm:text-3xl font-semibold">
          Speak with our team
        </h2>
        <div className="h-px w-14 bg-gold/60" />
      </div>

      <dl className="space-y-5 text-sm">
        <div>
          <dt className="text-xs uppercase tracking-[0.18em] text-gold mb-1">
            Phone
          </dt>
          <dd className="space-y-1.5">
            {siteConfig.contact.phones.map((phone) => (
              <div key={phone.href}>
                <a
                  href={phone.href}
                  className="min-h-11 inline-flex items-center text-base text-ivory hover:text-gold transition-colors"
                >
                  {phone.display}
                </a>
              </div>
            ))}
          </dd>
        </div>

        <div>
          <dt className="text-xs uppercase tracking-[0.18em] text-gold mb-1">
            Email
          </dt>
          <dd>
            <a
              href={siteConfig.contact.emailHref}
              className="min-h-11 inline-flex items-center text-base text-ivory hover:text-gold transition-colors break-all"
            >
              {siteConfig.contact.email}
            </a>
          </dd>
        </div>

        <div>
          <dt className="text-xs uppercase tracking-[0.18em] text-gold mb-1">
            Office Hours
          </dt>
          <dd className="text-ivory/85">{siteConfig.contact.hours}</dd>
        </div>



        <div>
          <dt className="text-xs uppercase tracking-[0.18em] text-gold mb-1">
            Areas Served ({siteConfig.location.city})
          </dt>
          <dd className="text-ivory/85 leading-relaxed">
            {siteConfig.location.serviceAreas.join(" · ")}
          </dd>
        </div>
      </dl>
    </aside>
  );
}
