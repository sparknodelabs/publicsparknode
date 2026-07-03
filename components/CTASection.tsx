import { Button } from "@/components/ui/Button";
import { buildWhatsAppLink, enquiryMessage } from "@/lib/whatsapp";

export function CTASection() {
  return (
    <section className="bg-navy px-6 py-16 text-center">
      <div className="mx-auto max-w-2xl">
        <h2 className="font-display text-3xl font-bold text-white">
          Ready to secure your product with a genuine hologram?
        </h2>
        <p className="mt-3 text-sm text-white/70">
          Tell us your requirement — shape, size, quantity — and our team will get back with pricing and MOQ.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button href={buildWhatsAppLink(enquiryMessage())} variant="whatsapp">
            Chat on WhatsApp
          </Button>
          <Button href="/contact" variant="outline" className="!bg-transparent !text-white border-white/30 hover:!bg-white/10">
            Send an Enquiry
          </Button>
        </div>
      </div>
    </section>
  );
}
