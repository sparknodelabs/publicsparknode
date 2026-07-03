import type { Metadata } from "next";
import company from "@/data/company.json";
import { CTASection } from "@/components/CTASection";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Durga Holographics Private Limited (DHPL) is a New Delhi based manufacturer of security holograms and labels, registered under GST and CIN.",
};

export default function AboutPage() {
  return (
    <>
      <section className="bg-surface px-6 py-14 text-center">
        <h1 className="font-display text-4xl font-bold text-navy">About {company.shortName}</h1>
        <p className="mx-auto mt-3 max-w-2xl text-sm text-foreground/60">{company.tagline}</p>
      </section>

      <section className="mx-auto max-w-4xl px-6 py-14">
        <p className="text-base leading-relaxed text-foreground/80">{company.mission}</p>

        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {company.highlights.map((highlight) => (
            <div key={highlight} className="rounded-xl border border-border bg-white p-5">
              <p className="text-sm font-medium text-navy">{highlight}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 rounded-2xl border border-border bg-surface p-6">
          <h2 className="font-display text-lg font-semibold text-navy">Company Details</h2>
          <dl className="mt-4 grid gap-4 text-sm sm:grid-cols-2">
            <div>
              <dt className="text-foreground/50">Legal Name</dt>
              <dd className="font-medium text-foreground">{company.legalName}</dd>
            </div>
            <div>
              <dt className="text-foreground/50">GST Number</dt>
              <dd className="font-medium text-foreground">{company.gst}</dd>
            </div>
            <div>
              <dt className="text-foreground/50">CIN</dt>
              <dd className="font-medium text-foreground">{company.cin}</dd>
            </div>
            <div>
              <dt className="text-foreground/50">Location</dt>
              <dd className="font-medium text-foreground">
                {company.address.line1}, {company.address.state}, {company.address.country}
              </dd>
            </div>
            <div>
              <dt className="text-foreground/50">Team Size</dt>
              <dd className="font-medium text-foreground">{company.employeeRange}</dd>
            </div>
            <div>
              <dt className="text-foreground/50">Annual Turnover</dt>
              <dd className="font-medium text-foreground">{company.annualTurnover}</dd>
            </div>
          </dl>
        </div>
      </section>

      <CTASection />
    </>
  );
}
