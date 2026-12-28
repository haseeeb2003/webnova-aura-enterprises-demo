"use client";

import React, { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import type { FaqItem, PageContent } from "@/types/cms";
import { SpeechBadge } from "@/components/ui/SpeechBadge";

export interface FaqAccordionSectionProps {
  pages: PageContent;
  faqs: FaqItem[];
  standalone?: boolean;
}

export function FaqAccordionSection({
  pages,
  faqs,
  standalone = false,
}: FaqAccordionSectionProps) {
  const prefersReducedMotion = useReducedMotion();

  const visibleFaqs = [...(faqs ?? [])]
    .filter((f) => f.isVisible !== false)
    .sort((a, b) => (a.orderIndex ?? 0) - (b.orderIndex ?? 0));

  const categories = Array.from(
    new Set(visibleFaqs.map((f) => f.category).filter(Boolean))
  );

  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [openId, setOpenId] = useState<string | null>(
    visibleFaqs[0]?.id ?? null
  );

  const filteredFaqs =
    selectedCategory === "All"
      ? visibleFaqs
      : visibleFaqs.filter((f) => f.category === selectedCategory);

  const handleToggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="bg-[#FAF8F4] py-20 lg:py-28 px-5 sm:px-10 overflow-hidden"
    >
      <div className="max-w-[960px] mx-auto">
        {/* Header (Uses h2 to preserve single-H1 semantic hierarchy on /process & /contact) */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="text-left sm:text-center max-w-[720px] sm:mx-auto"
        >
          <SpeechBadge label={pages.faqBadge} bg="#FFE27A" />
          <h2
            id="faq-heading"
            className="mt-5 font-display font-bold text-[34px] sm:text-[46px] lg:text-[52px] leading-[1.05] tracking-[-0.035em] text-[#141414]"
          >
            {pages.faqHeading}
          </h2>
          <p className="mt-4 text-[16px] leading-[1.65] text-[#4A4640]">
            {pages.faqSubtitle}
          </p>
        </motion.div>

        {/* Optional Category Filter Pills when standalone or multiple categories */}
        {standalone && categories.length > 1 && (
          <div
            role="group"
            aria-label="Filter common questions by topic"
            className="mt-8 flex flex-wrap items-center sm:justify-center gap-2"
          >
            {["All", ...categories].map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  aria-pressed={active}
                  className={`rounded-full px-4 py-2 text-[13px] font-semibold transition-colors ${
                    active
                      ? "bg-[#141414] text-white"
                      : "bg-white text-[#141414] border border-[#141414]/12 hover:border-[#141414]/35"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        )}

        {/* Accordion List */}
        <div className="mt-12 space-y-3.5">
          {filteredFaqs.map((faq, idx) => {
            const isOpen = openId === faq.id;
            const panelId = `faq-panel-${faq.id}`;
            const triggerId = `faq-trigger-${faq.id}`;

            return (
              <motion.div
                key={faq.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.45,
                  delay: prefersReducedMotion ? 0 : idx * 0.04,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`rounded-[26px] border-2 transition-colors duration-300 ${
                  isOpen
                    ? "bg-[#FFF7D6] border-[#FFE27A] shadow-card"
                    : "bg-white border-[#141414]/10 hover:border-[#141414]/25"
                }`}
              >
                <h3>
                  <button
                    id={triggerId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => handleToggle(faq.id)}
                    className="w-full text-left px-6 py-5 sm:px-8 sm:py-6 flex items-start sm:items-center justify-between gap-4"
                  >
                    <div className="space-y-1.5 min-w-0">
                      {faq.category && (
                        <span
                          className={`inline-block rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-[0.06em] ${
                            isOpen
                              ? "bg-[#FFE27A] text-[#141414]"
                              : "bg-[#FAF8F4] text-[#8C877E] border border-[#141414]/10"
                          }`}
                        >
                          {faq.category}
                        </span>
                      )}
                      <span className="block font-display font-bold text-[18px] sm:text-[21px] leading-[1.28] tracking-[-0.02em] text-[#141414]">
                        {faq.question}
                      </span>
                    </div>

                    <span
                      className={`w-9 h-9 rounded-full inline-flex items-center justify-center shrink-0 transition-colors duration-200 mt-1 sm:mt-0 ${
                        isOpen
                          ? "bg-[#141414] text-[#FFE27A]"
                          : "bg-[#FAF8F4] text-[#141414] border border-[#141414]/12"
                      }`}
                      aria-hidden="true"
                    >
                      {isOpen ? (
                        <Minus className="w-4 h-4 stroke-[2.5]" />
                      ) : (
                        <Plus className="w-4 h-4 stroke-[2.5]" />
                      )}
                    </span>
                  </button>
                </h3>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      role="region"
                      aria-labelledby={triggerId}
                      initial={
                        prefersReducedMotion
                          ? { opacity: 1 }
                          : { height: 0, opacity: 0 }
                      }
                      animate={{ height: "auto", opacity: 1 }}
                      exit={
                        prefersReducedMotion
                          ? { opacity: 0 }
                          : { height: 0, opacity: 0 }
                      }
                      transition={{
                        duration: 0.28,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-6 sm:px-8 sm:pb-7 pt-1 border-t border-[#141414]/10">
                        <p className="text-[15.5px] leading-[1.7] text-[#4A4640]">
                          {faq.answer}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default FaqAccordionSection;
