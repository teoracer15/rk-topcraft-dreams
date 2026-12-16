import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { LanguageMenu } from "@/components/Language";
import { useLanguage } from "@/lib/language";
import { legal, isDocument } from "@/lib/legal";
import { localeFromPath } from "@/lib/locales";
import { requireLanguage } from "@/lib/seo";
import { CONTACT_EMAIL, PHONE, PHONE_LINK } from "@/lib/site-contact";

export const Route = createFileRoute("/{-$lang}/legal/$document")({
  loader: ({ params }) => {
    requireLanguage({ params });
    if (!isDocument(params.document)) throw notFound();
    return params.document;
  },
  head: ({ loaderData, params }) => ({
    meta: [
      {
        title: loaderData
          ? legal[localeFromPath("/" + (params.lang ?? ""))].titles[loaderData] + " — RK Topcraft"
          : "RK Topcraft",
      },
      { name: "robots", content: "noindex, follow" },
    ],
  }),
  component: LegalPage,
});

function LegalPage() {
  const { lang, locale } = useLanguage();
  const doc = Route.useLoaderData();
  const copy = legal[lang];
  const sources = {
    notice: ["Consumo Responde", "https://www.consumoresponde.es/"],
    privacy: ["Agencia Española de Protección de Datos", "https://www.aepd.es/"],
    cookies: [
      "Google Analytics",
      "https://policies.google.com/technologies/partner-sites?hl=" + lang,
    ],
  };
  const source = sources[doc];
  return (
    <div className="min-h-screen bg-ivory text-ink">
      <header className="border-b border-border">
        <div className="mx-auto flex max-w-7xl gap-4 items-center justify-between px-6 py-3 md:px-10">
          <Link to="/{-$lang}" params={{ lang: locale }} className="font-serif text-2xl">
            RK Topcraft
          </Link>
          <LanguageMenu />
        </div>
      </header>
      <main className="mx-auto max-w-3xl px-6 py-10 md:py-16 [overflow-wrap:anywhere]">
        <Link to="/{-$lang}" params={{ lang: locale }} className="text-sm hover:underline">
          ← {copy.home}
        </Link>
        <h1 className="mt-6 mb-10 font-serif text-4xl md:text-6xl">{copy.titles[doc]}</h1>
        <section className="border-y border-border py-6 leading-7">
          <h2 className="font-serif text-2xl mb-3">{copy.identity}</h2>
          <address className="not-italic">
            RK TOPCRAFT S.L. · NIF B75276881
            <br />
            Edificio San José, 3ª Planta, Calle Real, 66
            <br />
            29680 Estepona (Málaga),{" "}
            {{ en: "Spain", es: "España", de: "Spanien", ru: "Испания" }[lang]}
            <br />
            Registro Mercantil de Málaga, sección 8, hoja MA185599, inscripción 1<br />
            <a className="underline underline-offset-4" href={"mailto:" + CONTACT_EMAIL}>
              {CONTACT_EMAIL}
            </a>
            {" · "}
            <a className="whitespace-nowrap underline underline-offset-4" href={PHONE_LINK}>
              +34 {PHONE}
            </a>
          </address>
        </section>
        {copy.sections[doc].map(([title, body]) => (
          <section key={title} className="mt-9">
            <h2 className="font-serif text-2xl mb-3">{title}</h2>
            <p className="leading-7 text-ink/85">{body}</p>
          </section>
        ))}
        {source && (
          <a href={source[1]} className="mt-3 inline-block underline underline-offset-4">
            {source[0]} ↗
          </a>
        )}
      </main>
    </div>
  );
}
