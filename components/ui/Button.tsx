import Link from "next/link";
import { clsx } from "clsx";
import type { ReactNode } from "react";

type Variant = "primary" | "secondary" | "outline" | "whatsapp";

const variantClasses: Record<Variant, string> = {
  primary:
    "bg-orange text-white hover:brightness-110 shadow-sm shadow-orange/30",
  secondary:
    "bg-navy text-white hover:bg-navy-light",
  outline:
    "border border-border text-navy bg-white hover:bg-surface",
  whatsapp:
    "bg-[#25D366] text-white hover:brightness-105 shadow-sm shadow-[#25D366]/30",
};

export function Button({
  href,
  onClick,
  type = "button",
  variant = "primary",
  children,
  className,
}: {
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit";
  variant?: Variant;
  children: ReactNode;
  className?: string;
}) {
  const classes = clsx(
    "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold tracking-wide transition-all duration-200 active:scale-[0.98]",
    variantClasses[variant],
    className
  );

  if (href) {
    const isExternal = href.startsWith("http") || href.startsWith("mailto") || href.startsWith("tel");
    return (
      <Link
        href={href}
        className={classes}
        target={isExternal ? "_blank" : undefined}
        rel={isExternal ? "noopener noreferrer" : undefined}
      >
        {children}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} className={classes}>
      {children}
    </button>
  );
}
