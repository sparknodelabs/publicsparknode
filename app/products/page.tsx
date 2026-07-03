import type { Metadata } from "next";
import { ProductCatalogue } from "@/components/ProductCatalogue";
import { CTASection } from "@/components/CTASection";

export const metadata: Metadata = {
  title: "Product Catalogue",
  description:
    "Browse DHPL's full catalogue: security holograms, hologram stickers, cosmetic labels, scratch cards, adhesive labels and private-label packaging.",
};

export default function ProductsPage() {
  return (
    <>
      <section className="bg-surface px-6 py-14 text-center">
        <h1 className="font-display text-4xl font-bold text-navy">Product Catalogue</h1>
        <p className="mx-auto mt-3 max-w-2xl text-sm text-foreground/60">
          Filter by category or scroll through our full range of holograms, labels and packaging solutions.
        </p>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-12">
        <ProductCatalogue />
      </section>

      <CTASection />
    </>
  );
}
