"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { clsx } from "clsx";
import { navItems } from "@/lib/nav";
import company from "@/data/company.json";
import { buildWhatsAppLink, enquiryMessage } from "@/lib/whatsapp";

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden lg:flex lg:fixed lg:inset-y-0 lg:left-0 lg:w-64 lg:flex-col lg:z-40 bg-navy-dark text-white">
      <Link
        href="/"
        className="flex flex-col items-center gap-3 border-b border-white/10 px-6 py-8 transition-opacity hover:opacity-80"
      >
        <div className="rounded-2xl bg-white p-3 shadow-md">
          <Image src="/logo.jpg" alt={`${company.shortName} logo`} width={72} height={72} className="rounded-lg" />
        </div>
        <div className="text-center">
          <p className="font-display text-lg font-semibold leading-tight tracking-wide">
            {company.legalName}
          </p>
        </div>
      </Link>

      <nav className="flex flex-1 flex-col gap-1 px-4 py-6">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={clsx(
                "rounded-lg px-4 py-3 text-sm font-medium tracking-wide transition-colors",
                isActive
                  ? "bg-white/10 text-white"
                  : "text-white/70 hover:bg-white/5 hover:text-white"
              )}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-white/10 px-4 py-6">
        <a
          href={buildWhatsAppLink(enquiryMessage())}
          target="_blank"
          rel="noopener noreferrer"
          className="block w-full rounded-full bg-orange px-4 py-3 text-center text-sm font-semibold text-white transition hover:brightness-110"
        >
          Get a Quote
        </a>
        <p className="mt-4 text-center text-xs text-white/40">
          {company.contact.phoneDisplay}
        </p>
      </div>
    </aside>
  );
}
