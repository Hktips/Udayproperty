import Reveal from "./Reveal";

const REASONS = [
  {
    num: "01",
    title: "Verified titles, every time",
    body: "Every plot and parcel gets a legal check before it's listed — including quota and conversion status — so there are no surprises at the registry office.",
  },
  {
    num: "02",
    title: "Best price, both ways",
    body: "Sellers get current market rate, buyers get comparable sales before making an offer. Nobody in the deal overpays or undersells.",
  },
  {
    num: "03",
    title: "One advisor, all paperwork",
    body: "The same person handles your file end to end — quota approvals, registry, and mutation — so you're never explaining your case twice.",
  },
];

export default function WhyUday() {
  return (
    <section id="why" className="py-24">
      <div className="mx-auto max-w-wrap px-8">
        <Reveal className="section-head">
          <div>
            <p className="eyebrow">Why Uday</p>
            <h2>Three things we never skip.</h2>
          </div>
        </Reveal>

        <Reveal className="grid grid-cols-1 border-t border-line md:grid-cols-3">
          {REASONS.map((r, i) => (
            <div
              key={r.num}
              className={`pr-0 pt-10 md:pr-8 ${
                i > 0 ? "border-t md:border-l md:border-t-0" : ""
              } border-line`}
            >
              <span className="mb-4 block font-display text-[15px] text-gold">
                — {r.num}
              </span>
              <h3 className="mb-3 font-display text-xl font-semibold">
                {r.title}
              </h3>
              <p className="text-[15px] text-ink-soft">{r.body}</p>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
