"use client";
import { AnimatePresence, m } from "framer-motion";
import { Minus, Plus } from "lucide-react";
import type { Faq } from "../data/faqs";
import { EASE } from "../theme";

interface Props {
  faq: Faq;
  open: boolean;
  onToggle: () => void;
}

export default function FaqAccordionItem({ faq, open, onToggle }: Props) {
  const panelId = `faq-panel-${faq.id}`;
  const btnId = `faq-btn-${faq.id}`;
  const Icon = open ? Minus : Plus;
  return (
    <m.li layout transition={{ duration: 0.5, ease: EASE }} className="overflow-hidden rounded-2xl border border-v-line bg-v-card">
      <h3>
        <button
          id={btnId}
          aria-expanded={open}
          aria-controls={panelId}
          onClick={onToggle}
          className="flex min-h-[63px] w-full items-center justify-between gap-4 rounded-2xl px-6 py-5 text-left text-sm font-medium leading-5 text-v-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-v-pink"
        >
          {faq.question}
          <Icon className="h-3.5 w-3.5 shrink-0 text-v-pink" aria-hidden />
        </button>
      </h3>
      <AnimatePresence initial={false}>
        {open && (
          <m.div
            id={panelId}
            role="region"
            aria-labelledby={btnId}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.5, ease: EASE }}
          >
            <p className="px-6 pb-[26px] pt-0.5 text-xs leading-[19px] text-v-muted">{faq.answer}</p>
          </m.div>
        )}
      </AnimatePresence>
    </m.li>
  );
}
