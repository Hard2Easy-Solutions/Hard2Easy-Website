import { site } from "./site";

const isDev = process.env.NODE_ENV === "development";

/**
 * Client logos to render. Real logos always; placeholders only in development.
 */
export function visibleLogos() {
  if (site.clients.hidden) return [];
  return site.clients.logos.filter((l) => l.logo || isDev);
}

/** Numbers strip: only items whose value is a real number. */
export function visibleNumbers() {
  return site.numbers.filter((n) => typeof n.value === "number");
}

/** Nav links, dropping sections that will not render. */
export function navLinks() {
  const hasClients = visibleLogos().length > 0;
  return site.nav.links.filter((l) => l.id !== "clients" || hasClients);
}

/**
 * Href for a link from the given page: "#section" links point back to the
 * home page ("/#section") when we are not on it.
 */
export const pageHref = (href, current = "home") =>
  current !== "home" && href.startsWith("#") ? `/${href}` : href;

export const placeholderPattern = /^\[.*\]$/;

/** True when a contact value is still a [placeholder]. */
export const isPlaceholder = (v) => typeof v === "string" && placeholderPattern.test(v.trim());

/** WhatsApp link for a phone number, or undefined while it is still a [placeholder]. */
export const whatsappHref = (phone) => (isPlaceholder(phone) ? undefined : `https://wa.me/${phone.replace(/\D/g, "")}`);
