"use client";

import { useState, FormEvent } from "react";

const PROPERTY_TYPES = [
  "Kisaan Kota Plot — 5%",
  "Kisaan Kota Plot — 6%",
  "General Plot",
  "Free Hold Properties",
  "Industrial Plot",
  "Warehouse",
  "Agriculture Land",
  "Commercial Land",
  "Not sure yet",
];

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // Wire this up to your form endpoint, email service, or API route.
    setSubmitted(true);
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-[18px]">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Field label="Full name" htmlFor="name">
          <input id="name" type="text" placeholder="Your name" required className="input" />
        </Field>
        <Field label="Phone number" htmlFor="phone">
          <input id="phone" type="tel" placeholder="+91 00000 00000" required className="input" />
        </Field>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Field label="I want to" htmlFor="dealtype">
          <select id="dealtype" className="input">
            <option>Buy</option>
            <option>Sell</option>
            <option>Rent / Lease</option>
          </select>
        </Field>
        <Field label="Property type" htmlFor="looking">
          <select id="looking" className="input">
            {PROPERTY_TYPES.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </Field>
      </div>

      <Field label="Anything specific?" htmlFor="msg">
        <textarea
          id="msg"
          placeholder="Area, budget, timeline…"
          className="input min-h-[88px] resize-y"
        />
      </Field>

      <button type="submit" className="btn-primary mt-1.5 self-start">
        Request a callback →
      </button>

      <p className="text-[12.5px] text-ink-soft">
        {submitted
          ? "Thanks — an advisor will call you back shortly."
          : "We'll only use these details to reach out about your enquiry."}
      </p>
    </form>
  );
}

function Field({
  label,
  htmlFor,
  children,
}: {
  label: string;
  htmlFor: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={htmlFor} className="text-[12.5px] font-semibold text-ink-soft">
        {label}
      </label>
      {children}
    </div>
  );
}
