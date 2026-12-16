import { Link } from "@tanstack/react-router";
import { useLanguage } from "@/lib/language";
import { documents, legal } from "@/lib/legal";
import { CONTACT_EMAIL } from "@/lib/site-contact";
import { CookiePreferences } from "./CookiePreferences";

export function LegalLinks() {
  const { lang, locale } = useLanguage();
  return (
    <nav aria-label={legal[lang].titles.notice} className="bg-teal-deep text-ivory">
      <div className="mx-auto max-w-7xl flex flex-wrap items-center gap-x-7 px-6 py-5 pr-24 text-sm md:px-10 md:pr-24">
        {documents.map((document) => (
          <Link
            className="py-3 hover:underline underline-offset-4 aria-[current=page]:underline"
            key={document}
            to="/{-$lang}/legal/$document"
            params={{ lang: locale, document }}
          >
            {legal[lang].titles[document]}
          </Link>
        ))}
        <CookiePreferences />
      </div>
    </nav>
  );
}
export function EnquiryPrivacy() {
  const { lang, locale } = useLanguage();
  return (
    <p className="text-[13px] leading-relaxed text-ink/80">
      {legal[lang].short}{" "}
      <a className="underline underline-offset-2" href={"mailto:" + CONTACT_EMAIL}>
        {CONTACT_EMAIL}
      </a>
      {" · "}
      <Link
        className="underline underline-offset-2"
        target="_blank"
        rel="noopener"
        to="/{-$lang}/legal/$document"
        params={{ lang: locale, document: "privacy" }}
      >
        {legal[lang].titles.privacy} ↗
      </Link>
    </p>
  );
}
