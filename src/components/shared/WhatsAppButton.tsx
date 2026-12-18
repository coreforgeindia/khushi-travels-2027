import { getWhatsAppEnquiryUrl } from "@/lib/utils";

interface WhatsAppButtonProps {
  message?: string;
}

/**
 * Floating round WhatsApp enquiry button using the official WhatsApp glyph
 * in a black-and-white circular style.
 */
export function WhatsAppButton({ message }: WhatsAppButtonProps) {
  const href = getWhatsAppEnquiryUrl(message);

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Enquire on WhatsApp"
      title="Enquire on WhatsApp"
      className="pointer-events-auto inline-flex h-13 w-13 items-center justify-center rounded-full bg-[#171717] text-white shadow-lg shadow-[#171717]/25 ring-2 ring-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1769AA] sm:h-14 sm:w-14"
    >
      {/* Official WhatsApp glyph */}
      <svg
        viewBox="0 0 32 32"
        className="h-6 w-6 fill-current sm:h-7 sm:w-7"
        aria-hidden="true"
      >
        <path d="M16.004 2.667C8.64 2.667 2.667 8.64 2.667 16.004c0 2.352.613 4.647 1.778 6.669L2.667 29.333l6.827-1.747a13.28 13.28 0 0 0 6.51 1.693h.005c7.362 0 13.334-5.973 13.334-13.334 0-3.562-1.388-6.912-3.908-9.431a13.255 13.255 0 0 0-9.431-3.847Zm0 24.417h-.004a11.09 11.09 0 0 1-5.654-1.547l-.405-.24-4.053 1.037 1.082-3.952-.264-.42a11.044 11.044 0 0 1-1.696-5.957c0-6.118 4.977-11.094 11.096-11.094 2.963 0 5.749 1.155 7.843 3.25a11.023 11.023 0 0 1 3.247 7.844c0 6.119-4.977 11.079-11.092 11.079Zm6.086-8.308c-.334-.167-1.976-.975-2.283-1.087-.306-.112-.529-.167-.752.167-.223.334-.863 1.087-1.058 1.31-.195.223-.39.25-.724.083-.334-.167-1.41-.52-2.685-1.658-.993-.885-1.663-1.978-1.858-2.312-.195-.334-.021-.515.146-.681.15-.15.334-.39.501-.585.167-.195.223-.334.334-.557.112-.223.056-.418-.028-.585-.083-.167-.752-1.811-1.031-2.48-.271-.651-.547-.563-.752-.573-.195-.01-.418-.012-.64-.012s-.585.083-.892.418c-.306.334-1.17 1.143-1.17 2.787 0 1.644 1.198 3.232 1.365 3.455.167.223 2.357 3.599 5.71 5.046.798.344 1.421.55 1.906.704.801.255 1.53.219 2.106.133.643-.096 1.976-.808 2.255-1.588.279-.78.279-1.448.195-1.588-.083-.14-.306-.223-.64-.39Z" />
      </svg>
    </a>
  );
}
