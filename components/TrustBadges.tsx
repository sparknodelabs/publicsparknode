import company from "@/data/company.json";

const badges = [
  { label: "Years in Business", value: company.yearsInBusiness },
  { label: "Registered Entity", value: "GST + CIN" },
  { label: "Annual Turnover", value: company.annualTurnover },
  { label: "Buyer Response Rate", value: company.responseRate },
];

export function TrustBadges() {
  return (
    <section className="border-y border-border bg-white px-6 py-10">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 sm:grid-cols-4">
        {badges.map((badge) => (
          <div key={badge.label} className="text-center">
            <p className="font-display text-xl font-bold text-navy sm:text-2xl">{badge.value}</p>
            <p className="mt-1 text-xs uppercase tracking-wider text-foreground/50">{badge.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
