const businessNumber = "34699757950";

export const PHONE = "699 757 950";
export const PHONE_LINK = "tel:+" + businessNumber;
export const CONTACT_EMAIL = "rktopcraft@gmail.com";

export function whatsappLink(message: string) {
  return "https://wa.me/" + businessNumber + "?text=" + encodeURIComponent(message);
}

export const WA_LINK = whatsappLink("Hello RK Topcraft, I'd like to discuss a project.");
export const WA_SITE_VISIT = whatsappLink("Hello RK Topcraft, I'd like to arrange a free site visit.");
