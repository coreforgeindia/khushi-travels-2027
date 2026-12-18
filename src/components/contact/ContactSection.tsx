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

interface ContactFormState {
  name: string;
  email: string;
  phone: string;
  destination: string;
}

const INITIAL_FORM: ContactFormState = {
  name: "",
  email: "",
  phone: "",
  destination: "",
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
    const trimmedPhone = form.phone.trim();
    const trimmedDestination = form.destination.trim();

    if (!trimmedName || !trimmedPhone || !trimmedDestination) {
      setErrorMsg(
        "Please enter your Name, Phone Number, and Destination to prepare your enquiry."
      );
      return;
    }

    setErrorMsg(null);
    setSubmittedData({
      name: trimmedName,
      email: form.email.trim(),
      phone: trimmedPhone,
      destination: trimmedDestination,
    });
  };

  const whatsappPreparedUrl = submittedData
    ? getWhatsAppEnquiryUrl(
        `Hello ${SITE_CONFIG.brandName}, my name is ${submittedData.name}. Phone: ${submittedData.phone}${
          submittedData.email ? `, Email: ${submittedData.email}` : ""
        }. Destination enquiry: ${submittedData.destination}.`
      )
    : getWhatsAppEnquiryUrl();

  return (
    <section
      aria-label="Contact enquiry form"
      className="bg-white py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left Form Column */}
          <div className="lg:col-span-6">
            <h2 className="text-3xl font-bold tracking-tight text-[#171717] sm:text-4xl">
              Contact <span className="text-[#1769AA]">Us Now</span>
            </h2>
            <p className="mt-3 max-w-lg text-sm leading-relaxed text-[#667085] sm:text-base">
              Get in touch with us for seamless travel assistance, inquiries,
              and support. Your next adventure starts here!
            </p>

            <form onSubmit={handleSubmit} className="mt-7 space-y-4">
              {/* Name */}
              <div className="relative">
                <label htmlFor="contact-name" className="sr-only">
                  Enter Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  value={form.name}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, name: e.target.value }))
                  }
                  placeholder="Enter Name"
                  autoComplete="name"
                  className="min-h-[48px] w-full rounded-xl border border-[#E5E7EB] bg-white py-3 pr-11 pl-4 text-sm text-[#171717] placeholder:text-[#667085] transition-colors focus:border-[#1769AA] focus:outline-none"
                />
                <User
                  className="pointer-events-none absolute top-1/2 right-4 h-4 w-4 -translate-y-1/2 text-[#667085]"
                  aria-hidden="true"
                />
              </div>

              {/* Email */}
              <div className="relative">
                <label htmlFor="contact-email" className="sr-only">
                  Enter Email ID
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, email: e.target.value }))
                  }
                  placeholder="Enter Email ID"
                  autoComplete="email"
                  className="min-h-[48px] w-full rounded-xl border border-[#E5E7EB] bg-white py-3 pr-11 pl-4 text-sm text-[#171717] placeholder:text-[#667085] transition-colors focus:border-[#1769AA] focus:outline-none"
                />
                <Mail
                  className="pointer-events-none absolute top-1/2 right-4 h-4 w-4 -translate-y-1/2 text-[#667085]"
                  aria-hidden="true"
                />
              </div>

              {/* Phone */}
              <div className="relative">
                <label htmlFor="contact-phone" className="sr-only">
                  Enter Phone No
                </label>
                <input
                  id="contact-phone"
                  name="phone"
                  type="tel"
                  value={form.phone}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, phone: e.target.value }))
                  }
                  placeholder="Enter Phone No"
                  autoComplete="tel"
                  className="min-h-[48px] w-full rounded-xl border border-[#E5E7EB] bg-white py-3 pr-11 pl-4 text-sm text-[#171717] placeholder:text-[#667085] transition-colors focus:border-[#1769AA] focus:outline-none"
                />
                <Phone
                  className="pointer-events-none absolute top-1/2 right-4 h-4 w-4 -translate-y-1/2 text-[#667085]"
                  aria-hidden="true"
                />
              </div>

              {/* Destination */}
              <div className="relative">
                <label htmlFor="contact-destination" className="sr-only">
                  Enter Destination
                </label>
                <input
                  id="contact-destination"
                  name="destination"
                  type="text"
                  value={form.destination}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      destination: e.target.value,
                    }))
                  }
                  placeholder="Enter Destination"
                  className="min-h-[48px] w-full rounded-xl border border-[#E5E7EB] bg-white py-3 pr-11 pl-4 text-sm text-[#171717] placeholder:text-[#667085] transition-colors focus:border-[#1769AA] focus:outline-none"
                />
                <MapPin
                  className="pointer-events-none absolute top-1/2 right-4 h-4 w-4 -translate-y-1/2 text-[#667085]"
                  aria-hidden="true"
                />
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
                className="inline-flex min-h-[48px] w-full items-center justify-center rounded-xl bg-[#1769AA] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#103B63] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1769AA]"
              >
                Submit Now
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
                      Enquiry ready for {submittedData.destination}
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

            {/* Phone & Email Row (matching reference layout) */}
            <div className="mt-8 grid grid-cols-1 gap-5 border-t border-[#E5E7EB] pt-6 sm:grid-cols-2">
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

          {/* Right Blue Isometric Illustration Column */}
          <div className="lg:col-span-6">
            <ContactIllustration />
          </div>
        </div>
      </div>
    </section>
  );
}
