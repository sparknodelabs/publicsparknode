"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { clsx } from "clsx";
import { AnimatePresence, motion } from "framer-motion";
import { navItems } from "@/lib/nav";
import company from "@/data/company.json";

export function MobileNav() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <div className="lg:hidden">
      <header className="fixed inset-x-0 top-0 z-40 flex items-center justify-between bg-navy-dark px-4 py-3 text-white shadow-md">
        <Link href="/" className="flex items-center gap-2" onClick={() => setOpen(false)}>
          <div className="rounded-lg bg-white p-1">
            <Image src="/logo.jpg" alt={`${company.shortName} logo`} width={36} height={36} className="rounded" />
          </div>
          <span className="font-display text-sm font-semibold tracking-wide">
            {company.shortName}
          </span>
        </Link>

        <div className="flex items-center gap-3">
          <a href={`tel:+${company.contact.phoneRaw}`} aria-label="Call DHPL" className="rounded-full bg-white/10 p-2">
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
              <path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.5 6.5l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.5.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.3 21 3 13.7 3 4.9c0-.6.5-1 1-1h3.5c.6 0 1 .4 1 1 0 1.2.2 2.4.6 3.5.1.3 0 .7-.2 1z" />
            </svg>
          </a>
          <button
            aria-label="Toggle navigation menu"
            onClick={() => setOpen((v) => !v)}
            className="rounded-full bg-white/10 p-2"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
              {open ? (
                <path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" />
              ) : (
                <path strokeLinecap="round" d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-30 bg-black/40"
              onClick={() => setOpen(false)}
            />
            <motion.nav
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "tween", duration: 0.25 }}
              className="fixed inset-y-0 left-0 z-40 flex w-72 flex-col bg-navy-dark pt-16 text-white shadow-xl"
            >
              <div className="flex flex-col gap-1 px-4 py-6">
                {navItems.map((item) => {
                  const isActive = pathname === item.href;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className={clsx(
                        "rounded-lg px-4 py-3 text-base font-medium tracking-wide",
                        isActive ? "bg-white/10 text-white" : "text-white/70"
                      )}
                    >
                      {item.label}
                    </Link>
                  );
                })}
              </div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
