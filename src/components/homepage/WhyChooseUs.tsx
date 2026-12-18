import {
  ClipboardList,
  Headphones,
  IndianRupee,
  ShieldCheck,
} from "lucide-react";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { WHY_CHOOSE_US_ITEMS } from "@/lib/constants";
import type { WhyChooseUsItem } from "@/types";

function renderBenefitIcon(iconName: WhyChooseUsItem["iconName"]) {
  const iconClass = "h-5 w-5 shrink-0 text-[#1769AA]";

  switch (iconName) {
    case "badge-indian-rupee":
      return <IndianRupee className={iconClass} aria-hidden="true" />;
    case "shield-check":
      return <ShieldCheck className={iconClass} aria-hidden="true" />;
    case "clipboard-list":
      return <ClipboardList className={iconClass} aria-hidden="true" />;
    case "headphones":
      return <Headphones className={iconClass} aria-hidden="true" />;
  }
}

function WhyChooseUsIllustration() {
  return (
    <div className="mx-auto w-full max-w-[320px] sm:max-w-[380px] lg:max-w-[430px]">
      <svg
        viewBox="0 0 460 400"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="h-auto w-full"
      >
        {/* Subtle sky backdrop */}
        <circle cx="242" cy="202" r="150" fill="#F5F8FC" />

        {/* Ground line */}
        <line
          x1="28"
          y1="354"
          x2="432"
          y2="354"
          stroke="#103B63"
          strokeWidth="3"
          strokeLinecap="round"
        />

        {/* Floating Stopwatch (top left) */}
        <g transform="translate(108 42)">
          <rect x="20" y="0" width="12" height="6" rx="2" fill="#93C5FD" />
          <line
            x1="26"
            y1="6"
            x2="26"
            y2="11"
            stroke="#1769AA"
            strokeWidth="2.5"
          />
          <circle
            cx="26"
            cy="34"
            r="23"
            fill="#FFFFFF"
            stroke="#93C5FD"
            strokeWidth="3"
          />
          <circle cx="26" cy="34" r="17" fill="#F5F8FC" />
          <path
            d="M26 21V34L35 39"
            stroke="#1769AA"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>

        {/* Floating Blue Clock Badge (top center-right) */}
        <g transform="translate(230 62) rotate(-14)">
          <rect width="38" height="38" rx="9" fill="#1769AA" />
          <circle cx="19" cy="19" r="11" fill="#FFFFFF" />
          <path
            d="M19 13V19L23 22"
            stroke="#103B63"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>

        {/* Floating Lightbulb (top right) */}
        <g transform="translate(310 56) rotate(14)">
          <path
            d="M20 4C11.716 4 5 10.716 5 19C5 24.16 7.608 28.71 11.58 31.42C12.71 32.19 13.5 33.4 13.7 34.76L14 37H26L26.3 34.76C26.5 33.4 27.29 32.19 28.42 31.42C32.392 28.71 35 24.16 35 19C35 10.716 28.284 4 20 4Z"
            fill="#DBEAFE"
            stroke="#93C5FD"
            strokeWidth="2"
          />
          <rect x="14.5" y="38" width="11" height="4" rx="2" fill="#103B63" />
          <rect x="16" y="43" width="8" height="3" rx="1.5" fill="#1769AA" />
          <path
            d="M20 13V22M16 17L20 13L24 17"
            stroke="#1769AA"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>

        {/* Decorative blue confetti & squiggles */}
        <path
          d="M104 126L114 120L118 130L128 124"
          stroke="#60A5FA"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M320 136L330 130L334 140L344 134"
          stroke="#60A5FA"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="146" cy="148" r="3.5" fill="#1769AA" />
        <circle cx="298" cy="116" r="3" fill="#93C5FD" />
        <path
          d="M132 162L135 168L141 169L136 173L137 179L132 176L127 179L128 173L123 169L129 168L132 162Z"
          fill="#60A5FA"
        />

        {/* Two Blue Gears on Right */}
        <g transform="translate(298 182)">
          <circle
            cx="20"
            cy="20"
            r="14"
            stroke="#1769AA"
            strokeWidth="6"
            strokeDasharray="6 4"
          />
          <circle cx="20" cy="20" r="5" fill="#FFFFFF" />
        </g>
        <g transform="translate(334 210)">
          <circle
            cx="15"
            cy="15"
            r="10.5"
            stroke="#103B63"
            strokeWidth="5"
            strokeDasharray="5 3.5"
          />
          <circle cx="15" cy="15" r="4" fill="#FFFFFF" />
        </g>

        {/* Large Brand Blue Question Mark */}
        <path
          d="M180 154C180 124 205 104 239 104C275 104 300 125 300 156C300 179 286 194 268 205C255 213 250 220 250 234V242H214V230C214 206 225 193 243 181C256 173 262 166 262 156C262 143 252 135 238 135C223 135 215 144 215 157V162H180V154Z"
          fill="#1769AA"
        />
        <circle cx="232" cy="296" r="24" fill="#1769AA" />

        {/* Speech Bubble (mid left) */}
        <g transform="translate(52 178)">
          <rect width="74" height="44" rx="14" fill="#DBEAFE" />
          <path d="M48 42L60 54L56 40Z" fill="#DBEAFE" />
          <circle cx="23" cy="22" r="3.5" fill="#1769AA" />
          <circle cx="37" cy="22" r="3.5" fill="#1769AA" />
          <circle cx="51" cy="22" r="3.5" fill="#1769AA" />
        </g>

        {/* Person 1 (left woman) */}
        <g>
          <path
            d="M77 298L75 348"
            stroke="#171717"
            strokeWidth="5"
            strokeLinecap="round"
          />
          <path
            d="M89 298L92 348"
            stroke="#171717"
            strokeWidth="5"
            strokeLinecap="round"
          />
          <ellipse cx="78" cy="350" rx="6" ry="3.5" fill="#103B63" />
          <ellipse cx="95" cy="350" rx="6" ry="3.5" fill="#103B63" />
          <path d="M71 272H95L99 304H67L71 272Z" fill="#93C5FD" />
          <path d="M73 238H91L95 272H71L73 238Z" fill="#1769AA" />
          <path
            d="M90 245L108 232"
            stroke="#F3D2C1"
            strokeWidth="5"
            strokeLinecap="round"
          />
          <circle cx="81" cy="222" r="9.5" fill="#F3D2C1" />
          <path
            d="M84 212C73 212 65 221 63 236C61 252 55 268 50 278C61 276 70 266 74 250C76 239 77 228 84 222Z"
            fill="#171717"
          />
        </g>

        {/* Person 2 (standing man looking up) */}
        <g>
          <path
            d="M136 276L134 348"
            stroke="#103B63"
            strokeWidth="10"
            strokeLinecap="round"
          />
          <path
            d="M151 276L154 348"
            stroke="#103B63"
            strokeWidth="10"
            strokeLinecap="round"
          />
          <ellipse cx="138" cy="350" rx="8" ry="4" fill="#171717" />
          <ellipse cx="158" cy="350" rx="8" ry="4" fill="#171717" />
          <path
            d="M128 214C128 206 135 201 144 201C153 201 160 207 160 216L158 278H130L128 214Z"
            fill="#60A5FA"
          />
          <path
            d="M150 224L162 206L154 192"
            stroke="#F3D2C1"
            strokeWidth="6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="143" cy="186" r="10" fill="#F3D2C1" />
          <path
            d="M133 185C133 177 140 173 148 175C143 179 138 184 134 191Z"
            fill="#171717"
          />
        </g>

        {/* Person 3 (right man supporting the question mark) */}
        <g>
          <path
            d="M352 276L338 348"
            stroke="#3B82F6"
            strokeWidth="11"
            strokeLinecap="round"
          />
          <path
            d="M364 276L388 348"
            stroke="#3B82F6"
            strokeWidth="11"
            strokeLinecap="round"
          />
          <ellipse cx="334" cy="350" rx="8" ry="4" fill="#171717" />
          <ellipse cx="384" cy="350" rx="8" ry="4" fill="#171717" />
          <path d="M332 214L356 212L370 278H346L332 214Z" fill="#103B63" />
          <path
            d="M336 222L298 204"
            stroke="#103B63"
            strokeWidth="8"
            strokeLinecap="round"
          />
          <path
            d="M342 232L302 216"
            stroke="#1769AA"
            strokeWidth="7"
            strokeLinecap="round"
          />
          <circle cx="337" cy="197" r="10" fill="#F3D2C1" />
          <path
            d="M329 190C336 183 347 186 347 197C343 193 336 191 329 193Z"
            fill="#171717"
          />
        </g>
      </svg>
    </div>
  );
}

export function WhyChooseUs() {
  return (
    <section
      id="why-choose-us"
      aria-label="Why choose us"
      className="border-t border-[#E5E7EB] bg-white py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Content Column */}
          <div className="lg:col-span-7">
            <SectionHeading title="Why Choose Us" />

            <div className="mt-8 grid grid-cols-1 gap-x-8 gap-y-7 sm:mt-10 sm:grid-cols-2">
              {WHY_CHOOSE_US_ITEMS.map((item) => (
                <div key={item.id} className="flex flex-col">
                  <div className="flex items-center gap-3 border-b border-[#E5E7EB] pb-3">
                    {renderBenefitIcon(item.iconName)}
                    <h3 className="text-base font-bold text-[#171717] sm:text-[17px]">
                      {item.title}
                    </h3>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-[#667085]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Blue Illustration Column */}
          <div className="lg:col-span-5">
            <WhyChooseUsIllustration />
          </div>
        </div>
      </div>
    </section>
  );
}
