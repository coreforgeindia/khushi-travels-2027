"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import {
  Car,
  Check,
  CheckCircle2,
  ChevronRight,
  Home,
  Mail,
  MessageCircle,
  Mountain,
  Phone,
  Send,
  User,
  Users,
} from "lucide-react";
import { SITE_CONFIG } from "@/lib/constants";
import { getWhatsAppEnquiryUrl } from "@/lib/utils";

const ENQUIRY_TYPES = [
  { id: "Vehicle Rental", label: "Vehicle Rental", icon: Car },
  { id: "Tour Package", label: "Tour Package", icon: Mountain },
  { id: "Group Travel", label: "Group Travel", icon: Users },
] as const;

interface ContactFormState {
  enquiryType: string;
  name: string;
  contactMode: "Phone" | "Email";
  countryCode: string;
  contactValue: string;
}

const INITIAL_FORM: ContactFormState = {
  enquiryType: "Vehicle Rental",
  name: "",
  contactMode: "Phone",
  countryCode: "+91",
  contactValue: "",
};

function ContactIllustration() {
  return (
    <div className="mx-auto w-full max-w-[390px] sm:max-w-[470px] lg:max-w-[560px]">
      <svg
        viewBox="95 35 370 376"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="h-auto w-full"
      >
        {/* Subtle clouds */}
        <path
          d="M366 72C366 64.5 372 59 379 60C382 52 391 49 398 54C403 52 409 55 410 61C415 62 418 67 417 72H366Z"
          fill="#E5E7EB"
        />
        <path
          d="M412 96C412 90 417 86 422 87C424 81 431 79 436 83C440 82 444 84 445 88C449 89 451 93 450 96H412Z"
          fill="#E5E7EB"
        />

        {/* Soft circular floor shadow */}
        <ellipse cx="268" cy="322" rx="164" ry="86" fill="#F1F5F9" />
        <ellipse cx="144" cy="306" rx="22" ry="12" fill="#E2E8F0" />

        {/* Isometric Smartphone Body (deep slate/blue) */}
        <g>
          {/* Phone side depth */}
          <path
            d="M214 48L227 44C231 43 236 44 240 46L376 112C382 115 386 122 386 130V350C386 357 382 362 376 364L362 369L214 48Z"
            fill="#103B63"
          />
          {/* Phone front bezel */}
          <path
            d="M212 52C212 45 218 41 225 45L362 111C368 114 373 121 373 129V357C373 365 367 369 360 365L223 299C217 296 212 289 212 281V52Z"
            fill="#1E293B"
          />
          {/* Screen surface */}
          <path
            d="M222 65C222 60 226 57 231 60L354 119C359 122 363 127 363 133V344C363 349 359 352 354 349L231 290C226 287 222 282 222 276V65Z"
            fill="#FFFFFF"
          />
          {/* Speaker notch */}
          <path
            d="M276 74L306 89"
            stroke="#64748B"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          {/* "CONTACT US" skewed label inside screen */}
          <text
            x={0}
            y={0}
            fill="#1769AA"
            fontSize="16"
            fontWeight="800"
            letterSpacing="0.8"
            transform="translate(245 104) skewY(25.5)"
          >
            CONTACT US
          </text>

          {/* Inner soft-blue card behind support agent */}
          <path
            d="M242 135C242 128 247 125 253 128L332 166C338 169 342 175 342 182V312C342 319 337 322 331 319L252 281C246 278 242 272 242 265V135Z"
            fill="#DBEAFE"
          />

          {/* Support Representative */}
          <g>
            {/* Torso / Blue Uniform */}
            <path
              d="M262 246C262 226 276 216 293 223C310 230 322 248 322 270V314L262 285V246Z"
              fill="#1769AA"
            />
            {/* Vest overlay */}
            <path
              d="M274 224L293 262L312 242V309L274 291V224Z"
              fill="#103B63"
            />
            {/* Raised waving arm */}
            <path
              d="M265 252L242 232L239 208"
              stroke="#8D5B4C"
              strokeWidth="12"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="239" cy="204" r="7" fill="#8D5B4C" />
            {/* Neck & Head */}
            <rect x="285" y="198" width="14" height="18" rx="6" fill="#8D5B4C" />
            <ellipse cx="292" cy="186" rx="18" ry="20" fill="#8D5B4C" />
            {/* Hair */}
            <path
              d="M273 185C273 168 286 158 301 164C313 169 316 184 313 198C310 190 307 183 301 180C293 176 282 180 273 185Z"
              fill="#171717"
            />
            <circle cx="313" cy="186" r="8" fill="#171717" />
            {/* Headset band & earcup in brand blue */}
            <path
              d="M274 182C274 166 288 158 302 164C311 168 315 177 315 186"
              stroke="#1769AA"
              strokeWidth="4"
              strokeLinecap="round"
            />
            <circle cx="311" cy="188" r="6" fill="#1769AA" />
            <path
              d="M311 190L298 196"
              stroke="#103B63"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            {/* Smile */}
            <path
              d="M286 192C289 195 294 195 297 193"
              stroke="#171717"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </g>
        </g>

        {/* Floating "24h" badge */}
        <g transform="translate(184 128)">
          <circle cx="26" cy="26" r="24" fill="#103B63" />
          <path d="M40 44L52 54L46 38Z" fill="#103B63" />
          <text
            x="26"
            y="32"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="16"
            fontWeight="700"
          >
            24h
          </text>
        </g>

        {/* 3 Floating Isometric Blue Contact Tiles */}
        {/* Tile 1: Phone */}
        <g transform="translate(120 96)">
          <path
            d="M4 10L16 5L44 19L44 64L32 69L4 55Z"
            fill="#103B63"
          />
          <path
            d="M0 12C0 7 4 5 8 7L34 20C38 22 40 26 40 31V64C40 69 36 71 32 69L6 56C2 54 0 50 0 45V12Z"
            fill="#1769AA"
          />
          <path
            d="M14 25C14 25 13 33 17 40C21 47 27 50 27 50L30 47L26 42L23 43C20 41 18 37 17 34L19 32L17 25H14Z"
            fill="#FFFFFF"
          />
        </g>

        {/* Tile 2: @ Email */}
        <g transform="translate(120 176)">
          <path
            d="M4 10L16 5L44 19L44 64L32 69L4 55Z"
            fill="#103B63"
          />
          <path
            d="M0 12C0 7 4 5 8 7L34 20C38 22 40 26 40 31V64C40 69 36 71 32 69L6 56C2 54 0 50 0 45V12Z"
            fill="#1769AA"
          />
          <text
            x="20"
            y="45"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="24"
            fontWeight="700"
          >
            @
          </text>
        </g>

        {/* Tile 3: Envelope */}
        <g transform="translate(120 256)">
          <path
            d="M4 10L16 5L44 19L44 64L32 69L4 55Z"
            fill="#103B63"
          />
          <path
            d="M0 12C0 7 4 5 8 7L34 20C38 22 40 26 40 31V64C40 69 36 71 32 69L6 56C2 54 0 50 0 45V12Z"
            fill="#1769AA"
          />
          <path
            d="M9 28L31 39V54L9 43V28Z"
            stroke="#FFFFFF"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <path
            d="M9 28L20 41L31 39"
            stroke="#FFFFFF"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>

        {/* Decorative blue/slate foliage bottom-right */}
        <g transform="translate(382 284)">
          <path
            d="M12 68C4 46 6 20 18 4C26 22 24 48 16 68H12Z"
            fill="#103B63"
          />
          <path
            d="M20 70C20 48 28 32 42 24C44 42 36 58 24 70H20Z"
            fill="#1769AA"
          />
          <path
            d="M28 70C36 56 48 48 56 48C54 60 44 68 32 70H28Z"
            fill="#60A5FA"
          />
        </g>
      </svg>
    </div>
  );
}

export function ContactSection() {
  const [form, setForm] = useState<ContactFormState>(INITIAL_FORM);
  const [submittedData, setSubmittedData] = useState<ContactFormState | null>(
    null
  );
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedName = form.name.trim();
    const trimmedContact = form.contactValue.trim();

    if (!trimmedName || !trimmedContact) {
      setErrorMsg(
        `Please enter your Name and ${form.contactMode === "Phone" ? "Phone Number" : "Email Address"} to send your enquiry.`
      );
      return;
    }

    setErrorMsg(null);
    setSubmittedData({
      ...form,
      name: trimmedName,
      contactValue: trimmedContact,
    });
  };

  const whatsappPreparedUrl = submittedData
    ? getWhatsAppEnquiryUrl(
        `Hello ${SITE_CONFIG.brandName}, Enquiry Type: ${submittedData.enquiryType}. Name: ${submittedData.name}. ${submittedData.contactMode}: ${
          submittedData.contactMode === "Phone"
            ? `${submittedData.countryCode} ${submittedData.contactValue}`
            : submittedData.contactValue
        }.`
      )
    : getWhatsAppEnquiryUrl();

  return (
    <section
      aria-label="Contact enquiry form"
      className="relative overflow-hidden bg-gradient-to-b from-white via-white to-[#EEF5FC] pt-6 pb-20 sm:pt-10 sm:pb-24"
    >
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb matching reference */}
        <nav aria-label="Breadcrumb" className="mb-4">
          <ol className="flex items-center gap-1.5 text-xs font-medium text-[#475467] sm:text-sm">
            <li>
              <Link
                href="/"
                className="inline-flex items-center gap-1 hover:text-[#1769AA]"
              >
                <Home className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Home</span>
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight className="h-3.5 w-3.5 text-[#94A3B8]" />
            </li>
            <li className="font-semibold text-[#103B63]">Contact Us</li>
          </ol>
        </nav>

        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Form Column */}
          <div className="lg:col-span-6">
            <h1 className="font-serif text-3xl font-bold tracking-tight text-[#0A2E4D] sm:text-4xl lg:text-[2.65rem]">
              Send a Quick <span className="text-[#FACC15]">Enquiry</span>
            </h1>
            <p className="mt-2 max-w-lg text-sm leading-relaxed text-[#475467] sm:text-base">
              Tell us what you&apos;re looking for and we&apos;ll get back to
              you shortly.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-5">
              {/* Enquiry Type * */}
              <div>
                <p className="text-xs font-bold text-[#171717] sm:text-sm">
                  Enquiry Type <span className="text-rose-500">*</span>
                </p>
                <div className="mt-2 grid grid-cols-3 gap-2.5 sm:gap-3">
                  {ENQUIRY_TYPES.map((item) => {
                    const Icon = item.icon;
                    const active = form.enquiryType === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() =>
                          setForm((prev) => ({ ...prev, enquiryType: item.id }))
                        }
                        className={`relative flex flex-col items-center justify-center gap-1.5 rounded-xl border p-3.5 text-center transition-all ${
                          active
                            ? "border-[#1769AA] bg-[#EEF5FC] text-[#103B63] shadow-2xs"
                            : "border-[#E5E7EB] bg-white text-[#344054] hover:border-[#1769AA]/40"
                        }`}
                      >
                        {active ? (
                          <span className="absolute -top-2 -right-2 inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#1769AA] text-white shadow-xs">
                            <Check className="h-3 w-3" />
                          </span>
                        ) : null}
                        <Icon className="h-5 w-5" aria-hidden="true" />
                        <span className="text-[11px] font-semibold sm:text-xs">
                          {item.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Name * */}
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-xs font-bold text-[#171717] sm:text-sm"
                >
                  Name <span className="text-rose-500">*</span>
                </label>
                <div className="relative mt-2">
                  <User
                    className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#667085]"
                    aria-hidden="true"
                  />
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    value={form.name}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, name: e.target.value }))
                    }
                    placeholder="Enter your full name"
                    autoComplete="name"
                    className="min-h-[48px] w-full rounded-xl border border-[#D0D5DD] bg-white py-3 pr-4 pl-10 text-sm text-[#171717] placeholder:text-[#667085] transition-colors focus:border-[#1769AA] focus:outline-none"
                  />
                </div>
              </div>

              {/* Contact * (Phone / Email radio toggle) */}
              <div>
                <p className="text-xs font-bold text-[#171717] sm:text-sm">
                  Contact <span className="text-rose-500">*</span>
                </p>
                <div className="mt-2 grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() =>
                      setForm((prev) => ({ ...prev, contactMode: "Phone" }))
                    }
                    className={`flex min-h-[44px] items-center gap-2.5 rounded-xl border px-3.5 text-sm font-medium transition-colors ${
                      form.contactMode === "Phone"
                        ? "border-[#1769AA] bg-[#F8FAFC] text-[#103B63]"
                        : "border-[#E5E7EB] bg-white text-[#475467]"
                    }`}
                  >
                    <span
                      className={`inline-flex h-4 w-4 items-center justify-center rounded-full border ${
                        form.contactMode === "Phone"
                          ? "border-[#1769AA]"
                          : "border-[#94A3B8]"
                      }`}
                    >
                      {form.contactMode === "Phone" ? (
                        <span className="h-2 w-2 rounded-full bg-[#1769AA]" />
                      ) : null}
                    </span>
                    <Phone className="h-4 w-4 text-[#1769AA]" />
                    <span>Phone</span>
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      setForm((prev) => ({ ...prev, contactMode: "Email" }))
                    }
                    className={`flex min-h-[44px] items-center gap-2.5 rounded-xl border px-3.5 text-sm font-medium transition-colors ${
                      form.contactMode === "Email"
                        ? "border-[#1769AA] bg-[#F8FAFC] text-[#103B63]"
                        : "border-[#E5E7EB] bg-white text-[#475467]"
                    }`}
                  >
                    <span
                      className={`inline-flex h-4 w-4 items-center justify-center rounded-full border ${
                        form.contactMode === "Email"
                          ? "border-[#1769AA]"
                          : "border-[#94A3B8]"
                      }`}
                    >
                      {form.contactMode === "Email" ? (
                        <span className="h-2 w-2 rounded-full bg-[#1769AA]" />
                      ) : null}
                    </span>
                    <Mail className="h-4 w-4 text-[#475467]" />
                    <span>Email</span>
                  </button>
                </div>

                {form.contactMode === "Phone" ? (
                  <div className="mt-2.5 flex gap-2">
                    <select
                      aria-label="Country code"
                      value={form.countryCode}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          countryCode: e.target.value,
                        }))
                      }
                      className="min-h-[48px] rounded-xl border border-[#D0D5DD] bg-white px-3 text-sm font-semibold text-[#171717] focus:border-[#1769AA] focus:outline-none"
                    >
                      <option value="+91">+91</option>
                      <option value="+1">+1</option>
                      <option value="+44">+44</option>
                      <option value="+971">+971</option>
                    </select>
                    <input
                      id="contact-phone"
                      name="phone"
                      type="tel"
                      value={form.contactValue}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          contactValue: e.target.value,
                        }))
                      }
                      placeholder="Enter your phone number"
                      autoComplete="tel"
                      className="min-h-[48px] flex-1 rounded-xl border border-[#D0D5DD] bg-white px-4 py-3 text-sm text-[#171717] placeholder:text-[#667085] transition-colors focus:border-[#1769AA] focus:outline-none"
                    />
                  </div>
                ) : (
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={form.contactValue}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        contactValue: e.target.value,
                      }))
                    }
                    placeholder="Enter your email address"
                    autoComplete="email"
                    className="mt-2.5 min-h-[48px] w-full rounded-xl border border-[#D0D5DD] bg-white px-4 py-3 text-sm text-[#171717] placeholder:text-[#667085] transition-colors focus:border-[#1769AA] focus:outline-none"
                  />
                )}
              </div>

              {errorMsg ? (
                <p
                  role="alert"
                  className="rounded-xl border border-[#1769AA]/30 bg-[#F5F8FC] px-4 py-2.5 text-xs font-medium text-[#103B63]"
                >
                  {errorMsg}
                </p>
              ) : null}

              <button
                type="submit"
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#0B4F9E] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#103B63] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1769AA]"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                <span>Send Enquiry</span>
              </button>
            </form>

            {submittedData ? (
              <div
                role="status"
                aria-live="polite"
                className="mt-4 rounded-xl border border-[#1769AA]/25 bg-[#F5F8FC] p-4"
              >
                <div className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#1769AA]"
                    aria-hidden="true"
                  />
                  <div className="text-xs text-[#171717] sm:text-sm">
                    <p className="font-semibold text-[#103B63]">
                      Enquiry ready for {submittedData.enquiryType}
                    </p>
                    <p className="mt-1 text-xs text-[#667085]">
                      Click below to send your prefilled message to our team on
                      WhatsApp, or call us directly at {SITE_CONFIG.phoneDisplay}.
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      <a
                        href={whatsappPreparedUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-[#1769AA] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#103B63]"
                      >
                        <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Send via WhatsApp</span>
                      </a>
                      <a
                        href={SITE_CONFIG.phoneHref}
                        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[#E5E7EB] bg-white px-3.5 py-2 text-xs font-semibold text-[#171717] transition-colors hover:bg-[#F5F8FC]"
                      >
                        <Phone className="h-3.5 w-3.5 text-[#1769AA]" aria-hidden="true" />
                        <span>Call {SITE_CONFIG.phoneDisplay}</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            ) : null}

            {/* Phone & Email Row */}
            <div className="mt-7 grid grid-cols-1 gap-5 border-t border-[#E5E7EB] pt-5 sm:grid-cols-2">
              <div className="flex items-start gap-3">
                <Phone
                  className="mt-1 h-5 w-5 shrink-0 text-[#171717]"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-bold text-[#171717]">Phone</p>
                  <a
                    href={SITE_CONFIG.phoneHref}
                    className="mt-0.5 inline-block text-sm font-medium text-[#1769AA] transition-colors hover:text-[#103B63] hover:underline"
                  >
                    {SITE_CONFIG.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail
                  className="mt-1 h-5 w-5 shrink-0 text-[#171717]"
                  aria-hidden="true"
                />
                <div className="min-w-0">
                  <p className="text-xs font-bold text-[#171717]">Email ID</p>
                  <a
                    href={SITE_CONFIG.emailHref}
                    className="mt-0.5 inline-block break-all text-sm font-medium text-[#1769AA] transition-colors hover:text-[#103B63] hover:underline"
                  >
                    {SITE_CONFIG.email}
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Existing Isometric Illustration Column (retained!) */}
          <div className="lg:col-span-6">
            <ContactIllustration />
          </div>
        </div>
      </div>

      {/* Subtle Mountain Silhouette Horizon at bottom */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 overflow-hidden select-none"
      >
        <svg
          viewBox="0 0 1440 80"
          preserveAspectRatio="none"
          className="h-12 w-full sm:h-16"
        >
          <path
            d="M0,80 L0,46 L160,22 L330,50 L520,16 L710,48 L920,18 L1120,44 L1290,20 L1440,40 L1440,80 Z"
            fill="#DCEAF7"
            opacity="0.7"
          />
          <path
            d="M0,80 L0,60 C240,36 460,68 740,44 C980,24 1220,62 1440,42 L1440,80 Z"
            fill="#C7DDF2"
            opacity="0.8"
          />
        </svg>
      </div>
    </section>
  );
}
