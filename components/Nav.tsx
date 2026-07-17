"use client";

import { useState } from "react";
import Image from "next/image";

const LINKS = [
  { href: "#services", label: "Services" },
  { href: "#types", label: "Property Types" },
  { href: "#why", label: "Why Uday" },
  { href: "#contact", label: "Contact" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-white/90 backdrop-blur-md">
      <nav className="mx-auto flex max-w-wrap items-center justify-between px-8 py-3">
        <a href="#top" className="flex items-center gap-2.5">
          <Image src="/logo." alt="Uday Properties" width={44} height={48} priority className="h-11 w-auto" />
        </a>

        <div className="hidden items-center gap-9 md:flex">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[14.5px] font-semibold text-ink-soft transition-colors hover:text-navy"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-5 md:flex">
          <a href="tel:+919871743747" className="text-[14.5px] font-bold text-navy">
            9871743747
          </a>
          <a href="#contact" className="btn-primary">
            Get best price quote
          </a>
        </div>

        <button
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="flex flex-col gap-1.5 md:hidden"
        >
          <span className="h-0.5 w-6 bg-navy" />
          <span className="h-0.5 w-6 bg-navy" />
        </button>
      </nav>

      {open && (
        <div className="flex flex-col gap-1 border-t border-line px-8 pb-6 md:hidden">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="py-3 text-[15px] font-semibold text-ink-soft"
            >
              {link.label}
            </a>
          ))}
          <a href="#contact" onClick={() => setOpen(false)} className="btn-primary mt-3 justify-center">
            Get best price quote
          </a>
        </div>
      )}
    </header>
  );
}
