import { Quote } from "lucide-react";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { TESTIMONIAL_PLACEHOLDERS } from "@/lib/constants";

export function Testimonials() {
  return (
    <section
      id="testimonials"
      aria-label="Customer testimonials"
      className="border-t border-[#E5E7EB] bg-[#F5F8FC] py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading title="Traveller Stories" />

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3 lg:mt-10 lg:gap-6">
          {TESTIMONIAL_PLACEHOLDERS.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between rounded-2xl border border-[#E5E7EB] bg-white p-6 shadow-sm"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#F5F8FC] text-[#1769AA]">
                    <Quote className="h-4 w-4" aria-hidden="true" />
                  </span>
                  {item.isPlaceholder ? (
                    <span className="rounded-full border border-[#E5E7EB] bg-[#F5F8FC] px-2.5 py-1 text-[11px] font-medium text-[#667085]">
                      Awaiting Verified Review
                    </span>
                  ) : null}
                </div>

                <p className="mt-4 text-sm leading-relaxed text-[#667085]">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>

              <div className="mt-6 border-t border-[#E5E7EB] pt-4">
                <p className="text-sm font-semibold text-[#171717]">
                  {item.authorLabel}
                </p>
                <p className="text-xs text-[#667085]">{item.tripLabel}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
