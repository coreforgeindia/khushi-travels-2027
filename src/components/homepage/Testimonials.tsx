"use client";

import { motion } from "framer-motion";
import { Briefcase, MapPin, Star, Users } from "lucide-react";
import { TESTIMONIAL_PLACEHOLDERS } from "@/lib/constants";

const STATS = [
  { icon: Briefcase, value: "1,500+", label: "Trips Organised" },
  { icon: Users, value: "25,000+", label: "Happy Travellers" },
  { icon: MapPin, value: "100+", label: "Destinations" },
  { icon: Star, value: "4.8/5", label: "Traveller Rating" },
];

export function Testimonials() {
  const items = TESTIMONIAL_PLACEHOLDERS.slice(0, 3);

  return (
    <section
      id="testimonials"
      aria-label="What our travellers say"
      className="relative overflow-hidden border-t border-[#E5E7EB] bg-gradient-to-b from-[#F5F8FC] via-white to-[#EEF5FC] py-14 sm:py-18 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Centered Editorial Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-serif text-3xl font-bold tracking-tight text-[#0A2E4D] sm:text-4xl">
            What Our <span className="text-[#1769AA]">Travellers</span> Say
          </h2>
          <p className="mt-2.5 text-sm text-[#475467] sm:text-base">
            Real experiences from happy travellers who explored India with
            Khushi Tours &amp; Travels.
          </p>
        </div>

        {/* 3-Column Review Cards (center card highlighted matching reference) */}
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3 lg:gap-6">
          {items.map((item, idx) => {
            const isCenter = idx === 1;
            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.42, delay: idx * 0.08 }}
                className={`flex flex-col justify-between rounded-2xl bg-white p-6 transition-shadow ${
                  isCenter
                    ? "border-2 border-[#1769AA] shadow-xl shadow-[#1769AA]/10 md:-translate-y-1.5"
                    : "border border-[#E5E7EB] shadow-sm hover:shadow-md"
                }`}
              >
                <div>
                  {/* 5 Gold Stars */}
                  <div className="flex items-center gap-1 text-[#FBBF24]">
                    {Array.from({ length: 5 }).map((_, s) => (
                      <Star
                        key={s}
                        className="h-4 w-4 fill-[#FBBF24] text-[#FBBF24]"
                        aria-hidden="true"
                      />
                    ))}
                  </div>

                  {/* Quote */}
                  <div className="mt-4 flex gap-2.5">
                    <span
                      aria-hidden="true"
                      className="font-serif text-3xl leading-none font-bold text-[#CBD5E1]"
                    >
                      &ldquo;
                    </span>
                    <p className="text-sm leading-relaxed text-[#344054]">
                      {item.quote}
                    </p>
                  </div>
                </div>

                <div className="mt-6 border-t border-[#F1F5F9] pt-4">
                  <p className="text-sm font-bold text-[#103B63]">
                    {item.authorLabel}
                  </p>
                  <p className="mt-0.5 text-xs text-[#667085]">
                    {item.tripLabel}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Carousel Indicator Dots */}
        <div className="mt-6 flex items-center justify-center gap-2">
          <span className="h-1.5 w-4 rounded-full bg-[#CBD5E1]" />
          <span className="h-1.5 w-6 rounded-full bg-[#0066FF]" />
          <span className="h-1.5 w-4 rounded-full bg-[#CBD5E1]" />
        </div>

        {/* Bottom 4-Column Trust Stats Bar */}
        <div className="mt-10 grid grid-cols-2 gap-4 rounded-2xl border border-[#E5E7EB] bg-white/90 px-4 py-5 shadow-sm backdrop-blur-sm sm:grid-cols-4 sm:divide-x sm:divide-[#E5E7EB]">
          {STATS.map((st) => {
            const Icon = st.icon;
            return (
              <div
                key={st.label}
                className="flex items-center justify-center gap-3 px-2"
              >
                <Icon
                  className="h-6 w-6 shrink-0 text-[#1769AA]"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-lg font-bold text-[#103B63] sm:text-xl">
                    {st.value}
                  </p>
                  <p className="text-[11px] font-medium text-[#667085] sm:text-xs">
                    {st.label}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
