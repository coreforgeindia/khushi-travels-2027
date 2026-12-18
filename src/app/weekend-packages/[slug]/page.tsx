import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { TripDetailPage } from "@/components/weekend-trip/TripDetailPage";
import {
  getAllWeekendTripSlugs,
  getWeekendTripBySlug,
} from "@/data/weekendTrips";

interface WeekendPackageRouteProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getAllWeekendTripSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: WeekendPackageRouteProps): Promise<Metadata> {
  const { slug } = await params;
  const trip = getWeekendTripBySlug(slug);

  if (!trip) {
    return {
      title: "Weekend Package Not Found",
    };
  }

  return {
    metadataBase: new URL(
      process.env.NEXT_PUBLIC_SITE_URL ?? "https://khushitravel.in"
    ),
    title: trip.seo.title,
    description: trip.seo.description,
    keywords: trip.seo.keywords,
    alternates: {
      canonical: `/weekend-packages/${trip.slug}`,
    },
    openGraph: {
      title: trip.seo.title,
      description: trip.seo.description,
      type: "website",
      images: trip.images[0]
        ? [
            {
              url: trip.images[0].src,
              alt: trip.images[0].alt,
            },
          ]
        : undefined,
    },
  };
}

export default async function WeekendPackageDetailRoute({
  params,
}: WeekendPackageRouteProps) {
  const { slug } = await params;
  const trip = getWeekendTripBySlug(slug);

  if (!trip) {
    notFound();
  }

  return <TripDetailPage trip={trip} />;
}
