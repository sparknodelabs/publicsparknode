import { TiltCard } from "@/components/ui/TiltCard";
import { Tag, type Accent } from "@/components/ui/Tag";
import { buildWhatsAppLink, enquiryMessage } from "@/lib/whatsapp";

export function ProductCard({
  name,
  spec,
  price,
  accent,
  categoryLabel,
}: {
  name: string;
  spec: string;
  price: string;
  accent: Accent;
  categoryLabel: string;
}) {
  return (
    <TiltCard className="h-full rounded-2xl border border-border bg-white p-6 shadow-sm transition-shadow hover:shadow-lg">
      <Tag accent={accent}>{categoryLabel}</Tag>
      <h3 className="mt-3 font-display text-lg font-semibold text-navy">{name}</h3>
      <p className="mt-2 text-sm text-foreground/60">{spec}</p>
      <p className="mt-4 text-sm font-semibold text-navy">{price}</p>
      <a
        href={buildWhatsAppLink(enquiryMessage(name))}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-orange hover:underline"
      >
        Enquire Now
        <svg viewBox="0 0 20 20" className="h-4 w-4" fill="currentColor" aria-hidden="true">
          <path d="M7 5l5 5-5 5" stroke="currentColor" strokeWidth={2} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </a>
    </TiltCard>
  );
}
