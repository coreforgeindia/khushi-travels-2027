"use client";

import { useState, type FormEvent } from "react";
import {
  CheckCircle2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  User,
} from "lucide-react";
import { SITE_CONFIG } from "@/lib/constants";
import { getWhatsAppEnquiryUrl } from "@/lib/utils";

interface EnquiryFormProps {
  tripName: string;
  tripLabel: string;
  intro: string;
}

interface EnquiryFormState {
  name: string;
  email: string;
  countryCode: string;
  phone: string;
  interestedTrip: string;
}

const COUNTRY_CODES = [
  { code: "+91", label: "IN +91" },
  { code: "+971", label: "AE +971" },
  { code: "+65", label: "SG +65" },
  { code: "+44", label: "UK +44" },
  { code: "+1", label: "US +1" },
  { code: "+61", label: "AU +61" },
] as const;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function EnquiryForm({ tripName, tripLabel, intro }: EnquiryFormProps) {
  const defaultTripValue = `I am interested in ${tripLabel}`;

  const [form, setForm] = useState<EnquiryFormState>({
    name: "",
    email: "",
    countryCode: "+91",
    phone: "",
    interestedTrip: defaultTripValue,
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [preparedEnquiry, setPreparedEnquiry] =
    useState<EnquiryFormState | null>(null);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting) return;

    const trimmedName = form.name.trim();
    const trimmedEmail = form.email.trim();
    const digitsOnlyPhone = form.phone.replace(/[^\d]/g, "");
    const trimmedTrip = form.interestedTrip.trim() || defaultTripValue;

    if (!trimmedName) {
      setErrorMsg("Please enter your full name.");
      return;
    }

    if (!EMAIL_PATTERN.test(trimmedEmail)) {
      setErrorMsg("Please enter a valid email address.");
      return;
    }

    if (digitsOnlyPhone.length < 7 || digitsOnlyPhone.length > 15) {
      setErrorMsg("Please enter a valid phone number (7–15 digits).");
      return;
    }

    setIsSubmitting(true);
    setErrorMsg(null);

    const normalized: EnquiryFormState = {
      name: trimmedName,
      email: trimmedEmail,
      countryCode: form.countryCode,
      phone: `${form.countryCode} ${digitsOnlyPhone}`,
      interestedTrip: trimmedTrip,
    };

    setPreparedEnquiry(normalized);
    setIsSubmitting(false);
  };

  const whatsappUrl = preparedEnquiry
    ? getWhatsAppEnquiryUrl(
        `Hello ${SITE_CONFIG.brandName}, my name is ${preparedEnquiry.name}. Email: ${preparedEnquiry.email}, Phone: ${preparedEnquiry.phone}. ${preparedEnquiry.interestedTrip}. Please share upcoming departure dates and details.`
      )
    : getWhatsAppEnquiryUrl(
        `Hello ${SITE_CONFIG.brandName}, I am interested in the ${tripName} weekend trip from Bangalore.`
      );

  return (
    <aside
      id="trip-enquiry-form"
      aria-label={`Enquiry form for ${tripName}`}
      className="w-full lg:sticky lg:top-24"
    >
      <div className="overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-sm">
        {/* Tinted Top Header Matching Reference */}
        <div className="border-b border-[#E5E7EB] bg-[#F5F8FC] px-5 pt-5 pb-4 sm:px-6 sm:pt-6">
          <div className="flex items-center gap-2.5">
            <span
              aria-hidden="true"
              className="h-5 w-1.5 shrink-0 rounded-full bg-[#1769AA]"
            />
            <h2 className="text-xl font-bold text-[#171717]">For Enquiry</h2>
          </div>
          <p className="mt-2.5 text-[13px] leading-[1.6] text-[#667085]">
            {intro}
          </p>
        </div>

        {/* Form Body */}
        <form
          onSubmit={handleSubmit}
          noValidate
          className="space-y-4 p-5 sm:p-6"
        >
          {/* Name */}
          <div className="relative">
            <label htmlFor="enquiry-name" className="sr-only">
              Enter Name
            </label>
            <input
              id="enquiry-name"
              name="name"
              type="text"
              required
              value={form.name}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, name: e.target.value }))
              }
              placeholder="Enter Name"
              autoComplete="name"
              className="min-h-[48px] w-full rounded-xl border border-[#E5E7EB] bg-white py-3 pr-10 pl-3.5 text-sm text-[#171717] placeholder:text-[#667085] transition-colors focus:border-[#1769AA] focus:outline-none"
            />
            <User
              className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-[#667085]"
              aria-hidden="true"
            />
          </div>

          {/* Email */}
          <div className="relative">
            <label htmlFor="enquiry-email" className="sr-only">
              Enter Email ID
            </label>
            <input
              id="enquiry-email"
              name="email"
              type="email"
              required
              value={form.email}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, email: e.target.value }))
              }
              placeholder="Enter Email ID"
              autoComplete="email"
              className="min-h-[48px] w-full rounded-xl border border-[#E5E7EB] bg-white py-3 pr-10 pl-3.5 text-sm text-[#171717] placeholder:text-[#667085] transition-colors focus:border-[#1769AA] focus:outline-none"
            />
            <Mail
              className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-[#667085]"
              aria-hidden="true"
            />
          </div>

          {/* Country Code + Phone */}
          <div className="flex items-stretch gap-2.5">
            <label htmlFor="enquiry-country-code" className="sr-only">
              Country Code
            </label>
            <select
              id="enquiry-country-code"
              name="countryCode"
              value={form.countryCode}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, countryCode: e.target.value }))
              }
              className="min-h-[48px] shrink-0 rounded-xl border border-[#E5E7EB] bg-[#F5F8FC] px-3 text-[13px] font-semibold text-[#171717] transition-colors focus:border-[#1769AA] focus:bg-white focus:outline-none"
            >
              {COUNTRY_CODES.map((c) => (
                <option key={c.code} value={c.code}>
                  {c.label}
                </option>
              ))}
            </select>

            <div className="relative min-w-0 flex-1">
              <label htmlFor="enquiry-phone" className="sr-only">
                Phone Number
              </label>
              <input
                id="enquiry-phone"
                name="phone"
                type="tel"
                required
                value={form.phone}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, phone: e.target.value }))
                }
                placeholder="Phone Number"
                autoComplete="tel-national"
                className="min-h-[48px] w-full rounded-xl border border-[#E5E7EB] bg-white py-3 pr-10 pl-3.5 text-sm text-[#171717] placeholder:text-[#667085] transition-colors focus:border-[#1769AA] focus:outline-none"
              />
              <Phone
                className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-[#667085]"
                aria-hidden="true"
              />
            </div>
          </div>

          {/* Pre-populated Interested Trip */}
          <div className="relative">
            <label htmlFor="enquiry-trip" className="sr-only">
              Interested Trip
            </label>
            <input
              id="enquiry-trip"
              name="interestedTrip"
              type="text"
              readOnly
              value={form.interestedTrip}
              className="min-h-[48px] w-full truncate rounded-xl border border-[#E5E7EB] bg-[#F5F8FC] py-3 pr-10 pl-3.5 text-sm font-medium text-[#171717] focus:border-[#1769AA] focus:outline-none"
            />
            <MapPin
              className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-[#1769AA]"
              aria-hidden="true"
            />
          </div>

          {errorMsg ? (
            <p
              role="alert"
              className="rounded-xl border border-[#DC2626]/25 bg-[#FEF2F2] px-3.5 py-2.5 text-[13px] leading-snug font-medium text-[#991B1B]"
            >
              {errorMsg}
            </p>
          ) : null}

          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex min-h-[48px] w-full items-center justify-center rounded-xl bg-[#1769AA] px-5 py-3 text-[15px] font-semibold text-white shadow-xs transition-colors hover:bg-[#103B63] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1769AA] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSubmitting ? "Preparing..." : "Submit Now"}
          </button>

          {preparedEnquiry ? (
            <div
              role="status"
              aria-live="polite"
              className="rounded-xl border border-[#1769AA]/25 bg-[#F5F8FC] p-4"
            >
              <div className="flex items-start gap-2.5">
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#1769AA]"
                  aria-hidden="true"
                />
                <div className="text-[13px]">
                  <p className="font-semibold text-[#103B63]">
                    Enquiry prepared for {tripName}
                  </p>
                  <p className="mt-1 leading-relaxed text-[#667085]">
                    Click below to send these details directly on WhatsApp, or
                    call our Bengaluru travel desk.
                  </p>
                  <div className="mt-3 flex flex-col gap-2">
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-lg bg-[#1769AA] px-3.5 py-2 text-[13px] font-semibold text-white transition-colors hover:bg-[#103B63]"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      <span>Send via WhatsApp</span>
                    </a>
                    <a
                      href={SITE_CONFIG.phoneHref}
                      className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-lg border border-[#E5E7EB] bg-white px-3.5 py-2 text-[13px] font-semibold text-[#171717] transition-colors hover:border-[#1769AA] hover:text-[#1769AA]"
                    >
                      <Phone className="h-4 w-4 text-[#1769AA]" aria-hidden="true" />
                      <span>Call {SITE_CONFIG.phoneDisplay}</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ) : null}
        </form>
      </div>
    </aside>
  );
}
