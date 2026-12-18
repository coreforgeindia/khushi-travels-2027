"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Download, FileText } from "lucide-react";

const BROCHURES = [
  {
    num: "01",
    title: "21 Reasons to Visit Karnataka",
    subtitle: "Complete Karnataka Highlights",
    href: "/brochures/01-21-reasons-to-visit-karnataka.pdf",
  },
  {
    num: "02",
    title: "Nature & Adventure Guide",
    subtitle: "Treks, Falls & Ghats",
    href: "/brochures/02-nature-adventure-karnataka-guide.pdf",
  },
  {
    num: "03",
    title: "Coastal Karnataka Guide",
    subtitle: "Gokarna, Udupi & Mangalore",
    href: "/brochures/03-coastal-karnataka-guide.pdf",
  },
  {
    num: "04",
    title: "Wildlife Safari Guide",
    subtitle: "Kabini, Bandipur & Kali",
    href: "/brochures/04-wildlife-safari-karnataka-guide.pdf",
  },
  {
    num: "05",
    title: "Heritage Sites Guide",
    subtitle: "Hampi, Badami & Belur",
    href: "/brochures/05-heritage-sites-karnataka-guide.pdf",
  },
  {
    num: "06",
    title: "Karnataka Vehicle Rental Tariff",
    subtitle: "2027 White-Fleet Rate Card",
    href: "/brochures/06-karnataka-vehicle-rental-tariff.pdf",
  },
];

export function TreasuresOfKarnataka() {
  return (
    <section
      id="karnataka-treasures"
      aria-label="Discover and explore the treasures of Karnataka"
      className="border-t border-[#E5E7EB] bg-white py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center lg:text-left">
          <h2 className="text-2xl font-bold tracking-tight text-[#0D4A3E] sm:text-4xl">
            Discover &amp; Explore the Treasures of{" "}
            <span className="underline decoration-[#D93829] decoration-wavy underline-offset-8">
              Karnataka
            </span>
          </h2>
        </div>

        <div className="mt-8 grid grid-cols-1 items-center gap-8 lg:mt-10 lg:grid-cols-12 lg:gap-10">
          {/* Left: Visual Postcard Collage + Nearby Attractions CTA */}
          <div className="flex flex-col items-center text-center lg:col-span-5">
            <div className="relative grid w-full max-w-sm grid-cols-2 gap-3 sm:gap-4">
              <motion.div
                whileHover={{ rotate: -2, scale: 1.03 }}
                className="relative aspect-[4/3] overflow-hidden rounded-2xl border-4 border-white bg-[#F5F8FC] shadow-lg -rotate-2"
              >
                <Image
                  src="/images/karnataka/mysore-palace.jpg"
                  alt="Mysuru Palace illuminated heritage"
                  fill
                  sizes="200px"
                  className="object-cover"
                />
                <span className="absolute right-2 bottom-2 rounded-md bg-white/95 px-2 py-0.5 text-[10px] font-bold text-[#103B63]">
                  Mysuru Palace
                </span>
              </motion.div>

              <motion.div
                whileHover={{ rotate: 2, scale: 1.03 }}
                className="relative mt-4 aspect-[4/3] overflow-hidden rounded-2xl border-4 border-white bg-[#F5F8FC] shadow-lg rotate-2"
              >
                <Image
                  src="/images/weekend-packages/hampi.jpg"
                  alt="Hampi Stone Chariot UNESCO heritage"
                  fill
                  sizes="200px"
                  className="object-cover"
                />
                <span className="absolute right-2 bottom-2 rounded-md bg-white/95 px-2 py-0.5 text-[10px] font-bold text-[#103B63]">
                  Hampi Heritage
                </span>
              </motion.div>

              <motion.div
                whileHover={{ rotate: 1, scale: 1.03 }}
                className="relative -mt-2 aspect-[4/3] overflow-hidden rounded-2xl border-4 border-white bg-[#F5F8FC] shadow-lg rotate-1"
              >
                <Image
                  src="/images/weekend-packages/coorg.jpg"
                  alt="Coorg misty hills in Karnataka"
                  fill
                  sizes="200px"
                  className="object-cover"
                />
                <span className="absolute right-2 bottom-2 rounded-md bg-white/95 px-2 py-0.5 text-[10px] font-bold text-[#103B63]">
                  Coorg Hills
                </span>
              </motion.div>

              <motion.div
                whileHover={{ rotate: -2, scale: 1.03 }}
                className="relative mt-2 aspect-[4/3] overflow-hidden rounded-2xl border-4 border-white bg-[#F5F8FC] shadow-lg -rotate-2"
              >
                <Image
                  src="/images/weekend-packages/gokarna.jpg"
                  alt="Gokarna Om Beach in Coastal Karnataka"
                  fill
                  sizes="200px"
                  className="object-cover"
                />
                <span className="absolute right-2 bottom-2 rounded-md bg-white/95 px-2 py-0.5 text-[10px] font-bold text-[#103B63]">
                  Gokarna Coast
                </span>
              </motion.div>
            </div>

            <p className="mt-6 text-sm font-medium text-[#344054]">
              Iconic landmarks, hidden gems and local favourites.{" "}
              <span className="block font-semibold text-[#0D4A3E]">
                All within your reach
              </span>
            </p>

            <Link
              href="/local-trips"
              className="mt-4 inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#0D4A3E] px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#103B63]"
            >
              <span>Find nearby Attractions</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          {/* Right: Coffee Table Downloadable PDF Booklets */}
          <div className="rounded-3xl border border-[#E7E3D8] bg-[#F7F6F0] p-5 sm:p-8 lg:col-span-7">
            <h3 className="text-lg font-bold text-[#171717] sm:text-xl">
              Download &amp; Explore Karnataka Tourism Booklets &amp; Rental
              Brochures
            </h3>
            <p className="mt-1 text-xs text-[#667085] sm:text-sm">
              Tap any guide below to download a free printable PDF brochure.
            </p>

            <div className="mt-6 grid grid-cols-2 gap-3.5 sm:grid-cols-3 sm:gap-4">
              {BROCHURES.map((doc) => (
                <a
                  key={doc.num}
                  href={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${doc.href}`}
                  download
                  className="group relative flex min-h-[155px] flex-col justify-between rounded-2xl border border-[#E5D59A] bg-[#F8E7A6] p-4 shadow-xs transition-all duration-200 hover:-translate-y-1 hover:border-[#D4B456] hover:shadow-md"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <FileText
                        className="h-4 w-4 text-[#8C6D1F]"
                        aria-hidden="true"
                      />
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#8C6D1F]">
                        PDF Guide
                      </span>
                    </div>
                    <h4 className="mt-2 text-sm font-bold leading-snug text-[#171717] group-hover:text-[#0D4A3E]">
                      {doc.title}
                    </h4>
                    <p className="mt-1 text-[11px] text-[#5C4B1C]">
                      {doc.subtitle}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-[#E5D59A] pt-2.5">
                    <span className="text-xs font-bold text-[#5C4B1C]">
                      {doc.num}
                    </span>
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-white/80 text-[#0D4A3E] shadow-2xs transition-colors group-hover:bg-[#0D4A3E] group-hover:text-white">
                      <Download className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </a>
              ))}
            </div>

            {/* Decorative wooden shelf bar matching reference */}
            <div
              aria-hidden="true"
              className="mt-4 h-3 w-full rounded-full bg-gradient-to-b from-[#B98552] to-[#8C5B32] shadow-sm"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
