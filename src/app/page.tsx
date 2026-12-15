import { siteConfig } from "@/data/site";

export default function Home() {
  return (
    <main className="flex-1 bg-forest-dark blueprint-grid text-ivory flex items-center justify-center px-6 py-24">
      <div className="max-w-2xl text-center space-y-6">
        <p className="text-xs uppercase tracking-[0.25em] text-gold font-medium">
          {siteConfig.positioning} · {siteConfig.location.city}
        </p>
        <h1 className="font-serif text-4xl sm:text-6xl font-semibold leading-tight">
          {siteConfig.name}
        </h1>
        <div className="h-px w-24 bg-gold/60 mx-auto" />
        <p className="text-ivory/80 text-base sm:text-lg">
          {siteConfig.tagline}
        </p>
      </div>
    </main>
  );
}
