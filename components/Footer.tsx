import Link from "next/link";
import company from "@/data/company.json";
import { navItems } from "@/lib/nav";

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto grid max-w-6xl gap-8 px-6 py-12 sm:grid-cols-2 lg:grid-cols-3">
        <div>
          <p className="font-display text-lg font-semibold text-navy">{company.legalName}</p>
          <p className="mt-3 text-sm text-foreground/70">{company.tagline}</p>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-navy">Navigate</p>
          <ul className="mt-3 space-y-2">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-sm text-foreground/70 hover:text-orange">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-navy">Contact</p>
          <ul className="mt-3 space-y-2 text-sm text-foreground/70">
            <li>{company.address.line1}, {company.address.state}, {company.address.country}</li>
            <li>
              <a href={`tel:+${company.contact.phoneRaw}`} className="hover:text-orange">
                {company.contact.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={`mailto:${company.contact.email}`} className="hover:text-orange">
                {company.contact.email}
              </a>
            </li>
            <li className="text-xs text-foreground/40">GST: {company.gst}</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-border px-6 py-4 text-center text-xs text-foreground/50">
        © {new Date().getFullYear()} {company.legalName}. All rights reserved.
      </div>
    </footer>
  );
}
