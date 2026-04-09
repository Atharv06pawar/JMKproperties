"use client";

import { FormEvent, useState } from "react";

import { business } from "@/data/site-content";

const initialState = {
  name: "",
  phone: "",
  message: "",
};

export function ContactForm() {
  const [form, setForm] = useState(initialState);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const whatsappBaseUrl = business.whatsappHref.split("?")[0];

    const inquiry = `Hello JMK Real Estate,

Name: ${form.name}
Phone: ${form.phone}
Requirement: ${form.message}`;

    window.open(
      `${whatsappBaseUrl}?text=${encodeURIComponent(inquiry)}`,
      "_blank",
      "noopener,noreferrer",
    );
  };

  return (
    <form onSubmit={handleSubmit} className="rounded-[2rem] bg-white p-6 sm:p-8">
      <div className="grid gap-5">
        <div>
          <label htmlFor="name" className="mb-2 block text-sm font-semibold text-[var(--navy-950)]">
            Name
          </label>
          <input
            id="name"
            type="text"
            required
            value={form.name}
            onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))}
            className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-[var(--slate-900)] outline-none transition-colors focus:border-[var(--gold-500)]"
            placeholder="Your full name"
          />
        </div>
        <div>
          <label htmlFor="phone" className="mb-2 block text-sm font-semibold text-[var(--navy-950)]">
            Phone
          </label>
          <input
            id="phone"
            type="tel"
            required
            value={form.phone}
            onChange={(event) => setForm((current) => ({ ...current, phone: event.target.value }))}
            className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-[var(--slate-900)] outline-none transition-colors focus:border-[var(--gold-500)]"
            placeholder="+91"
          />
        </div>
        <div>
          <label htmlFor="message" className="mb-2 block text-sm font-semibold text-[var(--navy-950)]">
            Message
          </label>
          <textarea
            id="message"
            required
            rows={5}
            value={form.message}
            onChange={(event) => setForm((current) => ({ ...current, message: event.target.value }))}
            className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-[var(--slate-900)] outline-none transition-colors focus:border-[var(--gold-500)]"
            placeholder="Tell us what kind of property or support you need."
          />
        </div>
        <button
          type="submit"
          className="inline-flex justify-center rounded-full bg-[var(--navy-950)] px-6 py-3 text-sm font-semibold text-white shadow-[0_16px_40px_rgba(8,23,45,0.24)] transition-all duration-300 hover:scale-105 hover:bg-[var(--navy-800)] hover:shadow-[0_22px_48px_rgba(8,23,45,0.3)]"
        >
          Send Inquiry on WhatsApp
        </button>
      </div>
    </form>
  );
}
