import Link from "next/link";
import { Tag, type Accent } from "@/components/ui/Tag";
import productCategories from "@/data/products.json";

type Category = { id: string; name: string; accent: Accent; description: string };

const categories = (productCategories as Category[]).slice(0, 6);

export function CategoryHighlights() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-16">
      <div className="mb-10 text-center">
        <h2 className="font-display text-3xl font-bold text-navy">What We Manufacture</h2>
        <p className="mx-auto mt-2 max-w-xl text-sm text-foreground/60">
          From tamper-evident security holograms to full private-label packaging runs.
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((category) => (
          <Link
            key={category.id}
            href={`/products#${category.id}`}
            className="group rounded-2xl border border-border bg-white p-6 transition-shadow hover:shadow-lg"
          >
            <Tag accent={category.accent}>{category.name}</Tag>
            <p className="mt-3 text-sm text-foreground/70">{category.description}</p>
            <span className="mt-4 inline-block text-sm font-semibold text-orange group-hover:underline">
              View products →
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
