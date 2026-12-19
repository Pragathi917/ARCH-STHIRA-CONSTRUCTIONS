import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <main className="flex-1 flex items-center py-28 sm:py-36 bg-ivory">
      <Container className="max-w-2xl space-y-6">
        <p className="text-xs uppercase tracking-[0.25em] text-gold-dark font-medium">
          404 · Page Not Found
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-forest">
          This page could not be found.
        </h1>
        <div className="h-px w-16 bg-gold" />
        <p className="text-base text-charcoal-muted leading-relaxed">
          The page you are looking for may have moved or is no longer available.
          Use the links below to return home or get in touch with our team.
        </p>
        <div className="flex flex-col sm:flex-row gap-3.5 pt-2">
          <Button href="/" variant="gold">
            Return Home
          </Button>
          <Button href="/contact" variant="outlined" className="text-forest">
            Contact Us
          </Button>
        </div>
      </Container>
    </main>
  );
}
