const businessNumber = "34699757950";

export const PHONE = "699 757 950";
export const PHONE_LINK = "tel:+" + businessNumber;
export const CONTACT_EMAIL = "rktopcraft@gmail.com";

export function whatsappLink(message: string) {
  return "https://wa.me/" + businessNumber + "?text=" + encodeURIComponent(message);
}

export function isForSale(slug: string) {
  return slug === "la-roca-de-san-diego" || slug === "la-paloma";
}
