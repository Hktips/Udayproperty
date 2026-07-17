import Reveal from "./Reveal";
import ContactForm from "./ContactForm";

const INFO = [
  { k: "Email id", v: "udayyadav9256@gmail.com", href: "mailto:udayyadav9256@gmail.com" },
  { k: "Mobile No.", v: "9871743747", href: "tel:+919871743747" },
  { k: "Address", v: "FNG Road, Garhi Gol Chakkar, Pushta Road, Sector 121" },
];

export default function Contact() {
  return (
    <section id="contact" className="py-24">
      <div className="mx-auto max-w-wrap px-8">
        <div className="grid grid-cols-1 gap-[52px] md:grid-cols-2 md:gap-[70px]">
          <Reveal>
            <p className="eyebrow">Get in touch</p>
            <h2 className="mb-[18px] mt-3.5 font-display text-[clamp(28px,3.4vw,38px)] font-semibold">
              Let&apos;s close your next deal.
            </h2>
            <p className="mb-9 max-w-[400px] text-ink-soft">
              Share a few details and an advisor will call you back the same
              day — usually within a couple of hours.
            </p>

            <div>
              {INFO.map((row, i) => (
                <div
                  key={row.k}
                  className={`flex gap-4 border-line py-[18px] ${
                    i === 0 ? "border-t" : "border-t"
                  } ${i === INFO.length - 1 ? "border-b" : ""}`}
                >
                  <span className="w-[110px] flex-shrink-0 pt-0.5 text-xs font-semibold uppercase tracking-[0.08em] text-gold">
                    {row.k}
                  </span>
                  {row.href ? (
                    <a href={row.href} className="text-[15px] text-ink hover:text-navy">
                      {row.v}
                    </a>
                  ) : (
                    <span className="text-[15px] text-ink">{row.v}</span>
                  )}
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal>
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
