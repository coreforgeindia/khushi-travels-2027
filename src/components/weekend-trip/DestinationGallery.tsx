import Image from "next/image";
import type { TripImage } from "@/types/weekendTrip";

interface DestinationGalleryProps {
  images: TripImage[];
}

export function DestinationGallery({ images }: DestinationGalleryProps) {
  const [mainImage, secondImage, thirdImage, fourthImage] = images;

  if (!mainImage) {
    return null;
  }

  const supportingImages = [secondImage, thirdImage, fourthImage].filter(
    (img): img is TripImage => Boolean(img)
  );

  return (
    <section aria-label="Destination photo gallery" className="mt-4 sm:mt-5">
      <div className="grid grid-cols-1 gap-3 md:grid-cols-12 md:gap-3.5">
        {/* Main Featured Photo */}
        <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-[#F5F8FC] md:col-span-6 md:aspect-auto md:h-[360px] lg:h-[400px]">
          <Image
            src={mainImage.src}
            alt={mainImage.alt}
            fill
            priority
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover object-center"
          />
        </div>

        {/* Supporting Photos Grid */}
        {supportingImages.length > 0 ? (
          <div className="grid grid-cols-3 gap-2.5 md:col-span-6 md:grid-cols-2 md:gap-3.5">
            {supportingImages.map((image, idx) => (
              <div
                key={image.src}
                className={`relative aspect-[4/3] overflow-hidden rounded-xl bg-[#F5F8FC] sm:rounded-2xl md:aspect-auto ${
                  idx === 0 && supportingImages.length === 3
                    ? "md:col-span-2 md:h-[173px] lg:h-[193px]"
                    : "md:h-[173px] lg:h-[193px]"
                }`}
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(max-width: 768px) 33vw, 25vw"
                  className="object-cover object-center"
                />
              </div>
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}
