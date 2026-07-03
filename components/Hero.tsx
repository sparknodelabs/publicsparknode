import { Button } from "@/components/ui/Button";
import { HeroArt } from "@/components/illustrations/HeroArt";
import company from "@/data/company.json";
import { buildWhatsAppLink, enquiryMessage } from "@/lib/whatsapp";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-surface px-6 py-16 sm:py-24">
      <div className="holo-gradient absolute -top-24 right-[-10%] h-72 w-72 rounded-full opacity-20 blur-3xl sm:h-96 sm:w-96" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-4">
        <div className="text-center lg:text-left">
          <span className="holo-text font-display text-sm font-semibold uppercase tracking-[0.2em]">
            {company.shortName} · Since 2004
          </span>
          <h1 className="mt-4 font-display text-4xl font-bold leading-tight text-navy sm:text-5xl">
            {company.tagline}
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base text-foreground/70 sm:text-lg lg:mx-0">
            {company.mission}
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row lg:justify-start">
            <Button href={buildWhatsAppLink(enquiryMessage())} variant="whatsapp">
              Request a Quote
            </Button>
            <Button href="/products" variant="outline">
              View Catalogue
            </Button>
          </div>
        </div>

        <HeroArt className="mx-auto hidden h-72 w-72 lg:block xl:h-80 xl:w-80" />
      </div>
    </section>
  );
}
