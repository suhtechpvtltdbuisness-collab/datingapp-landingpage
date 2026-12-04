"use client";
import { useState } from "react";
import FaqAccordionItem from "./FaqAccordionItem";
import { container, eyebrow, heading } from "./ui";
import { faqs as defaultFaqs, type Faq } from "../data/faqs";

export default function FaqSection({ faqs: propFaqs }: { faqs?: Faq[] }) {
  const faqs = propFaqs && propFaqs.length > 0 ? propFaqs : defaultFaqs;
  const [openId, setOpenId] = useState<string | null>(faqs[0]?.id ?? null);
  return (
    <section id="faq" aria-labelledby="faq-title" className="scroll-mt-20">
      <div className={`${container} grid gap-8 py-12 lg:grid-cols-[384px_minmax(0,1fr)] lg:gap-6`}>
        <div>
          <p className={eyebrow}>Let&rsquo;s clear things up</p>
          <h2 id="faq-title" className={`mt-5 ${heading} lg:!text-[40px] lg:!leading-[46px]`}>
            Good Questions,<br />Honest Answers
          </h2>
          <p className="mt-5 text-[13px] leading-5 text-v-muted">
            A little clarity goes a long way.<br />Need a hand? Visit Profile → Help in the app.
          </p>
        </div>
        <ul className="space-y-2">
          {faqs.map((f) => (
            <FaqAccordionItem key={f.id} faq={f} open={openId === f.id} onToggle={() => setOpenId(openId === f.id ? null : f.id)} />
          ))}
        </ul>
      </div>
    </section>
  );
}
