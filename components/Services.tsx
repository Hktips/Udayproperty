import Reveal from "./Reveal";

const SERVICES = [
  {
    tag: "Sale",
    title: "Sell at the best price",
    body: "We value your plot or land against real recent sales in the area, then match it to buyers already looking — so it sells for what it's actually worth.",
    cta: "Get a free valuation",
  },
  {
    tag: "Purchase",
    title: "Buy with a clear title",
    body: "Tell us your budget and location. We shortlist verified plots and land only — every title checked before it reaches you, so you never overpay or overbuy.",
    cta: "Start your search",
  },
  {
    tag: "Rent",
    title: "Lease it out, or move in",
    body: "Commercial and residential property, rented or leased with tenants and landlords screened on both sides before anyone signs anything.",
    cta: "List for rent",
  },
];

export default function Services() {
  return (
    <section id="services" className="bg-stone-alt py-24">
      <div className="mx-auto max-w-wrap px-8">
        <Reveal className="section-head">
          <div>
            <p className="eyebrow">What we do</p>
            <h2>Sale, purchase, and rent — for every property type.</h2>
          </div>
          <p>
            One team handles the whole transaction, whichever side of the
            deal you&apos;re on.
          </p>
        </Reveal>

        <Reveal className="grid grid-cols-1 gap-px border border-line bg-line md:grid-cols-3">
          {SERVICES.map((s) => (
            <div key={s.tag} className="bg-paper p-9 pb-8">
              <span className="mb-5 block font-display text-sm text-gold">
                — {s.tag}
              </span>
              <h3 className="mb-3 font-display text-xl font-semibold">
                {s.title}
              </h3>
              <p className="mb-5 text-[15px] text-ink-soft">{s.body}</p>
              <a
                href="#contact"
                className="border-b border-navy pb-0.5 text-[13.5px] font-semibold text-navy"
              >
                {s.cta}
              </a>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
