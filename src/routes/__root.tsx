import { LanguageProvider } from "@/components/Language";
import { useLanguage } from "@/lib/language";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";

function NotFoundComponent() {
  const { t } = useLanguage();
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <p className="eyebrow">{t("Error 404")}</p>
        <h1 className="mt-4 font-serif text-6xl text-ink">{t("Page not found")}</h1>
        <p className="mt-4 text-sm text-muted-foreground">
          {t("The page you're looking for doesn't exist.")}
        </p>
        <div className="mt-8">
          <Link
            to="/"
            className="inline-flex items-center justify-center border border-ink bg-ink px-6 py-3 text-xs font-medium tracking-[0.2em] uppercase text-primary-foreground transition hover:bg-transparent hover:text-ink"
          >
            {t("Return home")}
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  const { t } = useLanguage();
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="font-serif text-3xl text-ink">{t("This page didn't load")}</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          {t("Something went wrong. Please try again.")}
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="border border-ink bg-ink px-5 py-2.5 text-xs tracking-[0.2em] uppercase text-primary-foreground hover:bg-transparent hover:text-ink transition"
          >
            {t("Try again")}
          </button>
          <a
            href="/"
            className="border border-ink px-5 py-2.5 text-xs tracking-[0.2em] uppercase text-ink hover:bg-ink hover:text-primary-foreground transition"
          >
            {t("Go home")}
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "RK Topcraft — Luxury Villa Construction & Renovation, Costa del Sol" },
      {
        name: "description",
        content:
          "Refined construction, renovation and project management for international homeowners across Marbella, Estepona, Mijas and Benalmádena.",
      },
      { name: "author", content: "RK Topcraft Construction" },
      { property: "og:title", content: "RK Topcraft — Costa del Sol Construction & Renovation" },
      {
        property: "og:description",
        content:
          "Luxury villa construction, renovations and outdoor living on the Costa del Sol. 13+ years on the coast. English · Spanish · German · Russian.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.ico", type: "image/x-icon" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400;1,600&family=Inter:wght@300;400;500;600&display=swap",
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  return (
    <QueryClientProvider client={queryClient}>
      <LanguageProvider>
        <Outlet />
      </LanguageProvider>
    </QueryClientProvider>
  );
}
