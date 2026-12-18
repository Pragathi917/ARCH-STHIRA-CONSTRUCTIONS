import { Button } from "@/components/ui/Button";
import { CallMenu } from "@/components/ui/CallMenu";

/**
 * Mobile-only sticky bottom bar with Call menu and Get a Quote actions.
 */
export function MobileBottomBar() {
  return (
    <div
      className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-forest-dark/95 backdrop-blur-sm border-t border-gold/30 px-4 pt-2.5 pb-[calc(0.625rem+env(safe-area-inset-bottom))]"
      role="region"
      aria-label="Quick contact actions"
    >
      <div className="grid grid-cols-2 gap-3">
        <CallMenu buttonClassName="w-full text-ivory" />
        <Button href="/contact" variant="gold" className="w-full">
          Get a Quote
        </Button>
      </div>
    </div>
  );
}
