"use client";

import { useState } from "react";
import productCategories from "@/data/products.json";

type Status = "idle" | "submitting" | "success" | "error";

const productOptions = (productCategories as { name: string }[]).map((c) => c.name);

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");

    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) throw new Error("Request failed");
      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-2xl border border-green/30 bg-green/5 p-8 text-center">
        <p className="font-display text-lg font-semibold text-green">Thank you — your enquiry has been sent.</p>
        <p className="mt-2 text-sm text-foreground/60">Our team will get back to you shortly.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="text-sm font-medium text-navy">Full Name</label>
          <input
            id="name"
            name="name"
            required
            className="mt-1 w-full rounded-lg border border-border px-4 py-2.5 text-sm focus:border-navy focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="phone" className="text-sm font-medium text-navy">Phone</label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            className="mt-1 w-full rounded-lg border border-border px-4 py-2.5 text-sm focus:border-navy focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label htmlFor="email" className="text-sm font-medium text-navy">Email</label>
        <input
          id="email"
          name="email"
          type="email"
          required
          className="mt-1 w-full rounded-lg border border-border px-4 py-2.5 text-sm focus:border-navy focus:outline-none"
        />
      </div>

      <div>
        <label htmlFor="product" className="text-sm font-medium text-navy">Product of Interest</label>
        <select
          id="product"
          name="product"
          className="mt-1 w-full rounded-lg border border-border bg-white px-4 py-2.5 text-sm focus:border-navy focus:outline-none"
        >
          <option value="">Select a category (optional)</option>
          {productOptions.map((name) => (
            <option key={name} value={name}>{name}</option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="message" className="text-sm font-medium text-navy">Message</label>
        <textarea
          id="message"
          name="message"
          required
          rows={4}
          className="mt-1 w-full rounded-lg border border-border px-4 py-2.5 text-sm focus:border-navy focus:outline-none"
        />
      </div>

      {status === "error" && (
        <p className="text-sm text-orange">Something went wrong. Please try again or reach us on WhatsApp.</p>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="w-full rounded-full bg-navy px-6 py-3 text-sm font-semibold text-white transition hover:bg-navy-light disabled:opacity-60"
      >
        {status === "submitting" ? "Sending..." : "Send Enquiry"}
      </button>
    </form>
  );
}
