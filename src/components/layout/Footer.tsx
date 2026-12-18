import Image from "next/image";
import Link from "next/link";
import {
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
      className="border-t border-[#E5E7EB] bg-[#103B63] text-white"
    >
      <div className="mx-auto max-w-[1520px] px-5 pt-16 pb-7 sm:px-8 sm:pt-16 sm:pb-8 lg:px-10 lg:pt-[72px] lg:pb-8 xl:px-12">
        <div className="grid grid-cols-1 gap-y-10 md:grid-cols-2 md:gap-x-10 md:gap-y-12 lg:grid-cols-[minmax(0,32fr)_minmax(0,23fr)_minmax(0,45fr)] lg:gap-x-12 xl:gap-x-16">
          {/* Column 1: Brand */}
          <div className="min-w-0">
            <Link
              href="/"
              aria-label={`${SITE_CONFIG.brandName} Home`}
              className="block w-fit rounded-lg transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              <Image
                src={SITE_CONFIG.footerLogoPath}
                alt={SITE_CONFIG.brandName}
                width={835}
                height={361}
                className="block h-auto w-[130px] object-contain object-left sm:w-[140px] lg:w-[152px]"
              />
            </Link>

            <p className="mt-[18px] text-[18px] font-semibold leading-[1.3] text-white">
              {SITE_CONFIG.brandName}
            </p>
            <p className="mt-1 text-[13px] font-medium leading-[1.4] text-[#93C5FD]">
              {SITE_CONFIG.brandAliases}
            </p>
            <p className="mt-3.5 max-w-[40ch] text-[15px] font-normal leading-[1.65] text-white/85">
              Domestic travel planning from Bengaluru across India — connecting
              families, couples, and groups with thoughtfully paced holiday,
              pilgrimage, and weekend packages.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href="#social-instagram"
                aria-label="Instagram (Placeholder link)"
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/20 bg-white/8 text-white transition-colors hover:border-white/35 hover:bg-[#1769AA] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <Instagram className="h-[18px] w-[18px]" aria-hidden="true" />
              </a>
              <a
                href="#social-facebook"
                aria-label="Facebook (Placeholder link)"
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/20 bg-white/8 text-white transition-colors hover:border-white/35 hover:bg-[#1769AA] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <Facebook className="h-[18px] w-[18px]" aria-hidden="true" />
              </a>
              <a
                href="#social-youtube"
                aria-label="YouTube (Placeholder link)"
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/20 bg-white/8 text-white transition-colors hover:border-white/35 hover:bg-[#1769AA] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <Youtube className="h-[18px] w-[18px]" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="min-w-0">
            <h2 className="mb-6 text-[16px] font-bold leading-[1.3] tracking-[0.01em] text-white">
              Quick Links
            </h2>
            <nav aria-label="Footer Quick Links">
              <ul className="space-y-3 sm:space-y-3.5">
                {NAV_ITEMS.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className="inline-flex items-center rounded-sm py-1 text-[15px] font-normal leading-[1.5] text-white/80 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Column 3: Contact & Office Address */}
          <div className="min-w-0 md:col-span-2 lg:col-span-1">
            <h2 className="mb-6 text-[16px] font-bold leading-[1.3] tracking-[0.01em] text-white">
              Contact &amp; Office Address
            </h2>
            <ul className="space-y-4 text-[15px] font-normal leading-[1.6] text-white/85">
              <li className="flex items-start gap-3">
                <MapPin
                  className="mt-[3px] h-[18px] w-[18px] shrink-0 text-[#93C5FD]"
                  aria-hidden="true"
                />
                <a
                  href={SITE_CONFIG.googleMapsLocationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="leading-[1.65] text-white/85 transition-colors hover:text-white hover:underline focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  {SITE_CONFIG.address}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Clock
                  className="mt-[3px] h-[18px] w-[18px] shrink-0 text-[#93C5FD]"
                  aria-hidden="true"
                />
                <span>{SITE_CONFIG.operatingHours}</span>
              </li>
              <li className="flex items-start gap-3">
                <Phone
                  className="mt-[3px] h-[18px] w-[18px] shrink-0 text-[#93C5FD]"
                  aria-hidden="true"
                />
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="font-medium text-white transition-colors hover:text-[#93C5FD] hover:underline focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  {SITE_CONFIG.phoneDisplay}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Mail
                  className="mt-[3px] h-[18px] w-[18px] shrink-0 text-[#93C5FD]"
                  aria-hidden="true"
                />
                <a
                  href={SITE_CONFIG.emailHref}
                  className="break-words font-medium text-white transition-colors hover:text-[#93C5FD] hover:underline focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  {SITE_CONFIG.email}
                </a>
              </li>
            </ul>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={SITE_CONFIG.googleMapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[#1769AA] bg-[#1769AA] px-4 py-2.5 text-[14px] font-semibold leading-none whitespace-nowrap text-white shadow-xs transition-colors hover:border-[#1E7BC4] hover:bg-[#1E7BC4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <Navigation className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Get Directions</span>
              </a>

              <a
                href={SITE_CONFIG.googleMapsLocationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/8 px-4 py-2.5 text-[14px] font-semibold leading-none whitespace-nowrap text-white transition-colors hover:border-white/45 hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Google Maps</span>
              </a>

              <a
                href={getWhatsAppEnquiryUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/8 px-4 py-2.5 text-[14px] font-semibold leading-none whitespace-nowrap text-white transition-colors hover:border-[#1769AA] hover:bg-[#1769AA] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>WhatsApp Enquiry</span>
              </a>
            </div>

            {/* Small & Cute Embedded Google Map */}
            <div className="mt-5 max-w-md overflow-hidden rounded-2xl border border-white/20 bg-white/5 shadow-lg">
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
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-12 flex flex-col gap-4 border-t border-white/15 pt-7 sm:mt-14 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[13px] leading-[1.5] text-white/75">
            &copy; {currentYear} {SITE_CONFIG.brandName}. All rights reserved.
          </p>
          <ul className="flex flex-wrap items-center gap-x-6 gap-y-2.5 lg:pr-20">
            {LEGAL_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="inline-flex items-center rounded-sm py-1 text-[13px] leading-[1.5] text-white/75 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
