import { clsx } from "clsx";

export type Accent = "navy" | "orange" | "yellow" | "green";

const accentClasses: Record<Accent, string> = {
  navy: "bg-navy/10 text-navy",
  orange: "bg-orange/10 text-orange",
  yellow: "bg-yellow/20 text-[#8a6d00]",
  green: "bg-green/10 text-green",
};

export function Tag({ accent = "navy", children }: { accent?: Accent; children: React.ReactNode }) {
  return (
    <span
      className={clsx(
        "inline-block rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wider",
        accentClasses[accent]
      )}
    >
      {children}
    </span>
  );
}
