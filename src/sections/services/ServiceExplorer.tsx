"use client";

import {
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent,
} from "react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { services, type ServiceItem } from "@/data/services";
import { ServiceIllustration } from "@/sections/services/ServiceIllustration";

function getServiceById(id: string): ServiceItem | undefined {
  return services.find((service) => service.id === id);
}

/**
 * Interactive Services explorer:
 * - Desktop (lg+): WAI-ARIA vertical tablist on the left + sticky 3D-tilt detail panel on the right
 * - Mobile (<lg): accessible single-open accordion with smooth CSS grid-rows transition
 * - Syncs with URL hash (#residential, etc.)
 */
export function ServiceExplorer() {
  const [activeId, setActiveId] = useState<string>(services[0].id);
  const [mobileOpenId, setMobileOpenId] = useState<string | null>(
    services[0].id
  );
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, px: 50, py: 50, active: false });

  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const canTiltRef = useRef(false);

  useEffect(() => {
    const syncFromHash = () => {
      const hashId = window.location.hash.replace(/^#/, "");
      if (hashId && getServiceById(hashId)) {
        setActiveId(hashId);
        setMobileOpenId(hashId);
      }
    };

    syncFromHash();
    window.addEventListener("hashchange", syncFromHash);
    return () => window.removeEventListener("hashchange", syncFromHash);
  }, []);

  useEffect(() => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
      return;
    }
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    canTiltRef.current = finePointer && !reducedMotion;
  }, []);

  const selectService = (id: string) => {
    setActiveId(id);
    setMobileOpenId(id);
    if (typeof window !== "undefined") {
      window.history.replaceState(null, "", `#${id}`);
    }
  };

  const handleTabKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    let nextIndex: number | null = null;
    if (event.key === "ArrowDown") {
      nextIndex = (index + 1) % services.length;
    } else if (event.key === "ArrowUp") {
      nextIndex = (index - 1 + services.length) % services.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = services.length - 1;
    }

    if (nextIndex !== null) {
      event.preventDefault();
      const target = services[nextIndex];
      selectService(target.id);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  const handlePanelPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!canTiltRef.current || event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    const nx = (event.clientX - rect.left) / rect.width;
    const ny = (event.clientY - rect.top) / rect.height;
    // Max 4deg rotation around center
    const ry = (nx - 0.5) * 8;
    const rx = (0.5 - ny) * 8;
    setTilt({
      rx,
      ry,
      px: nx * 100,
      py: ny * 100,
      active: true,
    });
  };

  const handlePanelPointerLeave = () => {
    if (!tilt.active) return;
    setTilt({ rx: 0, ry: 0, px: 50, py: 50, active: false });
  };

  const activeIndex = Math.max(
    0,
    services.findIndex((s) => s.id === activeId)
  );
  const activeService = services[activeIndex] ?? services[0];

  return (
    <section className="py-14 sm:py-20">
      <Container>
        {/* Desktop (lg+): two-column tablist + sticky detail panel */}
        <div className="hidden lg:grid lg:grid-cols-12 gap-10 items-start">
          <div
            role="tablist"
            aria-label="Services"
            aria-orientation="vertical"
            className="lg:col-span-5 flex flex-col divide-y divide-gold/25 border-y border-gold/25"
          >
            {services.map((service, index) => {
              const isActive = service.id === activeService.id;
              return (
                <button
                  key={service.id}
                  ref={(el) => {
                    tabRefs.current[index] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`service-tab-${service.id}`}
                  aria-selected={isActive}
                  aria-controls={`service-panel-${service.id}`}
                  tabIndex={isActive ? 0 : -1}
                  onClick={() => selectService(service.id)}
                  onKeyDown={(e) => handleTabKeyDown(e, index)}
                  className={`relative text-left py-6 pl-6 pr-4 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold ${
                    isActive
                      ? "bg-ivory-dark/65 text-forest"
                      : "bg-transparent text-charcoal hover:bg-ivory-dark/35"
                  }`}
                >
                  {/* Animated gold indicator bar */}
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 top-0 bottom-0 w-1 bg-gold transition-all duration-300 ${
                      isActive ? "opacity-100 scale-y-100" : "opacity-0 scale-y-0"
                    }`}
                  />

                  <div className="flex items-baseline justify-between gap-4">
                    <span className="font-serif text-2xl font-semibold">
                      {service.title}
                    </span>
                    <span
                      className={`font-serif text-base shrink-0 transition-colors ${
                        isActive ? "text-gold-dark font-semibold" : "text-charcoal-muted"
                      }`}
                    >
                      0{index + 1}
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm text-charcoal-muted leading-relaxed">
                    {service.shortSummary}
                  </p>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-7 lg:sticky lg:top-24">
            <div
              role="tabpanel"
              id={`service-panel-${activeService.id}`}
              aria-labelledby={`service-tab-${activeService.id}`}
              tabIndex={0}
              onPointerMove={handlePanelPointerMove}
              onPointerLeave={handlePanelPointerLeave}
              style={{
                transform: `perspective(1100px) rotateX(${tilt.rx.toFixed(
                  2
                )}deg) rotateY(${tilt.ry.toFixed(2)}deg)`,
                transition: tilt.active
                  ? "transform 80ms ease-out"
                  : "transform 350ms ease-out",
                transformStyle: "preserve-3d",
              }}
              className="relative border border-gold/35 bg-ivory p-8 xl:p-10 rounded-xs shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
            >
              {/* Soft pointer-following gold glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-xs transition-opacity duration-300"
                style={{
                  opacity: tilt.active ? 1 : 0,
                  background: `radial-gradient(420px circle at ${tilt.px}% ${tilt.py}%, rgba(201, 169, 110, 0.14), transparent 70%)`,
                }}
              />

              <div
                key={activeService.id}
                className="service-panel-enter relative space-y-6"
              >
                <div
                  style={{
                    transform: tilt.active
                      ? `translate3d(${(tilt.ry * 0.6).toFixed(1)}px, ${(
                          -tilt.rx * 0.6
                        ).toFixed(1)}px, 6px)`
                      : "none",
                    transition: "transform 120ms ease-out",
                  }}
                  className="space-y-4"
                >
                  <div className="flex items-baseline justify-between gap-4 border-b border-gold/25 pb-4">
                    <h2 className="font-serif text-3xl xl:text-4xl font-semibold text-forest">
                      {activeService.title}
                    </h2>
                    <span className="font-serif text-xl text-gold-dark shrink-0">
                      0{activeIndex + 1}
                    </span>
                  </div>

                  <p className="text-base text-charcoal-muted leading-relaxed">
                    {activeService.summary}
                  </p>
                </div>

                {/* Parallax illustration layer */}
                <div
                  style={{
                    transform: tilt.active
                      ? `translate3d(${(tilt.ry * 1.4).toFixed(1)}px, ${(
                          -tilt.rx * 1.4
                        ).toFixed(1)}px, 18px)`
                      : "none",
                    transition: "transform 120ms ease-out",
                  }}
                >
                  <ServiceIllustration serviceId={activeService.id} />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-end pt-2">
                  <div className="sm:col-span-7">
                    <h3 className="text-xs uppercase tracking-[0.2em] text-forest font-medium mb-3">
                      Scope &amp; Deliverables
                    </h3>
                    <ul className="space-y-2 text-sm text-charcoal">
                      {activeService.deliverables.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 shrink-0 bg-gold-dark"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="sm:col-span-5 flex sm:justify-end">
                    <Button
                      href={`/contact?service=${activeService.id}`}
                      variant="gold"
                    >
                      Request this service
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile (<lg): accessible single-open accordion */}
        <div className="lg:hidden divide-y divide-gold/30 border-y border-gold/30">
          {services.map((service, index) => {
            const isOpen = mobileOpenId === service.id;
            return (
              <div key={service.id} id={service.id} className="scroll-mt-20">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`mobile-panel-${service.id}`}
                  onClick={() => {
                    const next = isOpen ? null : service.id;
                    setMobileOpenId(next);
                    if (next) {
                      setActiveId(next);
                      window.history.replaceState(null, "", `#${next}`);
                    }
                  }}
                  className="w-full min-h-14 py-4 px-2 flex items-center justify-between gap-4 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                >
                  <div className="flex items-baseline gap-3">
                    <span className="font-serif text-base text-gold-dark">
                      0{index + 1}
                    </span>
                    <span className="font-serif text-xl sm:text-2xl font-semibold text-forest">
                      {service.title}
                    </span>
                  </div>
                  <span
                    aria-hidden="true"
                    className={`text-gold-dark text-xl leading-none transition-transform duration-200 ${
                      isOpen ? "rotate-45" : ""
                    }`}
                  >
                    +
                  </span>
                </button>

                <div
                  id={`mobile-panel-${service.id}`}
                  className={`grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none ${
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="px-2 pb-6 pt-2 space-y-5">
                      <p className="text-sm text-charcoal-muted leading-relaxed">
                        {service.summary}
                      </p>

                      {isOpen && <ServiceIllustration serviceId={service.id} />}

                      <div>
                        <h3 className="text-xs uppercase tracking-[0.2em] text-forest font-medium mb-2.5">
                          Scope &amp; Deliverables
                        </h3>
                        <ul className="space-y-1.5 text-sm text-charcoal">
                          {service.deliverables.map((item) => (
                            <li key={item} className="flex items-start gap-2.5">
                              <span
                                aria-hidden="true"
                                className="mt-2 h-1.5 w-1.5 shrink-0 bg-gold-dark"
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <Button
                        href={`/contact?service=${service.id}`}
                        variant="gold"
                        className="w-full sm:w-auto"
                      >
                        Request this service
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
