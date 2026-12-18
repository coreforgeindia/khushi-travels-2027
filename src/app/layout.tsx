import type { Metadata, Viewport } from "next";
import "./globals.css";
import { SITE_CONFIG } from "@/lib/constants";

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://khushitravel.in"
  ),
  title: `${SITE_CONFIG.brandName} | Karnataka Vehicle Rental & Karnataka Tourism Packages`,
  description:
    "Karnataka Vehicle Rental & Karnataka Tourism specialists in Bangalore. Rent white Force Urbania, Tempo Travellers, Innova Crysta & AC Coaches, or explore Karnataka district tour packages.",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
  },
  keywords: [
    "Karnataka Vehicle Rental",
    "Karnataka Tourism",
    "Khushi Tours And Travels",
    "Khushi Travels Bangalore",
    "Tempo Traveller rental Karnataka",
    "Force Urbania rental Bangalore",
    "Innova Crysta rental Karnataka",
    "Explore Karnataka tour packages",
    "Kodigehalli Vidyaranyapura travels",
    "Bangalore outstation vehicle rental",
  ],
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#1769AA",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-white text-[#171717] antialiased selection:bg-[#1769AA]/15 selection:text-[#103B63]">
        {children}
      </body>
    </html>
  );
}
