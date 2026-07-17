import Image from "next/image";

const CATEGORIES = [
  { label: "Residential", color: "#1F8A44" },
  { label: "Commercial", color: "#1565C0" },
  { label: "Industrial", color: "#E4572E" },
  { label: "Agriculture", color: "#8B5E3C" },
  { label: "Free Hold", color: "#7B4FA6" },
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-navy">
      {/* ambient gradient glow, echoes the poster's dark blue backdrop */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(1100px 600px at 85% 0%, rgba(27,62,140,0.55), transparent 60%), radial-gradient(700px 400px at 10% 90%, rgba(27,62,140,0.35), transparent 60%)",
        }}
      />

      <div className="relative mx-auto max-w-wrap px-8 pb-16 pt-14 md:pb-24 md:pt-16">
        <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-[1.05fr_0.95fr]">
          <div>
            <div className="mb-6">
              <Image
                src="/logo.pn"
                alt="Uday Properties — Your Trust, Our Commitment"
                width={128}
                height={140}
                priority
                className="h-28 w-auto md:h-32"
              />
            </div>

            <h1 className="font-display text-[clamp(34px,4.6vw,52px)] font-extrabold leading-[1.08] text-white">
              Sale, Purchase <span className="text-gold">&amp; Rent</span>
            </h1>
            <p className="mt-4 max-w-[440px] text-[17px] font-medium text-white/80">
              We provide all types of properties — Residential, Commercial,
              Industrial, Agricultural Land, and Freehold Properties — at the
              best price, with clear titles every time.
            </p>
            <p className="mt-2 max-w-[440px] font-display text-[15px] font-bold tracking-wide text-gold">
              Your trust, our commitment.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              {CATEGORIES.map((c) => (
                <span
                  key={c.label}
                  className="flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-[13.5px] font-semibold text-white"
                >
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: c.color }}
                  />
                  {c.label}
                </span>
              ))}
            </div>

            <div className="mt-9 flex flex-wrap gap-4">
              <a href="#types" className="btn-primary">
                View property types →
              </a>
              <a href="#contact" className="btn-ghost-light">
                Get best price quote
              </a>
            </div>
          </div>

          <SkylineArt />
        </div>
      </div>

      <div className="relative border-t border-white/10 bg-navy-light/40">
        <div className="mx-auto grid max-w-wrap grid-cols-1 gap-6 px-8 py-6 text-center sm:grid-cols-3 sm:text-left">
          <ContactStrip
            label="Email id"
            value="udayyadav9256@gmail.com"
            href="mailto:udayyadav9256@gmail.com"
          />
          <ContactStrip
            label="Mobile No."
            value="9871743747"
            href="tel:+919871743747"
          />
          <ContactStrip
            label="Address"
            value="FNG Road, Garhi Gol Chakkar, Pushta Road, Sector 121"
          />
        </div>
      </div>
    </section>
  );
}

function ContactStrip({
  label,
  value,
  href,
}: {
  label: string;
  value: string;
  href?: string;
}) {
  const content = (
    <>
      <span className="block text-[11px] font-bold uppercase tracking-[0.1em] text-gold">
        {label}
      </span>
      <span className="mt-1 block text-[14px] font-semibold text-white">
        {value}
      </span>
    </>
  );
  return href ? (
    <a href={href} className="block">
      {content}
    </a>
  ) : (
    <div>{content}</div>
  );
}

function SkylineArt() {
  return (
    <div aria-hidden="true" className="relative h-[260px] md:h-[340px]">
      <svg viewBox="0 0 480 340" className="h-full w-full">
        <defs>
          <linearGradient id="glassA" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#3B5FB0" />
            <stop offset="100%" stopColor="#122A5C" />
          </linearGradient>
          <linearGradient id="glassB" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#4A72C4" />
            <stop offset="100%" stopColor="#173268" />
          </linearGradient>
          <linearGradient id="glassC" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#2E4E96" />
            <stop offset="100%" stopColor="#0F2350" />
          </linearGradient>
        </defs>

        <g opacity="0.35" fill="#1B3E8C">
          <rect x="0" y="200" width="18" height="140" />
          <rect x="24" y="160" width="16" height="180" />
          <rect x="46" y="220" width="14" height="120" />
          <rect x="420" y="180" width="16" height="160" />
          <rect x="444" y="150" width="18" height="190" />
          <rect x="468" y="210" width="12" height="130" />
        </g>

        <g transform="translate(60,40) rotate(-6 60 140)">
          <rect x="0" y="0" width="120" height="260" rx="4" fill="url(#glassA)" stroke="#F0AC1F" strokeWidth="1.5" />
          {Array.from({ length: 6 }).map((_, row) =>
            Array.from({ length: 3 }).map((_, col) => (
              <rect
                key={`a-${row}-${col}`}
                x={14 + col * 34}
                y={16 + row * 38}
                width="24"
                height="26"
                fill="#F5B935"
                opacity={(row + col) % 3 === 0 ? 0.55 : 0.18}
              />
            ))
          )}
        </g>

        <g transform="translate(180,10)">
          <rect x="0" y="0" width="130" height="290" rx="4" fill="url(#glassB)" stroke="#F0AC1F" strokeWidth="1.5" />
          {Array.from({ length: 7 }).map((_, row) =>
            Array.from({ length: 3 }).map((_, col) => (
              <rect
                key={`b-${row}-${col}`}
                x={16 + col * 36}
                y={14 + row * 38}
                width="26"
                height="27"
                fill="#F5B935"
                opacity={(row + col) % 4 === 0 ? 0.6 : 0.16}
              />
            ))
          )}
        </g>

        <g transform="translate(320,60) rotate(5 60 130)">
          <rect x="0" y="0" width="110" height="230" rx="4" fill="url(#glassC)" stroke="#F0AC1F" strokeWidth="1.5" />
          {Array.from({ length: 5 }).map((_, row) =>
            Array.from({ length: 3 }).map((_, col) => (
              <rect
                key={`c-${row}-${col}`}
                x={12 + col * 32}
                y={14 + row * 38}
                width="22"
                height="26"
                fill="#F5B935"
                opacity={(row + col) % 3 === 1 ? 0.5 : 0.16}
              />
            ))
          )}
        </g>
      </svg>

     <p className="mx-auto mt-3 max-w-[320px] text-center text-[12.5px] leading-relaxed text-white/50">
        Looking ahead, we&apos;re expanding across every segment above —
        helping clients invest smarter today for stronger returns tomorrow.
      </p>
    </div>
  );
}