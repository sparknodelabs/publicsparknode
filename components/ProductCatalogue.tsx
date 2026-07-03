"use client";

import { useState } from "react";
import { clsx } from "clsx";
import { ProductCard } from "@/components/ProductCard";
import { CategoryArt } from "@/components/illustrations/CategoryArt";
import type { Accent } from "@/components/ui/Tag";
import productCategories from "@/data/products.json";

type Category = {
  id: string;
  name: string;
  accent: Accent;
  description: string;
  items: { id: string; name: string; spec: string; price: string }[];
};

const categories = productCategories as Category[];

export function ProductCatalogue() {
  const [activeId, setActiveId] = useState<string>("all");

  const visibleCategories =
    activeId === "all" ? categories : categories.filter((c) => c.id === activeId);

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => setActiveId("all")}
          className={clsx(
            "rounded-full px-4 py-2 text-sm font-semibold transition-colors",
            activeId === "all" ? "bg-navy text-white" : "bg-surface text-navy hover:bg-border"
          )}
        >
          All Products
        </button>
        {categories.map((category) => (
          <button
            key={category.id}
            onClick={() => setActiveId(category.id)}
            className={clsx(
              "rounded-full px-4 py-2 text-sm font-semibold transition-colors",
              activeId === category.id ? "bg-navy text-white" : "bg-surface text-navy hover:bg-border"
            )}
          >
            {category.name}
          </button>
        ))}
      </div>

      <div className="mt-10 space-y-14">
        {visibleCategories.map((category) => (
          <section key={category.id} id={category.id}>
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
              <div className="h-28 w-36 shrink-0 overflow-hidden rounded-2xl border border-border">
                <CategoryArt category={category.id} className="h-full w-full" />
              </div>
              <div>
                <h2 className="font-display text-2xl font-bold text-navy">{category.name}</h2>
                <p className="mt-1 max-w-2xl text-sm text-foreground/60">{category.description}</p>
              </div>
            </div>

            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {category.items.map((item) => (
                <ProductCard
                  key={item.id}
                  name={item.name}
                  spec={item.spec}
                  price={item.price}
                  accent={category.accent}
                  categoryId={category.id}
                  categoryLabel={category.name}
                />
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
