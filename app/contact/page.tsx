import type { Metadata } from "next";
import company from "@/data/company.json";
import { ContactForm } from "@/components/ContactForm";
import { buildWhatsAppLink, enquiryMessage } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with DHPL for hologram, security label and packaging enquiries. Call, WhatsApp or send us a message.",
};

export default function ContactPage() {
  return (
    <>
      <section className="bg-surface px-6 py-14 text-center">
        <h1 className="font-display text-4xl font-bold text-navy">Contact Us</h1>
        <p className="mx-auto mt-3 max-w-2xl text-sm text-foreground/60">
          Share your requirement and our team will respond with pricing, MOQ and lead time.
        </p>
      </section>

      <section className="mx-auto max-w-5xl px-6 py-14">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <h2 className="font-display text-xl font-semibold text-navy">Get in Touch</h2>
            <ul className="mt-5 space-y-4 text-sm">
              <li>
                <p className="text-foreground/50">Phone</p>
                <a href={`tel:+${company.contact.phoneRaw}`} className="font-medium text-navy">
                  {company.contact.phoneDisplay}
                </a>
              </li>
              <li>
                <p className="text-foreground/50">Email</p>
                <a href={`mailto:${company.contact.email}`} className="font-medium text-navy">
                  {company.contact.email}
                </a>
              </li>
              <li>
                <p className="text-foreground/50">Address</p>
                <p className="font-medium text-navy">
                  {company.address.line1}, {company.address.state}, {company.address.country}
                </p>
              </li>
            </ul>

            <a
              href={buildWhatsAppLink(enquiryMessage())}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-semibold text-white hover:brightness-105"
            >
              Chat on WhatsApp
            </a>

            <div className="mt-8 overflow-hidden rounded-2xl border border-border">
              <iframe
                title="DHPL location map"
                src="https://www.google.com/maps?q=New+Delhi,+India&output=embed"
                className="h-56 w-full"
                loading="lazy"
              />
            </div>
          </div>

          <div className="rounded-2xl border border-border bg-white p-6 sm:p-8">
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
