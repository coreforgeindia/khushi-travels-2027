import Image from "next/image";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { TRAVEL_GALLERY_ITEMS } from "@/lib/constants";

export function TravelGallery() {
  return (
    <section
      id="travel-gallery"
      aria-label="Travel experiences and gallery"
      className="border-t border-[#E5E7EB] bg-white py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading title="Across India in Frames" />

        <div className="mt-8 grid grid-cols-2 gap-3.5 sm:gap-5 md:grid-cols-3 lg:mt-10">
          {TRAVEL_GALLERY_ITEMS.map((item) => (
            <figure
              key={item.id}
              className="group relative aspect-[4/3] overflow-hidden rounded-xl bg-[#F5F8FC] sm:rounded-2xl"
            >
              <Image
                src={item.image}
                alt={item.imageAlt}
                fill
                sizes="(max-width: 768px) 50vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#171717]/80 via-transparent to-transparent"
              />
              <figcaption className="absolute inset-x-0 bottom-0 p-3 sm:p-4">
                <p className="text-xs font-semibold text-white sm:text-sm">
                  {item.title}
                </p>
                <p className="text-[11px] text-white/80 sm:text-xs">
                  {item.location}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
