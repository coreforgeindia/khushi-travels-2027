import type { MetadataRoute } from "next";
import { TRAVEL_BLOGS_2027 } from "@/data/blogs2027";
import { INDIA_STATES } from "@/data/indiaStates";
import { KARNATAKA_DISTRICTS } from "@/data/karnatakaDistricts";
import {
  LOCAL_TRIPS,
  MASTER_DESTINATIONS,
  MASTER_PACKAGES,
  OUTSTATION_ROUTES,
  VEHICLE_FLEET,
} from "@/data/masterCatalogue";
import { WEEKEND_PACKAGE_DESTINATIONS } from "@/data/weekendPackages";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl =
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://khushitravel.in";
  const now = new Date();

  const staticRoutes = [
    "",
    "/about",
    "/packages",
    "/weekend-packages",
    "/fleet",
    "/local-trips",
    "/routes",
    "/destinations",
    "/blog",
    "/faq",
    "/contact",
    "/privacy-policy",
    "/terms-and-conditions",
    "/cancellation-policy",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1.0 : 0.85,
  }));

  const packageRoutes = MASTER_PACKAGES.map((p) => ({
    url: `${baseUrl}/packages/${p.slug}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  const weekendRoutes = WEEKEND_PACKAGE_DESTINATIONS.map((w) => ({
    url: `${baseUrl}/weekend-packages/${w.slug}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  const fleetRoutes = VEHICLE_FLEET.map((v) => ({
    url: `${baseUrl}/fleet/${v.slug}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  const localTripRoutes = LOCAL_TRIPS.map((t) => ({
    url: `${baseUrl}/local-trips/${t.slug}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.75,
  }));

  const outstationRoutes = OUTSTATION_ROUTES.map((r) => ({
    url: `${baseUrl}/routes/${r.slug}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.75,
  }));

  const destinationRoutes = MASTER_DESTINATIONS.map((d) => ({
    url: `${baseUrl}/destinations/${d.slug}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  const blogRoutes = TRAVEL_BLOGS_2027.map((b) => ({
    url: `${baseUrl}/blog/${b.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const karnatakaRoutes = KARNATAKA_DISTRICTS.map((d) => ({
    url: `${baseUrl}/karnataka/${d.id}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.85,
  }));

  const indiaRoutes = INDIA_STATES.map((s) => ({
    url: `${baseUrl}/india/${s.id}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.85,
  }));

  return [
    ...staticRoutes,
    ...packageRoutes,
    ...weekendRoutes,
    ...fleetRoutes,
    ...localTripRoutes,
    ...outstationRoutes,
    ...destinationRoutes,
    ...karnatakaRoutes,
    ...indiaRoutes,
    ...blogRoutes,
  ];
}
