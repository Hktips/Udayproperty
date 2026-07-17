import Reveal from "./Reveal";

const STEPS = [
  {
    idx: "01",
    title: "Discover",
    body: "Tell us your budget, area, and the property type — plot, land, industrial, or commercial. We shortlist options that actually fit, usually within 48 hours.",
  },
  {
    idx: "02",
    title: "Visit the site",
    body: "Walk the plot or land with your advisor and see boundaries, access, and documentation in person. No pressure, no pushy follow-up calls.",
  },
  {
    idx: "03",
    title: "Registry & handover",
    body: "We handle quota approvals, registry, and mutation — so all that's left for you is the possession.",
  },
];

export default function Process() {
  return (
    <section id="process" className="bg-stone-alt py-24">
      <div className="mx-auto max-w-wrap px-8">
        <Reveal className="section-head">
          <div>
            <p className="eyebrow">How it works</p>
            <h2>From shortlist to keys, in three visits.</h2>
          </div>
        </Reveal>

        <Reveal className="flex flex-col">
          {STEPS.map((s, i) => (
            <div
              key={s.idx}
              className={`grid grid-cols-[50px_1fr] items-start gap-6 border-line py-9 md:grid-cols-[90px_1fr_1.3fr] ${
                i === 0 ? "border-t" : "border-t"
              } ${i === STEPS.length - 1 ? "border-b" : ""}`}
            >
              <div className="font-display text-4xl font-semibold text-gold-soft">
                {s.idx}
              </div>
              <h3 className="col-span-1 font-display text-[22px] font-semibold md:col-span-1">
                {s.title}
              </h3>
              <p className="col-span-2 max-w-[460px] text-[15.5px] text-ink-soft md:col-span-1">
                {s.body}
              </p>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
