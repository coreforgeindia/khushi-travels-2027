import Image from "next/image";
import Link from "next/link";
import {
  ChevronRight,
  Clock,
  ExternalLink,
  Facebook,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  Youtube,
} from "lucide-react";
import { LEGAL_LINKS, NAV_ITEMS, SITE_CONFIG } from "@/lib/constants";
import { getWhatsAppEnquiryUrl } from "@/lib/utils";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      id="contact"
      className="relative overflow-hidden bg-gradient-to-b from-[#072642] via-[#062038] to-[#041628] text-white"
    >
      <div className="mx-auto max-w-7xl px-4 pt-14 pb-8 sm:px-6 lg:px-8 lg:pt-16">
        {/* 4-Column Layout matching reference */}
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Col 1: Brand */}
          <div className="lg:col-span-3 lg:border-r lg:border-white/10 lg:pr-6">
            <Link
              href="/"
              aria-label={`${SITE_CONFIG.brandName} Home`}
              className="block w-fit rounded-lg transition-opacity hover:opacity-90"
            >
              <Image
                src={SITE_CONFIG.footerLogoPath}
                alt={SITE_CONFIG.brandName}
                width={835}
                height={361}
                className="block h-auto w-[136px] object-contain object-left sm:w-[148px]"
              />
            </Link>

            <p className="mt-4 text-base font-bold text-white">
              {SITE_CONFIG.brandName}
            </p>
            <p className="mt-0.5 text-xs font-medium text-[#93C5FD]">
              {SITE_CONFIG.brandAliases}
            </p>
            <p className="mt-3 text-xs leading-relaxed text-white/75 sm:text-sm">
              Domestic travel planning from Bengaluru across India — connecting
              families, couples, and groups with thoughtfully paced holiday,
              pilgrimage, and weekend packages.
            </p>

            <div className="mt-5 flex items-center gap-2.5">
              <a
                href="#social-instagram"
                aria-label="Instagram"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/20 bg-white/5 text-white/90 transition-colors hover:border-[#1769AA] hover:bg-[#1769AA]"
              >
                <Instagram className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#social-facebook"
                aria-label="Facebook"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/20 bg-white/5 text-white/90 transition-colors hover:border-[#1769AA] hover:bg-[#1769AA]"
              >
                <Facebook className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#social-youtube"
                aria-label="YouTube"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/20 bg-white/5 text-white/90 transition-colors hover:border-[#1769AA] hover:bg-[#1769AA]"
              >
                <Youtube className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div className="lg:col-span-2 lg:border-r lg:border-white/10 lg:pr-6">
            <h2 className="text-base font-bold text-white">Quick Links</h2>
            <nav aria-label="Footer Quick Links" className="mt-4">
              <ul className="space-y-2.5">
                {[
                  ...NAV_ITEMS,
                  { label: "2027 Travel Blogs", href: "/blog" },
                  { label: "FAQ (200+ Answers)", href: "/faq" },
                ].map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className="inline-flex items-center gap-1.5 text-sm text-white/80 transition-colors hover:text-[#FACC15]"
                    >
                      <ChevronRight
                        className="h-3.5 w-3.5 text-white/50"
                        aria-hidden="true"
                      />
                      <span>{item.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Col 3: Contact & Office Address */}
          <div className="lg:col-span-3 lg:border-r lg:border-white/10 lg:pr-6">
            <h2 className="text-base font-bold text-white">
              Contact &amp; Office Address
            </h2>
            <ul className="mt-4 space-y-3.5 text-xs leading-relaxed text-white/80 sm:text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#FACC15]"
                  aria-hidden="true"
                />
                <a
                  href={SITE_CONFIG.googleMapsLocationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white hover:underline"
                >
                  {SITE_CONFIG.address}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#FACC15]"
                  aria-hidden="true"
                />
                <span>{SITE_CONFIG.operatingHours}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone
                  className="h-4 w-4 shrink-0 text-[#FACC15]"
                  aria-hidden="true"
                />
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="font-semibold text-white hover:text-[#FACC15]"
                >
                  {SITE_CONFIG.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail
                  className="h-4 w-4 shrink-0 text-[#FACC15]"
                  aria-hidden="true"
                />
                <a
                  href={SITE_CONFIG.emailHref}
                  className="break-all font-medium text-white hover:text-[#FACC15]"
                >
                  {SITE_CONFIG.email}
                </a>
              </li>
            </ul>
          </div>

          {/* Col 4: Small Cute Google Map + Action Buttons */}
          <div className="lg:col-span-4">
            <div className="overflow-hidden rounded-2xl border border-white/20 bg-white/5 shadow-lg">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3886.5793278636365!2d77.5742035!3d13.0624275!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae3f9fafc766a9%3A0x7e249a24a6f0778c!2sKhushi%20Tours%20And%20Travels!5e0!3m2!1sen!2sin!4v1796979285544!5m2!1sen!2sin"
                title="Khushi Tours And Travels Location Map"
                width="600"
                height="450"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                className="h-40 w-full sm:h-44"
              />
            </div>

            <div className="mt-3.5 grid grid-cols-3 gap-2">
              <a
                href={SITE_CONFIG.googleMapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-lg bg-[#1769AA] px-2.5 py-2 text-[11px] font-semibold text-white transition-colors hover:bg-[#1E7BC4]"
              >
                <Navigation className="h-3.5 w-3.5 shrink-0" />
                <span className="truncate">Get Directions</span>
              </a>
              <a
                href={SITE_CONFIG.googleMapsLocationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-lg border border-white/20 bg-white/5 px-2.5 py-2 text-[11px] font-semibold text-white transition-colors hover:bg-white/15"
              >
                <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                <span className="truncate">Google Maps</span>
              </a>
              <a
                href={getWhatsAppEnquiryUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-lg border border-[#25D366]/40 bg-[#25D366]/15 px-2.5 py-2 text-[11px] font-semibold text-white transition-colors hover:bg-[#25D366]/30"
              >
                <MessageCircle className="h-3.5 w-3.5 shrink-0 text-[#4ADE80]" />
                <span className="truncate">WhatsApp</span>
              </a>
            </div>
          </div>
        </div>

        {/* Gold-Blue Accent Hairline & Legal Bottom Bar */}
        <div className="mt-12 h-px w-full bg-gradient-to-r from-[#FACC15]/70 via-[#1769AA]/60 to-transparent" />
        <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between lg:pr-16">
          <p className="text-xs text-white/70">
            &copy; {currentYear} {SITE_CONFIG.brandName}. All rights reserved.
          </p>
          <ul className="flex flex-wrap items-center gap-x-5 gap-y-2">
            {LEGAL_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-xs text-white/75 underline-offset-4 hover:text-[#FACC15] hover:underline"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
