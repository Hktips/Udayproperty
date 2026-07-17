import Reveal from "./Reveal";

export default function Testimonial() {
  return (
    <section className="bg-navy py-28 text-paper">
      <div className="mx-auto max-w-[760px] px-8">
        <Reveal>
          <blockquote className="font-display text-[clamp(24px,3vw,34px)] font-medium italic leading-snug">
            &ldquo;We wanted a 6% Kisan Kota plot but couldn&apos;t get a
            straight answer from anyone on the paperwork. Uday sorted the
            quota approval, showed us three options, and we registered
            within a month.&rdquo;
          </blockquote>
          <cite className="mt-8 block font-sans text-[14.5px] font-semibold not-italic text-gold-soft">
            Satpal Yadav — Kisan Kota plot buyer, Sonipat
          </cite>
        </Reveal>
      </div>
    </section>
  );
}
