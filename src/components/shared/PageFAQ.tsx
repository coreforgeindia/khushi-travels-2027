"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ChevronDown, HelpCircle } from "lucide-react";
import { ensureTenFaqs } from "@/data/faqs200";
import type { FaqItem } from "@/data/masterCatalogue";

interface PageFAQProps {
  title?: string;
  subtitle?: string;
  items: FaqItem[];
  category?: string;
}

export function PageFAQ({
  title = "Frequently Asked Questions",
  subtitle = "Clear answers on bookings, pricing, routes, and inclusions.",
  items,
  category,
}: PageFAQProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  if (!items || items.length === 0) return null;

  const tenFaqs = ensureTenFaqs(items, category);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: tenFaqs.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <section
      aria-label={title}
      className="border-t border-[#E5E7EB] bg-[#F8FAFC] py-12 sm:py-16"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-3 inline-flex items-center gap-1.5 rounded-full bg-[#E8F2FB] px-3 py-1 text-xs font-semibold text-[#1769AA]">
            <HelpCircle className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Traveler FAQ</span>
          </div>
          <h2 className="text-2xl font-bold tracking-tight text-[#103B63] sm:text-3xl">
            {title}
          </h2>
          <p className="mt-2 text-sm text-[#667085] sm:text-base">{subtitle}</p>
        </div>

        <div className="space-y-3">
          {tenFaqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={faq.question}
                className="overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-2xs transition-colors hover:border-[#1769AA]/40"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold text-[#171717] sm:px-6 sm:text-base"
                >
                  <span>{faq.question}</span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-[#1769AA] transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                    aria-hidden="true"
                  />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen ? (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.22, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <div className="border-t border-[#F1F5F9] px-5 pt-3 pb-4 text-sm leading-relaxed text-[#475467] sm:px-6">
                        {faq.answer}
                      </div>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        <div className="mt-8 text-center">
          <Link
            href="/faq"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#D0D5DD] bg-white px-5 py-2.5 text-xs font-semibold text-[#103B63] shadow-2xs transition-colors hover:border-[#1769AA] hover:text-[#1769AA] sm:text-sm"
          >
            <span>Browse All 200 Travel &amp; Rental FAQs</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
