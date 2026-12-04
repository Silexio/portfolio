import type { Metadata } from "next";
import { SiteShell } from "@/components/layout/SiteShell";
import { Portfolio } from "@/components/sections/Portfolio";
import { PORTFOLIO } from "@/lib/data";
import { LOCALES } from "@/lib/i18n/config";
import { localeParam, t } from "@/lib/i18n/utils";
import { BASE_URL, openGraph } from "@/lib/metadata";

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/portfolio">): Promise<Metadata> {
  const lang = await localeParam(params);
  const title = t(PORTFOLIO.meta.title, lang);
  const description = t(PORTFOLIO.meta.description, lang);
  const path = `/${lang}/portfolio`;
  return {
    title,
    description,
    alternates: {
      canonical: `${BASE_URL}${path}`,
      languages: {
        ...Object.fromEntries(
          LOCALES.map((l) => [l, `${BASE_URL}/${l}/portfolio`]),
        ),
        "x-default": `${BASE_URL}/fr/portfolio`,
      },
    },
    openGraph: openGraph(lang, path, title, description),
  };
}

export default async function PortfolioPage({
  params,
}: PageProps<"/[lang]/portfolio">) {
  const lang = await localeParam(params);

  return (
    <SiteShell lang={lang} base={`/${lang}`} altPath="/portfolio">
      <main id="main">
        <Portfolio lang={lang} />
      </main>
    </SiteShell>
  );
}
