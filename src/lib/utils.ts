import { SITE_CONFIG } from "./constants";

/**
 * Combines class names cleanly without external dependencies.
 */
export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

/**
 * Formats an Indian Rupee amount when actual numeric pricing exists.
 */
export function formatINR(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

/**
 * Builds a WhatsApp click-to-chat URL using the configured WhatsApp number.
 */
export function getWhatsAppEnquiryUrl(message?: string): string {
  const digitsOnly = SITE_CONFIG.whatsappNumber.replace(/[^\d]/g, "");
  const targetNumber = digitsOnly.length > 0 ? digitsOnly : "919901333113";
  const text = encodeURIComponent(
    message ??
      "Hello Khushi Tours And Travels, I would like to enquire about domestic tour packages."
  );
  return `https://wa.me/${targetNumber}?text=${text}`;
}
